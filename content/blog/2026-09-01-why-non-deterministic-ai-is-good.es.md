+++
title = "Por Qué Es Bueno que la IA No Sea Determinista"
description = "El mismo prompt te da una respuesta distinta cada vez. Cómo usar esa variedad y cómo limitarla cuando solo hay una respuesta correcta."
draft = true
[taxonomies]
tags = [ "ai", "software", "psychology" ]
[extra]
tldr = "El mismo prompt te da respuestas distintas, y puedes aprovecharlo. Lánzalo varias veces y quédate con la mejor, y limita la variedad cuando solo haya una respuesta correcta."
subtitle = "Cómo usar la variedad y cuándo limitarla"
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

Lancé el mismo prompt dos veces y obtuve dos respuestas distintas. Mi primer instinto fue pensar que estaba roto. Me llevó un rato ver que la diferencia entre las dos era la parte útil.

<!-- more -->

## Los programadores esperamos siempre la misma salida

Como programadores nos enseñan a confiar en la repetibilidad: la misma entrada da la misma salida. Cuando un test pasa una vez y falla la siguiente, o un build sale distinto, lo tratamos como un bug. Así que cuando un [LLM](/es/blog/the-levels-of-ai-adoption/) (un modelo de lenguaje de gran tamaño) lo dice de otra forma en la segunda llamada, también queremos llamarlo bug.

Funciona así por diseño.

## La aleatoriedad permite al modelo encontrar alternativas

Un modelo escribe un token cada vez (una palabra, o un trozo de una). Si siempre elige el token más probable, el texto sale plano y repetitivo. Así que elige al azar entre los probables, y así llega a otras respuestas plausibles.

Un ajuste llamado _temperatura_ controla cuánto azar hay en esa elección. Cerca de cero, las respuestas son más consistentes, y pierdes variedad.

## Lanza un prompt tres veces y compara

Cuando lanzo el mismo prompt tres veces, obtengo tres formas de estructurar una función, o tres tonos para el mismo texto. Es una forma barata de explorar varias opciones a la vez.

Antes preguntaba una vez y aceptaba la respuesta. Ahora pregunto varias veces y elijo.

## Algunas tareas tienen una sola respuesta correcta

La variedad estorba cuando solo una respuesta es correcta, como en matemáticas, extracción de datos, formatos estrictos o llamadas a herramientas. Ahí puedes limitarla:

- Pon una temperatura baja.
- Pide una salida estructurada que siga un schema.
- Valida el resultado y reintenta cuando falle.
- Puntúa muchas ejecuciones con evals, porque un solo assert solo comprueba una.

Recorre tu pipeline y decide qué partes necesitan ese control y cuáles ganan con la variedad.

## Un setup más cuidado te da mejores respuestas

No puedo elegir qué respuesta me toca, pero sí lo que el modelo ve antes. En el agentic coding, eso importa más que el modelo: `CLAUDE.md`, convenciones del proyecto, skills, slash commands, plantillas, ejemplos, herramientas conectadas y los límites de `settings.json`.

Con un setup flojo, las respuestas van en todas direcciones. Con uno cuidado, se quedan cerca de lo que es buen código en este repo. La aleatoriedad es la misma, pero aprovecho más respuestas.

Por eso sigo trabajando en la [carpeta `.claude/`](/es/blog/inside-the-claude-folder/), en guías de estilo y ficheros de memoria, y en [skills bien acotados](/es/blog/skills-over-agents/).

## Un LLM se parece más a un colega que a una función

Una función da una salida por entrada. Un colega te da un borrador distinto cada mañana, y a eso no lo llamas bug.

Si tu equipo está bloqueado con la "reproducibilidad" y persigue seeds (el número que fija el azar), comprueba primero si la tarea tiene una sola respuesta correcta. Si la tiene, limita la variedad. Si no la tiene, lanza el prompt tres veces y quédate con la mejor.

![Árboles altos de distintas formas y tonos de verde en un parque iluminado por el sol](/images/blog/2026-09-01/footer.webp)
