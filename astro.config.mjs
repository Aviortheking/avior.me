import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	site: 'https://avior.me',
	output: 'static',
	integrations: [
		mdx(),
		sitemap({
			filter: (page) => !/\/cv\/?$/.test(new URL(page).pathname)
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
