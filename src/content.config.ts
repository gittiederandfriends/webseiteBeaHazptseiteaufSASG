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
    updated: z.string().default('2026-12-16'),
    related: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ text: z.string(), url: z.string().optional() })).default([]),
    cta: z.object({ title: z.string(), text: z.string(), button: z.string().default('Erstgespräch vereinbaren') }).optional(),
    process: z.object({
      title: z.string(),
      intro: z.string(),
      steps: z.array(z.object({ title: z.string(), text: z.string(), icon: z.string() })).min(1),
    }).optional(),
    noindex: z.boolean().default(false),
    readingMinutes: z.number().optional(),
  }),
});

export const collections = { seiten };
