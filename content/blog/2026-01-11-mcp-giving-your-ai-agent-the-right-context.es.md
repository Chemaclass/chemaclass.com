+++
title = "MCP: Dándole a tu Agente IA el Contexto Adecuado"
description = "MCP conecta agentes de IA con tus herramientas, bases de datos y APIs mediante un protocolo estándar. Cómo funciona y qué conectar primero."
draft = false
[taxonomies]
tags = [ "ai", "architecture", "developer-tools", "craftsmanship" ]
[extra]
tldr = "MCP es un protocolo estándar que conecta un agente con tus herramientas, bases de datos y APIs. El agente usa lo que conectes, bueno o malo, así que empieza con uno o dos servidores y mantén tu documentación al día."
subtitle = "Una forma estándar de conectar un agente con tus herramientas"
static_thumbnail = "/images/blog/2026-01-11/cover.webp"
series = "ai"
series_order = 2
related_posts = [
  "blog/2025-10-10-ai-gives-you-speed-not-quality.md",
  "blog/2022-10-08-different-beliefs-about-software-quality.md",
  "blog/2023-04-14-introducing-a-new-tech-stack.md",
]
related_readings = [
  "readings/2018-06-04-clean-architecture.md",
  "readings/2020-03-05-extreme-programming-explained.md",
]
+++

Le pides a tu agente de IA una consulta a la base de datos, y primero tienes que pegarle las definiciones de las tablas. Para la siguiente pregunta, le pegas un archivo de configuración y los comentarios de un PR.

Un modelo como Claude Opus puede manejar unos 200.000 tokens (trozos de palabras) a la vez, suficiente para una buena parte de tu código. Puede razonar sobre tu esquema y tu arquitectura, pero solo sobre las partes que le das.

Con MCP, el Model Context Protocol, el agente consigue esa información por su cuenta.

<!-- more -->

## Un protocolo sustituye a muchas integraciones

Los asistentes integrados en un editor, como VS Code Copilot o Cursor, ya leen los archivos de tu proyecto con su propio índice. Cada herramienta tuvo que construir esa integración por su cuenta.

MCP es la versión compartida. Configuras un servidor una vez, y cualquier cliente compatible con MCP puede usarlo. También cubre más que archivos: el mismo protocolo conecta bases de datos, APIs y herramientas que has escrito tú.

Una vez configurado, el agente puede leer archivos, ejecutar comandos, consultar una base de datos y buscar documentación sin que pegues nada.

## Un servidor ofrece herramientas y un cliente las usa

MCP es un estándar abierto con dos lados. Un servidor MCP ofrece una serie de acciones, como "lee este archivo" o "ejecuta esta consulta". Un cliente de IA, el programa con el que hablas, las llama. Claude Desktop y [Claude Code](/es/blog/inside-the-claude-folder/) lo soportan de forma oficial, y cada vez más herramientas lo añaden.

En Claude Code, pones tus servidores en un archivo `.mcp.json` en la raíz del proyecto. Claude Code lee el archivo cuando abres el proyecto y los arranca por ti:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "./"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": { "GITHUB_TOKEN": "tu-token" }
    },
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": { "DATABASE_URL": "postgresql://localhost/mydb" }
    }
  }
}
```

Cada uno de estos servidores le da al agente algo distinto:

- **filesystem**: Lee los archivos de tu proyecto. El agente puede mirar los patrones existentes y la estructura de directorios antes de sugerir un cambio.
- **github**: Lee issues, [pull requests](/es/blog/pull-request-vs-pair-prog/) y metadatos del repositorio. Pídele al agente que resuma las issues abiertas o los comentarios de un PR.
- **postgres**: Consulta tu base de datos. El agente puede inspeccionar el esquema y ejecutar consultas de lectura, así que no copias definiciones de tablas.

## Conecta tu código, tu documentación y las herramientas de tu equipo

### Código, historial y esquema

El acceso a los archivos es lo primero que notas. El agente abre los archivos que rodean un cambio y sigue los patrones que encuentra ahí.

Conecta Git, y puede ver qué ha cambiado hace poco en el código que va a editar. Conecta el esquema de la base de datos, y conoce tus tablas y los tipos de columna. Dejas de explicar cómo se relacionan dos tablas, y las consultas que escribe encajan con el esquema.

### Documentación

Conecta tus especificaciones de API, documentos de arquitectura y guías de código, y el agente sabe lo que tu equipo ya ha decidido. El código que genera empieza a encajar en tu proyecto.

### Issues y conversaciones

Con GitHub conectado, el agente lee las issues y la discusión de un PR, así que sabe en qué trabaja tu equipo. Slack puede aportar las decisiones que todavía se están tomando.

También puedes escribir tu propio servidor para una herramienta interna, porque el protocolo permite integraciones a medida.

## Conecta poco y mantenlo al día

MCP amplifica lo que conectes. Si tu documentación está desactualizada, el agente usa información desactualizada. Si tu código está desordenado, aprende los patrones desordenados.

Escribí sobre esto en [La IA te da velocidad, no calidad](/es/blog/ai-gives-you-speed-not-quality): el resultado refleja el contexto que le das, y un mal contexto produce respuestas equivocadas que suenan convincentes. Mantener en orden el código y la documentación sigue siendo tu trabajo, e importa más ahora que los lee un agente.

Algunas prácticas que ayudan:

- **Conecta solo lo que el agente necesita.** Un contexto enfocado funciona mejor que mucho contexto.
- **Mantén tu documentación actualizada.** El agente va a actuar según lo que lea.
- **Revisa la configuración de vez en cuando.** Actualízala cuando cambie el proyecto.
- **Empieza con uno o dos servidores.** Mira qué funciona y luego añade más.

Los servidores MCP pueden llegar a información sensible. Decide a qué puede acceder cada uno con el mismo cuidado que cualquier otro permiso.

## Las herramientas nuevas se construyen sobre MCP

**Modo agente.** Herramientas como Claude Code y Cursor ya pueden planificar y ejecutar por su cuenta una tarea de varios pasos. El agente lee archivos, hace cambios, ejecuta los tests y corrige los errores, y usa los servidores MCP para llegar a lo que necesita por el camino.

**Skills y comandos personalizados.** Claude Code añadió los skills: comandos slash tuyos que encadenan herramientas MCP en un flujo, como `/deploy`, `/test` o `/review`. Los defines una vez y los reutilizas.

**El protocolo A2A.** MCP conecta un agente con herramientas, y el protocolo Agent-to-Agent de Google conecta [agentes entre sí](/es/blog/build-your-own-team-of-agents/). Uno puede escribir el código, otro revisarlo y un tercero ejecutar los tests.

Cuanto más hacen los agentes por su cuenta, menos líneas revisas y más tiempo dedicas al contexto y a los límites con los que trabajan. Antes de añadir tu próximo servidor, mira qué le deja leer al agente y qué le deja cambiar.

![Sol bajo entre árboles desnudos en un bosque nevado](/images/blog/2026-01-11/footer.webp)
