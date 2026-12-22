import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
import { t as $$AdminLayout } from "./AdminLayout_Ch9BwUz0.mjs";
import { t as DEFAULT_PROGRAMS } from "./programs_HVWUE78w.mjs";
import { l as readPrograms } from "./content_C6pgiuA4.mjs";
import { n as categories, r as categoryCount } from "./videos_BjCD50tL.mjs";
// src/pages/admin/programmes.astro
var programmes_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Programmes,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$Programmes = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Programmes;
	const saved = await readPrograms();
	const csrf = Astro.locals.session?.csrf ?? "";
	const ok = Astro.url.searchParams.get("ok");
	const error = Astro.url.searchParams.get("error");
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Programmes",
		"active": "programs"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="admin-subtitle">Description affichée sur la page publique de chaque programme. Laisser vide pour revenir au texte par défaut.</p>${ok && renderTemplate`<p class="alert alert-ok" role="status">Programmes enregistrés.</p>`}${error === "csrf" && renderTemplate`<p class="alert alert-error" role="alert">Session expirée. Rechargez la page et réessayez.</p>`}${error === "storage" && renderTemplate`<p class="alert alert-error" role="alert">Enregistrement impossible : stockage du serveur indisponible.</p>`}<form class="form" method="post" action="/admin/actions/programs/" style="max-width: none;"><input type="hidden" name="csrf"${addAttribute(csrf, "value")}>${categories.map((category) => renderTemplate`<div class="field"><label${addAttribute(`program-${category}`, "for")}>${category} · ${categoryCount(category)} vidéo(s)</label><textarea${addAttribute(`program-${category}`, "id")}${addAttribute(`program:${category}`, "name")} maxlength="2000">
          ${saved[category] ?? DEFAULT_PROGRAMS[category] ?? ""}
        </textarea></div>`)}<div class="btn-row"><button class="btn" type="submit">Enregistrer</button></div></form>` })}`;
}, "/src/pages/admin/programmes.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/admin/programmes.astro";
var $$url = "/admin/programmes/";
// \0virtual:astro:page:src/pages/admin/programmes@_@astro
var page = () => programmes_exports;
export { page };
