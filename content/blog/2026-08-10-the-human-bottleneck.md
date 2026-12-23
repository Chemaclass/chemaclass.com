+++
title = "The Human Bottleneck"
description = "AI agents ship faster than you can review. Decide which changes need your full attention, and make the rest safe to ship without it."
draft = false
[taxonomies]
tags = [ "ai", "software", "leadership", "agile" ]
[extra]
tldr = "Agents ship faster than you can review. Keep full reviews for security, irreversible actions and new codebases, make other changes easy to undo, and give autonomy to the agents that have earned it."
subtitle = "How to choose what gets your attention"
static_thumbnail = "/images/blog/2026-08-10/cover.webp"
series = "ai"
series_order = 9
related_posts = [
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2025-04-12-ship-show-ask.md",
]
related_readings = [
  "readings/2021-05-28-peopleware.md",
  "readings/2020-04-03-high-output-management.md",
  "readings/2021-09-12-turn-the-ship-around.md",
]
+++

My [OpenClaw](https://openclaw.ai) agent, [Sauron](https://sauronbot.github.io/about/), runs several coding agents in parallel. One checks code quality, one handles integrations, and one writes tests. They open PRs, review each other's work, and flag decisions for me. Every important choice still reaches me, so the slowest part of the system is now me.

I can add more [agents](/blog/build-your-own-team-of-agents/). I can't add more of myself, so I have to choose where my attention goes.

<!-- more -->

## When you review everything, you start skimming

Most teams treat human review as a gate: nothing moves until a person approves it. That made sense when humans wrote the code. It makes less sense when agents produce ten PRs while you drink your morning coffee.

Your instinct is to review them all. When you try, you start skimming. You stop catching real problems, and you click "approve" on autopilot.

I wrote about a related problem in [AI Gives You Speed, Not Quality](/blog/ai-gives-you-speed-not-quality/). The mess moved from writing code to reviewing it.

## Let agents act while you watch

You can let agents act without waiting for approval, as long as you can watch and step in. The name for this is _human-on-the-loop_.

A pilot works this way. The plane flies itself most of the time, and the pilot takes control when the instruments show something wrong. The instruments are what make it safe, and for your agents, those are the alerts you set up. Without them, you won't know when to look.

Aviation also shows the risk. The FAA, the US aviation authority, calls it [automation dependency](https://www.faa.gov/sites/faa.gov/files/MayJun2025.pdf): pilots who rely on automation for too long can lose the manual skills they need in an emergency. The same can happen to developers.

So practice on purpose. Read diffs you don't have to read. Walk through changes in the terminal. Ask the agent to explain its reasoning before you merge.

## Four cases still need a full review

- **Security code.** Login flows, API keys, permission checks: anything where a mistake gives someone the wrong access.
- **Actions you can't undo.** Database migrations, data deletion, money transfers, messages sent to users.
- **A new codebase.** In your first month you're learning the territory, and skimming ten PRs a day won't teach you.
- **Changes that require a named approver.** If policy or regulation requires a person to approve the change, an agent cannot take that responsibility.

Give these your full attention.

## Reduce what needs review

For everything else, change the work so that fewer things need you in the first place.

**Make operations safe to retry.** If a sync job can run twice without breaking anything, you don't have to approve every run.

**Make changes easy to undo.** Use feature flags, release to a small group first, and make sure you can roll back in seconds. Then you're approving an experiment you can stop.

**Let the build catch mistakes.** Automate the checks a machine can make. On this site, `check-assets.py` fails the build when a page points to a missing file. Without it, I could rename `search.js` and ship every page with broken search. A reviewer may miss that, but the build won't.

**Show better context for review.** Ask for a summary with the diff: what changed, why, what was tested, and what could go wrong. It should name the real risks. "No breaking changes, but this file touched a public interface" tells you where to look.

## Cut the work into thin slices

Agents don't push back on scope. Ask for a search box and you get a cache layer, a config system, and three interfaces nobody asked for.

They write the code you asked for, then the code they guess you'll need later. The rule against that is old, [YAGNI](/blog/london-vs-chicago/) ("you aren't gonna need it"), and agents break it at machine speed. You have to review and maintain every extra line.

Jina Yoon [names the cause](https://newsletter.posthog.com/p/software-factories): an agent handed a ticket gets the technical constraints and none of the problem, so it guesses. At PostHog, engineers decide what to build, not PMs. I hold the same line, because you can't design a system well without understanding the problem it solves.

The fix is old too. Cut the work into vertical slices: one thin path from the screen to the database that a user can use. If you build the repository layer this week and the controllers next month, nothing ships until the last fat PR merges. Then you have to review a month of guesses at once, which is [waterfall](/blog/what-is-waterfall/) in a smaller box.

You decide what to build and how much of it. Leave the how to the agent.

## Let agents earn their autonomy

Onboard an agent like a junior developer. Review everything at first, and review less as it shows good judgment.

Base that on data. Count how often an agent's change gets reverted or causes a bug, per area of code. If its dependency updates are always fine but its auth changes cause issues, trust it with the first and keep reviewing the second.

Agents can also review each other before you see the code, so that yours is the last check.

## Ownership and learning stay human

This approach leaves two things for people to solve.

**The 3am alert.** When an agent ships a bug, the alert goes to a human. You own the system, and you set the rules that let the code ship.

**How juniors grow.** Fixing lint, updating dependencies, and adding test coverage gave juniors a safe way to learn the codebase. If agents take that work, replace it on purpose, with mentoring, architecture walkthroughs, and guided exposure to production incidents.

## Spend the attention you save

Put it into architecture decisions, product direction, customer trust, and incident response.

[Ship, Show, Ask](/blog/ship-show-ask/) was always about matching attention to risk. You could skip it when there was little to review. With agents producing ten PRs an hour, you can't.

Open your last ten merged PRs and mark the ones where your review changed something. Keep reviewing those kinds of changes, and look for a way to make the others safe without you.

![A gravel path curving into green woods, past a metal fence](/images/blog/2026-08-10/footer.webp)
