---
title: TaskMage
order: 3
color: "#5B3FD6"
ink: light
category: Productivity · Open source
summary: Tasks in your terminal and browser, as a list or kanban board. Stored as plain Markdown, readable in any editor and ready for AI agents.
lead: Task management in your terminal, in the browser or through an AI agent. As fast as the command line, as clear as a modern app – and your data stays readable Markdown.
stack: [Rust, Ratatui]
availability: Open source · MIT license · Version 1.0
status: Version 1.0 · Available now
repo: https://github.com/thaberkern/TaskMage
install:
  - label: macOS · Homebrew
    code: |-
      brew tap thaberkern/tap
      brew install taskmage
  - label: macOS & Linux · Cargo
    code: cargo install --git https://github.com/thaberkern/TaskMage.git
  - label: Claude Code · MCP server
    code: claude mcp add taskmage -- taskmage mcp
terminal: |-
  ▶ [ ] Build feature        !high
        #backend  📅 2026-12-31
    [ ] Write documentation  !low
        #docs
    [✓] Initial setup

  $ taskmage list --json
  $ taskmage serve
features:
  - title: Markdown storage
    text: Tasks live in a plain .md file – readable in Obsidian, Logseq or VS Code and versioned with Git. Outside changes show up instantly.
  - title: List and kanban
    text: Switch between list and board with 1 and 2, move cards by keyboard. Priorities, tags and due dates sort automatically.
  - title: Web interface
    text: Built into the binary, no Node.js or internet needed. Kanban with drag and drop, search and the same features as the terminal.
  - title: Made for AI agents
    text: A built-in MCP server and commands with JSON output – Claude Code or OpenCode add and complete tasks while the terminal updates live.
  - title: Your own workflow
    text: Define, rename and reorder your status pipeline – right in the settings.
  - title: 10 themes, two languages
    text: Five dark and five light color schemes with live preview. German and English, matching your system language.
---

TaskMage combines the speed of the terminal with the comfort of a modern interface. Version 1.0 adds a web interface, a REST API and an MCP server – all in one binary. Because everything is Markdown, nothing is locked into a proprietary format.
