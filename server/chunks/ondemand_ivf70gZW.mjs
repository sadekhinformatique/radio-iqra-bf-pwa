import { z } from "zod";
import { n as SITE } from "./config_CmWR3w3p.mjs";
// src/lib/ondemand.ts
/** Catalogue audio à la demande de la station AzuraCast (API publique). */
var SongSchema = z.object({
	id: z.string(),
	art: z.string(),
	custom_fields: z.array(z.unknown()),
	text: z.string(),
	artist: z.string(),
	title: z.string(),
	album: z.string(),
	genre: z.string(),
	isrc: z.string(),
	lyrics: z.string()
});
var OnDemandItemSchema = z.object({
	track_id: z.string().min(1),
	download_url: z.string().min(1),
	media: SongSchema
});
var OnDemandResponseSchema = z.array(OnDemandItemSchema);
var CACHE_MS = 3e5;
var catalogCache = null;
/** Titre nettoyé (jamais d'espace initial brut), repli sur le champ texte. */
function displayTitle(media) {
	return (media.title.trim().length > 0 ? media.title : media.text).trim().replace(/\s+/g, " ");
}
/** Résout l'URL média relative et refuse tout hôte ou schéma étranger. */
function resolveMediaUrl(value) {
	try {
		const url = new URL(value, SITE.stream.apiOrigin);
		const allowed = new URL(SITE.stream.apiOrigin).hostname.toLowerCase();
		if (url.protocol !== "https:" || url.hostname.toLowerCase() !== allowed) return null;
		return url.toString();
	} catch {
		return null;
	}
}
async function fetchOnDemand() {
	if (catalogCache && Date.now() - catalogCache.at < CACHE_MS) return catalogCache.items;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 1e4);
	try {
		const response = await fetch(SITE.stream.onDemand, {
			signal: controller.signal,
			headers: { accept: "application/json" }
		});
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		const items = OnDemandResponseSchema.parse(await response.json());
		catalogCache = {
			at: Date.now(),
			items
		};
		return items;
	} finally {
		clearTimeout(timer);
	}
}
var HEADER_CACHE_MS = 36e5;
var headerCache = /* @__PURE__ */ new Map();
/** Taille et date de modification du fichier audio (HEAD), avec cache mémoire. */
async function fetchMediaHeaders(url) {
	const cached = headerCache.get(url);
	if (cached && Date.now() - cached.at < HEADER_CACHE_MS) return {
		length: cached.length,
		lastModified: cached.lastModified
	};
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 5e3);
	try {
		const response = await fetch(url, {
			method: "HEAD",
			signal: controller.signal
		});
		const rawLength = Number(response.headers.get("content-length") ?? "0");
		const length = Number.isFinite(rawLength) && rawLength > 0 ? rawLength : 0;
		const lastModified = response.headers.get("last-modified");
		headerCache.set(url, {
			at: Date.now(),
			length,
			lastModified
		});
		return {
			length,
			lastModified
		};
	} catch {
		return {
			length: 0,
			lastModified: null
		};
	} finally {
		clearTimeout(timer);
	}
}
export { resolveMediaUrl as i, fetchMediaHeaders as n, fetchOnDemand as r, displayTitle as t };
