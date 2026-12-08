import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { defineCollection } from 'astro:content'

const stripIndex = ({ entry }: { entry: string }) =>
	entry.replace(/\/index\.(md|mdx)$/, '').replace(/\.(md|mdx)$/, '')

const projects = defineCollection({
	loader: glob({
		pattern: '**/*.{md,mdx}',
		base: './src/content/projects',
		generateId: stripIndex
	}),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			seoTitle: z.string().optional(),
			category: z.string().optional(),
			summary: z.string(),
			outcome: z.string().optional(),
			description: z.string().optional(),
			created: z.coerce.date().optional(),
			updated: z.coerce.date().optional(),
			role: z.string(),
			hosting: z.string().optional(),
			year: z.string(),
			stack: z.array(z.string()).default([]),
			cover: image(),
			coverAlt: z.string().optional(),
			image: image().optional(),
			featured: z.boolean().default(false),
			order: z.number().default(0),
			links: z.array(
				z
					.object({
						href: z.string(),
						rel: z.string().optional(),
						text: z.string().optional(),
						target: z.string().optional()
					})
			).optional(),
			link: z
				.object({
					href: z.string(),
					rel: z.string().optional(),
					text: z.string().optional(),
					target: z.string().optional()
				})
				.optional(),
			draft: z.boolean().default(false)
		})
})

const clients = defineCollection({
	loader: glob({
		pattern: '**/*.{md,mdx}',
		base: './src/content/clients',
		generateId: stripIndex
	}),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			links: z.array(
				z
					.object({
						href: z.string(),
						rel: z.string().optional(),
						text: z.string().optional(),
						target: z.string().optional()
					})
			).optional(),
			cover: image().optional(),
			coverAlt: z.string().optional(),
			summary: z.string().optional(),
			sector: z.string().optional(),
			missions: z.array(z.string()).default([]),
			order: z.number().default(0),
			logo: z
				.object({
					src: image(),
					invert: z.boolean().optional()
				})
				.optional()
		})
})

const blog = defineCollection({
	loader: glob({
		pattern: '**/*.{md,mdx}',
		base: './src/content/blog',
		generateId: stripIndex
	}),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			date: z.coerce.date(),
			updated: z.coerce.date().optional(),
			cover: image().optional(),
			coverAlt: z.string().optional(),
			tags: z.array(z.string()).default([]),
			featured: z.boolean().default(false),
			draft: z.boolean().default(false)
		})
})

export const collections = {
	projects,
	clients,
	blog
}
