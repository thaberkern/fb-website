import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projekte: eine Markdown-Datei je Sprache, z.B. src/content/projects/de/splidz.md.
 * Der Dateiname (ohne Sprache) ist der URL-Slug und verbindet DE und EN.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    /** Bereich auf der Startseite: Projekte oder Spiele */
    section: z.enum(['projects', 'games']).default('projects'),
    /** Reihenfolge innerhalb des Bereichs */
    order: z.number(),
    /** Projektfarbe für Karte und Kopfbereich */
    color: z.string(),
    /** Textfarbe auf der Projektfarbe */
    ink: z.enum(['dark', 'light']),
    /** Kurze Einordnung, z.B. "Sport · Web & Mobile" */
    category: z.string(),
    /** Ein bis zwei Sätze für Karte und Seitenbeschreibung */
    summary: z.string(),
    /** Untertitel im Kopf der Projektseite */
    lead: z.string(),
    stack: z.array(z.string()),
    /** z.B. "Open Source · MIT" oder "In Entwicklung · nicht öffentlich" */
    availability: z.string(),
    /** Optionales Status-Abzeichen auf Karte und Projektseite, z.B. "Closed Beta · Bald verfügbar" */
    status: z.string().optional(),
    repo: z.string().url().optional(),
    /** Download-Button, am besten …/releases/latest, damit er immer auf die neueste Version zeigt */
    download: z.string().url().optional(),
    /**
     * Direkte Downloads statt `download`: eigener Abschnitt, in dem der Kaffee-Hinweis vor den Dateien steht.
     * Die Links enthalten die Version und müssen bei jedem neuen Release angepasst werden.
     */
    downloads: z.array(z.object({ label: z.string(), note: z.string(), url: z.string().url() })).min(1).optional(),
    /** Zeile unter „Herunterladen“, z.B. Version und Hinweis zum ersten Start */
    downloadLead: z.string().optional(),
    /** Zeile unter „Installieren“; ohne Angabe „Für macOS und Linux.“ */
    installLead: z.string().optional(),
    install: z
      .array(z.object({ label: z.string(), code: z.string() }))
      .optional(),
    features: z.array(z.object({ title: z.string(), text: z.string() })),
    /** Hauptbild, relativ zur Markdown-Datei, z.B. ../../../assets/projects/splidz.jpg */
    image: image().optional(),
    imageAlt: z.string().optional(),
    /** Weitere Screenshots für die Projektseite */
    gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
    /** Terminal-Vorschau statt Bild */
    terminal: z.string().optional(),
  }),
});

/**
 * Publikationen (später): Bücher und Papers.
 * Leg einfach eine Datei in src/content/publications/de/ und .../en/ an.
 */
const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    kind: z.enum(['book', 'paper']),
    title: z.string(),
    year: z.number(),
    /** Verlag bei Büchern, Konferenz oder Journal bei Papers */
    venue: z.string(),
    authors: z.string().optional(),
    summary: z.string().optional(),
    cover: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

export const collections = { projects, publications };
