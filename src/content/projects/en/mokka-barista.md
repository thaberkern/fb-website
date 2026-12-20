---
title: Mokka Barista
order: 5
color: "#5A3A26"
ink: light
category: Self-hosted · Open source
summary: A file server for your own server, written in Rust. Spaces, sharing, full-text search and WebDAV – installed with Docker Compose.
lead: A modular file server for your own server – inspired by OpenCloud, compatible with WebDAV clients and set up with Docker Compose in a few minutes.
stack: [Rust, SQLite, tantivy, Docker Compose]
availability: Open source · Apache-2.0
status: In development
repo: https://github.com/thaberkern/Mokka-Barista
install:
  - label: Linux & macOS · Docker Compose
    code: |-
      git clone https://github.com/thaberkern/mokka-barista.git
      cd mokka-barista
      ./scripts/install.sh
image: ../../../assets/projects/mb-files-light.jpg
imageAlt: Mokka Barista file browser with personal folders and spaces in the sidebar
gallery:
  - src: ../../../assets/projects/mb-photos-grid-dark.jpg
    alt: Photo folder in grid view, dark mode
    caption: Grid view with thumbnails, light or dark
  - src: ../../../assets/projects/mb-markdown-editor.jpg
    alt: Markdown editor with syntax highlighting in the browser
    caption: Edit text and Markdown right in the browser
  - src: ../../../assets/projects/mb-settings.jpg
    alt: Settings with theme, language and client addresses
    caption: Settings with the addresses for WebDAV and sync
  - src: ../../../assets/projects/mb-login-dark.jpg
    alt: Sign-in page in dark mode
    caption: Sign-in in dark mode
features:
  - title: Your files, your server
    text: Personal files, shared spaces with custom colors, favorites, and sharing with individual users or groups.
  - title: Works with existing clients
    text: WebDAV, resumable TUS uploads and OpenCloud-compatible endpoints – standard WebDAV and OpenCloud clients can connect.
  - title: Modern web interface
    text: List and grid views, drag-and-drop upload, bulk actions, a details sidebar and previews. Light or dark, in English and German.
  - title: Built-in editors
    text: Edit text and Markdown in the browser, in syntax or WYSIWYG mode. Office documents open in Collabora Online.
  - title: Search and thumbnails
    text: Full-text search across file names and content; thumbnails for images and PDFs are rendered and cached.
  - title: Multi-user and sync
    text: Argon2id password hashing, user and group management, roles. A small sync client keeps a local folder in sync in both directions.
---

Mokka Barista is a file server for anyone who wants to host their own files. It consists of small Rust services – files and WebDAV, web interface, thumbnails and search – that run together with Docker Compose.

An install script generates the configuration with random secrets, builds the services and starts them. Scripts for updates, backups and restores are included. Exposed to the internet, the server belongs behind a reverse proxy with TLS.

The project is still in development. Mokka Barista is an independent project and is not affiliated with OpenCloud GmbH.
