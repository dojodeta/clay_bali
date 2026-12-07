import en from "./en";
import id from "./id";

// The only place where the site languages are listed.
export const translations = { en, id };

export type Language = keyof typeof translations;
export type Translation = typeof en;

export const defaultLanguage: Language = "en";

export const languageCodes = Object.keys(translations) as Language[];

// Label is the code shown in the EN / ID switcher; name is read by screen readers.
export const languages: Record<Language, { label: string; nameKey: keyof Translation }> = {
	en: { label: "EN", nameKey: "headerLanguageEn" },
	id: { label: "ID", nameKey: "headerLanguageId" },
};

export function isLanguage(value: unknown): value is Language {
	return typeof value === "string" && value in translations;
}

/** Page path without the language prefix: "/en/contact/" -> "/contact/", "/id/" -> "/". */
export function pagePathFromUrl(pathname: string, lang: Language): string {
	const path = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), "") || "/";
	return path.endsWith("/") ? path : `${path}/`;
}

/** Same page in a given language: ("id", "/contact/") -> "/id/contact/". */
export function localizedPath(lang: Language, pagePath = "/"): string {
	return `/${lang}${pagePath === "/" ? "/" : pagePath}`;
}

// Pages that search engines should index (they get hreflang and go to sitemap.xml).
// The Events placeholder and Gymnasium stay out until they are filled.
export const indexedPagePaths = ["/", "/menu/", "/story/", "/contact/"];

// Restaurant contacts shared by all pages.
export const whatsappNumber = "6285119349465";
export const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=-8.4922025,115.2663789";

/** WhatsApp chat with a ready booking message in the page language. */
export function whatsappUrl(t: Translation): string {
	return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.whatsappPrefill)}`;
}
