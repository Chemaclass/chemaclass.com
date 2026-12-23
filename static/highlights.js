// ==========================================================================
// Text Highlighting & Sharing, highlights.js
// Allows readers to highlight text passages, persist them in localStorage,
// and share quotes via social media or clipboard.
// ==========================================================================
(function() {
  'use strict';

  var content = document.querySelector('.blog-post__content')
    || document.querySelector('.book-chapter__content')
    || document.querySelector('.talk-single__content');
  if (!content) return;

  var STORAGE_PREFIX = 'highlights:';
  var HL_CLASS = 'user-highlight';
  var TOOLBAR_CLASS = 'highlight-toolbar';
  var pageKey = STORAGE_PREFIX + window.location.pathname;

  // Read i18n labels from data attributes on content element
  function t(key, fallback) {
    return content.getAttribute('data-hl-' + key) || fallback;
  }

  // showToast is a global declared by static/navigation.js. base.html loads that
  // file (deferred) before the {% block highlights %} script tag, so deferred
  // execution order guarantees it exists here. Called through a guard anyway so a
  // template that ships highlights.js without navigation.js degrades to a silent
  // save instead of throwing mid-handler and leaving the highlight half-applied.
  function showToast(message) {
    if (typeof window.showToast === 'function') window.showToast(message);
  }

  // ========================================================================
  // Storage
  // ========================================================================
  // A highlight is only restorable if it carries the fields restoreHighlights()
  // dereferences: two node paths it splits on '/', the quoted text whose .length
  // it reads, and two numeric offsets it hands to Range.setStart/setEnd. Anything
  // short of that used to take the whole feature down rather than skip one entry.
  function isHighlight(h) {
    return !!h && typeof h === 'object' &&
           typeof h.id === 'string' &&
           typeof h.text === 'string' &&
           typeof h.anchorPath === 'string' &&
           typeof h.focusPath === 'string' &&
           typeof h.anchorOffset === 'number' && isFinite(h.anchorOffset) &&
           typeof h.focusOffset === 'number' && isFinite(h.focusOffset);
  }

  // Stored highlights are untrusted input: reader-writable, and carried across
  // every release that has changed this record's shape. `|| []` caught only null
  // and a syntax error, so a stored object came through truthy and then threw
  // "highlights.forEach is not a function" out of restoreHighlights, uncaught,
  // killing highlighting on the page for good. A record missing `text` threw the
  // same way on expectedText.length, outside the try. Both are dropped here now,
  // so one bad entry costs one highlight instead of all of them.
  function loadHighlights() {
    var raw;
    // Reading localStorage throws when the origin has no storage access, e.g.
    // Safari private browsing. There is nothing stored then, so an empty list is
    // the right answer and there is nothing to report.
    try {
      raw = localStorage.getItem(pageKey);
    } catch (_) {
      return [];
    }
    if (!raw) return [];

    // Past this point the value is one we wrote, and still reader-writable. A quiet
    // [] on corruption is how a reader's highlights disappear, since the next save
    // replaces whatever is there. One malformed record used to throw on
    // expectedText.length outside the try and cost every highlight on the page, so
    // drop bad records individually instead.
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      console.error('[highlights] ' + pageKey + ' is not valid JSON, ignoring it:', error);
      return [];
    }
    if (!Array.isArray(parsed)) {
      console.error('[highlights] ' + pageKey + ' is not an array, ignoring it:', parsed);
      return [];
    }
    var usable = parsed.filter(isHighlight);
    if (usable.length !== parsed.length) {
      console.warn('[highlights] dropped ' + (parsed.length - usable.length) + ' malformed record(s) in ' + pageKey);
    }
    return usable;
  }

  function saveHighlights(arr) {
    // Unlike the other modules this had no guard, so Safari private mode and a
    // full quota threw out of restoreHighlights on every page load.
    try {
      localStorage.setItem(pageKey, JSON.stringify(arr));
    } catch (_) { /* quota or privacy mode, ignore */ }
  }

  // navigator.clipboard is undefined outside a secure context and writeText
  // rejects when the permission is denied, so funnel both into one rejection.
  function copyToClipboard(text) {
    if (!navigator.clipboard) {
      return Promise.reject(new Error('the clipboard API needs a secure context (https)'));
    }
    return navigator.clipboard.writeText(text);
  }

  function reportCopyFailure(what, error) {
    console.error('[highlights] could not copy ' + what + ' to the clipboard:', error);
    showToast(t('copy-failed', 'Could not copy to the clipboard'));
  }

  function addHighlight(entry) {
    var arr = loadHighlights();
    arr.push(entry);
    saveHighlights(arr);
  }

  function removeHighlight(id) {
    var arr = loadHighlights().filter(function(h) { return h.id !== id; });
    saveHighlights(arr);
  }

  // ========================================================================
  // Path serialization, encode a text node position relative to content
  // Format: "TAG:siblingIndex/#text:childIndex"
  // ========================================================================
  // Check if a node is an injected note element (should be invisible to paths)
  function isNoteNode(n) {
    return n.nodeType === 1 && n.classList && n.classList.contains('highlight-note');
  }

  function nodeToPath(node) {
    if (!content.contains(node)) return null;
    var parts = [];
    var current = node;
    while (current && current !== content) {
      var parent = current.parentNode;
      if (!parent) break;
      var children = parent.childNodes;
      var idx = 0;
      for (var i = 0; i < children.length; i++) {
        if (isNoteNode(children[i])) continue; // skip notes
        if (children[i] === current) break;
        idx++;
      }
      var tag = current.nodeType === 3 ? '#text' : current.tagName;
      parts.unshift(tag + ':' + idx);
      current = parent;
    }
    return parts.join('/');
  }

  function pathToNode(path) {
    if (!path) return null;
    var parts = path.split('/');
    var node = content;
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i].split(':');
      var targetIdx = parseInt(seg[1], 10);
      if (!node.childNodes) return null;
      var count = 0;
      var found = false;
      for (var j = 0; j < node.childNodes.length; j++) {
        if (isNoteNode(node.childNodes[j])) continue; // skip notes
        if (count === targetIdx) { node = node.childNodes[j]; found = true; break; }
        count++;
      }
      if (!found) return null;
    }
    return node;
  }

  // ========================================================================
  // Context extraction (20 chars before/after for validation)
  // ========================================================================
  function getContext(range) {
    var before = document.createRange();
    before.setStart(content, 0);
    before.setEnd(range.startContainer, range.startOffset);
    var after = document.createRange();
    after.setStart(range.endContainer, range.endOffset);
    after.setEnd(content, content.childNodes.length);
    return { before: wordsIn(before).slice(-20), after: wordsIn(after).slice(0, 20) };
  }

  // ========================================================================
  // Generate unique ID
  // ========================================================================
  function generateId() {
    var hex = Math.random().toString(16).substring(2, 6);
    return 'hl_' + Date.now() + '_' + hex;
  }

  // ========================================================================
  // Text nodes of the post that a range touches, in reading order. The reader's
  // own notes and the "#" links sit inside the post but are not part of it.
  // ========================================================================
  function isArticleText(node) {
    return content.contains(node) && !node.parentNode.closest('.highlight-note, .heading-anchor, script, style');
  }

  function textNodesIn(range) {
    var root = range.commonAncestorContainer;
    if (root.nodeType === 3) return isArticleText(root) ? [root] : [];

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var textNodes = [];
    while (walker.nextNode()) {
      var node = walker.currentNode;
      if (isArticleText(node) && range.intersectsNode(node)) textNodes.push(node);
    }
    return textNodes;
  }

  function wordsIn(range) {
    return textNodesIn(range).map(function(n) {
      return n.data.slice(n === range.startContainer ? range.startOffset : 0, n === range.endContainer ? range.endOffset : n.length);
    }).join('');
  }

  // ========================================================================
  // Wrap text range in <mark> elements
  // For cross-element selections, wrap each text node segment individually
  // ========================================================================
  function wrapRange(range, id) {
    // Simple case: selection within a single text node
    if (range.startContainer === range.endContainer && range.startContainer.nodeType === 3) {
      var mark = document.createElement('mark');
      mark.className = HL_CLASS;
      mark.setAttribute('data-highlight-id', id);
      range.surroundContents(mark);
      return [mark];
    }

    // Complex case: multi-node or element-boundary selection
    var marks = [];
    var textNodes = textNodesIn(range);

    for (var i = 0; i < textNodes.length; i++) {
      var tn = textNodes[i];
      var start = (tn === range.startContainer) ? range.startOffset : 0;
      var end = (tn === range.endContainer) ? range.endOffset : tn.textContent.length;
      if (start >= end) continue;

      // Skip whitespace-only segments
      var segment = tn.textContent.substring(start, end);
      if (!segment.trim()) continue;

      var subRange = document.createRange();
      subRange.setStart(tn, start);
      subRange.setEnd(tn, end);

      var mark = document.createElement('mark');
      mark.className = HL_CLASS;
      mark.setAttribute('data-highlight-id', id);
      subRange.surroundContents(mark);
      marks.push(mark);
    }

    return marks;
  }

  // ========================================================================
  // Remove highlight marks from DOM
  // ========================================================================
  function unwrapHighlight(id) {
    var marks = content.querySelectorAll('mark[data-highlight-id="' + id + '"]');
    marks.forEach(function(mark) {
      var parent = mark.parentNode;
      while (mark.firstChild) {
        parent.insertBefore(mark.firstChild, mark);
      }
      parent.removeChild(mark);
      parent.normalize();
    });
  }

  // ========================================================================
  // Restore highlights on page load
  // ========================================================================
  function rangeAtPath(h) {
    var start = pathToNode(h.anchorPath);
    var end = pathToNode(h.focusPath);
    if (!start || !end || start.nodeType !== 3 || end.nodeType !== 3) return null;
    if (h.anchorOffset < 0 || h.focusOffset < 0 || h.anchorOffset > start.length || h.focusOffset > end.length) return null;
    var range = document.createRange();
    range.setStart(start, h.anchorOffset);
    range.setEnd(end, h.focusOffset);
    return range;
  }

  // Older entries may hold a "#" or a note in the middle, so compare the two ends.
  function isSameQuote(a, b) {
    return a.slice(0, 20) === b.slice(0, 20) && a.slice(-20) === b.slice(-20);
  }

  // A stored position counts the marks around it, so it goes stale when another
  // highlight is removed or the post is edited. Words found twice are left alone.
  function rangeOfWords(h) {
    var all = document.createRange();
    all.selectNodeContents(content);
    var nodes = textNodesIn(all);
    var post = nodes.map(function(n) { return n.data; }).join('');
    var before = h.contextBefore || '';
    var at = -1;
    [before + h.text + (h.contextAfter || ''), before + h.text, h.text].forEach(function(words, i) {
      var found = post.indexOf(words);
      if (at < 0 && found >= 0 && found === post.lastIndexOf(words)) at = found + (i < 2 ? before.length : 0);
    });
    if (at < 0) return null;

    var range = document.createRange();
    var end = at + h.text.length;
    var from = 0;
    nodes.forEach(function(n) {
      var to = from + n.length;
      if (from <= at && at < to) range.setStart(n, at - from);
      if (from < end && end <= to) range.setEnd(n, end - from);
      from = to;
    });
    return range;
  }

  // An entry that finds no place stays stored: it may carry the reader's note.
  function restoreHighlights() {
    loadHighlights().forEach(function(h) {
      var range = rangeAtPath(h);
      if (!range || !isSameQuote(wordsIn(range), h.text) && !isSameQuote(range.toString().trim(), h.text)) range = rangeOfWords(h);
      if (!range) return;

      wrapRange(range, h.id).forEach(function(m) {
        if (h.note) m.classList.add('user-highlight--noted');
      });
    });
  }

  // ========================================================================
  // Find nearest heading (h2/h3/h4 with id) above the given node
  // ========================================================================
  function findNearestHeading(node) {
    var el = node.nodeType === 3 ? node.parentNode : node;
    while (el && el !== content) {
      // Check previous siblings
      var prev = el.previousElementSibling;
      while (prev) {
        if (/^H[234]$/i.test(prev.tagName) && prev.id) return prev.id;
        prev = prev.previousElementSibling;
      }
      el = el.parentNode;
    }
    // Fallback: find the last heading before the node in document order
    var headings = content.querySelectorAll('h2[id], h3[id], h4[id]');
    var nodeRect = (node.nodeType === 3 ? node.parentNode : node).getBoundingClientRect();
    var best = null;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].getBoundingClientRect().top <= nodeRect.top) {
        best = headings[i].id;
      }
    }
    return best;
  }

  // ========================================================================
  // Build share URLs
  // ========================================================================
  function buildShareUrl(text, headingId) {
    var base = window.location.origin + window.location.pathname;
    if (headingId) base += '#' + headingId;
    return base;
  }

  function buildTextFragmentUrl(text, headingId) {
    var base = window.location.origin + window.location.pathname;
    // Text Fragment API
    var encoded = encodeURIComponent(text.substring(0, 200));
    return base + '#:~:text=' + encoded;
  }

  function buildTwitterUrl(text, headingId) {
    var url = buildShareUrl(text, headingId);
    var quote = '"' + text.substring(0, 200) + '"';
    return 'https://x.com/intent/tweet?text=' + encodeURIComponent(quote) + '&url=' + encodeURIComponent(url);
  }

  function buildLinkedInUrl(text, headingId) {
    var url = buildShareUrl(text, headingId);
    var post = '\u201c' + text.substring(0, 500).trim() + '\u201d\n\n' + url;
    return 'https://www.linkedin.com/feed/?shareActive=true&text=' + encodeURIComponent(post);
  }

  // ========================================================================
  // Toolbar
  // ========================================================================
  var toolbar = null;

  function createToolbar() {
    if (toolbar) return toolbar;

    toolbar = document.createElement('div');
    toolbar.className = TOOLBAR_CLASS;
    toolbar.setAttribute('role', 'toolbar');
    toolbar.setAttribute('aria-label', t('text-actions', 'Text actions'));
    document.body.appendChild(toolbar);

    // Prevent toolbar clicks from clearing the selection
    toolbar.addEventListener('mousedown', function(e) {
      e.preventDefault();
      e.stopPropagation();
    });

    return toolbar;
  }

  function showToolbar(rect, buttons) {
    var tb = createToolbar();
    tb.innerHTML = '';

    buttons.forEach(function(btn, i) {
      if (btn.separator && i > 0) {
        var sep = document.createElement('span');
        sep.className = 'highlight-toolbar__sep';
        tb.appendChild(sep);
      }

      var el = document.createElement('button');
      el.className = 'highlight-toolbar__btn';
      el.type = 'button';
      el.title = btn.label;
      el.setAttribute('aria-label', btn.label);
      el.innerHTML = btn.icon;
      el.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        btn.action();
      });
      tb.appendChild(el);
    });

    // Position above the selection
    var scrollY = window.scrollY || document.documentElement.scrollTop;
    var scrollX = window.scrollX || document.documentElement.scrollLeft;
    var top = rect.top + scrollY - 48;
    var left = rect.left + scrollX + rect.width / 2;

    // Clamp to viewport
    var tbWidth = 180;
    if (left - tbWidth / 2 < 8) left = tbWidth / 2 + 8;
    if (left + tbWidth / 2 > window.innerWidth - 8) left = window.innerWidth - tbWidth / 2 - 8;
    if (top < scrollY + 8) top = rect.bottom + scrollY + 8;

    tb.style.top = top + 'px';
    tb.style.left = left + 'px';

    // Show with animation
    requestAnimationFrame(function() {
      tb.classList.add('visible');
    });
  }

  function hideToolbar() {
    if (toolbar) {
      toolbar.classList.remove('visible');
    }
    hideNotePopover();
  }

  // ========================================================================
  // SVG Icons (inline, minimal)
  // ========================================================================
  var ICON = {
    highlight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>',
    remove: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    twitter: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    linkedin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    note: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
  };

  // ========================================================================
  // Pull both ends in to text the reader can see and select, without the spaces
  // around it. A triple-click ends past the paragraph, even past a folded section.
  // ========================================================================
  function isReadable(node) {
    var el = node.parentNode;
    return getComputedStyle(el).webkitUserSelect !== 'none' && (!el.checkVisibility || el.checkVisibility());
  }

  function trimRange(range) {
    var parts = textNodesIn(range).filter(isReadable).map(function(n) {
      var from = n === range.startContainer ? range.startOffset : 0;
      return { node: n, from: from, text: n.data.slice(from, n === range.endContainer ? range.endOffset : n.length) };
    }).filter(function(p) { return p.text.trim(); });
    if (!parts.length) return null;

    var first = parts[0];
    var last = parts[parts.length - 1];
    var trimmed = document.createRange();
    trimmed.setStart(first.node, first.from + first.text.search(/\S/));
    trimmed.setEnd(last.node, last.from + last.text.trimEnd().length);
    return trimmed;
  }

  // ========================================================================
  // Highlight selected text
  // ========================================================================
  function highlightSelection(opts) {
    opts = opts || {};
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;

    var range = trimRange(sel.getRangeAt(0));
    if (!range) return null;

    var text = wordsIn(range);
    var id = generateId();
    var headingId = findNearestHeading(range.startContainer);

    // Collect path info before wrapping (wrapping changes the DOM)
    var anchorPath = nodeToPath(range.startContainer);
    var focusPath = nodeToPath(range.endContainer);
    var anchorOffset = range.startOffset;
    var focusOffset = range.endOffset;

    var ctx = getContext(range);

    var entry = {
      id: id,
      text: text,
      anchorPath: anchorPath,
      anchorOffset: anchorOffset,
      focusPath: focusPath,
      focusOffset: focusOffset,
      contextBefore: ctx.before,
      contextAfter: ctx.after,
      nearestHeadingId: headingId,
      createdAt: Date.now()
    };

    var markRect = range.getBoundingClientRect();
    wrapRange(range, id);
    addHighlight(entry);
    sel.removeAllRanges();

    if (!opts.silent) {
      hideToolbar();
      showToast(t('saved', 'Highlight saved'));
    }

    updateFooterActions();
    return { id: id, rect: markRect };
  }

  // Highlight + immediately open note popover
  function highlightAndNote() {
    var result = highlightSelection({ silent: true });
    if (!result) return;
    hideToolbar();
    showNotePopover(result.id, result.rect);
  }

  // ========================================================================
  // Remove a highlight by ID
  // ========================================================================
  function removeHighlightById(id) {
    unwrapHighlight(id);
    removeHighlight(id);
    // Remove associated note annotation
    if (noteElements[id]) {
      noteElements[id].remove();
      delete noteElements[id];
    }
    hideToolbar();
    updateFooterActions();
    showToast(t('removed', 'Highlight removed'));
  }

  // ========================================================================
  // Share / copy actions
  // ========================================================================
  function shareOnTwitter(text, headingId) {
    var url = buildTwitterUrl(text, headingId);
    window.open(url, '_blank', 'noopener,width=550,height=420');
    hideToolbar();
  }

  function shareOnLinkedIn(text, headingId) {
    var url = buildLinkedInUrl(text, headingId);
    window.open(url, '_blank', 'noopener,width=550,height=620');
    hideToolbar();
  }

  function copyQuote(text, headingId) {
    var url = buildTextFragmentUrl(text, headingId);
    var quote = '\u201c' + text.substring(0, 500) + '\u201d\n\n' + url;
    copyToClipboard(quote).then(function() {
      showToast(t('copied', 'Quote copied'));
    }, function(error) {
      reportCopyFailure('the quote', error);
    });
    hideToolbar();
  }

  // ========================================================================
  // Notes, inline margin annotations
  // ========================================================================

  function saveNote(id, noteText) {
    var arr = loadHighlights();
    var found = false;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].id === id) {
        arr[i].note = noteText || '';
        arr[i].noteUpdatedAt = noteText ? Date.now() : null;
        found = true;
        break;
      }
    }
    if (!found) return;
    saveHighlights(arr);

    // Toggle noted class on marks
    var marks = content.querySelectorAll('mark[data-highlight-id="' + id + '"]');
    marks.forEach(function(m) {
      if (noteText) {
        m.classList.add('user-highlight--noted');
      } else {
        m.classList.remove('user-highlight--noted');
      }
    });

    // Update or create the inline annotation
    var ts = noteText ? Date.now() : null;
    renderNoteAnnotation(id, noteText, ts);

    if (noteText) {
      showToast(t('note-saved', 'Note saved'));
    } else {
      showToast(t('note-removed', 'Note removed'));
    }
  }

  function getHighlightNote(id) {
    var arr = loadHighlights();
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].id === id) return arr[i].note || '';
    }
    return '';
  }

  // Activate/deactivate the highlight marks linked to a note
  var activeNoteId = null;

  function activateHighlight(id) {
    if (activeNoteId === id) return;
    deactivateHighlight();
    activeNoteId = id;
    var marks = content.querySelectorAll('mark[data-highlight-id="' + id + '"]');
    marks.forEach(function(m) { m.classList.add('user-highlight--active'); });
    var noteEl = noteElements[id];
    if (noteEl) noteEl.classList.add('highlight-note--active');
  }

  function deactivateHighlight() {
    if (!activeNoteId) return;
    var marks = content.querySelectorAll('mark[data-highlight-id="' + activeNoteId + '"]');
    marks.forEach(function(m) { m.classList.remove('user-highlight--active'); });
    var noteEl = noteElements[activeNoteId];
    if (noteEl) noteEl.classList.remove('highlight-note--active');
    activeNoteId = null;
  }

  // All rendered note elements, keyed by highlight id
  var noteElements = {};
  var NOTE_GAP = 16;
  var NOTE_MAX_WIDTH = 220;
  var NOTE_MIN_SPACE = 100; // minimum right-margin space for floating mode

  // Find the block ancestor of a mark element
  function findBlock(mark) {
    return mark.closest('p, li, blockquote, h2, h3, h4, h5, h6, div:not(.blog-post__content):not(.book-chapter__content):not(.talk-single__content):not(.reading-post)')
      || mark.parentNode;
  }

  var NOTE_STACK_GAP = 6; // vertical gap between stacked margin notes

  // Reposition all notes, stacking margin-mode notes so they don't overlap
  function repositionAllNotes() {
    var contentRect = content.getBoundingClientRect();
    var available = document.documentElement.clientWidth - contentRect.right - NOTE_GAP;
    var isMargin = available >= NOTE_MIN_SPACE;
    var noteWidth = Math.min(NOTE_MAX_WIDTH, available - 8);

    // Collect notes with their desired top position
    var entries = [];
    for (var id in noteElements) {
      if (!noteElements.hasOwnProperty(id)) continue;
      var note = noteElements[id];
      var firstMark = content.querySelector('mark[data-highlight-id="' + id + '"]');
      if (!firstMark) continue;

      if (!isMargin) {
        // Inline mode
        note.classList.remove('highlight-note--margin');
        note.style.top = '';
        note.style.width = '';
        continue;
      }

      note.classList.add('highlight-note--margin');
      note.style.width = noteWidth + 'px';

      var block = findBlock(firstMark);
      entries.push({ note: note, desiredTop: block.offsetTop });
    }

    if (!isMargin || entries.length === 0) return;

    // Sort by desired position (top of their anchor block)
    entries.sort(function(a, b) { return a.desiredTop - b.desiredTop; });

    // Place notes sequentially, pushing down if they would overlap
    var nextFreeTop = 0;
    for (var i = 0; i < entries.length; i++) {
      var top = Math.max(entries[i].desiredTop, nextFreeTop);
      entries[i].note.style.top = top + 'px';
      // After placing, measure actual height to compute next free slot
      nextFreeTop = top + entries[i].note.offsetHeight + NOTE_STACK_GAP;
    }
  }

  // Position a single note (called on initial render)
  function positionNote(note) {
    repositionAllNotes();
  }

  function formatNoteDate(ts) {
    if (!ts) return '';
    return new Date(ts).toLocaleString(document.documentElement.lang, { dateStyle: 'medium', timeStyle: 'short' });
  }

  // Render (or remove) the annotation for a highlight
  function renderNoteAnnotation(id, noteText, timestamp) {
    var existing = noteElements[id];

    if (!noteText) {
      if (existing) { existing.remove(); delete noteElements[id]; }
      return;
    }

    var firstMark = content.querySelector('mark[data-highlight-id="' + id + '"]');
    if (!firstMark) return;

    if (existing) {
      var textEl = existing.querySelector('.highlight-note__text');
      if (textEl) textEl.textContent = noteText;
      var dateEl = existing.querySelector('.highlight-note__date');
      if (dateEl && timestamp) dateEl.textContent = formatNoteDate(timestamp);
      return;
    }

    var block = findBlock(firstMark);

    // Create the annotation element
    var note = document.createElement('aside');
    note.className = 'highlight-note';
    note.setAttribute('data-note-for', id);

    var body = document.createElement('div');
    body.className = 'highlight-note__body';

    var noteText_ = document.createElement('span');
    noteText_.className = 'highlight-note__text';
    noteText_.textContent = noteText;
    body.appendChild(noteText_);

    if (timestamp) {
      var dateSpan = document.createElement('time');
      dateSpan.className = 'highlight-note__date';
      dateSpan.textContent = formatNoteDate(timestamp);
      body.appendChild(dateSpan);
    }

    note.appendChild(body);

    var editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'highlight-note__edit';
    editBtn.setAttribute('aria-label', t('edit-note', 'Edit note'));
    editBtn.innerHTML = ICON.note;
    note.appendChild(editBtn);

    note.addEventListener('click', function(e) {
      e.stopPropagation();
      activateHighlight(id);
      openNoteEditor(id, note);
    });

    note.addEventListener('mouseenter', function() {
      activateHighlight(id);
    });

    note.addEventListener('mouseleave', function() {
      // Only deactivate if not editing (textarea open)
      if (!note.querySelector('textarea')) {
        deactivateHighlight();
      }
    });

    note.addEventListener('mousedown', function(e) {
      e.stopPropagation();
    });

    // Insert into DOM after the paragraph (not document.body)
    block.parentNode.insertBefore(note, block.nextSibling);
    noteElements[id] = note;
    positionNote(note);
  }

  // Open inline editor replacing the annotation text
  function openNoteEditor(id, noteEl) {
    // Prevent double-opening
    if (noteEl.querySelector('textarea')) return;

    var bodyEl = noteEl.querySelector('.highlight-note__body');
    var textEl = noteEl.querySelector('.highlight-note__text');
    var editBtn = noteEl.querySelector('.highlight-note__edit');
    var currentText = textEl ? textEl.textContent : '';

    if (bodyEl) bodyEl.style.display = 'none';
    if (editBtn) editBtn.style.display = 'none';

    var form = document.createElement('div');
    form.className = 'highlight-note__editor';

    var textarea = document.createElement('textarea');
    textarea.className = 'highlight-note__textarea';
    textarea.placeholder = t('note-placeholder', 'Write a note...');
    textarea.maxLength = 500;
    textarea.value = currentText;
    form.appendChild(textarea);

    var actions = document.createElement('div');
    actions.className = 'highlight-note__actions';

    var saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'highlight-note__save';
    saveBtn.textContent = t('note-save', 'Save');
    actions.appendChild(saveBtn);

    var cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'highlight-note__cancel';
    cancelBtn.textContent = t('note-cancel', 'Cancel');
    actions.appendChild(cancelBtn);

    form.appendChild(actions);
    noteEl.appendChild(form);

    textarea.focus();
    // Move cursor to end
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);

    function doSave() {
      var text = textarea.value.trim();
      form.remove();
      if (bodyEl) bodyEl.style.display = '';
      if (editBtn) editBtn.style.display = '';
      deactivateHighlight();
      saveNote(id, text);
      hideToolbar();
    }

    function doCancel() {
      form.remove();
      if (bodyEl) bodyEl.style.display = '';
      if (editBtn) editBtn.style.display = '';
      deactivateHighlight();
    }

    saveBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      doSave();
    });

    cancelBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      doCancel();
    });

    textarea.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        doCancel();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        doSave();
      }
    });
  }

  // Show the popover for first-time note creation (before any text exists)
  var notePopover = null;

  function createNotePopover() {
    if (notePopover) return notePopover;
    notePopover = document.createElement('div');
    notePopover.className = 'highlight-note-popover';
    document.body.appendChild(notePopover);
    return notePopover;
  }

  function showNotePopover(id, rect) {
    var pop = createNotePopover();
    pop.innerHTML = '';

    var textarea = document.createElement('textarea');
    textarea.className = 'highlight-note-popover__textarea';
    textarea.placeholder = t('note-placeholder', 'Write a note...');
    textarea.maxLength = 500;
    pop.appendChild(textarea);

    var actions = document.createElement('div');
    actions.className = 'highlight-note-popover__actions';

    var saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'highlight-note-popover__save';
    saveBtn.textContent = t('note-save', 'Save');

    function doSave() {
      var text = textarea.value.trim();
      if (text) saveNote(id, text);
      hideNotePopover();
      hideToolbar();
    }

    saveBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      doSave();
    });

    actions.appendChild(saveBtn);
    pop.appendChild(actions);

    // Position below the highlight
    var scrollY = window.scrollY || document.documentElement.scrollTop;
    var scrollX = window.scrollX || document.documentElement.scrollLeft;
    var top = rect.bottom + scrollY + 8;
    var left = rect.left + scrollX + rect.width / 2;

    var popWidth = 280;
    if (left - popWidth / 2 < 8) left = popWidth / 2 + 8;
    if (left + popWidth / 2 > window.innerWidth - 8) left = window.innerWidth - popWidth / 2 - 8;

    pop.style.top = top + 'px';
    pop.style.left = left + 'px';

    pop.inert = false;
    requestAnimationFrame(function() {
      pop.classList.add('visible');
      textarea.focus();
    });

    textarea.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        hideNotePopover();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        doSave();
      }
    });

    pop.addEventListener('mousedown', function(e) {
      e.stopPropagation();
    });
  }

  function hideNotePopover() {
    if (notePopover) {
      notePopover.classList.remove('visible');
      notePopover.inert = true;
    }
  }

  // Restore all note annotations on page load
  function restoreNoteAnnotations() {
    var highlights = loadHighlights();
    highlights.forEach(function(h) {
      if (h.note) {
        renderNoteAnnotation(h.id, h.note, h.noteUpdatedAt || h.createdAt);
      }
    });
  }

  // ========================================================================
  // Show toolbar for new selection
  // ========================================================================
  function showSelectionToolbar(sel) {
    var range = trimRange(sel.getRangeAt(0));
    if (!range) return;

    var text = wordsIn(range);
    var rect = range.getBoundingClientRect();
    var headingId = findNearestHeading(range.startContainer);

    showToolbar(rect, [
      {
        label: t('save', 'Highlight'),
        icon: ICON.highlight,
        action: highlightSelection
      },
      {
        label: t('add-note', 'Add note'),
        icon: ICON.note,
        action: highlightAndNote
      },
      {
        label: t('share-x', 'Share on X'),
        icon: ICON.twitter,
        action: function() { shareOnTwitter(text, headingId); },
        separator: true
      },
      {
        label: t('share-linkedin', 'Share on LinkedIn'),
        icon: ICON.linkedin,
        action: function() { shareOnLinkedIn(text, headingId); }
      },
      {
        label: t('copy-quote', 'Copy quote'),
        icon: ICON.copy,
        action: function() { copyQuote(text, headingId); }
      }
    ]);
  }

  // ========================================================================
  // Show toolbar for existing highlight (clicked)
  // ========================================================================
  function showHighlightToolbar(markEl) {
    var id = markEl.getAttribute('data-highlight-id');
    var text = '';

    // Collect text from all marks with this ID
    var marks = content.querySelectorAll('mark[data-highlight-id="' + id + '"]');
    marks.forEach(function(m) { text += m.textContent; });
    text = text.trim();

    var headingId = findNearestHeading(markEl);
    var rect = markEl.getBoundingClientRect();
    var existingNote = getHighlightNote(id);
    var noteLabel = existingNote
      ? t('edit-note', 'Edit note')
      : t('add-note', 'Add note');

    showToolbar(rect, [
      {
        label: t('remove', 'Remove highlight'),
        icon: ICON.remove,
        action: function() { removeHighlightById(id); }
      },
      {
        label: noteLabel,
        icon: ICON.note,
        action: function() {
          if (existingNote) {
            // Edit existing: open inline editor on the annotation
            var noteEl = noteElements[id]
              || content.querySelector('.highlight-note[data-note-for="' + id + '"]');
            if (noteEl) {
              openNoteEditor(id, noteEl);
              hideToolbar();
            }
          } else {
            // New note: show popover
            showNotePopover(id, rect);
          }
        }
      },
      {
        label: t('share-x', 'Share on X'),
        icon: ICON.twitter,
        action: function() { shareOnTwitter(text, headingId); },
        separator: true
      },
      {
        label: t('share-linkedin', 'Share on LinkedIn'),
        icon: ICON.linkedin,
        action: function() { shareOnLinkedIn(text, headingId); }
      },
      {
        label: t('copy-quote', 'Copy quote'),
        icon: ICON.copy,
        action: function() { copyQuote(text, headingId); }
      }
    ]);
  }

  // ========================================================================
  // Event: mouseup, show toolbar if text of the post is selected
  // ========================================================================
  document.addEventListener('mouseup', function(e) {
    // Ignore if clicking toolbar
    if (toolbar && toolbar.contains(e.target)) return;

    // Small delay to let selection finalize
    setTimeout(function() {
      var sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) return;

      var range = sel.getRangeAt(0);
      if (!content.contains(range.startContainer)) return;

      showSelectionToolbar(sel);
    }, 10);
  });

  // ========================================================================
  // Mobile note toggle, show/hide note below the tapped highlight
  // ========================================================================
  var MOBILE_BP = 1024;
  var visibleMobileNote = null;

  function isMobile() {
    return window.innerWidth <= MOBILE_BP;
  }

  function hideMobileNote() {
    if (visibleMobileNote) {
      visibleMobileNote.classList.remove('highlight-note--visible');
      visibleMobileNote.style.top = '';
      visibleMobileNote.style.left = '';
      visibleMobileNote = null;
    }
  }

  function showMobileNote(id, mark) {
    var noteEl = noteElements[id]
      || content.querySelector('.highlight-note[data-note-for="' + id + '"]');
    if (!noteEl) return false;

    // If same note is visible, toggle off
    if (visibleMobileNote === noteEl) {
      hideMobileNote();
      return true;
    }

    hideMobileNote();

    // Position below the tapped highlighted text
    var markRect = mark.getBoundingClientRect();
    var contentRect = content.getBoundingClientRect();

    noteEl.style.top = (markRect.bottom - contentRect.top + 6) + 'px';

    // Center horizontally on the mark, clamped within the content area
    var markCenter = markRect.left + markRect.width / 2 - contentRect.left;
    var noteWidth = Math.min(window.innerWidth - 32, 320); // matches CSS calc(100vw - 2rem) / max-width
    var left = markCenter - noteWidth / 2;
    left = Math.max(0, Math.min(left, contentRect.width - noteWidth));
    noteEl.style.left = left + 'px';

    noteEl.classList.add('highlight-note--visible');
    visibleMobileNote = noteEl;
    activateHighlight(id);
    return true;
  }

  // ========================================================================
  // Event: click on existing highlight mark
  // ========================================================================
  content.addEventListener('click', function(e) {
    var mark = e.target.closest('mark.' + HL_CLASS);
    if (!mark) return;

    // Only show highlight toolbar if no text is being selected
    var sel = window.getSelection();
    if (sel && !sel.isCollapsed) return;

    e.preventDefault();

    var id = mark.getAttribute('data-highlight-id');

    // On mobile, if highlight has a note, show it floating below
    if (isMobile() && mark.classList.contains('user-highlight--noted') && id) {
      if (showMobileNote(id, mark)) return;
    }

    showHighlightToolbar(mark);
  });

  // ========================================================================
  // Event: hover on highlighted text, activate its note (if any)
  // ========================================================================
  var hoveredMarkId = null;

  content.addEventListener('mouseover', function(e) {
    var mark = e.target.closest('mark.' + HL_CLASS + '.user-highlight--noted');
    if (mark) {
      var id = mark.getAttribute('data-highlight-id');
      if (id && id !== hoveredMarkId) {
        hoveredMarkId = id;
        activateHighlight(id);
      }
      return;
    }
    // Mouse moved to a non-mark element inside content
    if (hoveredMarkId) {
      // Check if a note editor is open for this highlight
      var noteEl = noteElements[hoveredMarkId];
      if (noteEl && noteEl.querySelector('textarea')) return;
      hoveredMarkId = null;
      deactivateHighlight();
    }
  });

  content.addEventListener('mouseleave', function() {
    if (hoveredMarkId) {
      var noteEl = noteElements[hoveredMarkId];
      if (noteEl && noteEl.querySelector('textarea')) return;
      hoveredMarkId = null;
      deactivateHighlight();
    }
  });

  // ========================================================================
  // Event: click elsewhere, hide toolbar
  // ========================================================================
  document.addEventListener('mousedown', function(e) {
    if (toolbar && toolbar.contains(e.target)) return;
    if (notePopover && notePopover.contains(e.target)) return;
    if (e.target.closest('mark.' + HL_CLASS)) return;
    if (e.target.closest('.highlight-note')) return;
    hideToolbar();
    hideNotePopover();
    hideMobileNote();
    deactivateHighlight();
  });

  // ========================================================================
  // Keyboard shortcuts: m = toggle highlight, n = highlight + note
  // ========================================================================
  document.addEventListener('keydown', function(e) {
    if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key !== 'm' && e.key !== 'n') return;

    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;

    var range = sel.getRangeAt(0);
    if (!content.contains(range.startContainer)) return;

    e.preventDefault();

    if (e.key === 'n') {
      highlightAndNote();
      return;
    }

    // m: toggle highlight
    var mark = range.startContainer.parentNode;
    if (mark && mark.classList && mark.classList.contains(HL_CLASS)) {
      var id = mark.getAttribute('data-highlight-id');
      removeHighlightById(id);
      sel.removeAllRanges();
    } else {
      highlightSelection();
    }
  });

  // ========================================================================
  // Footer actions, only visible when highlights exist
  // ========================================================================
  var exportBtn = null;
  var clearBtn = null;

  function createFooterActions() {
    var slot = document.getElementById('highlight-clear-slot');
    if (!slot) return;

    // Export button
    exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'highlight-export';
    exportBtn.innerHTML = ICON.copy + ' <span>' + t('export', 'Copy all notes') + '</span>';
    exportBtn.style.display = 'none';
    exportBtn.addEventListener('click', function(e) {
      e.preventDefault();
      exportHighlights();
    });
    slot.appendChild(exportBtn);

    // Clear button
    clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'highlight-clear-all';
    clearBtn.innerHTML = ICON.remove + ' <span>' + t('clear-all', 'Clear all highlights') + '</span>';
    clearBtn.style.display = 'none';
    clearBtn.addEventListener('click', function(e) {
      e.preventDefault();
      if (!confirm(t('clear-confirm', 'Remove all highlights and notes from this page?'))) return;
      clearAllHighlights();
    });
    slot.appendChild(clearBtn);
  }

  function formatDate(ts) {
    var d = new Date(ts);
    var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }

  function getHeadingText(headingId) {
    if (!headingId) return '';
    var el = document.getElementById(headingId);
    return el ? el.textContent.trim() : '';
  }

  function exportHighlights() {
    var highlights = loadHighlights();
    if (!highlights.length) return;

    var title = document.title;
    var url = window.location.href;
    var noteCount = highlights.filter(function(h) { return h.note; }).length;
    var lines = ['# ' + title, '', '*Source: [' + title + '](' + url + ')*'];

    // Summary
    var summary = highlights.length + ' highlight' + (highlights.length > 1 ? 's' : '');
    if (noteCount) {
      summary += ' \u00b7 ' + noteCount + ' note' + (noteCount > 1 ? 's' : '');
    }
    lines.push('*' + summary + '*', '');

    // Group by section
    var currentSection = null;
    highlights.forEach(function(h) {
      var section = getHeadingText(h.nearestHeadingId);

      if (section && section !== currentSection) {
        currentSection = section;
        lines.push('### ' + section, '');
      }

      var quoted = h.text.split('\n').map(function(l) { return '> ' + l; }).join('\n');
      lines.push(quoted);

      if (h.note) {
        lines.push('>');
        lines.push('> **Note:** ' + h.note);
      }

      // Metadata line
      var meta = [];
      if (h.createdAt) meta.push(formatDate(h.createdAt));
      if (meta.length) {
        lines.push('>');
        lines.push('> *' + meta.join(' \u00b7 ') + '*');
      }

      lines.push('');
    });

    lines.push('---');

    var text = lines.join('\n').trimEnd();
    copyToClipboard(text).then(function() {
      showToast(t('export-done', 'Notes copied to clipboard'));
    }, function(error) {
      reportCopyFailure('the notes', error);
    });
  }

  function clearAllHighlights() {
    // Remove all note elements
    for (var id in noteElements) {
      if (noteElements.hasOwnProperty(id)) {
        noteElements[id].remove();
      }
    }
    noteElements = {};

    // Unwrap all marks
    var marks = content.querySelectorAll('mark.' + HL_CLASS);
    marks.forEach(function(mark) {
      var parent = mark.parentNode;
      while (mark.firstChild) {
        parent.insertBefore(mark.firstChild, mark);
      }
      parent.removeChild(mark);
      parent.normalize();
    });

    // Clear storage
    saveHighlights([]);
    hideToolbar();
    hideNotePopover();
    deactivateHighlight();
    updateFooterActions();
    showToast(t('clear-done', 'All highlights cleared'));
  }

  function updateFooterActions() {
    var count = loadHighlights().length;
    var visible = count > 0;
    if (exportBtn) exportBtn.style.display = visible ? '' : 'none';
    if (clearBtn) clearBtn.style.display = visible ? '' : 'none';
  }

  // ========================================================================
  // Reposition margin notes on resize
  // ========================================================================
  var resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(repositionAllNotes, 100);
  });

  // ========================================================================
  // Restore on load
  // ========================================================================
  restoreHighlights();
  restoreNoteAnnotations();
  createFooterActions();
  updateFooterActions();
})();
