import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
import { t as $$BaseLayout } from "./BaseLayout_DGYJrpm2.mjs";
import { t as $$VideoCard } from "./VideoCard_5vH_ic4X.mjs";
import { t as DEFAULT_PROGRAMS } from "./programs_HVWUE78w.mjs";
import { l as readPrograms } from "./content_C6pgiuA4.mjs";
import { c as videosForCategory, i as categoryToSlug, o as slugToCategory } from "./videos_BjCD50tL.mjs";
// src/pages/programmes/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const slug = Astro.params.slug ?? "";
	const category = slugToCategory(slug);
	if (!category) return Astro.redirect("/replays/");
	const description = (await readPrograms())[category] ?? DEFAULT_PROGRAMS[category] ?? "";
	const videos = videosForCategory(category);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": category,
		"description": description || `Replays du programme ${category} de RADIO IQRA TV.`,
		"canonicalPath": `/programmes/${categoryToSlug(category)}/`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="page-head"><div class="container"><ol class="crumbs"><li><a href="/">Accueil</a></li><li><a href="/replays/">Replays</a></li><li aria-current="page">${category}</li></ol><h1>${category}</h1><p>${description}</p><p class="live-note">${videos.length} vidéo(s) publique(s) dans ce programme.</p></div></div><section class="section"><div class="container"><div class="video-grid">${videos.map((video) => renderTemplate`${renderComponent($$result, "VideoCard", $$VideoCard, { "video": video })}`)}</div></div></section>` })}`;
}, "/src/pages/programmes/[slug].astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/programmes/[slug].astro";
var $$url = "/programmes/[slug]/";
// \0virtual:astro:page:src/pages/programmes/[slug]@_@astro
var page = () => _slug__exports;
export { page };
