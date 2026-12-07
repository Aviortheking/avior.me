export interface Service {
	slug: string
	title: string
	tagline: string
	description: string
	deliverables: Array<string>
	outcome: string
}

export const services: Array<Service> = [
	{
		slug: 'applications-web',
		title: 'Applications métier',
		tagline: 'Remplacer les tableurs, les copier-coller et les relances par un seul outil.',
		description:
			'Je conçois l’outil avec vous : écrans, données, droits, imports. On commence petit, puis on ajoute ce qui manque. Le but n’est pas de tout prévoir, mais de livrer quelque chose d’utilisable rapidement.',
		deliverables: [
			'Cadrage des écrans et des données',
			'Développement de l’interface et du service',
			'Imports et reprises de données',
			'Documentation et passation'
		],
		outcome: 'Un outil que vos équipes utilisent vraiment, et que je peux reprendre dans deux ans.'
	},
	{
		slug: 'api-integrations',
		title: 'API et intégrations',
		tagline: 'Faire circuler les données entre vos outils sans ressaisie.',
		description:
			'Je crée des API, des SDK et des connecteurs. Le travail inclut les cas d’erreur, la documentation et les tests, pas seulement le chemin heureux.',
		deliverables: [
			'Conception des échanges et des formats',
			'Documentation et exemples',
			'Connexion aux outils tiers',
			'Tests et gestion des erreurs'
		],
		outcome: 'Des échanges documentés, testables, avec des erreurs compréhensibles.'
	},
	{
		slug: 'sites-plateformes',
		title: 'Sites et plateformes',
		tagline: 'Un site rapide, à jour, que vous pouvez modifier vous-même.',
		description:
			'Sites vitrines, plateformes de contenu, espaces communautaires. Je fais attention au poids des pages, au référencement et à la simplicité de l’administration. Vous devez pouvoir publier sans m’appeler.',
		deliverables: [
			'Design et direction artistique',
			'Développement du site',
			'Administration simple à utiliser',
			'Référencement, performance et accessibilité'
		],
		outcome: 'Un site que vous pouvez mettre à jour sans dépendre de moi.'
	},
	{
		slug: 'maintenance-hebergement',
		title: 'Maintenance et hébergement',
		tagline: 'Les serveurs restent en ligne, les sauvegardes tournent, les mises à jour sont faites.',
		description:
			'Je gère des serveurs, des déploiements et des architectures réparties : load balancing, reverse proxy, GeoDNS. TCGdex tourne sur 8 serveurs dans 3 pays. Le même type de suivi peut s’appliquer à votre projet.',
		deliverables: [
			'Hébergement et infrastructure multi-région',
			'Load balancing, reverse proxy et GeoDNS',
			'Surveillance, sauvegardes et mises à jour',
			'Interventions et petites évolutions'
		],
		outcome: 'Un service suivi, et quelqu’un qui répond quand ça tombe.'
	}
]

export interface ProcessStep {
	number: string
	title: string
	description: string
}

export const processSteps: Array<ProcessStep> = [
	{
		number: '01',
		title: 'Premier échange',
		description:
			'On clarifie le besoin, les contraintes et ce qui existe déjà. À la fin, vous savez si je peux aider et par où commencer.'
	},
	{
		number: '02',
		title: 'Proposition',
		description: 'Je propose un périmètre, un calendrier et un prix. On ajuste avant de commencer.'
	},
	{
		number: '03',
		title: 'Développement',
		description: 'Je travaille par petites étapes. Vous voyez avancer, vous pouvez corriger le tir.'
	},
	{
		number: '04',
		title: 'Mise en ligne',
		description: 'Déploiement, vérifications, documentation. Ensuite, on peut continuer en maintenance ou s’arrêter là.'
	}
]

export interface Engagement {
	title: string
	description: string
}

export const engagements: Array<Engagement> = [
	{
		title: 'Projet au forfait',
		description: 'Un périmètre défini, un prix fixe et un calendrier. Ça marche quand le besoin est clair.'
	},
	{
		title: 'Temps passé',
		description: 'Une facturation à la journée pour les projets qui bougent. Je donne un point régulier sur l’avancement.'
	},
	{
		title: 'Maintenance',
		description: 'Un forfait mensuel pour les mises à jour, la supervision et les petites évolutions.'
	}
]

export interface FaqItem {
	question: string
	answer: string
}

export const faq: Array<FaqItem> = [
	{
		question: 'Combien de temps prend un projet ?',
		answer:
			'Tout dépend du périmètre. Un site vitrine prend quelques semaines, une application métier plusieurs mois. Je donne un calendrier après le cadrage, pas avant.'
	},
	{
		question: 'Travaillez-vous à distance ?',
		answer: 'Oui, depuis Nantes. On se parle en visio, et je me déplace si c’est utile.'
	},
	{
		question: 'Comment est fixé le prix ?',
		answer:
			'Après le cadrage, en fonction du périmètre et des délais. Le montant est dans le devis, avant le début du projet.'
	},
	{
		question: 'Comment se passe le paiement ?',
		answer:
			'Un acompte au démarrage, puis la facturation suit l’avancement. Les modalités sont dans le devis.'
	},
	{
		question: 'Reprenez-vous un projet existant ?',
		answer:
			'Oui, après un audit rapide du code et de l’infrastructure. Je préfère comprendre l’existant avant de promettre quoi que ce soit.'
	},
	{
		question: 'Proposez-vous l’hébergement ?',
		answer:
			'Oui. Je peux héberger et superviser le site, ou vous laisser la main si vous préférez. Dans les deux cas, je documente l’installation.'
	}
]
