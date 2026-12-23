+++
title = "Trabajar con la Puerta del Garaje Abierta"
description = "Si enseñas tu trabajo cuando todavía puede cambiar, la gente puede ayudarte. Cómo hacerlo y cómo avisar a la gente adecuada."
draft = false
[taxonomies]
tags = [ "communication", "leadership", "career", "mentoring" ]
[extra]
tldr = "Enseña tu trabajo mientras aún puede cambiar, para que la gente pueda ayudarte. Luego publícalo donde lo lea la gente adecuada, con suficiente contexto y una pregunta clara."
subtitle = "Enseña el trabajo pronto y avisa a la gente adecuada"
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

El escritor Robin Sloan tiene una frase para enseñar tu trabajo antes de terminarlo: trabajar con la puerta del garaje abierta. El investigador [Andy Matuschak](https://notes.andymatuschak.org/Work_with_the_garage_door_up) la convirtió en una práctica. Deja sus notas y sus ideas a medio hacer visibles para cualquiera que pase por delante.

En el trabajo solemos hacer lo contrario. Levantamos la puerta cuando el coche está pulido y aparcado, y entonces ya nadie puede ayudar con él.

Ábrela antes, y avisa a la gente adecuada de que está abierta.

<!-- more -->

Eso significa enseñar el borrador con los nombres de variables feos, o el experimento que llevas a medias.

## Una puerta cerrada da seguridad

Una puerta cerrada te protege, porque nadie juzga un desorden que no puede ver. Así que escondes los borradores, y solo subes el código cuando está lo bastante limpio para sobrevivir a una revisión.

Para entonces, ya has tomado cada decisión importante en privado. También te has perdido los momentos en los que un compañero podría haberte ayudado con alguna.

## La gente puede cambiar lo que ve

Cuando la gente ve el trabajo en marcha, todavía puede cambiarlo. Un compañero detecta el callejón sin salida antes de que le dediques otro día. Un junior hace la pregunta "tonta" que resulta ser el problema de verdad. En el [pair programming](/es/blog/effective-pair-programming/), esto pasa en directo.

Los juniors también aprenden que los seniors se atascan. Cuando un junior te ve atascado, buscando en Google un error que "deberías" conocer, ve cómo es un día normal.

Yo viví esto con [bashunit](/es/blog/bashunit/), mi librería de testing para bash. La publiqué imperfecta, y la gente que miró dentro la moldeó con avisos de bugs, peticiones de features y pull requests. Pasó lo mismo con [Phel](/es/blog/phel-first-release/) y con [mi carpeta `.claude` pública](/es/blog/inside-the-claude-folder/). Es [el espíritu del open source](/es/blog/open-source-software/).

## Una puerta abierta no basta

Abres un PR, escribes notas en un documento compartido y esperas a que llegue la ayuda. No llega, porque nadie sabe que hay algo que mirar.

Hacer público tu trabajo es el primer paso. El segundo es elegir quién debería verlo y avisarle.

## Publica donde lee la gente adecuada

Cada canal tiene sus lectores, y cada uno espera cosas distintas:

- **`#general`.** Lo lee toda la empresa. Publica solo lo que le importa a todo el mundo.
- **`#engineering`.** Lo lee el equipo técnico. Aquí va un update de trabajo en marcha.
- **`#insights`.** Se apunta quien tiene interés, para novedades del sector y señales de clientes. Es útil, pero nadie tiene que leerlo.
- **`#random`.** Nadie tiene que leerlo. Di lo que quieras.

En el canal equivocado, el mismo update es ruido, o no lo ve nadie.

## Un buen update responde a las primeras preguntas

_"Eh, he subido algo"_ no le da a nadie lo suficiente para ayudarte. Añade el contexto que necesita quien lo lee para responder sin preguntarte nada antes.

Digamos que voy por la mitad de un piloto: una nueva forma de trocear y [revisar pull requests](/es/blog/pull-request-vs-pair-prog/), probada en un equipo. No espero al final. Publico un update corto en `#engineering` que dice dónde estoy atascado y pide una sola cosa. _"¿Alguien ha probado esto con un monorepo?"_ recibe respuestas.

Cuando el piloto termina, publico el resultado en el mismo canal:

- **Qué probé** y por qué importaba.
- **Qué funcionó**, con un antes y un después concretos.
- **Qué no.** Esta es la parte más útil.
- **Cómo probarlo** en tu propio equipo.

Con eso, otro equipo puede copiar el experimento o decirme por qué no le va a funcionar. Es [Ship, Show, Ask](/es/blog/ship-show-ask/) aplicado a más cosas que los pull requests.

## Empieza por una cosa esta semana

Elige un experimento, un borrador o algo en lo que estés atascado. Ponlo donde la gente pueda verlo. Luego avisa en el canal adecuado de que está ahí, y haz una pregunta.

Recibirás ayuda que no esperabas y enseñarás algo a alguien sin pretenderlo. La próxima vez, enseñar trabajo sin terminar te dará menos miedo.

{% <kudos> %}
Gracias a mi compañero Aike, que me dio la idea en una de nuestras conversaciones sobre hacer visible el trabajo.
{% </kudos> %}

![Dos torres de oficinas de cristal vistas desde abajo, con un cielo nublado entre ellas](/images/blog/2026-07-14/footer.webp)
