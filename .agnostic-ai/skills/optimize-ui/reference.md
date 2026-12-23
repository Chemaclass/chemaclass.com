# Design reference

Folders, bundles, breakpoint sizes and link hover: `sass/README.md`. Tokens: `sass/abstracts/_variables.scss`.

## Color tokens

| Token | Light | Dark (`html.theme-dark`) | Use |
| --- | --- | --- | --- |
| `--body-bg` | #f3f5f6 | #0f141a | Page |
| `--surface` | #ffffff | #172029 | Cards, sheets |
| `--search-bg-selected-item` | #eef1f3 | #1d2833 | Hover fill, inline code |
| `--body-color` | #11161c | #e3e8ec | Text |
| `--heading-color` | #11161c | #f3f5f7 | Headings, bold |
| `--color-subtitle` | #55606c | #9aa6b2 | Secondary text |
| `--accent-color` | #1e4470 | #8db4e2 | Links, main button |
| `--accent-overlay-color` | #2a5a8f | #a9c7ea | Both on hover |
| `--accent-ink` | #ffffff | #0f141a | Text on accent |
| `--preview-divider-color` | #dde2e6 | #26313c | Thin lines, borders |
| `--rule-strong` | #11161c | #c9d2da | Line above a section |
| `--color-brass` | #b8862f | #d6a957 | Dots, lines, icons |
| `--color-brass-text` | #85601c | #e2be78 | Brass text |
| `--band-bg` | #1e4470 | #1a3557 | Navy band |
| `--color-brass-on-accent` | #e2be78 | #e2be78 | Brass on the band |
| `--color-on-accent-muted` | #c3d0de | #c3d0de | Paragraphs on the band |
| `--color-read` | #15803d | #22c55e | Read, success |
| `--color-saved` | #b45309 | #f59e0b | Saved, warning |
| `--color-danger` | #dc2626 | #f87171 | Error, delete |

## Shadow, shape, motion

A shadow has two layers, `rgb(17, 22, 28)` in light and black in dark.

| Token | Layers | Light opacity | Dark opacity | Use |
| --- | --- | --- | --- | --- |
| `--shadow-sm` | 0 1px 2px, 0 1px 4px | 0.04, 0.03 | 0.3, 0.2 | Small cards |
| `--shadow-md` | 0 1px 2px, 0 8px 24px | 0.04, 0.06 | 0.3, 0.3 | Sheets |
| `--shadow-lg` | 0 2px 4px, 0 16px 40px | 0.05, 0.1 | 0.35, 0.4 | Sheets on hover |

- Corners: `--radius-sm` 8px (thumbnails), `--radius-card` 12px, `--radius-lg` 16px (panels), `--radius-pill` 999px.
- Motion: `--ease-out-expo`, `cubic-bezier(0.16, 1, 0.3, 1)`.

## Typography

- Headings: `--font-display` (Newsreader) weight 500, line height 1.15, letter spacing -0.015em.
- Text: `--font-body` (Rubik) 18px, line height 1.7. No file is heavier than 500, so the browser fakes 600.
- Articles: the `prose` mixin in `sass/layouts/_post.scss`.

## Breakpoints and widths

- `$breakpoint-tablet`: the menu folds, heroes and year blocks stack.
- `$breakpoint-phone`: the header stops being sticky.
- Article contents list folds at 1024px.
- `--content-max` 1312px: page column. `--reading-max` 680px: text column.
- `--gutter` `clamp(20px, 5vw, 64px)`: side padding. `--section-gap` `clamp(64px, 9vw, 112px)`: space between sections.

## Building blocks

In `sass/components/_editorial.scss` unless another file is named:

- `.page-hero`: page top with `.eyebrow`, `.display-title` and `.lead`.
- `.section-head`: section title under a strong line.
- `.year-block`: label left, content right.
- `.sheet`: `--surface` box with `--shadow-md`.
- `.pill`: filter or tag. `aria-current` or `aria-pressed="true"` fills it.
- `.band`: navy section, light text. `.full-bleed` runs a section edge to edge.
- `.ordinal`: italic brass number. `.book-cover`: 2:3 cover with `--shadow-book`.
- `.btn` outlined, `.btn--primary` filled, `.btn--on-band` white: `_buttons.scss`.
- `.browse-nav`, jump links above a list: `_browse-nav.scss`.
- `text-link` mixin, link in running text: `sass/base/_typography.scss`.

## Patterns

- Lifting card: `--surface`, `--radius-card`, `--shadow-sm`, no border. Hover lifts it 2px and sets `--shadow-md`. Copy `.start-here__card`.
- Outlined card: `--preview-divider-color` border, no shadow. Hover turns the border `--accent-color`. Copy `.talk-card`.
- Focus ring: 2px `--focus-ring`, 3px away. The variable is the accent, and white on `.band`. A white box inside a band sets it back to the accent, as `.sheet` does.
- Jumps: `scroll-padding-top` on `html` is 96px, 24px on phones. Scripts read it, so they need no offset.
- Phone rows: `@include scroll-row(0.5rem)` under `$breakpoint-phone` makes one row that scrolls sideways, edge to edge. Its cards need a width. The row sets its own margins, so space the parent.
- Theme: the page follows the system until the reader picks one. `setTheme()` in `templates/base.html` is the only place that changes it.
- Print: dark tokens sit in `@media screen`, so paper stays light. Keep other dark values there.
- Article images dim to 85% in dark, because white drawings glare.

## Do not

- Use `--color-brass` for words. On the light page its contrast is about 3:1.
- Put `--accent-color` or `.btn--primary` on `.band`. In light it is the same blue.
- Write a `.theme-dark` rule when a token can do it.
