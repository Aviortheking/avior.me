import { defineConfig, devices } from '@playwright/test'

const port = 3000
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
	webServer: {
		command: `npm run preview -- --port ${port} --host 127.0.0.1`,
		url: baseURL,
		timeout: 120 * 1000,
		reuseExistingServer: !process.env.CI
	},
	outputDir: './playwright/results',
	testDir: './e2e',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	...(process.env.CI ? { workers: 1 } : {}),
	reporter: process.env.CI ? 'list' : [['html', { outputFolder: './playwright/report', open: 'never' }]],
	use: {
		baseURL,
		trace: 'on-first-retry'
	},
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] }
		}
	]
})
