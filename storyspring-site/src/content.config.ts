import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const foundation = z.enum(['character', 'structure', 'world', 'scene', 'drafting']);

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['workbook', 'bundle']).default('workbook'),
    foundation,
    price: z.number(),
    summary: z.string(),
    format: z.string(),
    pages: z.string().optional(),
    bestFor: z.string().optional(),
    // Payhip product ID (the part after payhip.com/b/). Leave empty until the
    // product is live in Payhip; the page then shows "Coming soon".
    payhipId: z.string().optional(),
    status: z.enum(['available', 'coming-soon']).default('coming-soon'),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    inside: z.array(z.object({ title: z.string(), detail: z.string() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    includes: z.array(z.string()).default([]),
    relatedPost: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    foundation,
    type: z.enum(['hub', 'spoke']).default('spoke'),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    shortAnswer: z.string(),
    takeaways: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    product: z.string().optional(),
    sources: z.array(z.object({ label: z.string(), url: z.string().optional() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { products, posts };
