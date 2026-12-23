+++
title = "Los Niveles de Adopción de la IA"
description = "Seis niveles de adopción de la IA, desde pegar código en un chat hasta flujos diseñados para agentes. Encuentra el tuyo y mira qué hacer ahora."
draft = false
[taxonomies]
tags = [ "ai", "software", "leadership", "craftsmanship", "productivity", "developer-tools" ]
[extra]
tldr = "Seis niveles, desde pegar código en un chat hasta agentes que abren PRs mientras duermes. Localiza en cuál está tu equipo y sube de uno en uno."
subtitle = "De prompts copiados a equipos de agentes"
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

En un extremo de la adopción de la IA, pegas código en ChatGPT. En el otro, los agentes abren pull requests mientras duermes. La mayoría de empresas ya usa IA, y pocas saben en qué punto están entre esos dos extremos.

Yo veo seis niveles. Cada uno se apoya en el anterior, así que un equipo que se salta uno suele fracasar en el siguiente.

<!-- more -->

## Empezó en una segunda pestaña

Al principio, usar IA para programar era tener una segunda pestaña. Te atascabas con una función, pegabas el error en el chat, pegabas la respuesta de vuelta y rezabas para que funcionara.

[GitHub Copilot](https://github.com/features/copilot), sobre el Codex inicial de OpenAI, metió sugerencias dentro del editor. Estaba entrenado con código público, que en su mayoría no es gran cosa, y no sabía nada de *tu* dominio, *tus* convenciones ni *tu* arquitectura. A menudo se equivocaba, y con mucha seguridad.

Esa fue la primera forma del *[vibe-coding](/es/blog/ai-gives-you-speed-not-quality/)*: tú pegabas algo de contexto, y la IA rellenaba código que parecía correcto. Compilaba lo suficiente para parecer útil y se rompía lo suficiente para parecer peligroso.

## Luego el modelo se mudó al editor

[Cursor](https://cursor.com), [Windsurf](https://windsurf.com) y otros editores parecidos metieron el modelo dentro de tu flujo de programación. El asistente podía leer archivos, seguir imports y ver más de una función a la vez. Podías hablar con tu proyecto, y avanzabas más.

Pero editar archivos es solo una parte del trabajo. También corres tests, lees logs, abres ramas, revisas diffs y averiguas qué hace ya el código. Un asistente que vivía en el editor no sabía llevar una tarea de *"arregla este bug"* a *"PR listo para revisar."*

## Los agentes se quedaron con tareas enteras

OpenAI lanzó [Codex](https://openai.com/index/introducing-codex/) como agente en la nube: le das una tarea, trabaja en una rama y tú vuelves a un PR. Anthropic sacó [Claude Code](https://claude.com/product/claude-code), un agente que corre en tu terminal, sobre tu repo y con tus herramientas.

Cambió la unidad de trabajo. Antes prompteabas línea a línea, y ahora delegas una tarea: lee el ticket, escribe el cambio, corre los tests, explica lo que hiciste. El agente necesita un objetivo y el contexto adecuado. Tú pasas menos tiempo tecleando código y más tiempo dirigiendo el trabajo.

Claude Code casi no necesita setup y funciona con cualquier editor. Lo apuntas a tu repo y añades una carpeta `.claude` con tus reglas y convenciones. Lo conté en [Dentro de la Carpeta .claude](https://chemaclass.com/blog/inside-the-claude-folder/).

El modelo que eliges importa más que antes. Hace un año, un modelo podía esbozar una función. Los mejores de hoy pueden refactorizar un módulo con criterio, y Claude, Codex y Gemini se empujan mutuamente cada mes. Los precios también se acercan, porque todos copian al primero que encuentra un precio sostenible.

## Agentes con su propia máquina

El siguiente paso fue darle al agente una máquina propia.

[OpenClaw](https://openclaw.ai) es el ejemplo más claro. Es un programa open source que corres en tu propio hardware (un Mac Mini, un portátil viejo, un servidor alquilado). Mantiene un agente encendido todo el día, conectado a tus apps de mensajería, archivos y calendario. Tú eliges el modelo: Opus, GPT o uno local vía [Ollama](https://ollama.com). Cuando un proveedor aprieta límites o sube precios, cambias.

Un agente de programación trabaja dentro de un repo en una tarea. El mío, [Sauron](https://sauronbot.github.io/about/), trabaja a lo largo de días y herramientas. Revisa mis PRs, abre issues, escribe código, saca contribuciones a open source y me lleva la contraria cuando estoy a punto de obsesionarme con algo. Cualquier cosa que yo pueda hacer en un ordenador, él también la hace, y más rápido.

Los proveedores cambian sus planes y límites más rápido de lo que puedes seguir, así que ayuda tener un setup que no dependa de uno solo.

## IA más allá de los desarrolladores

La IA para programar se llevó casi toda la atención porque los desarrolladores hablamos alto. El cambio más grande es que los agentes ya llegan a gente que nunca escribió una línea de código.

[El modo agente de ChatGPT](https://openai.com/index/introducing-chatgpt-agent/) y [Cowork de Claude](https://claude.com/product/cowork) leen tus documentos, rellenan tus hojas de cálculo, redactan tus slides y corren código por ti en segundo plano. [Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) salió el 17 de abril, y [la acción de Figma cayó más de un 7% ese día](https://sherwood.news/tech/anthropic-launches-claude-design-sending-shares-of-figma-down/). Describes lo que quieres, recibes un prototipo que funciona y se lo pasas a Claude Code para llevarlo a producción. Antes eso pedía un diseñador, un PM, un ingeniero de frontend y tres rondas de revisión.

Lovable, v0, Canva y la propia Figma tienen que repensar lo que venden cuando *"contrata un diseñador"* pasa a ser *"descríbelo en voz alta."*

Los primeros en notarlo son los negocios pequeños que no podían pagar diseño, los *founders* que montan un *pitch deck* a las tantas de la noche y los PMs que prueban una idea antes de convocar una reunión. Unos pocos habrían pagado a un diseñador y ahora no lo hacen, y ese coste es real. Para la mayoría, nunca iba a haber un diseñador.

![Pequeña biblioteca con estanterías de madera y pilas de libros](/images/blog/2026-05-01/middle.webp)

## Los niveles de adopción de la IA

Cada empresa con la que hablo está en algún punto de esta escalera. Los niveles miden cuán metida está la IA en tu forma de trabajar, en ingeniería y fuera de ella. Lo que pagas en licencias te dice poco.

### Nivel 0: Negación

*Postura a nivel empresa.* Oficialmente, no hay IA. Algunas personas usan ChatGPT en su portátil personal y no lo mencionan. A la dirección le preocupa que se filtren el código y los documentos de la empresa, o no ha hecho de la IA una prioridad. La conversación se queda en *"deberíamos mirarlo algún día."*

Cada mes que pasas en el Nivel 0, tu competencia aumenta su ventaja.

### Nivel 1: Productividad personal

*Adopción individual.* La IA se permite, quizá hasta se fomenta, y cada uno la usa a su manera: ChatGPT en una pestaña, Copilot en el IDE, Claude para lo más peliagudo, una herramienta de diseño para los mockups. La producción sube, pero el *know-how* se queda dentro de cada cabeza. Dos ingenieros del mismo equipo sacan resultados muy distintos porque promptean distinto, y lo mismo les pasa a dos PMs o a dos diseñadores.

La mayoría de empresas están aquí a principios de 2026, y es una mejora real frente al Nivel 0. Pero, como ya [defendí antes](https://chemaclass.com/blog/ai-gives-you-speed-not-quality/), un equipo sin una dirección compartida usa esa producción extra para liarla más rápido.

### Nivel 2: Prácticas compartidas

El equipo acuerda cómo usar la IA. Tiene convenciones compartidas, prompts que la gente reutiliza y reglas en el repo, y sabe cuándo fiarse del output y cuándo discutirlo. Las *code reviews* y las *design reviews* pillan los errores de la IA igual que los de una persona. Se exigen tests tanto si el código lo escribió una persona como si lo escribió un modelo.

A partir de este nivel, la IA es una capacidad del equipo. La gente nueva se pone al día más rápido, porque los prompts y las reglas enseñan cómo trabaja el equipo.

### Nivel 3: Herramientas con contexto

El equipo pone por escrito lo que los agentes necesitan saber: archivos de reglas, convenciones, docs de arquitectura. Los [servidores MCP](https://chemaclass.com/blog/mcp-giving-your-ai-agent-the-right-context/) conectan a los agentes con las bases de datos, las APIs y las herramientas internas. La IA empieza a trabajar como un compañero que se ha leído los docs de onboarding.

A este nivel, la calidad depende más del contexto que del modelo. Un modelo más flojo con buen contexto le gana al mejor modelo sin él. Una buena documentación y una arquitectura limpia ahora rinden el doble, porque las usan los humanos y los agentes.

### Nivel 4: Equipos de agentes

Tienes varios agentes con trabajos distintos: un *coach* de [TDD](/es/blog/test-driven-development/), un revisor de *clean code*, un arquitecto de dominio, uno que mantiene la documentación. Fuera de ingeniería, la misma idea se aplica con agentes de *research*, diseño y *ops*. Cubrí el lado de desarrollo en [Construye tu Propio Equipo de Agentes](https://chemaclass.com/blog/build-your-own-team-of-agents/).

Tú revisas, decides y marcas el listón. Los agentes se encargan de teclear y, cada vez más, de pensar. El *[pair programming](/es/blog/effective-pair-programming/)* con una persona sigue ganando en los *trade-offs* complejos, y para el resto siempre tienes un agente disponible.

El organigrama, los roles y los procesos siguen siendo los mismos. Cada persona produce mucho más dentro de ellos.

### Nivel 5: Flujos nativos de IA

En este nivel, la empresa cambia su forma de funcionar y diseña sus procesos alrededor de los agentes. Los tickets se redactan para que un agente pueda actuar sobre ellos, y las revisiones asumen que una máquina escribió parte del trabajo. Las decisiones de arquitectura tienen en cuenta lo que los agentes hacen bien y lo que no. También cambia la contratación: un contribuidor individual senior en el Nivel 5 trabaja más como un *tech lead*, con un equipo de personas y agentes.

Pocas empresas están del todo aquí en 2026, pero ya se ve la dirección.

Para subir de nivel, cambia cómo se organiza y se revisa el trabajo. Unas herramientas mejores no lo harán por ti.

## La IA cambia más trabajos de los que quita

Sigo oyendo a gente contar esto como una historia de despidos, y me parece un análisis perezoso.

La revolución industrial acabó con tipos concretos de trabajo y creó otros. Los que se negaron a aprender las máquinas nuevas fueron los que más perdieron, y los que aprendieron a manejarlas fueron los que más ganaron.

Ahora veo el mismo patrón. Un desarrollador que aprende a dirigir agentes entrega más que uno que se niega. Una diseñadora que hace diez versiones antes de comer con Claude Design llega más lejos que una que sigue abriendo Figma desde cero. Un PM que entrega prototipos prioriza mejor que uno que escribe *specs* que nadie lee.

Con la formación, el modelo y el setup adecuados para tu contexto, la IA te da 10x de velocidad sin perder calidad. Lo he visto. Solo pasa cuando ya sabes cómo es un buen resultado. Sin esa base, tienes 10x más de trabajo mediocre.

## Solo puedes dirigir lo que entiendes

Tu atención pasa de los detalles a la dirección: qué construyes, para quién y qué *trade-offs* aceptas. Los agentes hacen la mayor parte de la implementación mientras tú proteges la calidad y la coherencia.

Es una buena noticia si prefieres la arquitectura a teclear. Pero solo puedes trabajar en el nivel alto si conoces el nivel bajo lo bastante bien como para pillar los errores. El agente te va a entregar un test que pasa por la razón equivocada, un refactor que cambia el comportamiento bajo carga o un diseño que se rompe en móvil. Si no lo ves, estás dando el visto bueno a lo que aparezca.

## Los equipos que se saltan niveles fracasan

Lo veo pasar. Un equipo salta del Nivel 1 al Nivel 4 porque la dirección leyó un post sobre escuadrones de agentes. Entonces los agentes producen montañas de código malo, porque el equipo nunca acordó qué significa calidad.

El orden importa. Las prácticas compartidas van antes que el contexto, el contexto antes que los equipos de agentes, y los equipos de agentes antes que los flujos nativos de IA. Cada nivel necesita el anterior, igual que el *clean code* necesita buenos nombres, y para poner buenos nombres tienes que saber qué estás modelando.

Un gran presupuesto en IA no te deja saltarte las partes aburridas. En los próximos años, espero que salgan ganando las empresas que suban un nivel cada vez.

## Tu siguiente paso depende de tu nivel

En Nivel 0 o 1, decide en equipo cómo usar estas herramientas antes de comprar más licencias. Escríbelo, commitéalo al repo y revísalo cada semana o cada mes, según cambien las herramientas.

En Nivel 2 o 3, busca el contexto que falta. Piensa en qué aprendería una persona nueva la primera semana sobre tu *codebase*, tu producto o tu marca que tu IA no sabe. Escríbelo. Una tarde de reglas y docs te rinde durante meses.

Más arriba, mira al equipo. Pregúntate cómo tiene que cambiar para que la IA amplifique lo que ya hacéis bien. Esa pregunta es para quien lidera, y una herramienta nueva no la contesta.

Estés en el nivel que estés, escribe qué es un buen resultado y exígelo en tu equipo.

![Sala de lectura con un libro abierto sobre una mesa de madera](/images/blog/2026-05-01/footer.webp)
