---
title: Talwind
section: games
order: 3
color: "#FF9EC4"
ink: dark
category: Air racing · Browser, macOS & Windows
summary: Arcade air racing in the spirit of the 1990s. Twelve worlds, four gliders and weather that can turn mid-race.
lead: "Three laps, three rivals, twelve worlds: fly your glider through canyons, city blocks and tunnels, and keep an eye on your boost."
stack: [JavaScript, WebGL, HTML, CSS]
availability: Open source · GPL-3.0
status: Playable · 0.8
repo: https://github.com/thaberkern/talwind
downloads:
  - label: macOS
    note: Apple silicon and Intel · DMG
    url: https://github.com/thaberkern/talwind/releases/download/v0.8.0/Talwind-0.8.0-macOS.dmg
  - label: Windows
    note: 64-bit · EXE, no installation
    url: https://github.com/thaberkern/talwind/releases/download/v0.8.0/Talwind-0.8.0-Windows.exe
downloadLead: "Version 0.8.0. The apps are not code-signed, so your system warns you on first start. macOS: try to open Talwind once, then choose “Open Anyway” under System Settings > Privacy & Security. Windows: choose “More info”, then “Run anyway”."
installLead: You can also play in the browser without the app. Get the repository and open index.html in a browser with WebGL. That's all it takes.
install:
  - label: With Git
    code: git clone https://github.com/thaberkern/talwind.git
image: ../../../assets/projects/talwind-cherry.jpg
imageAlt: Yellow glider flying over a river in Cherry Valley towards a ring and a red bridge
gallery:
  - src: ../../../assets/projects/talwind-neon.jpg
    alt: Glider between brightly lit skyscrapers at night
    caption: Neon City at night
  - src: ../../../assets/projects/talwind-fjord.jpg
    alt: Two gliders in the rain between dark rock walls
    caption: Thunderstorm in Storm Fjord
  - src: ../../../assets/projects/talwind-glacier.jpg
    alt: Glider in driving snow between blue walls of ice
    caption: Snowstorm in Glacier Rift
  - src: ../../../assets/projects/talwind-mushroom.jpg
    alt: Glider in front of giant colorful mushrooms under a purple sky
    caption: Giant mushrooms in Mushroom Hollow
features:
  - title: Twelve tracks
    text: From sea cliffs and a neon city to a glacier, a volcano and the moon.
  - title: Four gliders
    text: They differ in speed, handling and boost.
  - title: Championship
    text: Twelve races with points for every place, against three rivals on three difficulty levels.
  - title: Weapons and shields
    text: Homing missile, burst, mine or force shield from capsules along the way, one at a time.
  - title: Changing weather
    text: Rain, thunderstorms, fog, snow or sandstorms. Wind pushes you sideways, and wet air costs grip.
  - title: Rings and slipstream
    text: Rings charge your boost, and you fly faster in a rival's wake.
---

Talwind runs right in the browser or as an app for macOS and Windows, with keyboard or touch controls. The throttle is automatic; steering, braking and boosting are up to you.

The whole game is a single HTML file with its own WebGL graphics and no additional libraries. It can be played in English and German.
