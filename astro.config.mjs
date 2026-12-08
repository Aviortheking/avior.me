import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { features } from './src/data/features.ts'

export default defineConfig({
	site: 'https://avior.me',
	output: 'static',
	integrations: [
		mdx(),
		sitemap({
			filter: (page) => {
				const path = new URL(page).pathname
				if (/\/cv\/?$/.test(path)) return false
				if (!features.blog && /^\/blog(\/|$)/.test(path)) return false
				return true
			}
		})
	],
	compressHTML: true,
	build: {
		assets: 'assets',
		inlineStylesheets: 'auto'
	},
	server: {
		host: true,
		port: 3000
	},
	trailingSlash: 'never',
	vite: {
		plugins: [tailwindcss()],
		server: {
			watch: {
				// support WSL strange things
				usePolling: !!process.env.WSL_DISTRO_NAME
			}
		}
	}
})
