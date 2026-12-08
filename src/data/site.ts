import { features } from './features'

export const site = {
	name: 'Avior',
	author: 'Florian Bouillon',
	url: 'https://avior.me',
	title: 'Avior · Florian Bouillon, développeur full stack indépendant',
	description: 'Sites, applications métier et API. Je travaille seul, depuis Nantes, et je documente ce que je construis.',
	email: 'contact@avior.me',
	phone: '+33 6 72 29 26 83',
	phoneHref: 'tel:+33672292683',
	location: 'Nantes et alentours, France',
	serviceArea: 'Présentiel à Nantes, à distance ailleurs',
	timezone: 'Europe/Paris',
	availability: 'Disponible pour de nouveaux projets',
	responseTime: 'Réponse sous 48 h ouvrées',
	locale: 'fr_FR',
	lang: 'fr'
} as const

export type SocialName = 'github' | 'linkedin' | 'x' | 'mail' | 'phone'

export interface SocialLink {
	name: SocialName
	label: string
	href: string
	external?: boolean
}

export const socials: Array<SocialLink> = [
	{
		name: 'mail',
		label: 'Envoyer un e-mail',
		href: `mailto:${site.email}`
	},
	{
		name: 'phone',
		label: 'Appeler',
		href: site.phoneHref
	},
	{
		name: 'linkedin',
		label: 'LinkedIn',
		href: 'https://fr.linkedin.com/in/florian-bouillon',
		external: true
	},
	{
		name: 'github',
		label: 'GitHub',
		href: 'https://github.com/aviortheking',
		external: true
	},
	{
		name: 'x',
		label: 'Twitter',
		href: 'https://x.com/aviortheking',
		external: true
	}
]

export interface NavItem {
	label: string
	href: string
}

export const navigation: Array<NavItem> = [
	{ label: 'Projets', href: '/projets' },
	{ label: 'Services', href: '/services' },
	...(features.blog ? [{ label: 'Blog', href: '/blog' }] : []),
	{ label: 'À propos', href: '/about' },
	{ label: 'Contact', href: '/contact' }
]

export const legal = {
	license: 'CC BY-SA 4.0',
	licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	sourceUrl: 'https://github.com/aviortheking/avior.me',
	siren: '849 558 267',
	host: {
		name: 'OVH SAS',
		address: '2 rue Kellermann, 59100 Roubaix, France',
		phone: '1007',
		phoneHref: 'tel:+33972101007',
		rcs: 'RCS Lille Métropole 424 761 419'
	}
} as const
