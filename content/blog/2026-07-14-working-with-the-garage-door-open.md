+++
title = "Working With the Garage Door Open"
description = "If you show your work while it can still change, people can help you. How to do it, and how to tell the right people that it's there."
draft = false
[taxonomies]
tags = [ "communication", "leadership", "career", "mentoring" ]
[extra]
tldr = "Show your work while it can still change, so people can help. Then post it where the right people will read it, with enough context and one clear question."
subtitle = "Show the work early, and tell the right people"
static_thumbnail = "/images/blog/2026-07-14/cover.webp"
series = "leadership"
series_order = 8
related_posts = [
  "blog/2026-04-17-inside-the-claude-folder.md",
  "blog/2025-04-12-ship-show-ask.md",
  "blog/2024-03-28-effective-pair-programming.md",
]
related_readings = [
  "readings/2022-09-30-dare-to-lead.md",
  "readings/2024-04-17-radical-candor.md",
]
+++

The writer Robin Sloan has a phrase for showing your work before it's finished: working with the garage door open. The researcher [Andy Matuschak](https://notes.andymatuschak.org/Work_with_the_garage_door_up) turned it into a practice. He leaves his notes and half-baked ideas visible to anyone walking past.

At work, we usually do the opposite. We raise the door once the car is polished and parked, when nobody can help with it anymore.

Open it earlier, and tell the right people that it's open.

<!-- more -->

That means showing the draft with the ugly variable names, or the experiment you're halfway through.

## A closed door feels safe

A closed door protects you, because nobody judges a mess they can't see. So you hide the drafts, and you only push the code once it's clean enough to survive a review.

By then, you've made every real decision in private. You also missed the moments when a colleague could have helped you with one.

## People can change what they can see

When people see the work in progress, they can still change it. A teammate spots the dead end before you sink another day into it. A junior asks the "dumb" question that turns out to be the real problem. In [pair programming](/blog/effective-pair-programming/), this happens live.

Juniors also learn that seniors struggle. When a junior watches you get stuck and google an error you "should" know, they see what a normal day looks like.

I lived this with [bashunit](/blog/bashunit/), my bash testing library. I shipped it imperfect, and the people who looked inside shaped it with bug reports, feature requests, and pull requests. The same happened with [Phel](/blog/phel-first-release/) and [my public `.claude` folder](/blog/inside-the-claude-folder/). It's [the open-source way](/blog/open-source-software/).

## An open door isn't enough

You open a PR, write notes in a shared doc, and wait for help to arrive. It doesn't, because nobody knows there's something to look at.

Making your work public is the first step. The second is to choose who should see it and tell them.

## Post where the right people read

Each channel has its own readers, and they expect different things from it:

- **`#general`.** The whole company reads it. Post only what matters to everyone.
- **`#engineering`.** The tech team reads it. This is where a work-in-progress update belongs.
- **`#insights`.** Interested people opt in, for industry news and customer signals. It's useful, but nobody has to read it.
- **`#random`.** Nobody has to read it. Say whatever you want.

In the wrong channel, the same update is noise, or nobody sees it.

## A good update answers the first questions

_"Hey, I pushed something"_ doesn't give anyone enough to help you. Add the context a reader needs to answer without asking you anything first.

Say I'm halfway through a pilot: a new way to slice and [review pull requests](/blog/pull-request-vs-pair-prog/), tested on one team. I don't wait for the end. I post a short update in `#engineering` that says where I'm stuck and asks for one thing. _"Has anyone tried this with a monorepo?"_ gets answers.

When the pilot ends, I post the result in the same channel:

- **What I tried** and why it mattered.
- **What worked**, with a concrete before and after.
- **What didn't.** This is the most useful part.
- **How to try it** on your own team.

With that, another team can copy the experiment or tell me why it won't work for them. It's [Ship, Show, Ask](/blog/ship-show-ask/) applied to more than pull requests.

## Start with one thing this week

Pick one experiment, one draft, or one thing you're stuck on. Put it where people can see it. Then tell the right channel that it's there, and ask one question.

You'll get help you didn't expect, and you'll teach someone without meaning to. The next time, showing unfinished work will feel less scary.

{% <kudos> %}
Thanks to my colleague Aike, who gave me the idea in one of our conversations about making work visible.
{% </kudos> %}

![Two glass office towers seen from below, with a cloudy sky between them](/images/blog/2026-07-14/footer.webp)
