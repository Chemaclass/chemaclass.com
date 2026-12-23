+++
title = "Cut the Token Bill on Both Ends"
description = "Caveman shortens what the agent writes back, and RTK shortens what your terminal sends in. You fit more work in the same context window."
draft = false
[taxonomies]
tags = [ "ai", "productivity", "developer-tools" ]
[extra]
tldr = "Caveman trims what the agent writes back, and RTK trims what the terminal sends in. You keep the same model and the same prompts, and you fit more work in one session."
subtitle = "Shorter replies and shorter command output"
static_thumbnail = "/images/blog/2026-06-26/cover.webp"
series = "ai"
series_order = 8
reading_time = 4
related_posts = [
  "blog/2026-05-19-skills-over-agents.md",
  "blog/2026-04-17-inside-the-claude-folder.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2016-10-01-the-pragmatic-programmer.md",
]
+++

Every session with a coding agent spends tokens in two directions. The agent writes its replies to you, and the terminal sends its output to the agent. Both fill the same context window, the amount of text the model can hold at once.

Run a session long enough and the window fills up. The answers get worse, and the bill climbs. Two small tools cut the waste, one on each side.

<!-- more -->

Open any session transcript and look at the biggest blocks. Your prompts are small next to these:

- Agent responses: small talk, hedging, repetition, "Sure! Happy to help...".
- Tool output: `npm install` logs, `git status` walls of text, `grep` dumps with full file paths.

Caveman shortens the first, and RTK shortens the second.

## Caveman trims the output

**[Caveman](https://github.com/JuliusBrussee/caveman)** is an Agent Skill. Run `/caveman full` once and the agent stops padding its replies. It writes in fragments and keeps the technical terms exact.

Install:

```bash
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/main/install.sh | bash
```

It cuts:

- Articles: a, an, the.
- Fillers: just, really, basically, actually, simply.
- Small talk: sure, of course, happy to.
- Hedging: might, perhaps, it depends.

It keeps:

- Code blocks, exact errors, file paths, commands.
- Security warnings and destructive operations, which it still writes in full sentences.

{% <deep_dive title="Before and after"> %}

Normal mode:

> Sure! I'd be happy to help you with that. The issue you're experiencing is likely caused by an off-by-one error in your token expiry check. The middleware compares the current time using `<` when it should really be using `<=`. Here's the fix:

Caveman mode:

> Bug in auth middleware. Token expiry check use `<` not `<=`. Fix:

The fix is the same, and so is the code block that follows. The prose around it shrank to about a quarter.

{% </deep_dive> %}

There are three levels: `lite`, `full`, and `ultra`. Start at `full`, since `ultra` reads like a telegram. If an answer is too terse for you, type `normal mode` and it backs off.

## RTK trims the input

**[RTK](https://github.com/rtk-ai/rtk)** (Rust Token Killer) wraps the commands your agent runs. A hook rewrites `git status` into `rtk git status` behind the scenes, so you type nothing extra.

Install:

```bash
brew install rtk
rtk init -g    # install the hook that auto-rewrites commands
```

If `rtk gain` later errors, a different tool with the same name slipped in; install from the [repo](https://github.com/rtk-ai/rtk) instead.

The wrapped version strips the noise before it reaches the agent: color codes, repeated separators, `npm` install banners, verbose timestamps.

Here's the same `git status`, raw and then wrapped:

```
$ rtk proxy git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	content/blog/new-draft.md

nothing added to commit but untracked files present (use "git add" to track)
```

```
$ rtk git status
* main...origin/main
? Untracked: 1 file
   content/blog/new-draft.md
```

That's the same information in half the lines. On a busy repo, with dozens of untracked files, the difference is bigger.

```bash
rtk gain              # see how many tokens it saved you
rtk gain --history    # per-command breakdown
rtk discover          # scan your agent history for missed wins
```

RTK reports [60-90% fewer tokens](https://github.com/rtk-ai/rtk) on common dev commands.

It leaves errors and stack traces exactly as they are. If a filter removes something you need, run that one command with `rtk proxy <cmd>`.

## The two add up on every turn

Each tool helps a little on its own. Together they cover both halves of a turn: you prompt, the agent runs a command, the terminal answers, the agent reads that, and then it replies to you. RTK shrinks the terminal half and Caveman shrinks the reply, so every turn costs less and you fit more of them in one window.

I'm on a $100/month plan. Before I added these, I hit the weekly usage cap all the time, sometimes from a single project. Now I run several projects in parallel, and the cap rarely shows up.

## Install them once

Both installs are global. After that you keep typing `git status`, `grep`, and `npm install` as before. The hook rewrites them for you and Caveman starts on its own, so there are no new [habits](/readings/atomic-habits/) to learn.

If long replies on every little fix bother you most, start with Caveman. If it's floods of `grep` and `npm install` output, start with RTK. You can add the other one later, since they don't get in each other's way.

After some real use, run `rtk gain` and look at your own number.

![A cut tree trunk covered in ivy beside a lake, surrounded by green trees](/images/blog/2026-06-26/footer.webp)
