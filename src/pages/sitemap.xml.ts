import type { APIRoute } from "astro";
import { languageCodes, defaultLanguage, localizedPath, indexedPagePaths } from "../i18n";

// sitemap.xml: every indexed page in every language, each entry listing its language
// versions (hreflang), as Google recommends for multilingual sites.
// Pages to include are listed in indexedPagePaths (src/i18n/index.ts).
export const GET: APIRoute = ({ site }) => {
	const base = site ?? new URL("https://claybali.com");
	const absolute = (path: string) => new URL(path, base).href;

	const urls = indexedPagePaths.flatMap((pagePath) => {
		const alternates = [
			...languageCodes.map(
				(code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${absolute(localizedPath(code, pagePath))}"/>`,
			),
			`<xhtml:link rel="alternate" hreflang="x-default" href="${absolute(localizedPath(defaultLanguage, pagePath))}"/>`,
		].join("\n\t\t");

		return languageCodes.map(
			(lang) => `\t<url>\n\t\t<loc>${absolute(localizedPath(lang, pagePath))}</loc>\n\t\t${alternates}\n\t</url>`,
		);
	});

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
};
