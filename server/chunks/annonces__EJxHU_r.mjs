import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { n as SITE } from "./config_CmWR3w3p.mjs";
import { u as readPublishedAnnouncements } from "./content_C6pgiuA4.mjs";
// src/pages/annonces.xml.ts
var annonces_xml_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
function escapeXml(value) {
	return value.replace(/[<>&'"]/g, (character) => {
		switch (character) {
			case "<": return "&lt;";
			case ">": return "&gt;";
			case "&": return "&amp;";
			case "'": return "&apos;";
			default: return "&quot;";
		}
	});
}
/** Flux RSS des annonces publiées. */
var GET = async () => {
	const items = (await readPublishedAnnouncements()).map((announcement) => `<item>
<title>${escapeXml(announcement.title)}</title>
<link>${SITE.url}/actualites/</link>
<guid isPermaLink="false">${escapeXml(announcement.id)}</guid>
<pubDate>${new Date(announcement.createdAt).toUTCString()}</pubDate>
<description>${escapeXml(announcement.body)}</description>
</item>`).join("\n");
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>RADIO IQRA BF - Annonces</title>
<link>${SITE.url}/actualites/</link>
<atom:link href="${SITE.url}/annonces.xml" rel="self" type="application/rss+xml" />
<description>Annonces et actualités de RADIO IQRA BF.</description>
<language>fr</language>
${items}
</channel>
</rss>
`;
	return new Response(xml, { headers: {
		"Content-Type": "application/rss+xml; charset=utf-8",
		"Cache-Control": "public, max-age=300"
	} });
};
// \0virtual:astro:page:src/pages/annonces.xml@_@ts
var page = () => annonces_xml_exports;
export { page };
