+++
title = "The Levels of AI Adoption"
description = "Six levels of AI adoption, from pasting code into a chat to workflows built around agents. Find yours, and see what to do next."
draft = false
[taxonomies]
tags = [ "ai", "software", "leadership", "craftsmanship", "productivity", "developer-tools" ]
[extra]
tldr = "Six levels, from pasting code into a chat up to agents opening PRs while you sleep. Find the one your team is on, then climb one at a time."
subtitle = "From copy-paste prompts to agentic teams"
static_thumbnail = "/images/blog/2026-05-01/cover.webp"
series = "ai"
series_order = 6
related_posts = [
  "blog/2026-04-17-inside-the-claude-folder.md",
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
    "readings/2018-06-04-clean-architecture.md",
    "readings/2020-03-05-extreme-programming-explained.md",
]
+++

At one end of AI adoption, you paste code into ChatGPT. At the other, agents open pull requests while you sleep. Most companies use AI today, and few of them know where they are between those two points.

I see six levels. They build on each other, so a team that skips one usually fails at the next.

<!-- more -->

## It started in a second tab

At first, using AI to code meant a second tab. You got stuck on a function, pasted the error into a chat, pasted the answer back, and hoped it worked.

[GitHub Copilot](https://github.com/features/copilot), built on OpenAI's early Codex, put suggestions inside the editor. It was trained on public code, most of which isn't great, and it knew nothing about *your* domain, *your* conventions, or *your* architecture. It was often wrong, with great confidence.

This was the first form of *[vibe-coding](/blog/ai-gives-you-speed-not-quality/)*: you pasted some context, and the AI filled in code that looked right. It compiled often enough to feel useful and broke often enough to feel dangerous.

## Then the model moved into the editor

[Cursor](https://cursor.com), [Windsurf](https://windsurf.com), and similar editors put the model inside your coding flow. The assistant could read files, follow imports, and see more than one function at a time. You could talk to your project, and you got more done.

Editing files is only part of the job, though. You also run tests, read logs, open branches, review diffs, and work out what the code already does. An assistant that lived in the editor couldn't take a task from *"fix this bug"* to *"PR ready for review."*

## Agents took over whole tasks

OpenAI launched [Codex](https://openai.com/index/introducing-codex/) as a cloud agent: you give it a task, it works on a branch, and you come back to a PR. Anthropic shipped [Claude Code](https://claude.com/product/claude-code), an agent that runs in your terminal, on your repo, with your tools.

The unit of work changed. You used to prompt line by line, and now you delegate a task: read the ticket, write the change, run the tests, explain what you did. The agent needs a goal and the right context. You spend less time typing code and more time directing work.

Claude Code needs almost no setup and works with any editor. You point it at your repo and add a `.claude` folder with your rules and conventions. I covered that in [Inside the .claude Folder](https://chemaclass.com/blog/inside-the-claude-folder/).

The model you pick matters more than before. A year ago, a model could draft a function. Today's best ones can refactor a module with good judgment, and Claude, Codex, and Gemini push each other forward every month. Prices are getting closer too, because everyone copies whoever finds a sustainable price first.

## Agents with their own machine

The next step was to give the agent a machine of its own.

[OpenClaw](https://openclaw.ai) is the clearest example. It's an open-source program you run on your own hardware (a Mac Mini, an old laptop, a rented server). It keeps an agent running all day, connected to your messaging apps, files, and calendar. You choose the model: Opus, GPT, or a local one via [Ollama](https://ollama.com). When a provider tightens limits or raises prices, you switch.

A coding agent works inside one repo for one task. Mine, [Sauron](https://sauronbot.github.io/about/), works across days and tools. It reviews my PRs, opens issues, drafts code, ships open source contributions, and pushes back when I'm about to obsess over something. Anything I can do on a computer, it can do too, and faster.

Providers change their plans and limits faster than you can track, so it helps to have a setup that isn't tied to one of them.

## AI beyond developers

AI coding got the most attention because developers are loud. The bigger change is that agents now reach people who never wrote a line of code.

[ChatGPT agent mode](https://openai.com/index/introducing-chatgpt-agent/) and [Claude's Cowork](https://claude.com/product/cowork) read your documents, fill your spreadsheets, draft your slides, and run code for you in the background. [Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) launched on April 17, and [Figma's stock dropped over 7% that day](https://sherwood.news/tech/anthropic-launches-claude-design-sending-shares-of-figma-down/). You describe what you want, get a working prototype, and hand it to Claude Code to ship. That used to take a designer, a PM, a frontend engineer, and three review rounds.

Lovable, v0, Canva, and Figma itself have to rethink what they sell when *"hire a designer"* becomes *"describe it out loud."*

The first to feel it are the small businesses that couldn't afford design work, the founders building a pitch deck at midnight, and the PMs testing an idea before they book a meeting. A few of them would have paid a designer and now won't, and that cost is real. For most of them, no designer was ever going to exist.

![Small library with wooden bookshelves and stacks of books](/images/blog/2026-05-01/middle.webp)

## The levels of AI adoption

Every company I talk to sits somewhere on this ladder. The levels measure how deeply AI is built into the way you work, in engineering and outside it. How much you pay in licenses tells you little.

### Level 0: Denial

*A company-level stance.* Officially, there's no AI. Some people use ChatGPT on personal laptops and don't mention it. Leadership worries about leaking the company's code and documents, or hasn't made AI a priority. The conversation stays at *"we should look into this someday."*

Every month you stay at Level 0, your competitors grow their lead.

### Level 1: Personal productivity

*Individual adoption.* AI is allowed, maybe encouraged, and each person uses it their own way: ChatGPT in a tab, Copilot in the IDE, Claude for the tricky stuff, a design tool for mockups. Output goes up, but the know-how stays inside each person's head. Two engineers on the same team get very different results because they prompt differently, and the same happens to two PMs or two designers.

Most companies are here in early 2026, and it's a real improvement over Level 0. As I [argued before](https://chemaclass.com/blog/ai-gives-you-speed-not-quality/), though, a team without a shared direction uses that extra output to make a mess faster.

### Level 2: Shared practices

The team agrees on how to use AI. It has shared conventions, prompts people reuse, and rules in the repo, and it knows when to trust the output and when to push back. Code reviews and design reviews catch the AI's mistakes the same way they catch human ones. Tests are required whether a person or a model wrote the code.

From this level on, AI is a team skill. New people get up to speed faster, because the prompts and rules show how the team works.

### Level 3: Context-aware tooling

The team writes down what agents need to know: rules files, conventions, architecture docs. [MCP servers](https://chemaclass.com/blog/mcp-giving-your-ai-agent-the-right-context/) connect the agents to the databases, APIs, and internal tools. The AI starts to work like a colleague who has read the onboarding docs.

At this level, quality depends more on the context than on the model. A weaker model with great context beats the best model with none. Good docs and clean architecture now pay off twice, because humans and agents both use them.

### Level 4: Agentic teams

You have several agents with different jobs: a [TDD](/blog/test-driven-development/) coach, a clean code reviewer, a domain architect, a docs maintainer. Outside engineering, the same idea applies with research, design, and ops agents. I covered the developer side in [Build Your Own Team of Agents](https://chemaclass.com/blog/build-your-own-team-of-agents/).

You review, decide, and set the bar. Agents handle the typing and, more and more, the thinking. [Pair programming](/blog/effective-pair-programming/) with a person still wins on complex trade-offs, and an agent is always available for the rest.

The org chart, the roles, and the processes are still the same. Each person produces a lot more within them.

### Level 5: AI-native workflows

At this level, the company changes how it runs and designs its processes around agents. Tickets are written so an agent can act on them, and reviews assume that a machine wrote part of the work. Architecture decisions take into account what agents do well and what they don't. Hiring changes too: a senior individual contributor at Level 5 works more like a tech lead, with a team of people and agents.

Few companies are fully here in 2026, but you can already see the direction.

To move up a level, change how work is organized and reviewed. Better tools won't do it for you.

## AI changes jobs more than it takes them

I keep hearing people call this a layoff story, and I find that lazy.

The industrial revolution ended specific kinds of work and created others. The people who refused to learn the new machines lost the most, and the people who learned to operate them gained the most.

I see the same pattern now. A developer who learns to lead agents out-ships one who refuses. A designer who makes ten versions before lunch with Claude Design gets further than one who still opens Figma from scratch. A PM who ships prototypes sets better priorities than one who writes specs nobody reads.

With the right training, model, and setup for your context, AI gives you 10x speed without losing quality. I've seen it. It only happens when you already know what good looks like. Without that foundation, you get 10x more mediocre work.

## You can direct only what you understand

Your attention moves from the details to the direction: what you're building, who it's for, and which trade-offs you accept. Agents do most of the implementation while you protect quality and coherence.

That's good news if you prefer architecture to typing. But you can only work at the high level if you know the low level well enough to catch mistakes. The agent will hand you a test that passes for the wrong reason, a refactor that changes behavior under load, or a design that breaks on mobile. If you can't spot it, you're signing off on whatever shows up.

## Teams that skip levels fail

I see it happen. A team jumps from Level 1 to Level 4 because its leadership read a blog post about agent squads. The agents then produce mountains of low-quality code, because the team never agreed on what quality means.

The order matters. Shared practices come before context, context comes before agent teams, and agent teams come before AI-native workflows. Each level needs the previous one, the same way clean code needs good names, and good names need you to know what you're modelling.

A big AI budget doesn't let you skip the boring parts. In the next few years, I expect the companies that climb one level at a time to come out ahead.

## Your next step depends on your level

At Level 0 or 1, decide as a team how to use these tools before you buy more licenses. Write it down, commit it to the repo, and review it every week or month as the tools evolve.

At Level 2 or 3, look for missing context. Think of what a new hire would learn in week one about your codebase, product, or brand that your AI doesn't know. Write it down. An afternoon of rules and docs pays back for months.

Further up, look at the team. Ask how it needs to change so that AI amplifies what you already do well. That's a question for leadership, and a new tool won't answer it.

Whatever your level, write down what good looks like and hold your team to it.

![Library reading room with an open book on a wooden desk](/images/blog/2026-05-01/footer.webp)
