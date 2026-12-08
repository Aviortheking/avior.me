export interface TimelineEntry {
	period: string
	title: string
	subtitle?: string
	description: string
	highlights?: Array<string>
}

export const timeline: Array<TimelineEntry> = [
	{
		period: 'depuis 2019',
		title: 'Développeur indépendant',
		subtitle: 'Avior',
		description:
			'Sites, applications et API pour des entreprises, des associations et des indépendants. TCGdex, Studiomoto et FI3D ont occupé une bonne partie de ces années.',
		highlights: ['Sites clients', 'Applications métier', 'Maintenance']
	},
	{
		period: 'depuis 2020',
		title: 'TCGdex',
		subtitle: 'API open source',
		description:
			'API multilingue pour le Pokémon JCC, servie par 8 serveurs sur 3 continents et utilisée jusqu’à 1,6 milliard de fois par mois en 2026.',
		highlights: ['14 langues', '1,6 Md requêtes/mois', '8 serveurs · 3 continents']
	},
	{
		period: '2018 – 2021',
		title: 'Studiomoto',
		subtitle: 'Plateforme événementielle',
		description: 'Référencement d’événements moto en France, avec recherche par date, région et type.',
		highlights: ['Next.js', 'MongoDB', 'Design Spideer']
	},
	{
		period: 'depuis 2019',
		title: 'Aptatio',
		subtitle: 'Entreprise Nantaise d\'ingénieurie et de design produit',
		description: 'Je travail aussi en tant que Responsable Développement Logiciel pour l\'entreprise Aptatio.',
		highlights: ['Astro', 'Tauri', 'VR', '3D']
	}
]

export interface SkillGroup {
	label: string
	items: Array<string>
}

export const skillGroups: Array<SkillGroup> = [
	{
		label: 'Langages',
		items: ['TypeScript / JavaScript', 'Kotlin / Java', 'Python']
	},
	{
		label: 'Web & mobile',
		items: ['Astro', 'Next.js', 'Tauri', 'Android']
	},
	{
		label: 'Embarqué & données',
		items: ['Bluetooth', 'NFC', 'PlatformIO', 'MySQL', 'OpenCV', 'TensorFlow']
	},
	{
		label: 'Infrastructure',
		items: ['Linux', 'Traefik', 'nginx', 'Docker', 'GeoDNS', 'Load balancing', 'Reverse proxy']
	},
	{
		label: 'Outils & méthode',
		items: ['Git', 'Gestion de projet', 'Encadrement']
	}
]

export interface Value {
	title: string
	description: string
}

export const values: Array<Value> = [
	{
		title: 'Faire simple',
		description: 'Moins de dépendances, moins de couches, moins de choses à maintenir. Une base simple se comprend plus vite et casse moins.'
	},
	{
		title: 'Dire ce qui se passe',
		description: 'Des points réguliers, du code accessible et des choix expliqués. Vous savez où en est le projet et pourquoi.'
	},
	{
		title: 'Penser après la livraison',
		description: 'Je privilégie des solutions documentées et testables, pas des montages qui tiennent tant que je suis là.'
	}
]
