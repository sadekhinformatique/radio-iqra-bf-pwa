import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
import { t as $$AdminLayout } from "./AdminLayout_Ch9BwUz0.mjs";
import { d as readSiteContent } from "./content_C6pgiuA4.mjs";
// src/pages/admin/verset.astro
var verset_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Verset,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$Verset = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Verset;
	const verse = (await readSiteContent()).dailyVerse;
	const csrf = Astro.locals.session?.csrf ?? "";
	const ok = Astro.url.searchParams.get("ok");
	const error = Astro.url.searchParams.get("error");
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Verset du jour",
		"active": "verse"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="admin-subtitle">Contenu affiché sur l’accueil. Ne publiez que des versets vérifiés, avec leur référence exacte (sourate et numéro de verset) et une traduction validée par la radio.</p>${ok && renderTemplate`<p class="alert alert-ok" role="status">Verset enregistré.</p>`}${error === "invalid" && renderTemplate`<p class="alert alert-error" role="alert">Remplissez au moins le texte arabe ou la traduction si le verset est activé.</p>`}${error === "csrf" && renderTemplate`<p class="alert alert-error" role="alert">Session expirée. Rechargez la page et réessayez.</p>`}${error === "storage" && renderTemplate`<p class="alert alert-error" role="alert">Enregistrement impossible : stockage du serveur indisponible.</p>`}<form class="form" method="post" action="/admin/actions/verse/" style="max-width: 760px;"><input type="hidden" name="csrf"${addAttribute(csrf, "value")}><label class="checkbox"><input type="checkbox" name="enabled"${addAttribute(verse.enabled, "checked")}> Afficher sur l’accueil</label><div class="field"><label for="arabic">Texte arabe</label><textarea id="arabic" name="arabic" dir="rtl" lang="ar" maxlength="1000">${verse.arabic}</textarea></div><div class="field"><label for="french">Traduction française</label><textarea id="french" name="french" maxlength="2000">${verse.french}</textarea></div><div class="field"><label for="reference">Référence</label><input id="reference" name="reference" type="text" maxlength="200"${addAttribute(verse.reference, "value")} placeholder="Sourate Al-Baqara, 2:286"><small>Exacte et vérifiée : elle sera affichée telle quelle.</small></div><div class="btn-row"><button class="btn" type="submit">Enregistrer</button></div></form>` })}`;
}, "/src/pages/admin/verset.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/admin/verset.astro";
var $$url = "/admin/verset/";
// \0virtual:astro:page:src/pages/admin/verset@_@astro
var page = () => verset_exports;
export { page };
