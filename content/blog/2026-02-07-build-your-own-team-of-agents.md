+++
title = "Build Your Own Team of Agents"
description = "How I organize AI agents like a team: an onboarding doc, written procedures, specialists with one role each, and work in parallel."
draft = false
[taxonomies]
tags = [ "ai", "software", "craftsmanship", "leadership" ]
[extra]
tldr = "Treat AI agents like a team. Give them roles, shared docs and written procedures, run them in parallel when the tasks are independent, and stay the lead yourself."
subtitle = "Roles, shared docs, and work in parallel"
static_thumbnail = "/images/blog/2026-02-07/cover.webp"
series = "ai"
series_order = 3
related_posts = [
  "blog/2026-01-11-mcp-giving-your-ai-agent-the-right-context.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2020-03-05-extreme-programming-explained.md",
  "readings/2018-06-04-clean-architecture.md",
]
+++

You open a chat with an AI coding assistant, describe what you need, and get an answer. It works, but it's like [hiring](/readings/effective-software-em/) one person to do the frontend, the backend, the tests, the documentation, and the deployment.

I covered how to give an agent access to your environment in the [MCP post](/blog/mcp-giving-your-ai-agent-the-right-context/), and why your own judgment still matters in [AI gives you speed, not quality](/blog/ai-gives-you-speed-not-quality/). The next step is to set your agents up like a team, with an onboarding doc, written procedures, specialists, and work in parallel.

<!-- more -->

## Start with an onboarding doc

### Project rules

In [Claude Code](/blog/inside-the-claude-folder/), the onboarding doc is the `CLAUDE.md` file at the root of your project. The agent reads it every time it starts: project structure, coding conventions, style guides, and tool configuration.

When the file grows, split it into smaller ones under `.claude/rules/`. Each rule file applies to the parts of the codebase that match a glob pattern (a path with wildcards). It can say which layer may import which, how to name things, or which way dependencies point. The rules are versioned with the code they protect, so every teammate who joins the project gets the same setup.

{% <deep_dive title="Glob-targeted rules in practice"> %}

- **`modules/*/Domain/**/*.php`**: No framework imports, no infrastructure dependencies, only plain PHP.
- **`modules/*/Infrastructure/**/*.php`**: Controllers stay thin, Eloquent models stay in their place.
- **`resources/js/**/*.tsx`**: Component conventions, TypeScript strictness, styling patterns.

Each file loads only for the paths it matches, so the domain rules stay out of the way when you edit a controller.

{% </deep_dive> %}

### Personal preferences

A global `~/.claude/CLAUDE.md` applies to all your projects. Use it for commit message conventions, communication style, and formatting habits. The project file says _how this codebase works_, and the global file says _how I work_.

The more of this you write down, the less you repeat in each session.

## Turn your procedures into commands

Your team has workflows it repeats. Some are in a wiki or a runbook, and some are only in one person's head, so you lose them when that person is away.

A custom slash command is a markdown file in `.claude/commands/` that describes a procedure step by step, and the agent can run it. In one of my projects, every command that creates something starts with the tests. [TDD](/blog/test-driven-development/) is part of the procedure, so it doesn't depend on anyone's discipline that day.

{% <deep_dive title="Commands from a real project"> %}

**Creation (TDD-first):**
- **`/create-module`**: Scaffolds a hexagonal module with domain, application, and infrastructure layers.
- **`/create-entity`**: Domain entities with value objects and test files.
- **`/create-use-case`**: Command/query handlers with mocked tests.
- **`/create-page`**: React pages with factories and smoke tests.

**Quality & workflow:**
- **`/refactor-check`**: Analyzes code against [SOLID](/readings/clean-architecture/) principles.
- **`/test`**: Runs the suite with module filtering.
- **`/fix`**: Auto-applies linting and static analysis corrections.
- **`/gh-issue`**: From GitHub issue to implementation to PR in one command.

{% </deep_dive> %}

"Ask Sarah how we set up a new module" becomes `/create-module`, and anyone on the team can run it, including an agent.

## Give each specialist one job

Commands cover the procedures. For knowledge and roles, there are skills and agents.

### Skills as knowledge bases

A skill is a piece of structured knowledge the agent can load. In one of my projects, I have skills for SOLID principles, hexagonal architecture, TDD workflows, and React/Inertia patterns.

A rule tells the agent what to do and what to avoid. A skill shows the pattern, the reason behind it, and the common mistakes.

### Agents as specialized roles

You can define agents with a clear role, their own tools, and a model that fits the job. You don't need your most senior architect to rename a variable. I use a cheap, fast model to explore the code and the most capable one for architecture.

{% <deep_dive title="Agent roles from a real project"> %}

- **Explorer** (lightweight model): Searches the codebase, finds files, and maps the structure. It can only read and search.
- **Clean code reviewer** (mid-tier model): Checks for SOLID violations, code smells, and naming inconsistencies. It can only read and search too.
- **TDD coach** (mid-tier model): Guides the red-green-refactor cycle. It can edit files and run tests.
- **React reviewer** (mid-tier model): Checks component structure, TypeScript strictness, dark mode support, and accessibility.
- **Domain architect** (most capable model): Helps with complex architecture decisions, module boundaries, and DDD patterns.

{% </deep_dive> %}

## Let them work together

One agent that follows instructions is already useful. The next step is several agents working from the same plan.

### Subagents vs agent teams

Claude Code has two ways to run several agents, and they coordinate differently.

**Subagents** run inside one session. Each one does a focused piece of work and reports back to the main agent, which manages everything. They can't talk to each other.

**Agent teams** are independent Claude Code sessions, each with its own context window (the text it can hold at once). They send each other messages, claim tasks from a shared list, and coordinate without going through one central agent.

A team has four parts:

- **Team lead**: the main session, which creates the team and coordinates the work
- **Teammates**: separate Claude Code instances, each with its own tasks
- **Task list**: the shared work, with its dependencies. A blocked task unblocks when the tasks it depends on are done
- **Mailbox**: direct messages between agents, including broadcasts to the whole team

Use subagents when you only need the result. Use an agent team when the agents have to share findings, question each other, and coordinate on their own.

### Getting started with agent teams

Agent teams are still experimental. Enable them in `~/.claude/settings.json`:

```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
```

To create a team, describe what you want: _"Create an agent team to refactor the auth module. Spawn three teammates: one for backend API changes, one for frontend components, one for writing tests."_ Claude sets up the task list, starts the teammates, and coordinates their work.

You can watch the team in a single terminal, where `Shift+Up/Down` moves between teammates, or in split panes, with each teammate in its own tmux or iTerm2 window. `Shift+Tab` turns on delegate mode, which limits the lead to coordination.

**Watch the token use.** Each teammate has its own context window, and every message between agents adds to the total. Three teammates exploring in parallel cost roughly three times as much as one. Start with research and review tasks, and check that the time you save is worth the cost before you use a team to write code.

Teammates load your project context on their own (`CLAUDE.md`, MCP servers, skills), but they don't get the lead's conversation history. When you create one, say which files to focus on and which constraints apply. A vague prompt gives you vague work.

![A clear shallow stream under a bank of dead leaves and fallen branches](/images/blog/2026-02-07/middle.webp)

### Plan first, execute after

In Claude Code's plan mode, you describe the problem, and the agent explores the codebase, maps the dependencies, and proposes an approach before it changes anything. You approve it, modify it, or reject it.

With agent teams, **plan approval** makes each teammate design its approach first. The teammate can only read until the lead approves the plan. You can give the lead your criteria: _"only approve plans that include test coverage"_ or _"reject plans that modify the database schema."_

Use **delegate mode** here too. Without it, the lead sometimes starts to implement when it should wait for its teammates.

### Competing hypotheses

This is the agent-team pattern I'd pick for debugging. When the cause of a bug is unclear, a single agent tends to find one plausible explanation and stop looking. Once it has a theory, it reads everything else as evidence for it.

In a team, each teammate investigates its own theory and tries to disprove the others. The theory that survives is more likely to be the real cause.

### Size tasks for parallel work

Parallel work helps only when the teammates can work independently. The size of each task matters too:

- **Too small**: coordinating costs more than doing the task
- **Too large**: a teammate works for too long without a check, and you lose more when it goes wrong
- **About right**: a self-contained unit with a clear result, such as a function, a test file, or a review

Five or six tasks per teammate keep everyone busy. Give each teammate a different set of files, because two agents in the same file overwrite each other's work, unless each one has its own worktree.

{% <deep_dive title="Backend + Frontend in parallel"> %}

Say you're building a feature that touches both backend and frontend. After planning:

- A **backend agent** creates the domain layer, test-first: entities, value objects, repository interfaces, and use case handlers.
- A **frontend agent** builds the React page, components, hooks, and factories, with its own rules and skills.

They don't step on each other, because the plan already says who owns which files.

{% </deep_dive> %}

### Worktree isolation

File conflicts were the biggest problem with parallel agents: two of them edited the same file, and one lost its work. Git worktrees fix that by giving each agent its own working copy of the repository.

Start Claude Code with `--worktree` to run it in an isolated worktree, so several sessions can share one repo. Add `--tmux` to open it in its own tmux session.

```bash
claude --worktree --tmux
```

Subagents support worktrees too. Ask Claude to use them for its agents, or set `isolation: worktree` in the frontmatter of your custom agent to make it the default.

```yaml
---
isolation: worktree
---
```

The Desktop app has the same feature: enable worktree mode in the Code tab.

If you use Mercurial, Perforce, or SVN, you can define worktree hooks to get the same isolation without switching to git.

### Review after execution

When the implementation is done, the review agents start. Each one checks a single thing: SOLID violations, component patterns, test quality, or module boundaries.

## You are still the lead

The agents work for you. You set the standards, write the rules, review the plans, and approve the output before it ships. You can message any teammate while it works to redirect it or to add a constraint.

As I wrote in [AI gives you speed, not quality](/blog/ai-gives-you-speed-not-quality/), the code the agent produces is your responsibility. Agents make mistakes, context windows have limits, and coordination sometimes fails. If you run more agents without checking their work, you get to a mess sooner.

### Quality gates

Hooks and git hooks are the last check. In my setup, nothing gets committed unless the full suite is green and coverage is above 90%. The agents can't skip that, and neither can anyone else on the project.

Agent teams add their own hooks. `TeammateIdle` keeps an idle teammate working, and `TaskCompleted` stops a task from being closed too early.

{% <deep_dive title="Hooks, permissions, and guardrails"> %}

Git hooks run linters, static analysis, and tests before every commit. Claude Code adds its own hooks (`.claude/hooks/`): shell commands that run on agent events, like a tool call or a file write.

`.claude/settings.json` controls what agents can execute. Allow specific tools and commands, and deny destructive operations. Rules and skills decide what an agent knows, and permissions decide what it can do.

{% </deep_dive> %}

### Add each piece when you need it

Agents help you get there faster, but you have to say where "there" is. If you don't know what hexagonal architecture looks like, they won't discover it for you.

Don't build all of this on day one. Start with a `CLAUDE.md`. When you notice you're repeating instructions, write a command. When an agent breaks a convention, add a rule. When reviews take too long, create a reviewer agent. Each addition then solves a problem you had.

Do the same with agent teams. Start with tasks that don't write code: review a PR from several angles, research a library, or investigate a bug. Learn how the coordination works before you try a parallel implementation.

If you want a starting point, I put together [laravel-claude-toolkit](https://github.com/Chemaclass/laravel-claude-toolkit): a Laravel starter kit with rules, commands, skills, agents, hooks, and permissions already configured. Use it as a reference or fork it for your own setup.

## Resources

- [Claude Code](https://claude.com/product/claude-code) | claude.com
- [Claude Code: Agent Teams](https://code.claude.com/docs/en/agent-teams) | claude.com
- [Claude Code Tips: Workflow Boosters](https://rfrolov.me/en/blog/claude-code-tips) | rfrolov.me

![Sunlight through tangled bare branches beside a leafy forest path](/images/blog/2026-02-07/footer.webp)
