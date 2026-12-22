import { N as renderHead, O as renderSlot, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
/* empty css                */
import { n as SITE } from "./config_CmWR3w3p.mjs";
// src/layouts/AdminLayout.astro
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$AdminLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AdminLayout;
	const { title, active } = Astro.props;
	const session = Astro.locals.session;
	return renderTemplate`<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${title} · Administration ${SITE.name}</title><link rel="icon" href="/icons/icon-192.png" type="image/png">${renderHead($$result)}</head><body><header class="admin-header"><a class="admin-brand" href="/admin/"><img src="/logo.png" alt="" width="36" height="36">${SITE.name}</a><nav class="admin-nav" aria-label="Administration">${[
		{
			key: "dashboard",
			href: "/admin/",
			label: "Tableau de bord"
		},
		{
			key: "contact",
			href: "/admin/contact/",
			label: "Coordonnées"
		},
		{
			key: "announcements",
			href: "/admin/annonces/",
			label: "Annonces"
		},
		{
			key: "programs",
			href: "/admin/programmes/",
			label: "Programmes"
		},
		{
			key: "verse",
			href: "/admin/verset/",
			label: "Verset du jour"
		},
		{
			key: "security",
			href: "/admin/securite/",
			label: "Sécurité"
		}
	].map((item) => renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(active === item.key ? "page" : void 0, "aria-current")}>${item.label}</a>`)}<a href="/" target="_blank" rel="noopener">Voir le site</a>${session && renderTemplate`<form method="post" action="/admin/actions/logout/"><input type="hidden" name="csrf"${addAttribute(session.csrf, "value")}><button type="submit">Déconnexion</button></form>`}</nav></header><main class="admin-main"><h1 class="admin-title">${title}</h1>${renderSlot($$result, $$slots["default"])}</main></body></html>`;
}, "/src/layouts/AdminLayout.astro", void 0);
export { $$AdminLayout as t };
