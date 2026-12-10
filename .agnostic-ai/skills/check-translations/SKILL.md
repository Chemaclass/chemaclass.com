---
name: check-translations
description: "Use to find content files missing their Spanish (.es.md) version, or to report translation coverage. Optional argument: blog, readings or talks."
x-claude:
  allowed-tools: Glob, Read, Grep
  argument-hint: "[blog|readings|talks]"
model: fast
---

1. List the `.md` files in `content/blog/`, `content/readings/` and `content/talks/`, without `_index.md` and `.es.md` files. If the arguments name one directory (for example `blog`), check only that one.
2. For each English file, check that an `.es.md` file exists in the same folder.

Report:

- Total and translated count per directory
- Files missing a translation, most recent first
- Overall percentage translated
