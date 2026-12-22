import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		year: z.coerce.number().int(),
		role: z.string().default('Дизайн'),
		category: z.string().default('Проект'),
		tools: z.array(z.string()).default([]),
		summary: z.string(),
		cover: z.string(),
		gallery: z.array(z.string()).default([]),
		link: z.string().url().optional(),
		linkLabel: z.string().optional(),
		client: z.string().optional(),
		draft: z.boolean().default(false),
		order: z.coerce.number().default(0),
	}),
});

export const collections = { projects };