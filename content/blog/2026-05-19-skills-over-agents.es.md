+++
title = "Skills por Encima de Agents"
description = "Por qué escribo skills de Claude Code antes que agentes especializados. Un skill se carga cuando hace falta, vive en tu repo y sobrevive al modelo."
draft = false
[taxonomies]
tags = [ "ai", "software", "craftsmanship", "productivity", "developer-tools" ]
[extra]
tldr = "Los agentes de código se parecen entre sí y cambian cada año. El contexto que cargan decide la calidad de su trabajo, así que construye una librería de skills que viva en tu repo."
subtitle = "Lo que enseñas al agente importa más que cuál eliges"
static_thumbnail = "/images/blog/2026-05-19/cover.webp"
series = "ai"
series_order = 7
reading_time = 4
related_posts = [
  "blog/2026-04-17-inside-the-claude-folder.md",
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2020-03-05-extreme-programming-explained.md",
  "readings/2018-06-04-clean-architecture.md",
]
+++

Cada mes salen benchmarks nuevos de [Claude Code](/es/blog/inside-the-claude-folder/), Codex y Gemini CLI, y un debate nuevo sobre cuál es más listo, más rápido o más barato.

Llevo un año metiendo agentes en proyectos reales. Los skills que les escribí mejoraron mis resultados más que la elección del agente.

<!-- more -->

## Los agentes de código se parecen

Todo agente de código tiene las mismas partes: un modelo de lenguaje, un programa que lo ejecuta y acceso a tus ficheros. Lee, razona y escribe, y no está entrenado para tu proyecto en particular.

Dos equipos pueden usar el mismo agente con resultados muy distintos. Uno entrega código limpio y testeado. El otro entrega basura que parece buena. El primero le enseñó al agente su forma de trabajar.

## Un modelo listo no conoce tu proyecto

No le darías tus impuestos a un genio que nunca ha leído una ley fiscal. Se los darías a un asesor con 20 años de declaraciones, que sabe qué deducciones aplican, qué tiene que presentar tu negocio y qué errores hacen saltar las alarmas.

Un agente de IA tiene el mismo hueco. El modelo puede razonar sobre código y escribir soluciones, pero no conoce tus capas hexagonales. No sabe que una entidad de dominio no debe importar código del framework, ni que cada feature empieza con un test que falla.

Ese hueco lo cierras con un skill.

## Los skills cargan contexto bajo demanda

Un skill es un fichero markdown en `.claude/skills/` que describe un procedimiento, un patrón o un trozo de conocimiento del dominio.

Al arrancar, el agente lee solo el nombre y la descripción de cada skill. Carga el skill entero cuando la tarea encaja, y sigue los enlaces a los ficheros de referencia solo cuando necesita más detalle.

Así que veinte skills casi no cuestan nada hasta que uno encaja con la tarea. Un agente especializado carga sus instrucciones enteras cada vez que arranca, y cada uno que añades es un coste fijo.

{% <deep_dive title="Un ejemplo real de skill"> %}

```
.claude/skills/
  code-review/
    SKILL.md              # instrucciones principales
    reference/
      solid-checklist.md  # ejemplos SOLID detallados
      test-patterns.md    # guías de calidad de tests
```

El `SKILL.md`:

```markdown
---
description: "Revisar cambios de código por violaciones de SOLID, calidad de tests y alineación de arquitectura"
allowed-tools: Read, Grep, Glob
argument-hint: "[fichero o PR]"
---

# Code Review

Revisa cambios de código contra las convenciones del proyecto.

## Pasos

1. Leer el diff o los ficheros indicados
2. Revisar arquitectura: la capa de dominio no importa framework, la infraestructura se mantiene delgada
3. Revisar principios SOLID (ver reference/solid-checklist.md para patrones)
4. Revisar calidad de tests: los tests verifican comportamiento, no detalles de implementación
5. Señalar problemas con el principio concreto violado y una propuesta de fix

## Output

Para cada issue encontrado:
- Fichero y línea
- Qué está mal (qué principio o convención)
- Cómo sería el fix
```

El agente ve la descripción en su lista de skills. Cuando pides una revisión, carga `SKILL.md`. Si necesita un patrón [SOLID](/es/readings/clean-architecture/), lee el fichero de referencia.

{% </deep_dive> %}

![Un potro trota hacia la valla mientras un hombre con gorra lo observa](/images/blog/2026-05-19/middle.webp)

## Casi todo lo que necesitas son skills

Ya cubrí los [agentes especializados](/es/blog/inside-the-claude-folder/#agents-roles-especializados). Son workers aislados con su propio prompt y sus herramientas, y van muy bien para trabajo en paralelo.

Cada uno tiene un solo rol y un prompt fijo. Si quieres tres tipos de revisión, o escribes tres agentes o lo metes todo en uno. Con skills, un solo agente carga el que encaja con la tarea, y el contexto se mantiene pequeño.

Mi regla práctica:

- Usa un **skill** cuando necesitas un procedimiento o un patrón. De `phel-lang`: `/gh-issue` (de issue a PR), `/commit` (commit convencional), `/refactor-check` (revisión SOLID).
- Usa un **agente** cuando necesitas aislamiento. De `phel-lang`: `tdd-coach` (pairing de [TDD](/es/blog/test-driven-development/)), `clean-code-reviewer` (revisión de PR), `domain-architect` (exploración de arquitectura).

Si tienes que empezar por uno de los dos, empieza por los skills.

## Tus skills sobreviven al modelo

Los modelos mejoran cada mes, y el mejor de este año es la base del siguiente. Cuando aparece una herramienta mejor, cambias.

Tus skills se quedan. Guardan tu dominio, tus convenciones y tu arquitectura, y viven en tu repo junto al código. Dale tus skills a un modelo nuevo y podrá trabajar a tu manera desde el primer día.

## Empieza con el primer prompt repetido

No necesitas 20 skills el primer día. Necesitas el primero, y sabrás cuál es la segunda vez que teclees el mismo contexto.

En [`phel-lang`](https://github.com/phel-lang/phel-lang), cada sesión pegaba el mismo texto: lee la issue #N, crea la rama según las etiquetas, TDD, abre el PR. A la tercera lo saqué a un skill `/gh-issue`. Ahora tecleo `/gh-issue 142`, y el agente lee la issue, crea `fix/...` o `feat/...` según las etiquetas, escribe primero el test que falla, implementa el cambio y abre el PR.

No tienes que escribir el skill desde cero. Pídele al agente: _"Lee este proyecto y escribe un skill mínimo de code review basado en lo que veas."_ Recoge tus convenciones y redacta una primera versión. Luego tú añades lo que le faltó, quitas lo que no aplica y afinas la descripción, que es lo que el agente usa para decidir cuándo cargar el skill.

El segundo skill suele venir de un error. Cuando el agente rompa una convención, escribe un skill que enseñe el camino correcto.

Cada skill es un fichero markdown de unas 50 líneas, y te ahorra explicar lo mismo en cada sesión. Mira tus últimas sesiones y busca algo que hayas tecleado dos veces. Ese es tu primer skill.

![Un hombre con gorra y chaqueta azul mira a un potro tras una valla](/images/blog/2026-05-19/footer.webp)

---

{{ <youtube id="CEvIs9y1uog" /> }}
