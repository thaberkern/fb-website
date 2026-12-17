---
title: SyncOpenCloud
order: 4
color: "#042C53"
ink: light
category: macOS · Open source
summary: An unofficial, native Mac client for OpenCloud. Your spaces appear right in the Finder, and you control sync folder by folder.
lead: OpenCloud where files belong on a Mac – in the Finder. With folder sync you can set up individually for each folder.
stack: [Swift, File Provider, WebDAV, OpenID Connect]
availability: Open source · Apache 2.0 · macOS 26 or later
status: Early version · 0.4
repo: https://github.com/thaberkern/SyncOpenCloud
download: https://github.com/thaberkern/SyncOpenCloud/releases/latest
image: ../../../assets/projects/soc-finder.png
imageAlt: SyncOpenCloud settings with two spaces, Finder switches and synced folders
gallery:
  - src: ../../../assets/projects/soc-setup.png
    alt: First step of the setup assistant, allowing access to the local network
    caption: An assistant guides you through the setup
  - src: ../../../assets/projects/soc-setup-done.png
    alt: Last step of the setup assistant, showing the status of all permissions
    caption: All permissions at a glance
features:
  - title: Spaces in the Finder
    text: Each OpenCloud space can appear as its own location in the Finder. Files are downloaded when you open them.
  - title: Control over disk space
    text: Choose per space whether files stay on your Mac or are replaced with a placeholder after the upload.
  - title: Folder sync
    text: Connect any server folder to a local folder – two-way or upload only.
  - title: Renames stay renames
    text: Renamed and moved files are moved on the other side where possible, not uploaded again.
  - title: Sign-in in your browser
    text: Sign in with OpenID Connect. The app never sees your password, and tokens are stored in the keychain.
  - title: Status and log
    text: The menu bar icon shows the connection state, and a log explains connection errors in plain language. In English and German.
---

SyncOpenCloud connects your Mac to an OpenCloud server – built natively in Swift, with no third-party dependencies and no analytics. The app only talks to your own server and its sign-in service.

The project is at an early stage and has been tested with a single server so far. The app can change and delete files on your Mac and on the server, so keep a backup.

The app is available as a DMG file: open it, drag SyncOpenCloud to your Applications folder and start it. An assistant guides you through the setup. The source code is on GitHub.

SyncOpenCloud is an independent project. It is not affiliated with or endorsed by OpenCloud GmbH.
