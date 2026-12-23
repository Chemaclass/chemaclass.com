+++
title = "Construye tu Propio Equipo de Agentes"
description = "Cómo organizo agentes de IA como un equipo: un documento de onboarding, procedimientos escritos, especialistas y trabajo en paralelo."
draft = false
[taxonomies]
tags = [ "ai", "software", "craftsmanship", "leadership" ]
[extra]
tldr = "Trata a los agentes de IA como un equipo. Dales roles, documentación compartida y procedimientos escritos, ponlos en paralelo cuando las tareas sean independientes y sigue liderando tú."
subtitle = "Roles, documentación compartida y trabajo en paralelo"
static_thumbnail = "/images/blog/2026-02-07/cover.webp"
series = "ai"
series_order = 3
related_posts = [
  "blog/2026-01-11-mcp-giving-your-ai-agent-the-right-context.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2020-03-05-extreme-programming-explained.md",
  "readings/2018-06-04-clean-architecture.md",
]
+++

Abres un chat con un asistente de código, describes lo que necesitas y obtienes una respuesta. Funciona, pero es como [contratar](/es/readings/effective-software-em/) a una sola persona para el frontend, el backend, los tests, la documentación y el despliegue.

Cubrí cómo darle a un agente acceso a tu entorno en el [post sobre MCP](/es/blog/mcp-giving-your-ai-agent-the-right-context/), y por qué tu propio criterio sigue importando en [La IA te da velocidad, no calidad](/es/blog/ai-gives-you-speed-not-quality/). El siguiente paso es organizar tus agentes como un equipo, con un documento de onboarding, procedimientos escritos, especialistas y trabajo en paralelo.

<!-- more -->

## Empieza con un documento de onboarding

### Reglas del proyecto

En [Claude Code](/es/blog/inside-the-claude-folder/), el documento de onboarding es el archivo `CLAUDE.md` en la raíz de tu proyecto. El agente lo lee cada vez que arranca: estructura del proyecto, convenciones de código, guías de estilo y configuración de herramientas.

Cuando el archivo crece, divídelo en otros más pequeños en `.claude/rules/`. Cada archivo de reglas se aplica a las partes del código que encajan con un patrón glob (una ruta con comodines). Puede decir qué capa puede importar a cuál, cómo nombrar las cosas o hacia dónde apuntan las dependencias. Las reglas se versionan con el código que protegen, así que cada persona que entra en el proyecto recibe el mismo setup.

{% <deep_dive title="Reglas con glob en la práctica"> %}

- **`modules/*/Domain/**/*.php`**: Sin imports de framework, sin dependencias de infraestructura, solo PHP plano.
- **`modules/*/Infrastructure/**/*.php`**: Los controladores se mantienen delgados, los modelos Eloquent en su sitio.
- **`resources/js/**/*.tsx`**: Convenciones de componentes, tipado estricto en TypeScript, patrones de estilos.

Cada archivo se carga solo para las rutas con las que encaja, así que las reglas de dominio no molestan cuando editas un controlador.

{% </deep_dive> %}

### Preferencias personales

Un `~/.claude/CLAUDE.md` global se aplica a todos tus proyectos. Úsalo para las convenciones de los mensajes de commit, el estilo de comunicación y los hábitos de formato. El archivo del proyecto dice _cómo funciona este código_, y el global dice _cómo trabajo yo_.

Cuanto más dejes por escrito, menos repites en cada sesión.

## Convierte tus procedimientos en comandos

Tu equipo tiene flujos que repite. Algunos están en una wiki o en un runbook, y otros solo en la cabeza de una persona, así que los pierdes cuando esa persona no está.

Un comando slash personalizado es un archivo markdown en `.claude/commands/` que describe un procedimiento paso a paso, y el agente puede ejecutarlo. En uno de mis proyectos, cada comando que crea algo empieza por los tests. El [TDD](/es/blog/test-driven-development/) forma parte del procedimiento, así que no depende de la disciplina que alguien tenga ese día.

{% <deep_dive title="Comandos de un proyecto real"> %}

**Creación (TDD-first):**
- **`/create-module`**: Genera un módulo hexagonal con capas de dominio, aplicación e infraestructura.
- **`/create-entity`**: Entidades de dominio con value objects y archivos de test.
- **`/create-use-case`**: Handlers de command/query con tests mockeados.
- **`/create-page`**: Páginas React con factories y smoke tests.

**Calidad y flujo de trabajo:**
- **`/refactor-check`**: Analiza código contra principios [SOLID](/es/readings/clean-architecture/).
- **`/test`**: Ejecuta la suite con filtrado por módulo.
- **`/fix`**: Auto-aplica correcciones de linting y análisis estático.
- **`/gh-issue`**: De issue de GitHub a implementación y PR en un solo comando.

{% </deep_dive> %}

"Pregúntale a Sara cómo creamos un módulo nuevo" se convierte en `/create-module`, y lo puede ejecutar cualquiera del equipo, incluido un agente.

## Da a cada especialista un solo trabajo

Los comandos cubren los procedimientos. Para el conocimiento y los roles están los skills y los agentes.

### Skills como bases de conocimiento

Un skill es un trozo de conocimiento estructurado que el agente puede cargar. En uno de mis proyectos, tengo skills para principios SOLID, arquitectura hexagonal, flujos TDD y patrones React/Inertia.

Una regla le dice al agente qué hacer y qué evitar. Un skill le enseña el patrón, el motivo y los errores comunes.

### Agentes como roles especializados

Puedes definir agentes con un rol claro, sus propias herramientas y un modelo a la medida del trabajo. No necesitas a tu arquitecto más senior para renombrar una variable. Yo uso un modelo barato y rápido para explorar el código y el más capaz para la arquitectura.

{% <deep_dive title="Roles de agentes en un proyecto real"> %}

- **Explorer** (modelo ligero): Busca en el código, encuentra archivos y mapea la estructura. Solo puede leer y buscar.
- **Revisor de código limpio** (modelo intermedio): Revisa violaciones de SOLID, code smells e inconsistencias de nombres. También solo puede leer y buscar.
- **Coach de TDD** (modelo intermedio): Guía el ciclo red-green-refactor. Puede editar archivos y ejecutar tests.
- **Revisor de React** (modelo intermedio): Revisa la estructura de componentes, el tipado estricto en TypeScript, el modo oscuro y la accesibilidad.
- **Arquitecto de dominio** (modelo más capaz): Ayuda con decisiones complejas de arquitectura, límites de módulos y patrones DDD.

{% </deep_dive> %}

## Hazlos trabajar juntos

Un agente que sigue instrucciones ya es útil. El siguiente paso son varios agentes trabajando con el mismo plan.

### Subagentes vs equipos de agentes

Claude Code tiene dos formas de ejecutar varios agentes, y se coordinan de manera distinta.

Los **subagentes** se ejecutan dentro de una sesión. Cada uno hace un trabajo concreto e informa al agente principal, que lo gestiona todo. No pueden hablar entre ellos.

Los **equipos de agentes** son sesiones independientes de Claude Code, cada una con su propia ventana de contexto (el texto que puede manejar a la vez). Se mandan mensajes, cogen tareas de una lista compartida y se coordinan sin pasar por un agente central.

Un equipo tiene cuatro partes:

- **Team lead**: la sesión principal, que crea el equipo y coordina el trabajo
- **Teammates**: instancias separadas de Claude Code, cada una con sus tareas
- **Lista de tareas**: el trabajo compartido, con sus dependencias. Una tarea bloqueada se desbloquea cuando terminan las tareas de las que depende
- **Buzón**: mensajes directos entre agentes, incluidos los avisos a todo el equipo

Usa subagentes cuando solo necesitas el resultado. Usa un equipo de agentes cuando tienen que compartir hallazgos, cuestionarse entre ellos y coordinarse por su cuenta.

### Empezando con equipos de agentes

Los equipos de agentes son todavía experimentales. Actívalos en `~/.claude/settings.json`:

```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
```

Para crear un equipo, describe lo que quieres: _"Crea un equipo de agentes para refactorizar el módulo de auth. Genera tres miembros: uno para cambios de API backend, uno para componentes frontend, uno para escribir tests."_ Claude prepara la lista de tareas, lanza a los miembros y coordina su trabajo.

Puedes seguir al equipo en un solo terminal, donde `Shift+Up/Down` cambia de miembro, o en paneles, con cada miembro en su propia ventana de tmux o iTerm2. `Shift+Tab` activa el modo delegado, que limita al lead a coordinar.

**Vigila el gasto de tokens.** Cada miembro tiene su propia ventana de contexto, y cada mensaje entre agentes suma al total. Tres miembros explorando en paralelo cuestan más o menos el triple que uno. Empieza con tareas de investigación y revisión, y comprueba que el tiempo que ahorras compensa el coste antes de usar un equipo para escribir código.

Los miembros cargan solos el contexto del proyecto (`CLAUDE.md`, servidores MCP, skills), pero no reciben el historial de conversación del lead. Cuando crees uno, di en qué archivos debe centrarse y qué restricciones tiene. Un prompt vago te da un trabajo vago.

![Un arroyo claro y poco profundo bajo una orilla de hojas secas y ramas caídas](/images/blog/2026-02-07/middle.webp)

### Primero planificar, después ejecutar

En el modo plan de Claude Code, describes el problema, y el agente explora el código, mapea las dependencias y propone un enfoque antes de cambiar nada. Tú lo apruebas, lo modificas o lo rechazas.

Con equipos de agentes, la **aprobación de plan** obliga a cada miembro a diseñar primero su enfoque. El miembro solo puede leer hasta que el lead aprueba el plan. Puedes darle tus criterios al lead: _"solo aprueba planes que incluyan cobertura de tests"_ o _"rechaza planes que modifiquen el esquema de base de datos."_

Usa aquí también el **modo delegado**. Sin él, el lead a veces empieza a implementar cuando debería esperar a los demás.

### Hipótesis que compiten

Este es el patrón de equipos de agentes que elegiría para depurar. Cuando la causa de un bug no está clara, un solo agente tiende a encontrar una explicación plausible y dejar de buscar. Una vez que tiene una teoría, lee todo lo demás como prueba a su favor.

En un equipo, cada miembro investiga su propia teoría e intenta refutar las de los demás. La teoría que sobrevive tiene más probabilidades de ser la causa real.

### Dimensiona las tareas para trabajo en paralelo

El trabajo en paralelo solo ayuda cuando los miembros pueden trabajar de forma independiente. El tamaño de cada tarea también importa:

- **Demasiado pequeñas**: coordinar cuesta más que hacer la tarea
- **Demasiado grandes**: un miembro trabaja demasiado tiempo sin revisión, y pierdes más cuando sale mal
- **El punto justo**: una unidad autocontenida con un resultado claro, como una función, un archivo de tests o una revisión

Con cinco o seis tareas por miembro, todos tienen trabajo. Da a cada miembro archivos distintos, porque dos agentes en el mismo archivo se sobreescriben el trabajo, salvo que cada uno tenga su propio worktree.

{% <deep_dive title="Backend + Frontend en paralelo"> %}

Imagina una funcionalidad que toca backend y frontend. Después de planificar:

- Un **agente de backend** crea la capa de dominio, con los tests primero: entidades, value objects, interfaces de repositorio y handlers.
- Un **agente de frontend** construye la página React, los componentes, los hooks y las factories, con sus propias reglas y skills.

No se pisan, porque el plan ya dice de quién es cada archivo.

{% </deep_dive> %}

### Aislamiento con worktrees

Los conflictos de archivos eran el mayor problema con agentes en paralelo: dos editaban el mismo archivo, y uno perdía su trabajo. Los git worktrees lo arreglan dando a cada agente su propia copia de trabajo del repositorio.

Arranca Claude Code con `--worktree` para ejecutarlo en un worktree aislado, así varias sesiones pueden compartir un repo. Añade `--tmux` para abrirlo en su propia sesión de tmux.

```bash
claude --worktree --tmux
```

Los subagentes también soportan worktrees. Pídele a Claude que los use para sus agentes, o pon `isolation: worktree` en el frontmatter de tu agente personalizado para que sea el comportamiento por defecto.

```yaml
---
isolation: worktree
---
```

La app de escritorio tiene la misma función: activa el modo worktree en la pestaña Code.

Si usas Mercurial, Perforce o SVN, puedes definir worktree hooks para tener el mismo aislamiento sin cambiar a git.

### Revisión tras la ejecución

Cuando la implementación está lista, empiezan los agentes de revisión. Cada uno mira una sola cosa: violaciones de SOLID, patrones de componentes, calidad de los tests o límites de módulos.

## Tú sigues siendo el lead

Los agentes trabajan para ti. Tú pones los estándares, escribes las reglas, revisas los planes y apruebas el resultado antes de que salga a producción. Puedes mandar un mensaje a cualquier miembro mientras trabaja para redirigirlo o añadir una restricción.

Como escribí en [La IA te da velocidad, no calidad](/es/blog/ai-gives-you-speed-not-quality/), el código que produce el agente es tu responsabilidad. Los agentes cometen errores, las ventanas de contexto tienen límites y la coordinación a veces falla. Si pones más agentes sin revisar su trabajo, llegas antes al desastre.

### Puertas de calidad

Los hooks y los git hooks son el último control. En mi setup, nada se commitea si la suite completa no está en verde y la cobertura no supera el 90%. Los agentes no pueden saltárselo, ni nadie más del proyecto.

Los equipos de agentes añaden sus propios hooks. `TeammateIdle` mantiene trabajando a un miembro inactivo, y `TaskCompleted` impide cerrar una tarea antes de tiempo.

{% <deep_dive title="Hooks, permisos y barandillas"> %}

Los git hooks ejecutan linters, análisis estático y tests antes de cada commit. Claude Code añade sus propios hooks (`.claude/hooks/`): comandos shell que se ejecutan con eventos del agente, como una llamada a una herramienta o la escritura de un archivo.

`.claude/settings.json` controla lo que los agentes pueden ejecutar. Permite herramientas y comandos concretos, y deniega las operaciones destructivas. Las reglas y los skills deciden lo que un agente sabe, y los permisos deciden lo que puede hacer.

{% </deep_dive> %}

### Añade cada pieza cuando la necesites

Los agentes te ayudan a llegar más rápido, pero tienes que decirles adónde. Si no sabes cómo es una arquitectura hexagonal, no la van a descubrir por ti.

No construyas todo esto el primer día. Empieza con un `CLAUDE.md`. Cuando notes que repites instrucciones, escribe un comando. Cuando un agente rompa una convención, añade una regla. Cuando las revisiones tarden demasiado, crea un agente revisor. Así cada pieza resuelve un problema que ya tenías.

Haz lo mismo con los equipos de agentes. Empieza con tareas que no escriban código: revisa un PR desde varios ángulos, investiga una librería o analiza un bug. Aprende cómo funciona la coordinación antes de probar una implementación en paralelo.

Si quieres un punto de partida, preparé [laravel-claude-toolkit](https://github.com/Chemaclass/laravel-claude-toolkit): un starter kit de Laravel con reglas, comandos, skills, agentes, hooks y permisos ya configurados. Úsalo como referencia o hazle un fork para tu propio setup.

## Recursos

- [Claude Code](https://claude.com/product/claude-code) | claude.com
- [Claude Code: Agent Teams](https://code.claude.com/docs/en/agent-teams) | claude.com
- [Claude Code Tips: Workflow Boosters](https://rfrolov.me/en/blog/claude-code-tips) | rfrolov.me

![Luz del sol entre ramas desnudas enredadas junto a un sendero de bosque con hojas](/images/blog/2026-02-07/footer.webp)
