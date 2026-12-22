import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, P as addAttribute, j as renderTemplate, w as Fragment } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import "./compiler_C_BFIlel.mjs";
import { n as renderScript, t as $$BaseLayout } from "./BaseLayout_DGYJrpm2.mjs";
import { i as resolveMediaUrl, r as fetchOnDemand, t as displayTitle } from "./ondemand_ivf70gZW.mjs";
// src/pages/ecouter.astro
var ecouter_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Ecouter,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$Ecouter = createComponent(async ($$result, $$props, $$slots) => {
	let entries = [];
	let failed = false;
	try {
		entries = (await fetchOnDemand()).map((item) => {
			const src = resolveMediaUrl(item.download_url);
			if (!src) return null;
			return {
				trackId: item.track_id,
				src,
				title: displayTitle(item.media),
				subtitle: item.media.artist.trim() || "RADIO IQRA BF"
			};
		}).filter((entry) => entry !== null);
	} catch {
		failed = true;
	}
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "Écouter les émissions",
		"description": "Écoutez les émissions de RADIO IQRA BF à la demande, avec un lecteur persistant, ou abonnez-vous au flux podcast.",
		"canonicalPath": "/ecouter/"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="page-head"><div class="container"><h1>Émissions audio</h1><p>Les émissions disponibles à la demande, lues dans le lecteur persistant du site. Vous pouvez continuer à naviguer pendant l’écoute.</p></div></div><section class="section"><div class="container" style="display: grid; gap: 1.5rem;">${failed || entries.length === 0 ? renderTemplate`<div class="notice"><strong>Catalogue audio indisponible</strong><p>Le serveur de la radio ne répond pas pour le moment. Réessayez dans quelques instants ou ouvrez la <a href="/direct/">page du direct</a>.</p></div>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div class="section-head" style="margin-bottom: 0;"><div><p class="eyebrow">À la demande</p><h2>${entries.length} émissions</h2></div><a class="link-arrow" href="/podcast.xml">Flux podcast RSS <span aria-hidden="true">→</span></a></div><ul class="audio-list">${entries.map((entry) => renderTemplate`<li class="audio-item" data-audio-item${addAttribute(entry.src, "data-src")}${addAttribute(entry.title, "data-title")}${addAttribute(entry.subtitle, "data-subtitle")}${addAttribute(entry.trackId, "data-id")}><div class="audio-item-text"><strong>${entry.title}</strong><span>${entry.subtitle}</span></div><button class="btn btn-sm btn-ghost" type="button" data-audio-play aria-pressed="false">Écouter</button></li>`)}</ul><p class="live-note">Durée et date ne sont pas communiquées par l’API de la radio. Le flux podcast \`/podcast.xml\` permet de s’abonner dans une application de podcasts.</p>` })}`}</div></section>` })}${renderScript($$result, "/src/pages/ecouter.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/pages/ecouter.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/ecouter.astro";
var $$url = "/ecouter/";
// \0virtual:astro:page:src/pages/ecouter@_@astro
var page = () => ecouter_exports;
export { page };
