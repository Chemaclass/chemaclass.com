---
name: list-posts
description: "Use to list blog posts with title, date, tags and draft status. Optional argument: tag or year."
x-claude:
  allowed-tools: Glob, Read, Grep
model: fast
---

List the blog posts in `content/blog/` (without section indexes and `.es.md` files), most recent first, as a table: title, date, tags, draft status.

If the arguments give a tag or a year, filter by it.
