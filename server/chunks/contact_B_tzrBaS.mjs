import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import "./compiler_C_BFIlel.mjs";
import { t as $$BaseLayout } from "./BaseLayout_DGYJrpm2.mjs";
import { n as SITE } from "./config_CmWR3w3p.mjs";
import { d as readSiteContent } from "./content_C6pgiuA4.mjs";
// src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$Contact = createComponent(async ($$result, $$props, $$slots) => {
	const content = await readSiteContent();
	const email = content.contact.email;
	const phone = content.contact.phone;
	const community = content.community;
	const hasContact = Boolean(email || phone);
	const communityLinks = [
		{
			label: "WhatsApp",
			href: community.whatsapp
		},
		{
			label: "Telegram",
			href: community.telegram
		},
		{
			label: "Facebook",
			href: community.facebook
		}
	].filter((link) => link.href !== null);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "Contact",
		"description": "Contacter RADIO IQRA BF : coordonnées officielles et liens vers la chaîne YouTube et la page publique de la radio.",
		"canonicalPath": "/contact/"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="page-head"><div class="container"><h1>Contact</h1><p>Écrire à RADIO IQRA BF ou retrouver la radio sur ses plateformes officielles.</p></div></div><section class="section"><div class="container" style="display: grid; gap: 1.5rem; max-width: 760px;">${hasContact ? renderTemplate`<div class="panel"><h2>Coordonnées</h2><dl class="meta-list">${email && renderTemplate`<div><dt>E-mail</dt><dd><a${addAttribute(`mailto:${email}`, "href")}>${email}</a></dd></div>`}${phone && renderTemplate`<div><dt>Téléphone</dt><dd><a${addAttribute(`tel:${phone.replace(/[^+\d]/g, "")}`, "href")}>${phone}</a></dd></div>`}</dl></div>` : renderTemplate`<div class="notice"><strong>Coordonnées officielles non fournies</strong><p>L'adresse e-mail et le téléphone officiels de RADIO IQRA BF n'ont pas encore été communiqués. Aucune coordonnée n'est inventée : cette page sera complétée dès leur réception.</p></div>`}${communityLinks.length > 0 && renderTemplate`<div class="panel"><h2>Communauté</h2><dl class="meta-list">${communityLinks.map((link) => renderTemplate`<div><dt>${link.label}</dt><dd><a${addAttribute(link.href, "href")} target="_blank" rel="noopener">Ouvrir le canal</a></dd></div>`)}</dl></div>`}<div class="program-grid"><a class="program-card"${addAttribute(SITE.youtube.url, "href")} target="_blank" rel="noopener"><h3>YouTube</h3><p>Chaîne officielle ${SITE.youtube.handle} : directs, conférences et replays.</p><span class="count">Ouvrir la chaîne →</span></a><a class="program-card"${addAttribute(SITE.stream.publicPage, "href")} target="_blank" rel="noopener"><h3>Page publique</h3><p>Le lecteur public de la radio hébergé par la plateforme de diffusion.</p><span class="count">Écouter sur AzuraCast →</span></a></div></div></section>` })}`;
}, "/src/pages/contact.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/contact.astro";
var $$url = "/contact/";
// \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
export { page };
