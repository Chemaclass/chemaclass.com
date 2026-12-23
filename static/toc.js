// Table of Contents behaviour.
//
// The list itself is rendered at build time by templates/partials/toc.html, so it
// is on screen with the first paint. This file only adds what needs a browser:
// scroll spy, keyboard navigation, and
// the copy-link anchors on the headings.
(function() {
  'use strict';

  const CONFIG = {
    contentSelector: '.blog-post__content, .book-chapter__content, .post-title ~ div, .reading-post .post-title ~ div',
    tocContainer: '#toc-container',
    headingSelectors: 'h2, h3, h4',
    activeClass: 'active',
    offset: 200
  };

  const copyLinkLabel = document.body.dataset.copyLinkLabel || 'Copy link';
  const copyLinkFailedLabel = document.body.dataset.copyLinkFailedLabel || 'Could not copy the link';
  const sectionLinkLabel = document.body.dataset.sectionLinkLabel || 'Link to this section';
  const compactMediaQuery = window.matchMedia('(max-width: 1024px)');
  let tocContainerRef = null;

  // The clicked entry stays lit until the page stops moving. Its heading may never
  // reach the line the scroll spy watches: the last sections run out of page, and
  // a heading right below it can cross the line too.
  let clickedLink = null;
  let settleTimer = null;

  function holdClickedLink() {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => { clickedLink = null; }, 150);
  }

  function linkTarget(link) {
    return document.getElementById(decodeURIComponent(link.getAttribute('href').slice(1)));
  }

  // One listener on the list instead of one per link: the markup arrives from the
  // server, so there is nothing to bind at creation time.
  function bindMobileToggle() {
    const btn = tocContainerRef.querySelector('.toc-mobile-toggle');
    if (!btn) return;

    btn.addEventListener('click', function () {
      const open = tocContainerRef.dataset.tocOpen === 'true';
      tocContainerRef.dataset.tocOpen = open ? 'false' : 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });

    // Following a link is the point of opening it, so close it again.
    const list = tocContainerRef.querySelector('.toc-list');
    if (list) {
      list.addEventListener('click', function (e) {
        if (!e.target.closest('.toc-link')) return;
        tocContainerRef.dataset.tocOpen = 'false';
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  }

  function bindTOCLinks() {
    const list = tocContainerRef.querySelector('.toc-list');
    if (!list) return;

    list.addEventListener('click', (e) => {
      const link = e.target.closest('.toc-link');
      if (!link) return;
      const target = linkTarget(link);
      if (!target) return;
      e.preventDefault();
      // scroll-padding-top and scroll-behavior in _global.scss own the offset and
      // the motion, so a click lands where a plain #link does.
      target.scrollIntoView();
      history.pushState(null, null, link.getAttribute('href'));
      if (compactMediaQuery.matches) return;
      clickedLink = link;
      holdClickedLink();
      updateActiveSection();
    });
  }

  // navigator.clipboard is undefined outside a secure context and writeText
  // rejects when the permission is denied, so funnel both into one rejection and
  // let the caller decide what the reader sees.
  function copyToClipboard(text) {
    if (!navigator.clipboard) {
      return Promise.reject(new Error('the clipboard API needs a secure context (https)'));
    }
    return navigator.clipboard.writeText(text);
  }

  // "#" affordance that copies a link straight to a section. Zola gives every
  // content heading an id, so these just hang off what is already there.
  //
  // This writes into the same subtree highlights.js serialises. Its stored paths
  // are child indexes (nodeToPath in highlights.js), so injecting here is only
  // safe because the anchor is *appended*: it lands after every existing child,
  // and no other node's index moves. If this ever inserts anywhere but the end,
  // add a skip for .heading-anchor to isNoteNode in highlights.js, or every saved
  // highlight in a heading stops resolving.
  function addHeadingAnchors() {
    const content = document.querySelector(CONFIG.contentSelector);
    if (!content) return;

    content.querySelectorAll(CONFIG.headingSelectors).forEach((heading) => {
      if (!heading.id || heading.closest('.related-content')) return;

      // Zola renders these anchors into the HTML (templates/anchor-link.html).
      // One is still created here for headings that come from a template rather
      // than from markdown, and the copy behaviour is attached either way. The
      // bound flag is what keeps a second call from stacking handlers.
      let anchor = heading.querySelector('.heading-anchor');
      if (!anchor) {
        anchor = document.createElement('a');
        anchor.href = `#${heading.id}`;
        anchor.className = 'heading-anchor';
        anchor.textContent = '#';
        anchor.title = copyLinkLabel;
        anchor.setAttribute('aria-label', sectionLinkLabel);
        heading.appendChild(anchor);
      }
      if (anchor.dataset.copyBound) return;
      anchor.dataset.copyBound = '1';

      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const url = window.location.href.split('#')[0] + `#${heading.id}`;
        // Only claim success once the write resolves. Ticking straight after the
        // call showed a tick even when the copy was refused, and the reader went
        // on to paste whatever was in the clipboard before.
        copyToClipboard(url).then(
          () => {
            anchor.textContent = '✓';
            setTimeout(() => { anchor.textContent = '#'; }, 1000);
          },
          (error) => {
            console.error('[toc] could not copy the link to this section:', error);
            anchor.textContent = '✕';
            anchor.title = copyLinkFailedLabel;
            setTimeout(() => {
              anchor.textContent = '#';
              anchor.title = copyLinkLabel;
            }, 1500);
          }
        );
      });
    });
  }

  // Light the entry whose section the reader is in
  function updateActiveSection() {
    const tocLinks = tocContainerRef.querySelectorAll('.toc-link');

    let activeLink = clickedLink;
    if (!activeLink && !compactMediaQuery.matches) {
      tocLinks.forEach((link) => {
        const target = linkTarget(link);
        if (target && target.getBoundingClientRect().top <= CONFIG.offset) activeLink = link;
      });
    }

    tocLinks.forEach((link) => {
      link.classList.toggle(CONFIG.activeClass, link === activeLink);
      if (link === activeLink) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    const activeTarget = activeLink && linkTarget(activeLink);
    document.querySelector(CONFIG.contentSelector)?.querySelectorAll(CONFIG.headingSelectors)
      .forEach((heading) => heading.classList.toggle(CONFIG.activeClass, heading === activeTarget));

    if (!activeLink) return;

    // Keep the lit entry in view (instant, a smooth scroll here fights the page's own)
    const linkRect = activeLink.getBoundingClientRect();
    const containerRect = tocContainerRef.getBoundingClientRect();
    if (linkRect.top < containerRect.top || linkRect.bottom > containerRect.bottom) {
      tocContainerRef.scrollTop = activeLink.offsetTop - (containerRect.height / 2) + (linkRect.height / 2);
    }
  }

  // Reset TOC scroll position when at page top
  function updateTOCPosition() {
    if (!tocContainerRef) return;
    if (window.scrollY === 0) {
      tocContainerRef.scrollTop = 0;
    }
  }

  // Keyboard navigation for TOC
  function handleKeydown(e) {
    const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
    const currentIndex = tocLinks.indexOf(document.activeElement);

    if (currentIndex === -1) return;

    let nextIndex = currentIndex;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        nextIndex = Math.min(currentIndex + 1, tocLinks.length - 1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        nextIndex = Math.max(currentIndex - 1, 0);
        break;
      case 'Home':
        e.preventDefault();
        nextIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        nextIndex = tocLinks.length - 1;
        break;
      default:
        return;
    }

    tocLinks[nextIndex].focus();
  }

  function initTOC() {
    // The heading anchors are worth having even on a page with no TOC panel.
    addHeadingAnchors();

    tocContainerRef = document.querySelector(CONFIG.tocContainer);

    // Too few headings to be worth a panel: the template rendered none.
    if (!tocContainerRef) return;

    // Both layouts are bound at once: a tablet turned on its side switches between them.
    // The toggle binds first: a tap must close the list before the jump is measured,
    // or the page lands past the heading by the height of the list.
    bindMobileToggle();
    bindTOCLinks();

    const tocTitle = tocContainerRef.querySelector('.toc-title');
    if (tocTitle) {
      tocTitle.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0 });
        history.pushState(null, null, window.location.pathname);
      });
    }

    // Add keyboard navigation
    tocContainerRef.addEventListener('keydown', handleKeydown);

    // Show scrollbar when scrolling TOC
    let scrollTimeout;
    tocContainerRef.addEventListener('scroll', () => {
      tocContainerRef.classList.add('scrolling');
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        tocContainerRef.classList.remove('scrolling');
      }, 1000);
    }, { passive: true });

    // Scroll handler with throttling
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (compactMediaQuery.matches) return;
      if (clickedLink) holdClickedLink();
      if (!ticking) {
        requestAnimationFrame(() => {
          updateActiveSection();
          updateTOCPosition();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // A reader who scrolls on has left the clicked section.
    ['wheel', 'touchmove', 'keydown'].forEach((type) => {
      window.addEventListener(type, () => { clickedLink = null; }, { passive: true });
    });

    compactMediaQuery.addEventListener('change', updateActiveSection);

    // Initial updates
    updateActiveSection();
    updateTOCPosition();
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTOC);
  } else {
    initTOC();
  }
})();
