---
title: TaskMage
order: 3
color: "#5B3FD6"
ink: light
category: Productivity · Open source
summary: Tasks in your terminal, as a list or kanban board. Stored as plain Markdown, readable in any editor and ready for Git.
lead: Task management in your terminal. As fast as the command line, as clear as a modern app – and your data stays readable Markdown.
stack: [Rust, Ratatui]
availability: Open source · MIT license
repo: https://github.com/thaberkern/TaskMage
install:
  - label: macOS · Homebrew
    code: |-
      brew tap thaberkern/tap
      brew install taskmage
  - label: macOS & Linux · Cargo
    code: cargo install --git https://github.com/thaberkern/TaskMage.git
terminal: |-
  ▶ [ ] Build feature        !high
        #backend  📅 2026-12-12
    [ ] Write documentation  !low
        #docs
    [✓] Initial setup
features:
  - title: Markdown storage
    text: Tasks live in a regular .md file – readable in Obsidian, Logseq or VS Code and versioned with Git.
  - title: List and kanban
    text: Switch between list and board with 1 and 2. Move cards between status columns from the keyboard.
  - title: Your own workflow
    text: Define, rename and reorder your status pipeline right in the settings.
  - title: Priorities, tags, due dates
    text: Colored badges for priorities, tags and due dates, sorted by status, priority and date.
  - title: German and English
    text: Detects your system language and creates matching templates. Switchable in the settings.
  - title: Flexible layout
    text: List and details side by side or stacked – whatever fits your window.
---

TaskMage combines the speed of the terminal with the comfort of a modern interface. Because everything is Markdown, nothing is locked into a proprietary format.
