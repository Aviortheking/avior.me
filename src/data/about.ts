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
		period: '2018 – 2023',
		title: 'Studiomoto',
		subtitle: 'Plateforme événementielle',
		description: 'Référencement d’événements moto en France, avec recherche par date, région et type.',
		highlights: ['Next.js', 'MongoDB', 'Design Spideer']
	},
	{
		period: '2022 – 2023',
		title: 'FI3D',
		subtitle: 'Comparateur de données',
		description: 'Un comparateur de filaments 3D FDM, construit à partir de fiches produits récupérées sur plusieurs sites.',
		highlights: ['Next.js', 'Collecte', 'Comparaison']
	}
]

export interface SkillGroup {
	label: string
	items: Array<string>
}

export const skillGroups: Array<SkillGroup> = [
	{
		label: 'Langages',
		items: ['TypeScript / JavaScript', 'Kotlin', 'C++', 'Python', 'Java', 'Go']
	},
	{
		label: 'Web & mobile',
		items: ['Astro', 'Next.js', 'React Native', 'Electron', 'Android']
	},
	{
		label: 'Embarqué & données',
		items: ['Bluetooth', 'NFC', 'PlatformIO', 'MySQL', 'OpenCV', 'TensorFlow']
	},
	{
		label: 'Infrastructure',
		items: ['Linux', 'nginx', 'Docker', 'GeoDNS', 'Load balancing', 'Reverse proxy', 'Supervision']
	},
	{
		label: 'Outils & méthode',
		items: ['Git', 'Vite', 'Gestion de projet', 'Encadrement']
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
