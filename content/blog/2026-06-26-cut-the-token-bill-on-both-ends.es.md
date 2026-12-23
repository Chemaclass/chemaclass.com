+++
title = "Recorta la Factura de Tokens"
description = "Caveman acorta lo que responde el agente, y RTK acorta lo que devuelve la terminal. Cabe más trabajo en la misma ventana de contexto."
draft = false
[taxonomies]
tags = [ "ai", "productivity", "developer-tools" ]
[extra]
tldr = "Caveman recorta lo que el agente te responde, y RTK lo que la terminal le manda. Mantienes el mismo modelo y los mismos prompts, y te cabe más trabajo en una sesión."
subtitle = "Respuestas más cortas y comandos con menos ruido"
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

Cada sesión con un agente de código gasta tokens en dos direcciones. El agente te escribe sus respuestas, y la terminal le manda su output al agente. Las dos cosas llenan la misma ventana de contexto, la cantidad de texto que el modelo puede manejar a la vez.

Estira la sesión lo suficiente y la ventana se llena. Las respuestas empeoran y la factura sube. Dos herramientas pequeñas recortan lo que sobra, una en cada lado.

<!-- more -->

Abre cualquier transcripción de sesión y mira los bloques más grandes. Tus prompts son pequeños al lado de estos:

- Respuestas del agente: cháchara, vacilaciones, repeticiones, "Sure! Happy to help...".
- Output de herramientas: logs de `npm install`, muros de texto de `git status`, volcados de `grep` con rutas completas.

Caveman acorta lo primero, y RTK acorta lo segundo.

## Caveman recorta la salida

**[Caveman](https://github.com/JuliusBrussee/caveman)** es un Agent Skill. Ejecuta `/caveman full` una vez y el agente deja de rellenar sus respuestas. Escribe con fragmentos y mantiene exactos los términos técnicos.

Instalación:

```bash
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/main/install.sh | bash
```

Quita:

- Artículos: a, an, the.
- Rellenos: just, really, basically, actually, simply.
- Cháchara: sure, of course, happy to.
- Vacilaciones: might, perhaps, it depends.

Mantiene:

- Bloques de código, errores exactos, rutas de archivo, comandos.
- Avisos de seguridad y operaciones destructivas, que sigue escribiendo con frases completas.

{% <deep_dive title="Antes y después"> %}

Modo normal:

> Sure! I'd be happy to help you with that. The issue you're experiencing is likely caused by an off-by-one error in your token expiry check. The middleware compares the current time using `<` when it should really be using `<=`. Here's the fix:

Modo caveman:

> Bug in auth middleware. Token expiry check use `<` not `<=`. Fix:

El fix es el mismo, y el bloque de código que viene después también. La prosa de alrededor se quedó más o menos en un cuarto.

{% </deep_dive> %}

Hay tres niveles: `lite`, `full` y `ultra`. Empieza en `full`, porque `ultra` se lee como un telegrama. Si una respuesta te queda demasiado seca, escribe `normal mode` y se relaja.

## RTK recorta la entrada

**[RTK](https://github.com/rtk-ai/rtk)** (Rust Token Killer) envuelve los comandos que ejecuta tu agente. Un hook reescribe `git status` como `rtk git status` por detrás, así que no tecleas nada extra.

Instalación:

```bash
brew install rtk
rtk init -g    # instala el hook que reescribe los comandos
```

Si más tarde `rtk gain` da error, se ha colado otra herramienta con el mismo nombre; instala desde el [repo](https://github.com/rtk-ai/rtk).

La versión envuelta quita el ruido antes de que llegue al agente: códigos de color, separadores repetidos, banners de `npm install`, timestamps largos.

Aquí tienes el mismo `git status`, en crudo y luego envuelto:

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

Es la misma información en la mitad de líneas. En un repo con movimiento, con decenas de archivos sin seguimiento, la diferencia es mayor.

```bash
rtk gain              # ver cuántos tokens te ha ahorrado
rtk gain --history    # desglose por comando
rtk discover          # escanea tu historial de agente buscando ganancias
```

RTK reporta [60-90% menos tokens](https://github.com/rtk-ai/rtk) en los comandos de desarrollo habituales.

Deja los errores y los stack traces exactamente como son. Si un filtro quita algo que necesitas, ejecuta ese comando con `rtk proxy <cmd>`.

## Las dos suman en cada turno

Cada herramienta ayuda un poco por separado. Juntas cubren las dos mitades de un turno: tú escribes el prompt, el agente ejecuta un comando, la terminal responde, el agente lo lee y luego te contesta. RTK encoge la mitad de la terminal y Caveman encoge la respuesta, así que cada turno cuesta menos y te caben más en una ventana.

Yo tengo un plan de 100 $/mes. Antes de añadirlas llegaba al límite semanal continuamente, a veces con un solo proyecto. Ahora corro varios proyectos en paralelo, y el límite casi no aparece.

## Instálalas una vez

Las dos instalaciones son globales. A partir de ahí sigues escribiendo `git status`, `grep` y `npm install` igual que siempre. El hook los reescribe por ti y Caveman se activa solo, así que no hay [hábitos](/es/readings/atomic-habits/) nuevos que aprender.

Si lo que más te molesta son las respuestas largas en cada arreglo, empieza por Caveman. Si son las inundaciones de output de `grep` y `npm install`, empieza por RTK. Puedes añadir la otra más tarde, que no se estorban entre sí.

Tras un tiempo de uso real, ejecuta `rtk gain` y mira tu propio número.

![Un tronco cortado cubierto de hiedra junto a un lago, rodeado de árboles verdes](/images/blog/2026-06-26/footer.webp)
