export interface OtherProject {
	name: string
	description: string
	href: string
	language: string
}

export const otherProjects: Array<OtherProject> = [
	{
		name: 'TCGdex · SDK & outils',
		description: 'SDK JavaScript, Python, Kotlin/Java, PHP et Rust, documentation et bot pour l’API TCGdex.',
		href: 'https://github.com/tcgdex',
		language: 'TypeScript · Python · Kotlin · Rust'
	},
	{
		name: 'codestats-readme',
		description: 'Génération dynamique de badges SVG Code::Stats pour les README GitHub.',
		href: 'https://github.com/Aviortheking/codestats-readme',
		language: 'TypeScript'
	},
	{
		name: 'codestats-skyline',
		description: 'Génération d’un fichier STL façon GitHub Skyline à partir de tes XP Code::Stats.',
		href: 'https://github.com/Aviortheking/codestats-skyline',
		language: 'OpenSCAD'
	},
	{
		name: 'games',
		description: 'Collection de mini-jeux jouables directement dans le navigateur.',
		href: 'https://github.com/Aviortheking/games',
		language: 'TypeScript'
	},
	{
		name: 'crashhandler',
		description: 'Gestion des crashs Android, simple à intégrer.',
		href: 'https://github.com/dzeiocom/crashhandler',
		language: 'Kotlin'
	},
	{
		name: 'cachex',
		description: 'Système de cache inter-changeable pour TypeScript, publié sur npm.',
		href: 'https://github.com/dzeiocom/cachex',
		language: 'TypeScript'
	},
	{
		name: 'terminal.js',
		description: 'Implémentation de terminal en JavaScript.',
		href: 'https://github.com/Aviortheking/terminal.js',
		language: 'TypeScript'
	},
	{
		name: 'github-discord-sync',
		description: 'Synchronisation d’un forum Discord avec une catégorie de discussions GitHub.',
		href: 'https://github.com/tcgdex/github-discord-sync',
		language: 'TypeScript'
	},
	{
		name: 'DeltaCMS',
		description: 'CMS léger pour développeurs et utilisateurs finaux.',
		href: 'https://github.com/Aviortheking/DeltaCMS',
		language: 'PHP'
	}
]
