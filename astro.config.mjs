// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Production address: used for canonical, hreflang and the sitemap.
	site: 'https://claybali.com',

	// Every language has its own prefix, including the default one: /en/..., /id/...
	// The root "/" and the old unprefixed addresses (/contact, /menu, ...) are small
	// pages that send the visitor to the right language (see LanguageRedirect.astro).
	// The Philosophy placeholder became "Our story".
	redirects: {
		"/en/philosophy": "/en/story/",
		"/id/philosophy": "/id/story/",
	},

	i18n: {
		defaultLocale: 'en',
		locales: ['en', 'id'],
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
});
