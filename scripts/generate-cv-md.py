#!/usr/bin/env python3
"""
Write a markdown copy of the CV: /cv.md and /es/cv.md.

The CV text lives in templates/cv.html and data/i18n/cv.toml, not in a markdown
body, so generate-md-pages.py has nothing to copy. This step reads the page Zola
built instead, which keeps the HTML and the markdown saying the same thing.

Runs after `zola build`. Fails the build when the page loses the structure it
reads, so a template change cannot ship an empty file.
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from typing import List, Optional, Union

from _common import BASE_URL, PUBLIC_DIR

VOID_TAGS = {'img', 'br', 'hr', 'meta', 'link', 'input', 'source'}
CLOSES_P = {
    'p', 'ul', 'ol', 'li', 'div', 'section', 'header', 'footer', 'blockquote',
    'dl', 'h1', 'h2', 'h3', 'h4',
}
SKIPPED_TAGS = {'svg', 'button', 'img', 'script', 'style'}
# The page carries a second, shorter wording for the printed PDF.
SKIPPED_CLASSES = {'cv-print-only', 'cv-stats'}
MIN_ROWS = 10


class Node:
    def __init__(self, tag: str, attrs: dict, parent: Optional['Node']) -> None:
        self.tag = tag
        self.attrs = attrs
        self.parent = parent
        self.children: List[Union['Node', str]] = []
        self.classes = set((attrs.get('class') or '').split())

    def elements(self) -> List['Node']:
        return [c for c in self.children if isinstance(c, Node)]

    def find(self, tag: str) -> Optional['Node']:
        for child in self.elements():
            if child.tag == tag:
                return child
            found = child.find(tag)
            if found:
                return found
        return None

    def child_with_class(self, name: str) -> Optional['Node']:
        return next((c for c in self.elements() if name in c.classes), None)


class TreeBuilder(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.root = Node('root', {}, None)
        self.current = self.root

    def handle_starttag(self, tag, attrs):
        # The closing tag of these is optional, and the minifier drops it.
        if self.current.tag == 'p' and tag in CLOSES_P and self.current.parent:
            self.current = self.current.parent
        if tag == 'li' and self.current.tag == 'li' and self.current.parent:
            self.current = self.current.parent
        node = Node(tag, dict(attrs), self.current)
        self.current.children.append(node)
        if tag not in VOID_TAGS:
            self.current = node

    def handle_startendtag(self, tag, attrs):
        self.current.children.append(Node(tag, dict(attrs), self.current))

    def handle_endtag(self, tag):
        node = self.current
        while node.parent and node.tag != tag:
            node = node.parent
        if node.parent:
            self.current = node.parent

    def handle_data(self, data):
        self.current.children.append(data)


def skipped(node: Node) -> bool:
    return node.tag in SKIPPED_TAGS or bool(node.classes & SKIPPED_CLASSES)


def absolute(href: str) -> str:
    return f'{BASE_URL}{href}' if href.startswith('/') else href


def inline(node: Node) -> str:
    return re.sub(r'\s+', ' ', _inline(node)).strip()


def _inline(node: Node) -> str:
    parts = []
    for child in node.children:
        if isinstance(child, str):
            parts.append(child)
            continue
        if child.tag == 'br':
            parts.append(' ')
            continue
        if skipped(child):
            continue
        text = inline(child)
        if not text:
            continue
        if child.tag == 'a' and child.attrs.get('href'):
            text = f'[{text}]({absolute(child.attrs["href"])})'
        elif child.tag == 'strong':
            text = f'**{text}**'
        elif child.classes & {'cv-row__role-dates', 'cv-rec__date', 'cv-row__badge'}:
            text = f'({text})'
        parts.append(text)
    return ''.join(parts)


def render_row(row: Node, out: List[str]) -> bool:
    title = row.find('h3')
    aside = row.child_with_class('cv-row__aside')
    main = row.child_with_class('cv-row__main')
    if not title or not main:
        return False

    if 'cv-skills__group' in row.classes:
        skills = ', '.join(inline(li) for li in main.elements())
        out.append(f'- **{inline(title)}:** {skills}')
        return True

    heading = inline(title)
    role_dates = main.child_with_class('cv-row__role-dates')
    if role_dates:
        heading += f' ({inline(role_dates)})'
    out.append(f'### {heading}')

    if aside:
        meta = [inline(c) for c in aside.elements() if c is not title and not skipped(c)]
        meta = [m for m in meta if m]
        if meta:
            out.append(' · '.join(meta))

    for child in main.elements():
        if child is not title and child is not role_dates:
            render(child, out)
    return True


def render(node: Node, out: List[str]) -> None:
    if skipped(node):
        return
    if 'cv-row' in node.classes and render_row(node, out):
        return

    tag = node.tag
    if tag in ('h1', 'h2', 'h3', 'h4'):
        out.append(f'{"#" * int(tag[1])} {inline(node)}')
    elif tag in ('p', 'a', 'footer'):
        text = inline(node)
        if tag == 'a':
            text = f'[{text}]({absolute(node.attrs.get("href", ""))})'
        if text:
            out.append(text)
    elif tag == 'blockquote':
        quoted: List[str] = []
        for child in node.elements():
            render(child, quoted)
        out.append('\n>\n'.join(f'> {line}' for line in quoted))
    elif tag in ('ul', 'ol'):
        items = node.elements()
        if any('cv-row' in li.classes for li in items):
            for li in items:
                render(li, out)
        elif 'cv-inline-list' in node.classes:
            out.append(', '.join(inline(li) for li in items if not skipped(li)))
        else:
            lines = [f'- {inline(li)}' for li in items if not skipped(li)]
            out.append('\n'.join(lines))
    elif any(isinstance(c, str) and c.strip() for c in node.children):
        out.append(inline(node))
    else:
        for child in node.elements():
            render(child, out)


def join_blocks(blocks: List[str]) -> str:
    """Blank line between blocks, except between neighbouring list items."""
    text = ''
    for i, block in enumerate(blocks):
        if i:
            both_lists = block.startswith('- ') and blocks[i - 1].startswith('- ')
            text += '\n' if both_lists else '\n\n'
        text += block
    return text + '\n'


def cv_markdown(html_path: Path, page_url: str) -> str:
    builder = TreeBuilder()
    builder.feed(html_path.read_text(encoding='utf-8'))
    article = next(
        (n for n in walk(builder.root) if n.tag == 'article' and 'cv-page' in n.classes),
        None,
    )
    if not article:
        sys.exit(f'{html_path}: no <article class="cv-page"> to read the CV from')

    rows = sum(1 for n in walk(article) if 'cv-row' in n.classes and not skipped(n))
    if rows < MIN_ROWS:
        sys.exit(f'{html_path}: {rows} CV rows found, expected at least {MIN_ROWS}')

    blocks: List[str] = []
    render(article, blocks)
    if not blocks or not blocks[0].startswith('# '):
        sys.exit(f'{html_path}: the CV does not start with its <h1>')
    blocks.insert(1, page_url)
    return join_blocks(blocks)


def walk(node: Node):
    for child in node.elements():
        yield child
        yield from walk(child)


def main() -> None:
    for prefix in ('', '/es'):
        html_path = PUBLIC_DIR / prefix.lstrip('/') / 'cv' / 'index.html'
        target = PUBLIC_DIR / prefix.lstrip('/') / 'cv.md'
        text = cv_markdown(html_path, f'{BASE_URL}{prefix}/cv/')
        target.write_text(text, encoding='utf-8')
        print(f'  {target.relative_to(PUBLIC_DIR)}: {len(text.splitlines())} lines')


if __name__ == '__main__':
    main()
