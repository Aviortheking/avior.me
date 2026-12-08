import { site, socials } from './site'
import { services, type FaqItem, type Service } from './services'

const socialUrls = socials.filter((social) => social.external).map((social) => social.href)

export const schemaIds = {
	business: `${site.url}/#business`,
	person: `${site.url}/#person`,
	website: `${site.url}/#website`
} as const

const postalAddress = {
	'@type': 'PostalAddress',
	addressLocality: site.city,
	addressRegion: site.region,
	addressCountry: site.country
}

const areaServed = [
	{ '@type': 'City', name: 'Nantes' },
	{ '@type': 'AdministrativeArea', name: 'Loire-Atlantique' },
	{ '@type': 'AdministrativeArea', name: 'Pays de la Loire' },
	{ '@type': 'Country', name: 'France' }
]

const knowsAbout = [
	'Création de sites internet',
	'Applications web métier',
	'API et intégrations',
	'Maintenance et hébergement',
	'Référencement technique',
	'Performance web'
]

export const personSchema = {
	'@type': 'Person',
	'@id': schemaIds.person,
	name: site.author,
	url: `${site.url}/about`,
	email: site.email,
	telephone: site.phone,
	jobTitle: 'Développeur web indépendant',
	address: postalAddress,
	worksFor: { '@id': schemaIds.business },
	sameAs: socialUrls,
	knowsAbout
}

export const businessSchema = {
	'@type': 'ProfessionalService',
	'@id': schemaIds.business,
	name: site.name,
	alternateName: `${site.name} · ${site.author}`,
	url: site.url,
	logo: `${site.url}/favicon.svg`,
	image: `${site.url}${site.ogImage}`,
	description: site.description,
	slogan: 'Votre projet web, de l’idée à la mise en ligne.',
	email: site.email,
	telephone: site.phone,
	foundingDate: '2019',
	address: postalAddress,
	areaServed,
	founder: { '@id': schemaIds.person },
	sameAs: socialUrls,
	knowsAbout,
	contactPoint: {
		'@type': 'ContactPoint',
		contactType: 'customer service',
		email: site.email,
		telephone: site.phone,
		availableLanguage: ['fr']
	},
	hasOfferCatalog: {
		'@type': 'OfferCatalog',
		name: 'Services Avior',
		itemListElement: services.map((service) => ({
			'@type': 'Offer',
			itemOffered: {
				'@type': 'Service',
				name: service.title,
				description: service.description,
				url: `${site.url}/services#${service.slug}`
			}
		}))
	}
}

export const websiteSchema = {
	'@type': 'WebSite',
	'@id': schemaIds.website,
	url: site.url,
	name: site.name,
	description: site.description,
	inLanguage: 'fr-FR',
	publisher: { '@id': schemaIds.business }
}

export const webPageSchema = (path: string, name: string, description: string) => ({
	'@type': 'WebPage',
	'@id': `${site.url}${path}#webpage`,
	url: `${site.url}${path}`,
	name,
	description,
	isPartOf: { '@id': schemaIds.website },
	about: { '@id': schemaIds.business },
	inLanguage: 'fr-FR'
})

export const serviceSchema = (service: Service) => ({
	'@type': 'Service',
	'@id': `${site.url}/services#${service.slug}`,
	name: service.title,
	description: service.description,
	serviceType: service.title,
	provider: { '@id': schemaIds.business },
	areaServed,
	url: `${site.url}/services#${service.slug}`
})

export const faqSchema = (items: Array<FaqItem>, path = '/') => ({
	'@type': 'FAQPage',
	'@id': `${site.url}${path}#faq`,
	mainEntity: items.map((item) => ({
		'@type': 'Question',
		name: item.question,
		acceptedAnswer: {
			'@type': 'Answer',
			text: item.answer
		}
	}))
})

export const graph = (nodes: Array<Record<string, unknown>>) => ({
	'@context': 'https://schema.org',
	'@graph': nodes
})
