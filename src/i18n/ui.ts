export const languages = { de: 'Deutsch', en: 'English' } as const;
export type Lang = keyof typeof languages;

/** Trinkgeld-Seite; nur als Link eingebunden, ohne Widget oder Skript des Anbieters */
export const supportUrl = 'https://buymeacoffee.com/fantasticbits';

/** Pfade je Sprache. Ein Schlüssel verbindet die DE- und EN-Version einer Seite. */
export const routes = {
  home: { de: '/de/', en: '/en/' },
  projects: { de: '/de/#projekte', en: '/en/#projects' },
  games: { de: '/de/#spiele', en: '/en/#games' },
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
      'Fantastic Bits – Softwareprojekte von Timo Haberkern: Splidz, StockHarbor, TaskMage, SyncOpenCloud, Mokka Barista und Harbor Mint Admin sowie die Spiele Oil Slick, Men on the Ground und Talwind. Bald auch Bücher und Papers.',
    'nav.projects': 'Projekte',
    'nav.games': 'Spiele',
    'nav.publications': 'Publikationen',
    'nav.menu': 'Menü',
    'nav.switch': 'Sprache wechseln',
    'skip': 'Zum Inhalt springen',
    'home.title': 'Kleine Bits.\nFantastische Software.',
    'home.lead':
      'Apps für Sport, Finanzen und Produktivität – entstanden aus echtem Bedarf und hier im Detail vorgestellt.',
    'home.projectsHeading': 'Projekte',
    'home.gamesHeading': 'Spiele',
    'project.more': 'Mehr über',
    'project.back': 'Alle Projekte',
    'project.backGames': 'Alle Spiele',
    'project.features': 'Was {title} kann',
    'project.install': 'Installieren',
    'project.installLead': 'Für macOS und Linux.',
    'project.download': 'Herunterladen',
    'project.downloadHeading': '{title} herunterladen',
    'project.github': 'Auf GitHub ansehen',
    'project.stack': 'Technik',
    'project.availability': 'Status',
    'project.next': 'Nächstes Projekt',
    'project.screenshot': 'Screenshot folgt',
    'support.heading': 'Gefällt dir {title}?',
    'support.text': 'Das Projekt ist frei verfügbar. Mit einem Kaffee kannst du die Weiterentwicklung unterstützen.',
    'support.downloadHeading': 'Vor dem Download: ein Kaffee?',
    'support.downloadText': '{title} ist kostenlos. Wenn dir das Spiel Spaß macht, unterstütze die Weiterentwicklung mit einem kleinen Beitrag. Das ist freiwillig.',
    'support.button': 'Kaffee ausgeben',
    'pubs.title': 'Bücher & Papers',
    'pubs.lead':
      'Veröffentlichte Bücher und wissenschaftliche Arbeiten – mit Kurzbeschreibung und Links.',
    'pubs.teaser': 'Bald erscheinen hier veröffentlichte Bücher und wissenschaftliche Arbeiten.',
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
      'Fantastic Bits – software projects by Timo Haberkern: Splidz, StockHarbor, TaskMage, SyncOpenCloud, Mokka Barista and Harbor Mint Admin, plus the games Oil Slick, Men on the Ground and Talwind. Books and papers coming soon.',
    'nav.projects': 'Projects',
    'nav.games': 'Games',
    'nav.publications': 'Publications',
    'nav.menu': 'Menu',
    'nav.switch': 'Switch language',
    'skip': 'Skip to content',
    'home.title': 'Small bits.\nFantastic software.',
    'home.lead':
      'Apps for sports, finance and productivity – born from real needs and presented here in detail.',
    'home.projectsHeading': 'Projects',
    'home.gamesHeading': 'Games',
    'project.more': 'About',
    'project.back': 'All projects',
    'project.backGames': 'All games',
    'project.features': 'What {title} does',
    'project.install': 'Install',
    'project.installLead': 'For macOS and Linux.',
    'project.download': 'Download',
    'project.downloadHeading': 'Download {title}',
    'project.github': 'View on GitHub',
    'project.stack': 'Tech',
    'project.availability': 'Status',
    'project.next': 'Next project',
    'project.screenshot': 'Screenshot coming soon',
    'support.heading': 'Enjoying {title}?',
    'support.text': 'The project is freely available. A coffee helps support further development.',
    'support.downloadHeading': 'Before you download: a coffee?',
    'support.downloadText': '{title} is free. If you enjoy the game, please support its development with a small contribution. It is entirely optional.',
    'support.button': 'Buy me a coffee',
    'pubs.title': 'Books & papers',
    'pubs.lead': 'Published books and research papers – with a short summary and links.',
    'pubs.teaser': 'Published books and research papers will be listed here soon.',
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
