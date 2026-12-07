import { getCollection, type CollectionEntry } from 'astro:content'
import { tagSlug } from './text'

export { formatDate, formatMonthYear, readingTime, tagSlug } from './text'

export type Project = CollectionEntry<'projects'>
export type Client = CollectionEntry<'clients'>
export type Post = CollectionEntry<'blog'>

const byOrderThenYear = (a: Project, b: Project) =>
	a.data.order - b.data.order || b.data.year.localeCompare(a.data.year)

export async function getProjects(): Promise<Array<Project>> {
	const entries = await getCollection('projects', ({ data }) => !data.draft)
	return entries.sort(byOrderThenYear)
}

export async function getFeaturedProjects(limit = 3): Promise<Array<Project>> {
	const projects = await getProjects()
	const featured = projects.filter((project) => project.data.featured)
	return (featured.length > 0 ? featured : projects).slice(0, limit)
}

export async function getClients(): Promise<Array<Client>> {
	const entries = await getCollection('clients')
	return entries.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title))
}

export async function getPosts(): Promise<Array<Post>> {
	const entries = await getCollection('blog', ({ data }) => !data.draft)
	return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export async function getFeaturedPost(): Promise<Post | undefined> {
	const posts = await getPosts()
	return posts.find((post) => post.data.featured) ?? posts[0]
}

export interface TagSummary {
	label: string
	slug: string
	count: number
}

export function collectTags(posts: Array<Post>): Array<TagSummary> {
	const tags = new Map<string, TagSummary>()
	for (const post of posts) {
		for (const tag of post.data.tags) {
			const slug = tagSlug(tag)
			const existing = tags.get(slug)
			if (existing) {
				existing.count += 1
			} else {
				tags.set(slug, { label: tag, slug, count: 1 })
			}
		}
	}
	return [...tags.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
}

