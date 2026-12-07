export function readingTime(body: string | undefined): number {
	if (!body) return 1
	const words = body.trim().split(/\s+/).filter(Boolean).length
	return Math.max(1, Math.round(words / 200))
}

export function tagSlug(tag: string): string {
	return tag
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')
}

export function formatDate(date: Date, options: Intl.DateTimeFormatOptions = {}): string {
	return new Intl.DateTimeFormat('fr-FR', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		...options
	}).format(date)
}

export function formatMonthYear(date: Date): string {
	return new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(date)
}
