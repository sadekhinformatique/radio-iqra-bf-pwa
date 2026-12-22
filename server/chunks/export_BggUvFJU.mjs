import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { t as appendAudit } from "./audit_Cyb4fVKU.mjs";
import { c as readAnnouncements, d as readSiteContent, l as readPrograms } from "./content_C6pgiuA4.mjs";
// src/pages/admin/export.ts
var export_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
/** Sauvegarde JSON des contenus éditables (protégée par le middleware admin). */
var GET = async () => {
	const [site, announcements, programs] = await Promise.all([
		readSiteContent(),
		readAnnouncements(),
		readPrograms()
	]);
	await appendAudit({
		actor: "admin",
		action: "content-exported"
	});
	const body = JSON.stringify({
		exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
		site,
		announcements,
		programs
	}, null, 2);
	return new Response(body, { headers: {
		"Content-Type": "application/json; charset=utf-8",
		"Content-Disposition": `attachment; filename="radio-iqra-bf-contenu-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json"`,
		"Cache-Control": "no-store"
	} });
};
// \0virtual:astro:page:src/pages/admin/export@_@ts
var page = () => export_exports;
export { page };
