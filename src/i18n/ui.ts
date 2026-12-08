export const languages = { de: 'Deutsch', en: 'English' } as const;
export type Lang = keyof typeof languages;

/** Pfade je Sprache. Ein Schlüssel verbindet die DE- und EN-Version einer Seite. */
export const routes = {
  home: { de: '/de/', en: '/en/' },
  projects: { de: '/de/#projekte', en: '/en/#projects' },
  project: { de: '/de/projekte/', en: '/en/projects/' },
  publications: { de: '/de/publikationen/', en: '/en/publications/' },
  imprint: { de: '/de/impressum/', en: '/en/legal-notice/' },
  privacy: { de: '/de/datenschutz/', en: '/en/privacy/' },
} as const;
export type RouteKey = keyof typeof routes;

export const projectUrl = (lang: Lang, slug: string) => `${routes.project[lang]}${slug}/`;

export const ui = {
  de: {
    'site.description':
      'Fantastic Bits – Softwareprojekte von Timo Haberkern: BRAVO, StockHarbor und TaskMage. Bald auch Bücher und Papers.',
    'nav.projects': 'Projekte',
    'nav.publications': 'Publikationen',
    'nav.menu': 'Menü',
    'nav.switch': 'Sprache wechseln',
    'skip': 'Zum Inhalt springen',
    'home.title': 'Kleine Bits.\nFantastische Software.',
    'home.lead':
      'Ich bin Timo Haberkern. Ich baue Apps für Sport, Finanzen und Produktivität – und erzähle hier, warum.',
    'home.projectsHeading': 'Projekte',
    'project.more': 'Mehr über',
    'project.back': 'Alle Projekte',
    'project.features': 'Was {title} kann',
    'project.install': 'Installieren',
    'project.installLead': 'Für macOS und Linux.',
    'project.github': 'Auf GitHub ansehen',
    'project.stack': 'Technik',
    'project.availability': 'Status',
    'project.next': 'Nächstes Projekt',
    'project.screenshot': 'Screenshot folgt',
    'pubs.title': 'Bücher & Papers',
    'pubs.lead':
      'Veröffentlichte Bücher und wissenschaftliche Arbeiten – mit Kurzbeschreibung und Links.',
    'pubs.teaser': 'Bald findest du hier meine veröffentlichten Bücher und wissenschaftlichen Arbeiten.',
    'pubs.soon': 'Kommt bald',
    'pubs.books': 'Bücher',
    'pubs.papers': 'Papers',
    'footer.imprint': 'Impressum',
    'footer.privacy': 'Datenschutz',
    'notFound.title': 'Seite nicht gefunden',
    'notFound.text': 'Diese Seite gibt es nicht (mehr).',
    'notFound.back': 'Zur Startseite',
  },
  en: {
    'site.description':
      'Fantastic Bits – software projects by Timo Haberkern: BRAVO, StockHarbor and TaskMage. Books and papers coming soon.',
    'nav.projects': 'Projects',
    'nav.publications': 'Publications',
    'nav.menu': 'Menu',
    'nav.switch': 'Switch language',
    'skip': 'Skip to content',
    'home.title': 'Small bits.\nFantastic software.',
    'home.lead':
      "I'm Timo Haberkern. I build apps for sports, finance and productivity – and explain why here.",
    'home.projectsHeading': 'Projects',
    'project.more': 'About',
    'project.back': 'All projects',
    'project.features': 'What {title} does',
    'project.install': 'Install',
    'project.installLead': 'For macOS and Linux.',
    'project.github': 'View on GitHub',
    'project.stack': 'Tech',
    'project.availability': 'Status',
    'project.next': 'Next project',
    'project.screenshot': 'Screenshot coming soon',
    'pubs.title': 'Books & papers',
    'pubs.lead': 'Published books and research papers – with a short summary and links.',
    'pubs.teaser': 'My published books and research papers will be listed here soon.',
    'pubs.soon': 'Coming soon',
    'pubs.books': 'Books',
    'pubs.papers': 'Papers',
    'footer.imprint': 'Legal notice',
    'footer.privacy': 'Privacy',
    'notFound.title': 'Page not found',
    'notFound.text': "This page doesn't exist (anymore).",
    'notFound.back': 'Back to home',
  },
} as const;

export type UiKey = keyof (typeof ui)['de'];

export function useTranslations(lang: Lang) {
  return (key: UiKey, vars: Record<string, string> = {}) =>
    Object.entries(vars).reduce<string>(
      (text, [k, v]) => text.replace(`{${k}}`, v),
      ui[lang][key],
    );
}
