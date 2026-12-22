import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
import { t as $$AdminLayout } from "./AdminLayout_Ch9BwUz0.mjs";
import { d as readSiteContent } from "./content_C6pgiuA4.mjs";
// src/pages/admin/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$Contact = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Contact;
	const content = await readSiteContent();
	const csrf = Astro.locals.session?.csrf ?? "";
	const ok = Astro.url.searchParams.get("ok");
	const error = Astro.url.searchParams.get("error");
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Coordonnées",
		"active": "contact"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="admin-subtitle">Ces coordonnées remplacent l'état « non fourni » sur la page Contact du site. Laissez un champ vide pour le masquer.</p>${ok && renderTemplate`<p class="alert alert-ok" role="status">Coordonnées enregistrées.</p>`}${error === "invalid" && renderTemplate`<p class="alert alert-error" role="alert">Valeurs invalides : vérifiez l'adresse e-mail et le numéro de téléphone.</p>`}${error === "csrf" && renderTemplate`<p class="alert alert-error" role="alert">Session expirée. Rechargez la page et réessayez.</p>`}${error === "storage" && renderTemplate`<p class="alert alert-error" role="alert">Enregistrement impossible : stockage du serveur indisponible.</p>`}<form class="form" method="post" action="/admin/actions/contact/"><input type="hidden" name="csrf"${addAttribute(csrf, "value")}><div class="field"><label for="email">E-mail officiel</label><input id="email" name="email" type="email" autocomplete="email"${addAttribute(content.contact.email ?? "", "value")} placeholder="contact@exemple.org"><small>Affiché comme lien mailto sur la page Contact.</small></div><div class="field"><label for="phone">Téléphone officiel</label><input id="phone" name="phone" type="tel" autocomplete="tel"${addAttribute(content.contact.phone ?? "", "value")} placeholder="+226 ..."><small>Affiché comme lien téléphonique sur la page Contact.</small></div><div class="field"><label for="whatsapp">Canal WhatsApp (URL)</label><input id="whatsapp" name="whatsapp" type="url"${addAttribute(content.community.whatsapp ?? "", "value")} placeholder="https://whatsapp.com/channel/…"><small>Affiché sur la page Contact uniquement si l’URL est fournie.</small></div><div class="field"><label for="telegram">Canal Telegram (URL)</label><input id="telegram" name="telegram" type="url"${addAttribute(content.community.telegram ?? "", "value")} placeholder="https://t.me/…"></div><div class="field"><label for="facebook">Page Facebook (URL)</label><input id="facebook" name="facebook" type="url"${addAttribute(content.community.facebook ?? "", "value")} placeholder="https://www.facebook.com/…"></div><div class="btn-row"><button class="btn" type="submit">Enregistrer</button><a class="btn btn-ghost" href="/admin/">Annuler</a></div></form>` })}`;
}, "/src/pages/admin/contact.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/admin/contact.astro";
var $$url = "/admin/contact/";
// \0virtual:astro:page:src/pages/admin/contact@_@astro
var page = () => contact_exports;
export { page };
