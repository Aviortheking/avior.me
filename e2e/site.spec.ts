import { expect, test } from '@playwright/test'

const email = 'contact@avior.me'
const phoneHref = 'tel:+33672292683'

test.describe('Accueil', () => {
	test('renders the landing page', async ({ page }) => {
		const response = await page.goto('/')
		expect(response?.status()).toBe(200)

		await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
		await expect(page).toHaveTitle(/Avior/)

		await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
		await expect(page.getByRole('heading', { level: 1 })).toContainText('Votre projet web')

		const nav = page.getByRole('navigation', { name: 'Navigation principale' })
		for (const label of ['Projets', 'Services', 'Blog', 'À propos', 'Contact']) {
			await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible()
		}

		await expect(page.getByRole('link', { name: 'Aller au contenu' })).toHaveCount(1)
		await expect(page.locator('footer').getByRole('link', { name: email })).toBeVisible()
	})

	test('shows project cards with their cover image', async ({ page }) => {
		await page.goto('/')
		const card = page.locator('[data-project-row]').first()
		await card.scrollIntoViewIfNeeded()

		await expect(card.locator('img')).toBeVisible()
		await expect(card).toContainText('Voir le projet')
	})

	test('persists the dark theme', async ({ page }) => {
		await page.goto('/')
		const toggle = page.getByRole('button', { name: 'Changer de thème' })

		await toggle.click()
		await expect(page.locator('html')).toHaveClass(/dark/)
		expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark')

		await page.reload()
		await expect(page.locator('html')).toHaveClass(/dark/)
		await expect(toggle).toHaveAttribute('aria-pressed', 'true')
	})
})

test.describe('Parcours public', () => {
	test('navigates from the index to a case study', async ({ page }) => {
		await page.goto('/projets')
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ce que j’ai construit.')

		const rows = page.locator('[data-project-row]')
		await expect(rows).toHaveCount(5)

		await rows.first().click()
		await expect(page).toHaveURL(/\/projets\/[\w-]+$/)
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
	})

	test('lists open source projects after the case studies', async ({ page }) => {
		await page.goto('/projets')
		await expect(page.getByRole('heading', { name: 'Autres réalisations' })).toBeVisible()
		await expect(page.getByRole('link', { name: /codestats-readme/ })).toBeVisible()
		await expect(page.locator('#autres-realisations')).toContainText('TCGdex · SDK & outils')
	})

	test('renders the services page with its pricing FAQ', async ({ page }) => {
		await page.goto('/services')
		await expect(page.getByRole('heading', { level: 1 })).toContainText('concrètement')

		for (const id of ['applications-web', 'api-integrations', 'sites-plateformes', 'maintenance-hebergement']) {
			await expect(page.locator(`#${id}`)).toBeVisible()
		}

		const faq = page.locator('details')
		expect(await faq.count()).toBeGreaterThanOrEqual(4)
		await faq.first().locator('summary').click()
		await expect(faq.first()).toHaveAttribute('open', '')
	})

	test('lists posts and opens one', async ({ page }) => {
		await page.goto('/blog')
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Notes')

		const posts = page.locator('.post-row')
		expect(await posts.count()).toBeGreaterThanOrEqual(3)

		await posts.first().click()
		await expect(page).toHaveURL(/\/blog\/[\w-]+$/)
		await expect(page.locator('article.prose-article')).toBeVisible()
		await expect(page.locator('article.prose-article h2').first()).toBeVisible()
	})

	test('exposes contact details without a form', async ({ page }) => {
		await page.goto('/contact')
		await expect(page.getByRole('heading', { level: 1 })).toContainText('Racontez-moi ce que vous voulez faire')

		const main = page.locator('main')
		await expect(main.getByRole('link', { name: email })).toBeVisible()
		await expect(main.getByRole('link', { name: '+33 6 72 29 26 83' })).toHaveAttribute('href', phoneHref)
		await expect(main.locator('form')).toHaveCount(0)
		await expect(main.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('rel', /noopener/)
	})

	test('returns a French 404 page', async ({ page }) => {
		const response = await page.goto('/cette-page-nexiste-pas')
		expect(response?.status()).toBe(404)
		await expect(page.getByText('Cette page n’existe pas')).toBeVisible()
		await expect(page.getByRole('link', { name: 'Retour à l’accueil', exact: true })).toBeVisible()
	})

	test('keeps the CV private', async ({ page }) => {
		const response = await page.goto('/cv')
		expect(response?.status()).toBe(200)
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')

		await page.goto('/')
		await expect(page.locator('a[href="/cv"]')).toHaveCount(0)
	})

	test('publishes a sitemap without the CV', async ({ request }) => {
		const index = await request.get('/sitemap-index.xml')
		expect(index.ok()).toBe(true)

		const xml = await index.text()
		const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
		expect(locs.length).toBeGreaterThan(0)

		const sitemap = await request.get(new URL(locs[0]!).pathname)
		expect(sitemap.ok()).toBe(true)
		const body = await sitemap.text()

		expect(body).toContain('/projets')
		expect(body).toContain('/blog')
		expect(body).not.toContain('/cv')
	})

	test('serves the RSS feed', async ({ request }) => {
		const response = await request.get('/rss.xml')
		expect(response.ok()).toBe(true)
		const body = await response.text()
		expect(body).toContain('<rss')
		expect(body).toContain('/blog/')
	})
})

test.describe('Mobile', () => {
	test.use({ viewport: { width: 390, height: 844 } })

	test('opens the menu and navigates', async ({ page }) => {
		await page.goto('/')

		const toggle = page.locator('#menu-toggle')
		await expect(toggle).toHaveAttribute('aria-label', 'Ouvrir le menu')
		await toggle.click()
		await expect(toggle).toHaveAttribute('aria-expanded', 'true')
		await expect(toggle).toHaveAttribute('aria-label', 'Fermer le menu')

		const menu = page.locator('#mobile-menu')
		await expect(menu).toBeVisible()

		await menu.getByRole('link', { name: 'Blog', exact: true }).click()
		await expect(page).toHaveURL(/\/blog$/)
	})
})
