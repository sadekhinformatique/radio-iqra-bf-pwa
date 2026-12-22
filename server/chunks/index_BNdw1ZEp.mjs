import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, M as maybeRenderHead, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import "./compiler_C_BFIlel.mjs";
import { n as renderScript, t as $$BaseLayout } from "./BaseLayout_DGYJrpm2.mjs";
import { n as SITE } from "./config_CmWR3w3p.mjs";
import { t as $$VideoCard } from "./VideoCard_5vH_ic4X.mjs";
import { d as readSiteContent, u as readPublishedAnnouncements } from "./content_C6pgiuA4.mjs";
import { a as popularVideos, i as categoryToSlug, r as categoryCount, s as videos, t as binsgaVideos } from "./videos_BjCD50tL.mjs";
// src/components/InstallBadges.astro
var $$InstallBadges = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="store-badges"><a class="store-badge store-android" href="/telechargements/radio-iqra-bf.apk" download="RADIO-IQRA-BF.apk"><span class="store-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M4 3.4v17.2c0 .5.5.8.9.5l13.4-8.6a.6.6 0 0 0 0-1L4.9 2.9c-.4-.3-.9 0-.9.5Z"></path></svg></span><span class="store-text"><small>Télécharger pour</small><strong>Android (APK)</strong></span></a><a class="store-badge store-ios" href="/telecharger/#installer-iphone"><span class="store-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z"></path></svg></span><span class="store-text"><small>Installer sur</small><strong>iPhone (PWA)</strong></span></a></div>`;
}, "/src/components/InstallBadges.astro", void 0);
// src/components/LivePlayer.astro
var $$LivePlayer = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="live-player" data-live-player${addAttribute(SITE.stream.mp3, "data-stream")}${addAttribute(SITE.stream.nowPlaying, "data-now-playing")}><button class="btn btn-gold" type="button" data-live-toggle aria-pressed="false"><span data-live-icon aria-hidden="true">▶</span><span data-live-label>Écouter le direct</span></button><div class="live-meta"><span class="badge-live" data-live-badge hidden>EN DIRECT</span><p class="now" data-now-title>À l’antenne</p><p class="artist" data-now-artist></p></div><a class="btn btn-ghost btn-sm"${addAttribute(SITE.youtube.liveUrl, "href")} target="_blank" rel="noopener">IQRA TV</a><p class="live-note">Flux direct de RADIO IQRA BF. Le badge EN DIRECT n’apparaît que lorsque le son est réellement en lecture.</p></div>${renderScript($$result, "/src/components/LivePlayer.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/LivePlayer.astro", void 0);
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	prerender: () => false,
	url: () => ""
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const totalHours = Math.round(videos.reduce((sum, video) => sum + video.duration, 0) / 3600);
	const featured = popularVideos.slice(0, 6);
	const programs = [
		"Binsga",
		"Learner's Journal",
		"Magal",
		"Conférences"
	];
	const announcements = (await readPublishedAnnouncements()).slice(0, 3);
	const verse = (await readSiteContent()).dailyVerse;
	const showVerse = verse.enabled && (verse.arabic.length > 0 || verse.french.length > 0);
	function formatDate(value) {
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return "";
		return date.toLocaleDateString("fr-FR", {
			day: "numeric",
			month: "long",
			year: "numeric"
		});
	}
	const radioJsonLd = {
		"@context": "https://schema.org",
		"@type": "RadioStation",
		name: SITE.name,
		slogan: SITE.tagline,
		description: SITE.description,
		url: SITE.url,
		logo: `${SITE.url}/icons/icon-512.png`,
		areaServed: "Burkina Faso",
		sameAs: [SITE.youtube.url, SITE.stream.publicPage]
	};
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "jsonLd": radioJsonLd }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="hero"><div class="container hero-inner"><div><p class="hero-kicker">Radio islamique · Burkina Faso</p><h1>RADIO IQRA BF<small>La Voix du saint Coran</small></h1><p class="lead">Écoutez la radio en direct, retrouvez les émissions et les replays de RADIO IQRA TV : éducation religieuse, culture musulmane, information locale et soutien communautaire.</p><div class="btn-row"><a class="btn btn-live" href="/direct/"><span aria-hidden="true">▶</span> Écouter le direct</a><a class="btn btn-gold"${addAttribute(SITE.youtube.url, "href")} target="_blank" rel="noopener">Voir RADIO IQRA TV</a></div></div><div class="hero-card"><img src="/logo.png" alt="Logo de RADIO IQRA BF" width="220" height="220"><p>Une station islamique dédiée à la diffusion des enseignements authentiques de l’Islam, dans un esprit de paix, de fraternité et d’éducation spirituelle.</p><div class="hero-stats"><div><strong>${videos.length}</strong><span>replays</span></div><div><strong>${binsgaVideos.length}</strong><span>BINSGA</span></div><div><strong>${totalHours} h</strong><span>d’archives</span></div></div></div></div></section>${showVerse && renderTemplate`<section class="section" style="padding-bottom: 0;"><div class="container"><article class="verse-card"><p class="eyebrow" style="margin: 0;">Verset du jour</p>${verse.arabic && renderTemplate`<p class="verse-arabic" lang="ar" dir="rtl">${verse.arabic}</p>`}${verse.french && renderTemplate`<p class="verse-french">${verse.french}</p>`}${verse.reference && renderTemplate`<p class="verse-reference">${verse.reference}</p>`}</article></div></section>`}<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">En direct</p><h2>Écoutez la radio</h2><p>Le flux audio de RADIO IQRA BF, sans compte et sans publicité.</p></div><a class="link-arrow" href="/direct/">Ouvrir le direct <span aria-hidden="true">→</span></a></div>${renderComponent($$result, "LivePlayer", $$LivePlayer, {})}</div></section><section class="section"><div class="container"><div class="panel" style="display: grid; gap: 1.1rem;"><div><p class="eyebrow">Application</p><h2 style="margin: 0; font-family: var(--font-display); font-size: 1.7rem;">Emportez la radio avec vous</h2><p style="margin: 0.35rem 0 0; color: var(--muted);">APK pour Android, PWA pour iPhone. Le site reste utilisable sans installation.</p></div>${renderComponent($$result, "InstallBadges", $$InstallBadges, {})}<p style="margin: 0;"><a class="link-arrow" href="/telecharger/">Instructions d’installation <span aria-hidden="true">→</span></a></p></div></div></section>${announcements.length > 0 && renderTemplate`<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Actualités</p><h2>Dernières annonces</h2></div><a class="link-arrow" href="/actualites/">Toutes les annonces <span aria-hidden="true">→</span></a></div><div class="news-grid">${announcements.map((announcement) => renderTemplate`<article class="panel"><p class="eyebrow">${formatDate(announcement.createdAt)}</p><h2>${announcement.title}</h2><p style="white-space: pre-line; color: var(--muted);">${announcement.body.length > 240 ? `${announcement.body.slice(0, 240)}…` : announcement.body}</p></article>`)}</div></div></section>`}<section class="section" style="background: color-mix(in srgb, var(--card) 60%, transparent);"><div class="container"><div class="section-head"><div><p class="eyebrow">Programmes</p><h2>Nos émissions</h2><p>Les grands rendez-vous de RADIO IQRA TV et de la radio.</p></div><a class="link-arrow" href="/replays/">Tous les replays <span aria-hidden="true">→</span></a></div><div class="program-grid">${programs.map((program) => renderTemplate`<a class="program-card"${addAttribute(`/programmes/${categoryToSlug(program)}/`, "href")}><h3>${program === "Binsga" ? "BINSGA" : program}</h3><p>${program === "Binsga" ? "Le talk-show de la chaîne : invités, débats et enseignements." : program === "Learner's Journal" ? "Série d’échanges et de réflexions en anglais." : program === "Magal" ? "Émissions et directs autour du Magal de Touba." : "Conférences et émissions spéciales de la radio."}</p><span class="count">${categoryCount(program)} vidéos</span></a>`)}</div></div></section><section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">À voir</p><h2>Replays à découvrir</h2><p>Une sélection des archives les plus consultées de la chaîne.</p></div><a class="link-arrow" href="/replays/">Tout le catalogue <span aria-hidden="true">→</span></a></div><div class="video-grid">${featured.map((video) => renderTemplate`${renderComponent($$result, "VideoCard", $$VideoCard, { "video": video })}`)}</div></div></section><section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">La mission</p><h2>Éduquer, informer, rassembler</h2></div></div><div class="prose"><p>RADIO IQRA BF tire son nom de l’impératif divin « Iqra » (Lis), qui rappelle l’importance de la connaissance dans l’épanouissement de la foi et de la société.</p><p>À travers ses émissions, la radio propose l’éducation religieuse (tafsir du Coran, hadiths, cours sur les piliers de l’Islam), des programmes culturels, un espace d’inspiration et un soutien communautaire pour les auditeurs du Burkina Faso et d’ailleurs.</p><p><a href="/a-propos/">En savoir plus sur RADIO IQRA BF</a> ·${" "}<a${addAttribute(SITE.youtube.url, "href")} target="_blank" rel="noopener">Suivre la chaîne YouTube</a></p></div></div></section>` })}`;
}, "/src/pages/index.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
