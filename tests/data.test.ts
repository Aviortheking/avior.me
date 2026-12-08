import { describe, expect, test } from 'vitest'
import { legal, navigation, site, socials } from '../src/data/site'
import { engagements, faq, processSteps, services } from '../src/data/services'
import { skillGroups, timeline, values } from '../src/data/about'
import { otherProjects } from '../src/data/other-projects'
import {
	businessSchema,
	faqSchema,
	graph,
	personSchema,
	schemaIds,
	serviceSchema,
	webPageSchema,
	websiteSchema
} from '../src/data/schema'

describe('site', () => {
	test('exposes a valid canonical URL', () => {
		expect(site.url).toMatch(/^https:\/\/[a-z0-9.-]+$/)
		expect(() => new URL(site.url)).not.toThrow()
	})

	test('has a valid e-mail address', () => {
		expect(site.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
	})

	test('has a dialable phone link', () => {
		expect(site.phoneHref).toMatch(/^tel:\+\d+$/)
	})

	test('describes itself in French', () => {
		expect(site.lang).toBe('fr')
		expect(site.locale).toBe('fr_FR')
		expect(site.description.length).toBeGreaterThan(60)
	})

	test('targets local searches in Nantes', () => {
		expect(site.title.toLowerCase()).toContain('nantes')
		expect(site.description.toLowerCase()).toContain('nantes')
		expect(site.city).toBe('Nantes')
	})

	test('exposes a coherent local business schema', () => {
		expect(businessSchema['@type']).toBe('ProfessionalService')
		expect(businessSchema['@id']).toBe(schemaIds.business)
		expect(businessSchema.address.addressLocality).toBe('Nantes')
		expect(businessSchema.areaServed).toEqual(expect.arrayContaining([expect.objectContaining({ name: 'Nantes' })]))
		expect(businessSchema.founder).toEqual({ '@id': schemaIds.person })
		expect(personSchema.worksFor).toEqual({ '@id': schemaIds.business })
		expect(websiteSchema.inLanguage).toBe('fr-FR')
		expect(websiteSchema.publisher).toEqual({ '@id': schemaIds.business })
	})

	test('builds service, FAQ and page schemas', () => {
		const service = serviceSchema(services[0]!)
		expect(service['@type']).toBe('Service')
		expect(service.provider).toEqual({ '@id': schemaIds.business })
		expect(service.areaServed).toEqual(expect.arrayContaining([expect.objectContaining({ name: 'Nantes' })]))

		const faqPage = faqSchema(faq, '/services')
		expect(faqPage['@id']).toBe('https://avior.me/services#faq')
		expect(faqPage.mainEntity).toHaveLength(faq.length)

		const page = webPageSchema('/contact', 'Contact', 'Description')
		expect(page['@id']).toBe('https://avior.me/contact#webpage')
		expect(page.about).toEqual({ '@id': schemaIds.business })

		const graphData = graph([businessSchema, websiteSchema])
		expect(graphData['@context']).toBe('https://schema.org')
		expect(graphData['@graph']).toHaveLength(2)
	})
})

describe('navigation', () => {
	test('only exposes internal paths', () => {
		for (const item of navigation) {
			expect(item.href.startsWith('/')).toBe(true)
			expect(item.href).not.toContain('//')
		}
	})

	test('keeps the private CV out of the menu', () => {
		expect(navigation.some((item) => item.href === '/cv')).toBe(false)
	})

	test('has unique labels and hrefs', () => {
		expect(new Set(navigation.map((item) => item.label)).size).toBe(navigation.length)
		expect(new Set(navigation.map((item) => item.href)).size).toBe(navigation.length)
	})
})

describe('socials', () => {
	test('are all reachable links', () => {
		for (const social of socials) {
			expect(social.href).toMatch(/^(https:|mailto:|tel:)/)
		}
	})

	test('points external links at https', () => {
		for (const social of socials.filter((item) => item.external)) {
			expect(social.href).toMatch(/^https:\/\//)
		}
	})
})

describe('legal', () => {
	test('references the public repository', () => {
		expect(legal.sourceUrl).toBe('https://github.com/aviortheking/avior.me')
		expect(legal.licenseUrl).toContain('creativecommons.org')
	})

	test('documents the publisher and the host', () => {
		expect(legal.siren).toMatch(/^\d{3} \d{3} \d{3}$/)
		expect(legal.host.name).toContain('OVH')
		expect(legal.host.address).toContain('Roubaix')
		expect(legal.host.phoneHref).toMatch(/^tel:\+\d+$/)
	})
})

describe('services', () => {
	test('have unique, URL-safe slugs', () => {
		const slugs = services.map((service) => service.slug)
		expect(new Set(slugs).size).toBe(slugs.length)
		for (const slug of slugs) {
			expect(slug).toMatch(/^[a-z0-9-]+$/)
		}
	})

	test('describe a title, a tagline and deliverables', () => {
		for (const service of services) {
			expect(service.title.length).toBeGreaterThan(0)
			expect(service.tagline.length).toBeGreaterThan(0)
			expect(service.description.length).toBeGreaterThan(20)
			expect(service.deliverables.length).toBeGreaterThan(0)
		}
	})

	test('keep process, engagement and FAQ entries complete', () => {
		expect(processSteps).toHaveLength(4)
		expect(engagements.length).toBeGreaterThan(0)
		expect(faq.length).toBeGreaterThan(0)

		for (const step of processSteps) {
			expect(step.number).toMatch(/^\d{2}$/)
			expect(step.title.length).toBeGreaterThan(0)
			expect(step.description.length).toBeGreaterThan(20)
		}

		for (const item of faq) {
			expect(item.question).toMatch(/\?$/)
			expect(item.answer.length).toBeGreaterThan(20)
		}
	})
})

describe('otherProjects', () => {
	test('have unique names and valid https links', () => {
		expect(new Set(otherProjects.map((project) => project.name)).size).toBe(otherProjects.length)
		for (const project of otherProjects) {
			expect(project.href).toMatch(/^https:\/\/github\.com\//)
			expect(project.description.length).toBeGreaterThan(20)
			expect(project.language.length).toBeGreaterThan(0)
		}
	})

	test('keep independent work in front of employer work', () => {
		const names = otherProjects.map((project) => project.name.toLowerCase())
		expect(names.some((name) => name.includes('tcgdex'))).toBe(true)
	})
})

describe('about', () => {
	test('timeline entries are complete and ordered newest first', () => {
		expect(timeline.map((entry) => entry.period)).toEqual(['depuis 2019', 'depuis 2020', '2018 – 2023', '2022 – 2023'])
		for (const entry of timeline) {
			expect(entry.title.length).toBeGreaterThan(0)
			expect(entry.description.length).toBeGreaterThan(10)
			if (entry.highlights) expect(entry.highlights.length).toBeGreaterThan(0)
		}
	})

	test('skill groups and values are documented', () => {
		expect(skillGroups.length).toBeGreaterThan(0)
		expect(values.length).toBe(3)
		for (const group of skillGroups) {
			expect(group.items.length).toBeGreaterThan(0)
		}
	})
})
