+++
title = "Dentro de la Carpeta .claude"
description = "Un recorrido práctico por la carpeta de proyecto de Claude Code. Qué hacen rules, skills, agents, hooks y settings, y cómo encajan entre sí."
draft = false
updated = 2026-10-01
[taxonomies]
tags = [ "ai", "software", "tutorial", "craftsmanship", "developer-tools", "productivity" ]
[extra]
tldr = "Un recorrido por la carpeta .claude: qué hacen rules, skills, agents, hooks y settings. Guárdala en git, revisa sus cambios como el resto del código y usa una sola spec si tu equipo tiene más de una herramienta de IA."
subtitle = "Un tutorial sobre rules, skills, agents, hooks y settings"
static_thumbnail = "/images/blog/2026-04-17/cover.webp"
series = "ai"
series_order = 5
related_posts = [
  "blog/2026-02-07-build-your-own-team-of-agents.md",
  "blog/2026-01-11-mcp-giving-your-ai-agent-the-right-context.md",
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
]
related_readings = [
  "readings/2020-03-05-extreme-programming-explained.md",
  "readings/2016-10-01-the-pragmatic-programmer.md",
]
faq = [
  { q = "¿Debo commitear la carpeta .claude en git?", a = "Sí, salvo settings.local.json, que guarda tus ajustes personales. Si una spec compartida como agnostic-ai genera la carpeta, commitea la spec y añade los archivos generados al .gitignore." },
  { q = "¿Qué diferencia hay entre un skill y una rule?", a = "Un skill es un procedimiento: se carga cuando lo invocas con una barra o cuando la tarea encaja con su descripción. Una rule es una convención: se carga cuando Claude trabaja en archivos que encajan con su patrón glob." },
  { q = "¿Las reglas deny de permisos bloquean un comando del todo?", a = "No. Las reglas deny comparan el texto del comando, así que otro comando con el mismo efecto puede saltárselas. Usa un hook PreToolUse o el sandbox cuando necesites un bloqueo real." },
  { q = "¿Por dónde empiezo con la carpeta .claude?", a = "Por CLAUDE.md, y luego los permisos en settings.json. Añade skills, rules, hooks y agents solo cuando la fricción real los pida." },
]
+++

Cada proyecto en el que trabajo tiene una carpeta `.claude/` en la raíz. Su fuente vive en git, como el resto del código, así que quien clona el repo recibe el mismo setup.

Claude Code lee esa carpeta para aprender cómo funciona tu proyecto. Cuanto mejor lo describas ahí, menos tienes que explicar en cada sesión.

<!-- more -->

## La carpeta .claude, de un vistazo

```
tu-proyecto/
├── .mcp.json               # servidores MCP compartidos (solo en la raíz)
└── .claude/
    ├── CLAUDE.md           # onboarding del proyecto
    ├── settings.json       # permisos, hooks, env
    ├── settings.local.json # ajustes personales, en .gitignore
    ├── skills/             # procedimientos, cargados bajo demanda
    ├── rules/              # convenciones, alcance opcional
    ├── hooks/              # scripts para hooks
    └── agents/             # roles especializados
```

Para empezar solo necesitas `CLAUDE.md` y `settings.json`. Añade el resto cuando tengas un motivo.

## Los cimientos

### CLAUDE.md: donde todo empieza

Claude Code lee `CLAUDE.md` cada vez que arranca. Es el doc de onboarding de tu proyecto.

En [Phel](https://github.com/phel-lang/phel-lang), el mío cubre el pipeline del compilador (Lexer → Parser → Analyzer → Emitter), la estructura de módulos, las convenciones y los comandos clave.

Un `~/.claude/CLAUDE.md` global se aplica a _todos_ tus proyectos. El archivo de proyecto dice _cómo funciona este código_. El global dice _cómo trabajo yo_.

El archivo entero va en cada prompt, así que mantenlo corto. Cuando pase de una pantalla, mueve el detalle a `rules/` o `skills/`.

### settings.json: seguridad antes que potencia

Antes de darle más poder al agente, bloquea lo que nunca debe hacer.

`.claude/settings.json` contiene tres cosas: **permissions** (allow/deny), **hooks** (comandos por evento) y **env** (variables). Tus ajustes personales van en `settings.local.json`, que se queda fuera de git.

{% <deep_dive title="Ejemplo de permisos en Phel"> %}

```json
{
  "permissions": {
    "allow": [
      "Bash(composer:*)",
      "Bash(./bin/phel:*)",
      "Bash(git:*)",
      "Bash(gh:*)"
    ],
    "deny": [
      "Bash(rm -rf:*)",
      "Bash(sudo:*)"
    ]
  }
}
```

{% </deep_dive> %}

El agente ejecuta un comando permitido sin preguntarte. Las reglas deny frenan los errores obvios, pero comparan el texto del comando, así que `find . -delete` se salta una regla que deniega `rm`. Para un bloqueo real, usa un [hook](#hooks-automatizacion-en-los-bordes).

## Procedimientos y barandillas

### Skills: procedimientos que puedes ejecutar

Después del onboarding, el siguiente problema es la repetición: escribes el mismo procedimiento en cada sesión. Con un skill, lo escribes una vez.

Un skill es una carpeta en `.claude/skills/` con un `SKILL.md` dentro: una descripción corta más los pasos. Solo la descripción ocupa contexto. Claude carga el skill completo cuando lo invocas con una barra, o por su cuenta cuando la tarea encaja con la descripción.

Algunos de Phel:

- **`/gh-issue <número>`**: de issue a rama, plan [TDD](/es/blog/test-driven-development/), PR.
- **`/commit`**: fix, análisis, tests, commit convencional.
- **`/refactor-check`**: [SOLID](/es/readings/clean-architecture/), naming, olores de arquitectura.
- **`/release [version]`**: changelog, PHAR, tag, release.

{% <deep_dive title="Skills vs rules vs prompt directo"> %}

- **Prompt directo**: _"arregla la issue #42"_. El agente improvisa, y el resultado es distinto cada vez.
- **Rule**: _"usa conventional commits"_. Da forma al resultado y deja abierto el procedimiento.
- **Skill**: _"`/gh-issue 42`"_. El agente sigue el procedimiento que escribiste.

Los skills convierten los hábitos del equipo en pasos que cualquiera puede ejecutar.

{% </deep_dive> %}

### Rules: las barandillas

`CLAUDE.md` se carga en cada sesión. Una rule solo se carga cuando Claude trabaja en archivos que encajan con ella. Cada archivo en `.claude/rules/` apunta a una parte del código con un patrón glob (una ruta con comodines), y eso mantiene corto el contexto.

{% <deep_dive title="Rules con glob en la práctica"> %}

Archivos de rules en [Phel](/es/blog/phel-first-release/):

- **`compiler.md`**: pipeline estricto de 4 fases, sin atajos.
- **`php.md`**: PER 3.0, clases `final`, `readonly`, patrón Gacela.
- **`phel.md`**: kebab-case, `defn-` privadas, `:doc`/`:example` obligatorios.
- **`integration-tests.md`**: secciones `--PHEL--` / `--PHP--` en fixtures.

Las rules del compilador no se cargan cuando Claude edita código Phel, y las de Phel no se cargan cuando edita la infraestructura PHP.

{% </deep_dive> %}

Cuando cambies una convención, cambia su rule en el mismo commit. Una rule anticuada confunde al agente igual que una wiki vieja confunde a quien acaba de llegar.

![Vista desde abajo de las vigas de acero de un puente viejo, con su pilar de hormigón en el prado](/images/blog/2026-04-17/middle.webp)

## Automatización y delegación

### Hooks: automatización en los bordes

El agente puede olvidar una rule. Un hook se ejecuta igual, porque lo lanza Claude Code.

Los hooks son comandos shell ligados a eventos de Claude Code (`PreToolUse`, `PostToolUse`, `Stop`) y configurados en `settings.json`. En Phel, `PreToolUse` bloquea ediciones a archivos críticos (`build/release.sh`, `.github/*`, `composer.lock`), y `PostToolUse` formatea PHP con `php-cs-fixer`.

{% <deep_dive title="Conexión de hooks"> %}

```json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": ".claude/hooks/protect-files.sh" }]
    }],
    "PostToolUse": [{
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": ".claude/hooks/format-php.sh" }]
    }]
  }
}
```

{% </deep_dive> %}

### Agents: roles especializados

Todo lo anterior da forma a un solo agente. En `.claude/agents/` añades especialistas en los que el agente principal puede delegar, cada uno con sus propias herramientas, permisos y modelo. Es la pieza más avanzada, así que añádela la última.

Algunos de Phel:

- **Explorer** (Sonnet, solo lectura): encuentra archivos y mapea la estructura.
- **[Clean Code](/es/readings/clean-code/) Reviewer**: revisa SOLID y naming en los diffs.
- **TDD Coach**: hace cumplir red-green-refactor.
- **Domain Architect**: cuida los límites de módulos y el pipeline del compilador.
- **Debugger**: rastrea errores del compilador en todas las fases.

Cada agente corre en su propia ventana de contexto, así la sesión principal se mantiene limpia mientras el especialista entra en los detalles. Un agente que solo puede leer y buscar no puede reescribir tu código por error. También puedes elegir el modelo según el trabajo: uno rápido y barato para explorar, y uno más potente para arquitectura.

## Empieza pequeño, crece con la fricción

No construyas todo esto el primer día. Añade cada pieza cuando te topes con el problema que resuelve:

1. Empieza con [`CLAUDE.md`](#claude-md-donde-todo-empieza).
2. Bloquea permisos en [`settings.json`](#settings-json-seguridad-antes-que-potencia).
3. La primera vez que te repitas, escribe un [skill](#skills-procedimientos-que-puedes-ejecutar).
4. La primera vez que el agente rompa una convención, añade una [rule](#rules-las-barandillas).
5. La primera vez que algo malo casi se commitee, añade un [hook](#hooks-automatizacion-en-los-bordes).
6. La primera vez que un generalista no encaje, define un [especialista](#agents-roles-especializados).

Si la carpeta está vacía, deja que la empiece el agente. `/init` redacta un `CLAUDE.md` a partir de tu repo. Luego pregunta: _"¿Qué convenciones repito en este código? Propón rules y skills para ellas."_

Si ya tienes una, pide al agente que la audite: _"Revisa `.claude/` contra la documentación actual de Claude Code. ¿Qué está desactualizado, sin usar o mal?"_ Las herramientas cambian rápido, y tu setup envejece con ellas. Así se actualizó este post por última vez.

## Una spec para equipos con más de una herramienta de IA

Si tu equipo solo usa Claude Code, puedes parar aquí.

Solo Claude Code lee `.claude/`. Codex lee `AGENTS.md`, y Cursor lee `.cursor/rules/`. En un equipo mixto, repites las mismas rules en cada formato, y las copias dejan de coincidir.

Construí [agnostic-ai](https://agnostic-ai.org/) para eso. Escribes tus rules, skills, agents y hooks una vez, y `agnostic-ai sync` los convierte en los archivos que lee cada herramienta. Commiteas la spec, y las carpetas generadas se quedan fuera de git. Esta web y Phel funcionan así.

Lo guardes como lo guardes, trata tu setup de agentes como el resto del código: tenlo en git y revisa sus cambios en pull requests.

![La parte inferior de un puente de acero oxidado sobre un prado verde bajo nubes oscuras](/images/blog/2026-04-17/footer.webp)
