---
name: serve
description: "Use to start the Zola dev server for a local preview."
x-claude:
  allowed-tools: Bash(zola *)
---

Start the dev server from the project root, in the background. The preview is at http://127.0.0.1:1111.

```bash
zola serve
```

If port 1111 is already in use, a server is likely running; tell the user instead of starting another.
