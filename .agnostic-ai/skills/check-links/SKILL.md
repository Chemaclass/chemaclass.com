---
name: check-links
description: "Use to verify internal links with zola check."
x-claude:
  allowed-tools: Bash(zola *)
---

```bash
zola check --skip-external-links
```

External links are skipped by default. Many old event pages (meetup.com) no longer exist, and they fill the report with useless errors. Run plain `zola check` only when the user asks to check external URLs too.

Report each broken link with its file.
