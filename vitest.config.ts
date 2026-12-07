/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config'

export default getViteConfig({
	test: {
		include: ['./tests/**/*.test.ts'],
		coverage: {
			provider: 'v8',
			include: ['src/lib/**/*.ts', 'src/data/**/*.ts'],
			exclude: ['src/lib/content.ts'],
			reporter: ['text', 'html']
		}
	}
})
