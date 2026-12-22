import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
import { t as $$AdminLayout } from "./AdminLayout_Ch9BwUz0.mjs";
import { c as readAnnouncements } from "./content_C6pgiuA4.mjs";
// src/pages/admin/annonces.astro
var annonces_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Annonces,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$Annonces = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Annonces;
	const announcements = await readAnnouncements();
	const csrf = Astro.locals.session?.csrf ?? "";
	const ok = Astro.url.searchParams.get("ok");
	const error = Astro.url.searchParams.get("error");
	const messages = {
		created: "Annonce ajoutée.",
		updated: "Annonce mise à jour.",
		deleted: "Annonce supprimée."
	};
	function formatDate(value) {
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return value;
		return date.toLocaleDateString("fr-FR", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric"
		});
	}
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Annonces",
		"active": "announcements"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="admin-subtitle">Les annonces publiées apparaissent sur la page « Actualités » et sur l'accueil du site.</p>${ok && messages[ok] && renderTemplate`<p class="alert alert-ok" role="status">${messages[ok]}</p>`}${error === "csrf" && renderTemplate`<p class="alert alert-error" role="alert">Session expirée. Rechargez la page et réessayez.</p>`}${error === "invalid" && renderTemplate`<p class="alert alert-error" role="alert">Valeurs invalides : titre (3–120 caractères) et texte (3–4000 caractères) sont requis.</p>`}${error === "storage" && renderTemplate`<p class="alert alert-error" role="alert">Enregistrement impossible : stockage du serveur indisponible.</p>`}<section class="card" style="margin-bottom: 1.5rem;"><h2>Nouvelle annonce</h2><form class="form" method="post" action="/admin/actions/announcements/"><input type="hidden" name="csrf"${addAttribute(csrf, "value")}><input type="hidden" name="intent" value="create"><div class="field"><label for="new-title">Titre</label><input id="new-title" name="title" type="text" required minlength="3" maxlength="120"></div><div class="field"><label for="new-body">Texte</label><textarea id="new-body" name="body" required minlength="3" maxlength="4000"></textarea></div><label class="checkbox"><input type="checkbox" name="published" checked> Publier immédiatement</label><div class="btn-row"><button class="btn" type="submit">Ajouter l'annonce</button></div></form></section><h2>Annonces existantes (${announcements.length})</h2>${announcements.length === 0 ? renderTemplate`<p class="notice-block">Aucune annonce pour le moment.</p>` : renderTemplate`<div class="list">${announcements.map((announcement) => renderTemplate`<article class="announcement-item"><div class="announcement-meta"><span${addAttribute(["tag", !announcement.published && "tag-off"], "class:list")}>${announcement.published ? "Publiée" : "Brouillon"}</span><time${addAttribute(announcement.createdAt, "datetime")}>${formatDate(announcement.createdAt)}</time></div><h3>${announcement.title}</h3><p>${announcement.body}</p><details><summary style="cursor: pointer; min-height: 44px; display: flex; align-items: center;">Modifier</summary><form class="form" method="post" action="/admin/actions/announcements/"><input type="hidden" name="csrf"${addAttribute(csrf, "value")}><input type="hidden" name="intent" value="update"><input type="hidden" name="id"${addAttribute(announcement.id, "value")}><div class="field"><label${addAttribute(`title-${announcement.id}`, "for")}>Titre</label><input${addAttribute(`title-${announcement.id}`, "id")} name="title" type="text" required minlength="3" maxlength="120"${addAttribute(announcement.title, "value")}></div><div class="field"><label${addAttribute(`body-${announcement.id}`, "for")}>Texte</label><textarea${addAttribute(`body-${announcement.id}`, "id")} name="body" required minlength="3" maxlength="4000">${announcement.body}</textarea></div><label class="checkbox"><input type="checkbox" name="published"${addAttribute(announcement.published, "checked")}> Publiée</label><div class="btn-row"><button class="btn btn-sm" type="submit">Enregistrer</button></div></form></details><form class="form" method="post" action="/admin/actions/announcements/"><input type="hidden" name="csrf"${addAttribute(csrf, "value")}><input type="hidden" name="intent" value="delete"><input type="hidden" name="id"${addAttribute(announcement.id, "value")}><label class="checkbox"><input type="checkbox" name="confirm" required> Je confirme la suppression</label><div class="btn-row"><button class="btn btn-danger btn-sm" type="submit">Supprimer</button></div></form></article>`)}</div>`}` })}`;
}, "/src/pages/admin/annonces.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/admin/annonces.astro";
var $$url = "/admin/annonces/";
// \0virtual:astro:page:src/pages/admin/annonces@_@astro
var page = () => annonces_exports;
export { page };
