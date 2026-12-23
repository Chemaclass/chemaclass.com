+++
title = "Skills Over Agents"
description = "Why I write Claude Code skills before specialized agents. A skill loads only when the task needs it, lives in your repo, and outlives the model."
draft = false
[taxonomies]
tags = [ "ai", "software", "craftsmanship", "productivity", "developer-tools" ]
[extra]
tldr = "Coding agents look alike and change every year. The context they load decides the quality of their work, so build a library of skills that lives in your repo."
subtitle = "What you teach the agent matters more than which one you pick"
static_thumbnail = "/images/blog/2026-05-19/cover.webp"
series = "ai"
series_order = 7
reading_time = 4
related_posts = [
  "blog/2026-04-17-inside-the-claude-folder.md",
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2020-03-05-extreme-programming-explained.md",
  "readings/2018-06-04-clean-architecture.md",
]
+++

Every month brings new benchmarks for [Claude Code](/blog/inside-the-claude-folder/), Codex, and Gemini CLI, and a new debate about which one is smarter, faster, or cheaper.

I've spent a year wiring agents into real projects. The skills I wrote for them improved my results more than the choice of agent did.

<!-- more -->

## Coding agents look alike

Every coding agent has the same parts: a language model, a program that runs it, and access to your files. It reads, reasons, and writes, and it isn't trained for your project in particular.

Two teams can use the same agent with very different results. One ships clean, tested code. The other ships garbage that looks good. The first team taught the agent how they work.

## A smart model doesn't know your project

You wouldn't give your taxes to a genius who has never read tax law. You'd give them to an accountant with 20 years of filings, who knows which deductions apply, what your business has to file, and which mistakes get flagged.

An AI agent has the same gap. The model can reason about code and write solutions, but it doesn't know your hexagonal layers. It doesn't know that a domain entity must not import framework code, or that every feature starts with a failing test.

You close that gap with a skill.

## Skills load context on demand

A skill is a markdown file in `.claude/skills/` that describes a procedure, a pattern, or a slice of domain knowledge.

At startup, the agent reads only the name and the description of each skill. It loads the full skill when the task matches, and it follows links to reference files only when it needs more detail.

So twenty skills cost almost nothing until one fits the task. A specialized agent carries its full instructions every time it runs, and each one you add is a fixed cost.

{% <deep_dive title="A real-world skill example"> %}

```
.claude/skills/
  code-review/
    SKILL.md              # main instructions
    reference/
      solid-checklist.md  # detailed SOLID examples
      test-patterns.md    # test quality guidelines
```

The `SKILL.md`:

```markdown
---
description: "Review code changes for SOLID violations, test quality, and architecture alignment"
allowed-tools: Read, Grep, Glob
argument-hint: "[file or PR]"
---

# Code Review

Review code changes against project conventions.

## Steps

1. Read the diff or specified files
2. Check architecture: domain layer has no framework imports, infrastructure stays thin
3. Check SOLID principles (see reference/solid-checklist.md for patterns)
4. Check test quality: tests verify behavior, not implementation details
5. Flag issues with the specific principle violated and a suggested fix

## Output

For each issue found:
- File and line
- What's wrong (which principle or convention)
- What the fix looks like
```

The agent sees the description in its list of skills. When you ask for a review, it loads `SKILL.md`. If it needs a [SOLID](/readings/clean-architecture/) pattern, it reads the reference file.

{% </deep_dive> %}

![A foal trots toward the fence while a man in a cap watches it](/images/blog/2026-05-19/middle.webp)

## Most needs are skills

I covered [specialized agents](/blog/inside-the-claude-folder/#agents-specialized-roles) already. They're isolated workers with their own prompt and tools, and they're great for parallel work.

Each one has a single role and a fixed prompt. If you want three kinds of review, you either write three agents or put everything into one. With skills, a single agent loads the one that fits the task, and the context stays small.

My rule of thumb:

- Use a **skill** when you need a procedure or a pattern. From `phel-lang`: `/gh-issue` (issue to PR), `/commit` (conventional commit), `/refactor-check` (SOLID review).
- Use an **agent** when you need isolation. From `phel-lang`: `tdd-coach` ([TDD](/blog/test-driven-development/) pairing), `clean-code-reviewer` (PR review), `domain-architect` (architecture exploration).

If you have to start with one of the two, start with skills.

## Your skills outlive the model

Models improve every month, and this year's best is next year's baseline. When a better tool shows up, you switch.

Your skills stay. They hold your domain, your conventions, and your architecture, and they live in your repo with the code. Point a new model at them and it can work your way from the first day.

## Start with the first repeated prompt

You don't need 20 skills on day one. You need the first one, and you'll know which it is the second time you type the same context.

On [`phel-lang`](https://github.com/phel-lang/phel-lang), I kept pasting the same brief every session: read issue #N, branch from the labels, TDD, open the PR. The third time, I moved it into a `/gh-issue` skill. Now I type `/gh-issue 142`, and the agent reads the issue, creates `fix/...` or `feat/...` from the labels, writes the failing test first, implements the change, and opens the PR.

You don't have to write the skill from scratch. Ask the agent: _"Read this project and draft a minimal code review skill based on what you see."_ It picks up your conventions and drafts a first version. Then you add what it missed, cut what doesn't apply, and sharpen the description, since the agent uses it to decide when to load the skill.

The second skill usually comes from a mistake. When the agent breaks a convention, write a skill that shows the correct approach.

Each skill is a markdown file of maybe 50 lines, and it saves you from explaining the same thing in every session. Look at your last few sessions and find something you typed twice. That's your first skill.

![A man in a cap and blue jacket looks at a foal behind a fence](/images/blog/2026-05-19/footer.webp)

---

{{ <youtube id="CEvIs9y1uog" /> }}
