import type { APIRoute } from "astro";

// robots.txt: the whole site is open to search engines; pages that must stay out of
// search (placeholders, Gymnasium, 404) carry <meta name="robots" content="noindex">.
export const GET: APIRoute = ({ site }) => {
	const sitemap = new URL("/sitemap.xml", site ?? "https://claybali.com").href;

	return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
