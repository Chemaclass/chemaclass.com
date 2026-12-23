+++
title = "MCP: Giving Your AI Agent the Right Context"
description = "MCP connects AI agents to your dev tools, databases, and APIs through one standard protocol. How it works, and what to connect first."
draft = false
[taxonomies]
tags = [ "ai", "architecture", "developer-tools", "craftsmanship" ]
[extra]
tldr = "MCP is a standard protocol that connects an agent to your tools, databases and APIs. The agent uses whatever you connect, good or bad, so start with one or two servers and keep your docs current."
subtitle = "One standard way to connect an agent to your tools"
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

You ask your AI agent for a database query, and first you have to paste the table definitions. For the next question, you paste a config file and the comments from a pull request.

A model like Claude Opus can hold around 200,000 tokens (pieces of words) at once, enough for a good part of your codebase. It can reason about your schema and your architecture, but only about the parts you give it.

With MCP, the Model Context Protocol, the agent fetches that information itself.

<!-- more -->

## One protocol replaces many integrations

Assistants built into an editor, like VS Code Copilot or Cursor, already read your project files through their own index. Each tool had to build that integration for itself.

MCP is the shared version. You configure a server once, and any client that supports MCP can use it. It also covers more than files: the same protocol connects databases, APIs, and tools you wrote yourself.

Once it's set up, the agent can read files, run commands, query a database, and fetch documentation without you pasting anything.

## A server offers tools and a client uses them

MCP is an open standard with two sides. An MCP server offers a set of actions, such as "read this file" or "run this query". An AI client, the program you talk to, calls them. Claude Desktop and [Claude Code](/blog/inside-the-claude-folder/) support it officially, and more tools are adding it.

In Claude Code, you list your servers in a `.mcp.json` file at the root of the project. Claude Code reads the file when you open the project and starts them for you:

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
      "env": { "GITHUB_TOKEN": "your-token" }
    },
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": { "DATABASE_URL": "postgresql://localhost/mydb" }
    }
  }
}
```

Each of these servers gives the agent something different:

- **filesystem**: Reads your project files. The agent can check the existing patterns and the directory structure before it suggests a change.
- **github**: Reads issues, [pull requests](/blog/pull-request-vs-pair-prog/), and repository metadata. Ask the agent to summarize the open issues or the comments on a PR.
- **postgres**: Queries your database. The agent can inspect the schema and run read queries, so you don't copy table definitions.

## Connect your code, your docs, and your team's tools

### Code, history, and schema

File access is the first thing you notice. The agent opens the files around a change and follows the patterns it finds there.

Connect Git, and it can see what changed recently in the code it's about to edit. Connect the database schema, and it knows your tables and column types. You stop explaining how two tables relate, and the queries it writes match the schema.

### Documentation

Connect your API specifications, architecture documents, and coding guidelines, and the agent knows what your team has already decided. The code it generates starts to fit your project.

### Issues and conversations

With GitHub connected, the agent reads the issues and the discussion on a PR, so it knows what your team is working on. Slack can add the decisions that are still being made.

You can also write your own server for an internal tool, because the protocol allows custom integrations.

## Connect little, and keep it up to date

MCP amplifies whatever you connect. If your documentation is outdated, the agent uses outdated information. If your code is messy, it learns the messy patterns.

I wrote about this in [AI gives you speed, not quality](/blog/ai-gives-you-speed-not-quality): the output reflects the context you give it, and bad context produces wrong answers that sound confident. Keeping the code and the docs in order is still your job, and it matters more now that an agent reads them.

A few practices that help:

- **Connect only what the agent needs.** Focused context works better than a lot of it.
- **Keep your documentation current.** The agent will act on what it reads.
- **Review the configuration from time to time.** Update it when the project changes.
- **Start with one or two servers.** See what works, then add more.

MCP servers can reach sensitive information. Decide what each one may access with the same care as any other permission.

## New tools build on top of MCP

**Agent mode.** Tools like Claude Code and Cursor can now plan and run a task with several steps on their own. The agent reads files, makes changes, runs the tests, and fixes the errors, and it uses MCP servers to reach what it needs along the way.

**Skills and custom commands.** Claude Code added skills: slash commands of your own that chain MCP tools into a workflow, such as `/deploy`, `/test`, or `/review`. You define them once and reuse them.

**The A2A protocol.** MCP connects an agent to tools, and Google's Agent-to-Agent protocol connects [agents to each other](/blog/build-your-own-team-of-agents/). One can write the code, another review it, and a third run the tests.

As agents do more on their own, you review fewer lines and spend more time on the context and the limits they work with. Before you add your next server, check what it lets the agent read and what it lets it change.

![Low sun behind bare trees in a snowy forest](/images/blog/2026-01-11/footer.webp)
