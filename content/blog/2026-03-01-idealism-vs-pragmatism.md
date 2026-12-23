+++
title = "Idealism vs Pragmatism"
description = "Doing things right against getting things done. What TDD, pair programming, and AI cost in practice, and how I choose under a deadline."
draft = false
[taxonomies]
tags = [ "ai", "software", "craftsmanship", "leadership" ]
[extra]
tldr = "Books describe the ideal version of each practice, and your codebase gets the one you had time for. Test first when you can, test after when you can't, and know which corners you cut."
subtitle = "Doing it right and getting it done"
static_thumbnail = "/images/blog/2026-03-01/cover.webp"
series = "ai"
series_order = 4
related_posts = [
  "blog/2021-08-01-test-driven-development.md",
  "blog/2024-03-28-effective-pair-programming.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2020-03-05-extreme-programming-explained.md",
  "readings/2020-08-16-advance-web-application-architecture.md",
  "readings/2018-06-04-clean-architecture.md",
  "readings/2016-05-01-clean-code.md",
]
+++

You believe in clean architecture, thorough tests, and disciplined processes. You also shipped an ugly fix at 11pm last month, because the system was down and users were waiting.

Both of those are you. This work needs the idealist and the pragmatist, and you have to choose which one leads each time.

<!-- more -->

## Each side fails without the other

**Idealism** means clean code, tested behavior, shared understanding, and principled design. When you drop it, each shortcut makes the next one easier, and you end up maintaining a system you'd rather not touch. Poor software quality cost US companies [$2.41 trillion in 2022](https://web.archive.org/web/20240110163603/https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/), with technical debt as a major driver.

**Pragmatism** means working with deadlines, incomplete information, limited resources, and changing requirements. When you drop it, you spend weeks perfecting an abstraction that the business abandoned two sprints ago.

With idealism alone, you write beautiful code that nobody uses. With pragmatism alone, you ship something that works today and falls apart later.

## TDD: the benefit and the cost

I believe in [test-driven development](/blog/test-driven-development/): write a failing test, make it pass, then clean up the code. It makes me decide what I want before I build it, and I can refactor the result with confidence.

A [study across four teams at Microsoft and IBM](https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf) measured both the benefit and the cost. With TDD, defect density went down by 40-90%, and development time went up by 15-35%.

{% <deep_dive title="More on the study"> %}

The [study](https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf) covered four teams: three at Microsoft (Windows, MSN, Visual Studio) and one at IBM working on device drivers. Each TDD team was compared against a similar team on the same product, using the same languages and tools, under the same senior manager. The only difference was TDD.

The IBM team saw a 40% reduction in defect density. The Microsoft teams ranged from 60% to 90%. As Nagappan, one of the authors, noted, "over a development cycle of 12 months, 35 percent is another four months, which is huge." Every manager still considered it worth it, because the savings in maintenance after the release more than made up for it.

The teams adopted TDD voluntarily. That may explain part of the result, because you apply a practice better when you chose it yourself.

{% </deep_dive> %}

The cost is higher when you explore. In a new domain, before you know the right abstractions, writing the tests first is like drawing a map of a place you haven't seen. Sometimes you need throwaway code to understand the problem.

{% <deep_dive title="When test-first meets the unknown"> %}

TDD works best when you can say _"I know what this should do and I'll specify it first."_ When all you can say is _"I'm not sure what this should do yet,"_ write the tests after, or skip them while you explore.

Once you understand the problem, go back and write the tests, so that what you learned stays in the code. You reach the ideal by a longer path.

As I discussed in [TDD vs BDD](/blog/tdd-vs-bdd/), the strength of TDD is its feedback loop, and you need to know what feedback you're looking for. While you're still working that out, forcing the loop can slow you down more than it helps.

{% </deep_dive> %}

The idealist says _"always test first."_ The pragmatist says _"test when it makes sense."_ I test first when I can and after when I can't, and either way the tests get written.

## Pair programming: the ideal and the overhead

[Pair programming](/blog/effective-pair-programming/) is one of the best practices a team can adopt. Two people work on one problem and review each other's code as they go. Knowledge spreads, and each of you catches what the other misses.

It also has a cost. You both need the same free hours, the same focus, and a similar level of energy. In a team spread across time zones, the shared hours are already few. If you fill them with pairing, there's little room left for deep work on your own. Some problems go better with one person concentrating for three hours than with two people half concentrating for six.

{% <deep_dive title="Pairing patterns and their trade-offs"> %}

There are several pairing patterns, such as Driver-Navigator, Ping-Pong, and Tourist Guide, and each one fits a different context.

There are also habits that ruin a session. The Silent Partner lets the other person do all the work. The Dictator won't let go of the keyboard. The Philosophical Pair spends the whole session debating names and writes no code.

Pairing works best when both people are engaged, the problem gains from two points of view, and the session has a clear scope. If one of those is missing, you're pairing out of habit.

[Pull requests and pair programming](/blog/pull-request-vs-pair-prog/) can live in the same team. Sometimes an asynchronous review is enough, and sometimes you need to talk it through in real time. It depends on the problem, the people, and the moment.

{% </deep_dive> %}

You pair to build shared understanding and to catch mistakes early. If another approach gives you that in your context, use it.

![A hand-cut stone tunnel opening onto a dirt path lined with olive trees](/images/blog/2026-03-01/middle.webp)

## AI: from skeptic to squad leader

A year ago, I was skeptical about AI coding assistants. I expected a tool that doesn't understand architecture or care about maintenance to produce code that looks impressive and decays fast. I wrote about it in [AI gives you speed, not quality](/blog/ai-gives-you-speed-not-quality/).

I still have that concern. Since then, the tools have improved, and I use them differently.

### Other engineers resist it, and I get why

The reactions from other engineers surprise me more than the technology: fear, skepticism, flat-out rejection. I was there too. You spend years mastering something, and now a machine does part of it. That feels personal. But holding on to how things were won't protect the craft, and it will slow down your own growth.

### I treat agents as a team

You can use AI as a better autocomplete, with one assistant, one chat, and one stream of code. I started treating agents as a team. One thinks about architecture, one writes the first draft, one reviews it and spots bugs, and one writes tests. When they [collaborate](/blog/build-your-own-team-of-agents/), I get the code faster, and it's better structured.

AI writes a lot of code in seconds. It doesn't care about readability, edge cases, or what the codebase will look like in six months. You still have to own that code, understand it, and feel good about shipping it.

I used to think AI couldn't write clean code. Then I tried it on my terms, with [proper context](/blog/mcp-giving-your-ai-agent-the-right-context/), rules, conventions, specialized roles, and quality gates. With that setup, it can write good code. Sometimes it needs a few iterations, but so do we, and it doesn't get tired between them. The result is often better than what I'd write alone under time pressure.

None of this works if you don't know what good architecture looks like. You need to have read the books, tried things, failed, and learned what a design decision means for your project. With that experience, you can tell when the AI gets it wrong. Without it, you get garbage that looks confident, and you don't notice.

### AI lets me keep my ideals under a deadline

AI made me more idealistic. TDD and pair programming used to compete with deadlines, and now they don't have to.

I like to practice TDD, and recently I tried a dedicated agent to help me with the tests. It's surprisingly good. My [TDD coach](/blog/build-your-own-team-of-agents/) guides the red-green-refactor cycle, and an explorer reads the codebase before I touch it. I also have a clean code reviewer, a domain architect, a React reviewer, and a docs maintainer.

If I add logic without a test, the TDD agent catches it. 100% code coverage used to be a goal you set in a retro and abandoned by sprint three. With an agent enforcing it, the project keeps it.

I still pair with real people on complex topics. That conversation has a depth AI doesn't reach, especially when a trade-off needs experience and judgment. Day to day, I always have a pairing agent with me. I bounce ideas off it, challenge an approach, talk through edge cases, and explore a design before I commit to it.

When deadlines got tight, I used to drop TDD. With this setup, I keep it.

{% <deep_dive title="My setup"> %}

I use Claude for everything. [Claude Code](/blog/inside-the-claude-folder/) with Opus or Sonnet writes the code: it reads the codebase, follows the conventions, runs the tests, and opens the PRs. For brainstorming, architecture discussions, and documentation drafts, I use the Claude app and Claude as a coworker. Inside my IDE, the plugins I already have are enough. I tried Copilot and Cursor, and they're not for me.

An agent that follows my TDD commands and a chat about design patterns are two different workflows, and I use both.

Claude, Codex, Gemini, and others have similar products, and they get better every month. That competition is good for us as users. As of today, Claude Code seems to be the strongest option for how I work. I have no loyalty to a brand, though. If Anthropic stopped pushing forward and a competitor became clearly better, I'd switch without hesitation.

{% </deep_dive> %}

I was wrong about AI in the way idealists often are. I measured it against perfect code and found it lacking. The realistic comparison is the same team writing the same imperfect code, more slowly.

It's still early, and engineers who learn to lead agents will have an advantage over those who race against them.

## Know which corners you cut

TDD, pairing, and AI follow the same pattern. The ideal version is in the books, and the pragmatic version is in your codebase, written under pressure. You need both.

The next time you ship a fix at 11pm, you'll know which corners you cut, why, and what to go back for.

![Olive branches heavy with black olives, with the sun shining through the leaves](/images/blog/2026-03-01/footer.webp)
