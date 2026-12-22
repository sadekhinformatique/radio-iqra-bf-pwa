import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import "./compiler_C_BFIlel.mjs";
import { t as $$BaseLayout } from "./BaseLayout_DGYJrpm2.mjs";
import { u as readPublishedAnnouncements } from "./content_C6pgiuA4.mjs";
// src/pages/actualites.astro
var actualites_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Actualites,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$Actualites = createComponent(async ($$result, $$props, $$slots) => {
	const announcements = await readPublishedAnnouncements();
	function formatDate(value) {
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return "";
		return date.toLocaleDateString("fr-FR", {
			day: "numeric",
			month: "long",
			year: "numeric"
		});
	}
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "Actualités",
		"description": "Annonces et actualités publiées par RADIO IQRA BF.",
		"canonicalPath": "/actualites/"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="page-head"><div class="container"><h1>Actualités</h1><p>Annonces et informations publiées par l'administration de RADIO IQRA BF.</p></div></div><section class="section"><div class="container">${announcements.length === 0 ? renderTemplate`<div class="notice"><strong>Aucune annonce publiée</strong><p>Les prochaines annonces de la radio apparaîtront ici.</p></div>` : renderTemplate`<div class="news-grid">${announcements.map((announcement) => renderTemplate`<article class="panel"><p class="eyebrow">${formatDate(announcement.createdAt)}</p><h2>${announcement.title}</h2><p style="white-space: pre-line; color: var(--muted);">${announcement.body}</p></article>`)}</div>`}</div></section>` })}`;
}, "/src/pages/actualites.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/actualites.astro";
var $$url = "/actualites/";
// \0virtual:astro:page:src/pages/actualites@_@astro
var page = () => actualites_exports;
export { page };
