---
name: build
description: "Use to build the Zola site and report errors."
x-claude:
  allowed-tools: Bash(zola *)
---

```bash
zola build
```

On errors, name the cause and suggest the fix.

This is the quick check. `./build.sh` also runs the Python steps and minification, which a passing `zola build` does not test.
