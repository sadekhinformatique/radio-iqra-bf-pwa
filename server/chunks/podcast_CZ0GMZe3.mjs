import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { n as SITE } from "./config_CmWR3w3p.mjs";
import { i as resolveMediaUrl, n as fetchMediaHeaders, r as fetchOnDemand, t as displayTitle } from "./ondemand_ivf70gZW.mjs";
// src/pages/podcast.xml.ts
var podcast_xml_exports = /* @__PURE__ */ __exportAll({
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
/** Flux podcast RSS des émissions audio à la demande. */
var GET = async () => {
	const items = await fetchOnDemand().catch(() => []);
	const itemXml = (await Promise.all(items.map(async (item) => {
		const url = resolveMediaUrl(item.download_url);
		if (!url) return null;
		const headers = await fetchMediaHeaders(url);
		return {
			trackId: item.track_id,
			url,
			title: displayTitle(item.media),
			subtitle: item.media.artist.trim() || "RADIO IQRA BF",
			headers
		};
	}))).filter((entry) => entry !== null).map((entry) => {
		const pubDate = entry.headers.lastModified ? new Date(entry.headers.lastModified).toUTCString() : null;
		return `<item>
<title>${escapeXml(entry.title)}</title>
<description>${escapeXml(entry.subtitle)}</description>
<enclosure url="${escapeXml(entry.url)}" length="${entry.headers.length}" type="audio/mpeg" />
<guid isPermaLink="false">${escapeXml(entry.trackId)}</guid>
${pubDate ? `<pubDate>${pubDate}</pubDate>` : ""}
</item>`;
	}).join("\n");
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>RADIO IQRA BF</title>
<link>${SITE.url}/</link>
<atom:link href="${SITE.url}/podcast.xml" rel="self" type="application/rss+xml" />
<description>Émissions à la demande de RADIO IQRA BF, La Voix du saint Coran.</description>
<language>fr</language>
<copyright>RADIO IQRA BF</copyright>
<itunes:author>RADIO IQRA BF</itunes:author>
<itunes:explicit>false</itunes:explicit>
<itunes:image href="${SITE.url}/icons/icon-512.png" />
<image>
  <url>${SITE.url}/icons/icon-512.png</url>
  <title>RADIO IQRA BF</title>
  <link>${SITE.url}/</link>
</image>
<itunes:category text="Religion &amp; Spirituality">
  <itunes:category text="Islam" />
</itunes:category>
${itemXml}
</channel>
</rss>
`;
	return new Response(xml, { headers: {
		"Content-Type": "application/rss+xml; charset=utf-8",
		"Cache-Control": "public, max-age=300"
	} });
};
// \0virtual:astro:page:src/pages/podcast.xml@_@ts
var page = () => podcast_xml_exports;
export { page };
