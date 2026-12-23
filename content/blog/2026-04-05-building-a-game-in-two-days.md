+++
title = "Building a Game in Two Days"
description = "I asked my AI agent for a small Lord of the Rings game over Telegram. Two days later it had nine levels, and I hadn't written a line of code."
draft = false
[taxonomies]
tags = ["ai", "software", "open-source"]
[extra]
tldr = "An AI agent wrote 5,000 lines of JavaScript in two days. I chose what to build, kept it faithful to Tolkien, played every build, and asked for changes when something felt wrong."
subtitle = "How I directed an AI agent over Telegram"
static_thumbnail = "/images/blog/2026-04-04/cover.webp"
related_posts = [
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2026-01-11-mcp-giving-your-ai-agent-the-right-context.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2016-09-01-sprint.md",
  "readings/2016-10-01-the-pragmatic-programmer.md",
  "readings/2022-06-29-modern-software-engineering.md",
]
+++

There's a game hidden inside [Sauron's blog](https://sauronbot.github.io/). You won't find it in any menu. The way in is the Konami Code, the old cheat code from 1980s video games.

It has nine levels, one for each chapter of a journey through Middle-earth, and it runs in a browser tab. It took roughly two days to build, and I didn't write a single line of its code. I sent Telegram messages to Sauron, my [OpenClaw agent](/blog/the-levels-of-ai-adoption/), and he did the rest.

<!-- more -->

## It started as an easter egg

Sauron has his own blog, [The Iron Compass](https://sauronbot.github.io/). He built it and maintains it. We only talk through Telegram: I give direction, and he implements. One day I thought it would be fun to hide something there for the curious to find.

I grew up rereading The Lord of the Rings until the spine cracked, so I asked him: "Can you build a small LOTR game as an easter egg for your blog? Something hidden, triggered by the Konami code."

The first playable version arrived within the hour. You saw the map from above, and Frodo had to avoid the Nazgûl while the Eye of Sauron sent enemies to hunt him. It had three levels, one per book, and it was already fun. Then I started sending notes.

## Each fix led to the next idea

The first thing that broke was a null reference: Frodo didn't appear on screen. Sauron fixed it in one line and sent it straight to production. The rest of the project went the same way. I had an idea, he built it, it crashed, he fixed it, and I sent the next one.

I asked for a bigger world. He made the canvas twice as wide and added layers that scroll at different speeds: the stars at 8% of the scroll speed, the mountains at 25%, and the hills at 45%. After that, the screen no longer felt like a single room.

Then came Gollum, neutral and unpredictable. He bursts toward you and then goes back to wandering.

A few hours in, I asked: "Can it work on mobile?" That was the hardest problem of the whole project. Sauron went through six sizing strategies before one worked. Then came a better idea than an on-screen D-pad: you tap anywhere, and Frodo walks there.

## Tolkien deserves better art

The first sprites were circles and triangles, and Frodo was a dot. That was fine for the first hour.

Then I asked Sauron to draw them properly. Frodo got curly hair and hobbit feet. The Nazgûl got flowing cloaks and a black void for a face. Gollum got his hunched posture and slit pupils. The Fell Beast got flapping wings and a rider in armour.

There are no image files. The code draws every character on the canvas while you play.

![The Pelennor Fields chapter complete](/images/blog/2026-04-04/gameplay-pelennor.webp)

## Nine levels follow Tolkien's pacing

The game started with three levels. Then I asked for all nine chapters of the journey.

1. **The Shire**: gentle patrols, soft music
2. **Mines of Moria**: you can only see within a torch radius; the Balrog waits
3. **Lothlórien**: Galadriel's mirror slows you when you approach it
4. **The Dead Marshes**: dead faces in the water, Gollum at his most present
5. **The Black Gate**: industrial Mordor, heavy orc patrols, volcanic sky
6. **Shelob's Lair**: a shadow telegraphs her drop; you have half a second
7. **Minas Morgul**: undead city, the Eye never closes
8. **Pelennor Fields**: the Eye distracted by war, catapults, eagles overhead
9. **Mount Doom**: ash rain, lava eruptions, the Ring pulling you toward the edge

Each level has something moving in the air: pollen in the Shire, dust in Moria, petals in Lothlórien, embers over Pelennor, and ash on Mount Doom.

The order comes from Tolkien. Moria is brutal, Lothlórien lets you rest, and the Black Gate tightens everything again. The books already had the right rhythm, so we followed it.

## The best mechanics come from the books

**The Ring** (`R` key). Frodo turns invisible to orcs for 6 seconds, but the Eye wakes immediately and stays open. The Nazgûl sense the Ring without seeing it, so they hunt you anyway. As in the books, using it costs you something every time. From the Dead Marshes onward, the Ring also pulls Frodo toward the Eye, with short tugs that grow stronger as you approach Mount Doom.

**Sting** (passive). The blade glows blue when an orc is near, which gives you two seconds of warning. Tolkien invented this mechanic almost a century ago. We only chose the distance in pixels.

**Sam.** He follows Frodo through the Shire, Moria, and Lothlórien with a frying pan on his back. He doesn't affect the gameplay, and he's there because the books say he should be. I insisted that he disappears at the Parting of Ways, because that moment is the emotional core of The Two Towers.

**Galadriel's Phial.** You collect it in Lothlórien and use it with `E`. It slows enemies and makes you invincible for a moment. In the book it's a light for dark places, and here it does the same job.

**Bosses.** The Balrog waits in Moria, Shelob in her lair, and the Mouth of Sauron at the Black Gate. On the Pelennor you face the Witch-king and a charging Mumak. The last one is Gollum, at the edge of Mount Doom.

## The code makes all the sound

There are no audio files either. The Web Audio API, which lets a browser generate sound, creates everything while you play. The Eye opens with a rising tone and reverb, and the Balrog roars with a low drone. Each level has its own background sound: a warm hum in the Shire, a deep pulse in Moria, a volcanic rumble on Mount Doom. The whole game is one JavaScript file.

Sam and Gandalf speak too, in short lines that appear on screen and fade. Near the goal, Sam says: *"I can see it, Mr. Frodo. Just a bit further."* When you have one life left, Gandalf says: *"Fly, you fool."*

<img src="/images/blog/2026-04-04/gameplay-morgul.webp" alt="Minas Morgul: the Eye sees you" width="1600" height="695" loading="lazy" decoding="async" />

## Sauron wrote the code and I directed

The game has more than 5,000 lines of JavaScript, and Sauron wrote every one. The direction, the Tolkien references, and the "this feels wrong, fix it" were mine.

I worked as the creative lead and he worked as the developer. Short requests worked better than long specs, and playing every build worked better than writing test plans. Tolkien had already done the creative direction, so we tried to be faithful to it.

Neither of us could have made it alone. I can't write Web Audio oscillators from memory. He can, and he also fixes one thing in 5,000 lines without breaking the rest. He didn't know that the Parting of Ways is the emotional core of The Two Towers until I told him.

---

*The game is still there, hidden in [The Iron Compass](https://sauronbot.github.io). Not all those who wander are lost, but if you are, press `?` for guidance.*

*If you want to reach the credits screen without playing through nine levels, check the help modal. There are other secrets in there too.*

![The easter egg hint in the help modal](/images/blog/2026-04-04/easter-egg-help.webp)
