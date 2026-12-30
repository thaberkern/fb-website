---
title: Mokka Barista
order: 5
color: "#5A3A26"
ink: light
category: Self-hosted · Open source
summary: Files, photos, tasks and notes on your own server, written in Rust. With full-text search, WebDAV and a connection for AI agents.
lead: A cloud for your own server – files, photos, tasks and notes in one place. Inspired by OpenCloud, compatible with WebDAV clients and installed with Docker Compose.
stack: [Rust, SQLite, tantivy, Docker Compose]
availability: Open source · Apache-2.0
status: In development · 0.33
repo: https://github.com/thaberkern/Mokka-Barista
install:
  - label: Linux & macOS · Docker Compose
    code: |-
      git clone https://github.com/thaberkern/mokka-barista.git
      cd mokka-barista
      ./scripts/install.sh
image: ../../../assets/projects/mb-photos.jpg
imageAlt: Mokka Barista photo stream with photos grouped by day and a timeline, dark mode
gallery:
  - src: ../../../assets/projects/mb-files.jpg
    alt: File browser with folders, spaces and trash in the sidebar
    caption: Files and shared spaces
  - src: ../../../assets/projects/mb-tasks.jpg
    alt: Task list with priorities, due dates and an open detail panel
    caption: Tasks with lists, due dates and tags
  - src: ../../../assets/projects/mb-notes.jpg
    alt: Note in split view with Markdown on the left and preview on the right
    caption: Markdown notes with live preview
  - src: ../../../assets/projects/mb-search.jpg
    alt: Search results with highlighted matches in the text
    caption: Full-text search with highlighted matches
features:
  - title: Files and spaces
    text: Personal files, shared spaces, and sharing with people or groups. Upload whole folders and restore deleted files from the trash.
  - title: Photo stream
    text: Photos and videos grouped by the day they were taken, with a timeline for jumping around. Camera data and location are shown with each picture.
  - title: Tasks and notes
    text: Lists with due dates, priorities, tags and linked files. Markdown notes with checklists and images – both can be shared.
  - title: Search that reads along
    text: Finds text in office files and PDFs, and in scans and photos via text recognition. An optional local AI also recognizes what is in a picture.
  - title: Open to clients and AI
    text: WebDAV, resumable uploads and OpenCloud-compatible endpoints. An MCP server gives AI agents access – with limited permissions and a log.
  - title: Office and editors
    text: Office documents in Collabora Online, text and Markdown right in the browser. Light or dark, in English and German.
---

Mokka Barista is for anyone who wants to host their own data. Small Rust services for files, web interface, thumbnails and search run together with Docker Compose. An optional sync client keeps a local folder in sync in both directions.

An install script generates the configuration with random secrets, builds the services and starts them. Scripts for updates, backups and restores are included. Exposed to the internet, the server belongs behind a reverse proxy with TLS – the [documentation](https://thaberkern.github.io/Mokka-Barista/) explains how.

The project is still in development. Mokka Barista is an independent project and is not affiliated with OpenCloud GmbH.
