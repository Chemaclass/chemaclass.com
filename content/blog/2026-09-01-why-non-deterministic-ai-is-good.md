+++
title = "Why Non-Deterministic AI Is Good"
description = "The same prompt gives you a different answer each time. How to use that variety, and how to limit it when only one answer is right."
draft = true
[taxonomies]
tags = [ "ai", "software", "psychology" ]
[extra]
tldr = "The same prompt gives you different answers, and you can use that. Run it a few times and pick the best one, and limit the variety when only one answer is right."
subtitle = "How to use the variety, and when to limit it"
static_thumbnail = "/images/blog/2026-09-01/cover.webp"
series = "ai"
series_order = 10
related_posts = [
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
  "blog/2026-03-01-idealism-vs-pragmatism.md",
]
related_readings = [
  "readings/2024-01-26-the-lean-startup.md",
  "readings/2016-09-01-sprint.md",
  "readings/2016-10-01-the-pragmatic-programmer.md",
]
+++

I ran the same prompt twice and got two different answers. My first instinct was to call it broken. It took me a while to see that the difference between the two was the useful part.

<!-- more -->

## Programmers expect the same output every time

As programmers, we're trained to trust repeatability: the same input gives the same output. When a test passes once and fails the next time, or a build comes out different, we treat it as a bug. So when an [LLM](/blog/the-levels-of-ai-adoption/) (a large language model) phrases things differently on the second call, we want to call that a bug too.

It works that way by design.

## Randomness lets the model find alternatives

A model writes one token at a time (a word, or a piece of one). If it always picks the most likely token, the text comes out flat and repetitive. So it picks at random among the likely ones, and that's how it reaches other plausible answers.

A setting called _temperature_ controls how random that pick is. Near zero, the answers get more consistent, and you lose variety.

## Run a prompt three times and compare

When I run the same prompt three times, I get three ways to structure a function, or three tones for the same text. It's a cheap way to explore several options at once.

I used to ask once and accept the answer. Now I ask a few times and choose.

## Some tasks have one right answer

Variety hurts when only one answer is right, as in math, data extraction, strict formats, or tool calls. You can limit it there:

- Set a low temperature.
- Ask for structured output that follows a schema.
- Validate the result, and retry when it fails.
- Score many runs with evals, since a single assertion only checks one.

Go through your pipeline and decide which parts need that control and which ones gain from variety.

## A tighter setup gives you better answers

I can't choose which answer I get, but I can choose what the model sees first. In agentic coding, that matters more than the model: `CLAUDE.md`, project conventions, skills, slash commands, templates, examples, connected tools, and the limits in `settings.json`.

With a loose setup, the answers go in every direction. With a tight one, they stay close to what good code looks like in this repo. The randomness is the same, but more of the answers are usable.

That's why I keep working on the [`.claude/` folder](/blog/inside-the-claude-folder/), on style guides and memory files, and on [well-scoped skills](/blog/skills-over-agents/).

## An LLM works more like a colleague than a function

A function gives you one output per input. A colleague gives you a different draft each morning, and you don't call that a bug.

If your team is blocked on "reproducibility" and chasing seeds (the number that fixes the randomness), check first whether the task has one right answer. If it does, limit the variety. If it doesn't, run the prompt three times and pick the best one.

![Tall trees of different shapes and shades of green in a sunlit park](/images/blog/2026-09-01/footer.webp)
