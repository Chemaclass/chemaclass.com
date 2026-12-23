+++
title = "Inside the .claude Folder"
description = "A hands-on tour of Claude Code's project folder. What rules, skills, agents, hooks, and settings each do, and how they fit together."
draft = false
updated = 2026-10-01
[taxonomies]
tags = [ "ai", "software", "tutorial", "craftsmanship", "developer-tools", "productivity" ]
[extra]
tldr = "A tour of the .claude folder: what rules, skills, agents, hooks and settings each do. Keep it in git, review changes to it like code, and use one spec when your team has more than one AI tool."
subtitle = "A tutorial through rules, skills, agents, hooks, and settings"
static_thumbnail = "/images/blog/2026-04-17/cover.webp"
series = "ai"
series_order = 5
related_posts = [
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2026-01-11-mcp-giving-your-ai-agent-the-right-context.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2020-03-05-extreme-programming-explained.md",
  "readings/2016-10-01-the-pragmatic-programmer.md",
]
faq = [
  { q = "Should I commit the .claude folder to git?", a = "Yes, except settings.local.json, which holds personal overrides. If a shared spec such as agnostic-ai generates the folder, commit the spec and gitignore the generated files." },
  { q = "What is the difference between a skill and a rule?", a = "A skill is a procedure, loaded when you call it with a slash or when the task matches its description. A rule is a convention, loaded when Claude works on files that match its glob pattern." },
  { q = "Do permission deny rules fully block a command?", a = "No. Deny rules match the command text, so a different command with the same effect can get past them. Use a PreToolUse hook or the sandbox when you need a hard block." },
  { q = "Where should I start with the .claude folder?", a = "With CLAUDE.md, then permissions in settings.json. Add skills, rules, hooks and agents only when real friction asks for them." },
]
+++

Every project I work on has a `.claude/` folder at the root. Its source lives in git, like the rest of the code, so everyone who clones the repo gets the same setup.

Claude Code reads that folder to learn how your project works. The better you describe the project there, the less you explain in each session.

<!-- more -->

## The .claude folder, at a glance

```
your-project/
├── .mcp.json               # shared MCP servers (root only)
└── .claude/
    ├── CLAUDE.md           # project onboarding
    ├── settings.json       # permissions, hooks, env
    ├── settings.local.json # personal overrides, gitignored
    ├── skills/             # procedures, loaded on demand
    ├── rules/              # conventions, optionally scoped
    ├── hooks/              # scripts for hooks
    └── agents/             # specialized roles
```

You only need `CLAUDE.md` and `settings.json` to start. Add the rest when you have a reason to.

## The foundation

### CLAUDE.md: where everything starts

Claude Code reads `CLAUDE.md` every time it starts. It's the onboarding doc for your project.

In [Phel](https://github.com/phel-lang/phel-lang), mine covers the compiler pipeline (Lexer → Parser → Analyzer → Emitter), the module structure, the conventions, and the key commands.

A global `~/.claude/CLAUDE.md` applies to _all_ your projects. The project file says _how this codebase works_. The global file says _how I work_.

The whole file goes into every prompt, so keep it short. When it grows past one screen, move the detail into `rules/` or `skills/`.

### settings.json: safety before leverage

Before you give the agent more power, lock down what it must never do.

`.claude/settings.json` holds three things: **permissions** (allow/deny), **hooks** (event commands), and **env** (variables). Your personal overrides go in `settings.local.json`, which stays out of git.

{% <deep_dive title="Permissions example from Phel"> %}

```json
{
  "permissions": {
    "allow": [
      "Bash(composer:*)",
      "Bash(./bin/phel:*)",
      "Bash(git:*)",
      "Bash(gh:*)"
    ],
    "deny": [
      "Bash(rm -rf:*)",
      "Bash(sudo:*)"
    ]
  }
}
```

{% </deep_dive> %}

The agent runs an allowed command without asking you. Deny rules stop the obvious mistakes, but they match the text of the command, so `find . -delete` walks past a rule that denies `rm`. For a hard block, use a [hook](#hooks-automation-at-the-edges).

## Procedures and guardrails

### Skills: procedures you can run

After onboarding, the next problem is repetition: you type the same procedure in every session. With a skill, you write it once.

A skill is a folder in `.claude/skills/` with a `SKILL.md` inside: a short description plus the steps. Only the description sits in context. Claude loads the full skill when you call it with a slash, or on its own when the task matches the description.

A few from Phel:

- **`/gh-issue <number>`**: issue to branch, [TDD](/blog/test-driven-development/) plan, PR.
- **`/commit`**: fix, analysis, tests, conventional commit.
- **`/refactor-check`**: [SOLID](/readings/clean-architecture/), naming, architecture smells.
- **`/release [version]`**: changelog, PHAR, tag, release.

{% <deep_dive title="Skills vs rules vs raw prompting"> %}

- **Raw prompt**: _"fix issue #42"_. The agent improvises, and the result is different every time.
- **Rule**: _"use conventional commits"_. It shapes the output and leaves the procedure open.
- **Skill**: _"`/gh-issue 42`"_. The agent follows the procedure you wrote.

Skills turn team habits into steps anyone can run.

{% </deep_dive> %}

### Rules: the guardrails

`CLAUDE.md` loads in every session. A rule loads only when Claude works on files that match it. Each file in `.claude/rules/` targets a part of the code with a glob pattern (a path with wildcards), and that keeps the context short.

{% <deep_dive title="Glob-targeted rules in practice"> %}

Rule files in [Phel](/blog/phel-first-release/):

- **`compiler.md`**: strict 4-phase pipeline, no bypassing.
- **`php.md`**: PER 3.0, `final` classes, `readonly`, Gacela.
- **`phel.md`**: kebab-case, `defn-` private, `:doc`/`:example` required.
- **`integration-tests.md`**: `--PHEL--` / `--PHP--` fixture sections.

The compiler rules don't load when Claude edits Phel source, and the Phel rules don't load when it edits the PHP infrastructure.

{% </deep_dive> %}

When you change a convention, change its rule in the same commit. A stale rule misleads the agent the way an outdated wiki page misleads a new colleague.

![Looking up at the steel trusses of an old bridge, with its concrete pillar in the meadow](/images/blog/2026-04-17/middle.webp)

## Automation and delegation

### Hooks: automation at the edges

The agent can forget a rule. A hook runs anyway, because Claude Code starts it.

Hooks are shell commands tied to Claude Code events (`PreToolUse`, `PostToolUse`, `Stop`) and configured in `settings.json`. In Phel, `PreToolUse` blocks edits to critical files (`build/release.sh`, `.github/*`, `composer.lock`), and `PostToolUse` formats PHP with `php-cs-fixer`.

{% <deep_dive title="Hooks wiring"> %}

```json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": ".claude/hooks/protect-files.sh" }]
    }],
    "PostToolUse": [{
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": ".claude/hooks/format-php.sh" }]
    }]
  }
}
```

{% </deep_dive> %}

### Agents: specialized roles

Everything so far shapes one agent. In `.claude/agents/` you add specialists that the main agent can delegate to, each with its own tools, permissions, and model. It's the most advanced piece, so add it last.

A few from Phel:

- **Explorer** (Sonnet, read-only): finds files and maps the structure.
- **[Clean Code](/readings/clean-code/) Reviewer**: checks SOLID and naming on diffs.
- **TDD Coach**: enforces red-green-refactor.
- **Domain Architect**: looks after module boundaries and the compiler pipeline.
- **Debugger**: traces compiler errors across all phases.

Each agent runs in its own context window, so the main session stays clean while the specialist works through the details. An agent that can only read and search can't rewrite your codebase by mistake. You can also choose the model by the job: a fast, cheap one to explore, and a stronger one for architecture.

## Start small, grow with friction

Don't build all of this on day one. Add each piece when you hit the problem it solves:

1. Start with [`CLAUDE.md`](#claude-md-where-everything-starts).
2. Lock down [`settings.json`](#settings-json-safety-before-leverage) permissions.
3. The first time you repeat yourself, write a [skill](#skills-procedures-you-can-run).
4. The first time the agent breaks a convention, add a [rule](#rules-the-guardrails).
5. The first time something bad almost gets committed, add a [hook](#hooks-automation-at-the-edges).
6. The first time a generalist is wrong for the job, define a [specialist](#agents-specialized-roles).

If the folder is empty, let the agent start it. `/init` drafts a `CLAUDE.md` from your repo. Then ask: _"Which conventions do I repeat in this codebase? Propose rules and skills for them."_

If you already have one, ask the agent to audit it: _"Check `.claude/` against the current Claude Code docs. What is stale, unused, or wrong?"_ Tools change fast, and your setup gets old with them. This post got its last update that way.

## One spec for teams with more than one AI tool

If your team uses only Claude Code, you can stop here.

Only Claude Code reads `.claude/`. Codex reads `AGENTS.md`, and Cursor reads `.cursor/rules/`. On a mixed team, you copy the same rules into each format, and the copies drift apart.

I built [agnostic-ai](https://agnostic-ai.org/) for that. You write your rules, skills, agents, and hooks once, and `agnostic-ai sync` turns them into the files each tool reads. You commit the spec, and the generated folders stay out of git. This site and Phel both run on it.

Whichever way you store it, treat your agent setup like the rest of your code: keep it in git, and review its changes in pull requests.

![The underside of a rusty steel bridge over a green meadow under dark clouds](/images/blog/2026-04-17/footer.webp)
