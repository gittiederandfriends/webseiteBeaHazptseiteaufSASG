import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const seiten = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/seiten' }),
  schema: z.object({
    title: z.string(),                 // Seitentitel für Google (bis 60 Zeichen)
    description: z.string(),           // Beschreibung für Google (140 bis 155 Zeichen)
    h1: z.string(),
    eyebrow: z.string().optional(),
    claim: z.string().optional(),
    lead: z.string().optional(),       // Antwort-zuerst-Absatz
    kind: z.enum(['hub', 'angebot', 'ort', 'ratgeber', 'info', 'recht']).default('info'),
    design: z.enum(['standard', 'baender']).default('standard'), // "baender": weiße und taupefarbene Abschnitte im Wechsel, siehe DESIGN-BAENDER.md
    icon: z.string().optional(),       // nur bei design "baender": Symbol neben der Überschrift, Name aus public/img/leistungen
    iconRing: z.boolean().default(true), // false: Symbol größer und ohne goldenen Ring
    portrait: z.object({ src: z.string(), alt: z.string() }).optional(), // Foto rechts neben der Überschrift
    updated: z.string().default('2026-12-16'),
    related: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ text: z.string(), url: z.string().optional() })).default([]),
    cta: z.object({ title: z.string(), text: z.string(), button: z.string().default('Erstgespräch vereinbaren') }).optional(),
    process: z.object({
      title: z.string(),
      intro: z.string(),
      steps: z.array(z.object({ title: z.string(), text: z.string() })).length(4),
    }).optional(),
    // Referenzen: anonymisierte Fälle und Zitate. Ohne Einträge erscheint kein Block.
    cases: z.array(z.object({
      title: z.string(),               // z. B. "Nachfolge in einem Handwerksbetrieb"
      meta: z.string().optional(),     // z. B. "Handwerk · 35 Mitarbeitende · 2025"
      start: z.string(),               // Ausgangslage
      action: z.string(),              // Vorgehen
      result: z.string(),              // Ergebnis
    })).default([]),
    quotes: z.array(z.object({
      text: z.string(),
      name: z.string(),                // Name oder "Geschäftsführerin, Handwerksbetrieb"
      role: z.string().optional(),
    })).default([]),
    noindex: z.boolean().default(false),
    readingMinutes: z.number().optional(),
  }),
});

export const collections = { seiten };
