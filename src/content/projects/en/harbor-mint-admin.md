---
title: Harbor Mint Admin
order: 6
color: "#3EE8B0"
ink: dark
category: Development · Open source
summary: Admin theme with ready-made components for React and Vue. Light and dark mode, charts and tables – installed from npm.
lead: "Building blocks for admin pages and internal tools: a navy sidebar, quiet surfaces and mint as the only accent. For React and Vue, with the same look."
stack: [TypeScript, CSS, React, Vue]
availability: Open source · MIT license
status: Early version · 0.1
repo: https://github.com/thaberkern/harbor-mint-admin
installLead: For React 19 or Vue 3.5 and later.
install:
  - label: React
    code: npm install @harbor-mint/core @harbor-mint/react
  - label: Vue
    code: npm install @harbor-mint/core @harbor-mint/vue
image: ../../../assets/projects/hm-overview.jpg
imageAlt: Overview page of the Harbor Mint demo with key figures and charts
gallery:
  - src: ../../../assets/projects/hm-dark.jpg
    alt: The same overview page in dark mode
    caption: Dark mode, shown in the Vue demo
  - src: ../../../assets/projects/hm-users.jpg
    alt: User list of the demo as a table
    caption: Tables with search, filters and pages
  - src: ../../../assets/projects/hm-settings.jpg
    alt: Settings page of the demo with form fields
    caption: Forms, tabs and a theme switch
features:
  - title: One theme, two frameworks
    text: React and Vue components use the same CSS classes, so they look the same.
  - title: Around 30 components
    text: From the page shell to forms, tables and dialogs, all the way to notifications and loading states.
  - title: Charts included
    text: Line charts, bar charts and sparklines as plain SVG, without an extra chart library.
  - title: Light and dark
    text: Follows the system, can be switched, and also works for individual parts of a page.
  - title: Tailwind is optional
    text: Plain CSS is enough. If you use Tailwind 4, a bridge adds the colors as utility classes.
  - title: Keyboard and screen readers
    text: Built on the browser’s native dialogs, popovers and form controls.
---

Harbor Mint grew out of the StockHarbor interface and can now be used in other projects. At runtime it needs nothing but the framework itself.

You can try it right in the browser: in the [React demo](https://thaberkern.github.io/harbor-mint-admin/demo/react/index.html) or the [Vue demo](https://thaberkern.github.io/harbor-mint-admin/demo/vue/index.html). The [documentation](https://thaberkern.github.io/harbor-mint-admin/) covers all components.

The project is still young: component names and props may change before version 1.0.
