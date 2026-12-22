import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import "./compiler_C_BFIlel.mjs";
import { t as $$AdminLayout } from "./AdminLayout_Ch9BwUz0.mjs";
import { n as readAudit } from "./audit_Cyb4fVKU.mjs";
import { c as readAnnouncements, d as readSiteContent } from "./content_C6pgiuA4.mjs";
import { s as videos } from "./videos_BjCD50tL.mjs";
// src/pages/admin/index.astro
var admin_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const [content, announcements, audit] = await Promise.all([
		readSiteContent(),
		readAnnouncements(),
		readAudit(8)
	]);
	const published = announcements.filter((announcement) => announcement.published).length;
	const contactConfigured = Boolean(content.contact.email || content.contact.phone);
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Tableau de bord",
		"active": "dashboard"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="admin-subtitle">Gérez les informations affichées sur le site. Les modifications sont visibles immédiatement.</p><div class="admin-grid"><section class="card"><h2>Coordonnées</h2><p>${contactConfigured ? "Adresse de contact publiée sur la page Contact." : "Aucune coordonnée officielle publiée pour le moment."}</p><a class="btn btn-sm btn-ghost" href="/admin/contact/">Modifier</a></section><section class="card"><h2>Annonces</h2><p><span class="stat">${published}</span> publiée(s) · ${announcements.length} au total</p><a class="btn btn-sm btn-ghost" href="/admin/annonces/">Gérer</a></section><section class="card"><h2>Replays YouTube</h2><p><span class="stat">${videos.length}</span> vidéos synchronisées dans le catalogue du site.</p><p class="muted">Mise à jour par <code>npm run sync:youtube</code> puis redéploiement.</p></section><section class="card"><h2>Site public</h2><p>Vérifier le rendu des pages et du lecteur direct.</p><a class="btn btn-sm btn-ghost" href="/" target="_blank" rel="noopener">Ouvrir le site</a></section><section class="card"><h2>Sauvegarde</h2><p>Exporter les coordonnées, annonces et descriptions de programmes.</p><a class="btn btn-sm btn-ghost" href="/admin/export/">Exporter en JSON</a></section></div><h2 style="margin-top: 2rem;">Journal d’audit</h2>${audit.length === 0 ? renderTemplate`<p class="muted">Aucune action enregistrée pour le moment.</p>` : renderTemplate`<table class="table"><thead><tr><th>Date</th><th>Action</th><th>Détail</th><th>IP</th></tr></thead><tbody>${audit.map((entry) => renderTemplate`<tr><td>${entry.at.replace("T", " ").slice(0, 19)}</td><td>${entry.action}</td><td>${entry.detail ?? "—"}</td><td>${entry.ip ?? "—"}</td></tr>`)}</tbody></table>`}` })}`;
}, "/src/pages/admin/index.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/admin/index.astro";
var $$url = "/admin/";
// \0virtual:astro:page:src/pages/admin/index@_@astro
var page = () => admin_exports;
export { page };
