import { C as renderComponent, F as unescapeHTML, I as createRenderInstruction, M as maybeRenderHead, N as renderHead, O as renderSlot, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
import { n as SITE, t as NAV_ITEMS } from "./config_CmWR3w3p.mjs";
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/lib/seo.ts
/** Sérialise des données JSON-LD sans permettre de sortir de la balise <script>. */
function toJsonLd(data) {
	return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}
// src/components/Header.astro
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$Header = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Header;
	const path = Astro.url.pathname.replace(/\/+$/, "") || "/";
	function isActive(href) {
		const clean = href.replace(/\/+$/, "") || "/";
		if (clean === "/") return path === "/";
		return path === clean || path.startsWith(`${clean}/`);
	}
	return renderTemplate`${maybeRenderHead($$result)}<header class="site-header"><div class="container header-inner"><a class="brand" href="/"${addAttribute(`${SITE.name} — accueil`, "aria-label")}><img src="/logo.png" alt="" width="44" height="44"><span>${SITE.name}</span></a><nav class="main-nav" aria-label="Navigation principale">${NAV_ITEMS.map((item) => renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(isActive(item.href) ? "page" : void 0, "aria-current")}>${item.label}</a>`)}</nav><button class="theme-toggle" type="button" data-theme-toggle aria-label="Changer de thème"><svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg><svg class="icon-moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"></path></svg></button><a class="btn btn-live btn-sm header-cta" href="/direct/"><span aria-hidden="true">▶</span> Écouter</a></div></header>${renderScript($$result, "/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/Header.astro", void 0);
// src/components/Footer.astro
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return renderTemplate`${maybeRenderHead($$result)}<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="/"><img src="/logo.png" alt="" width="44" height="44"><span>${SITE.name}</span></a><p>${SITE.tagline}. Radio islamique du Burkina Faso : enseignements, culture, information locale et soutien communautaire.</p></div><div><h2>Le site</h2><ul><li><a href="/direct/">Écouter le direct</a></li><li><a href="/priere/">Horaires de prière</a></li><li><a href="/qibla/">Qibla</a></li><li><a href="/replays/">Replays RADIO IQRA TV</a></li><li><a href="/ecouter/">Émissions audio</a></li><li><a href="/podcast.xml">Podcast RSS</a></li><li><a href="/annonces.xml">Annonces RSS</a></li><li><a href="/programmes/binsga/">BINSGA</a></li><li><a href="/actualites/">Actualités</a></li><li><a href="/recherche/">Recherche</a></li><li><a href="/telecharger/">Télécharger l’application</a></li><li><a href="/a-propos/">À propos</a></li><li><a href="/contact/">Contact</a></li></ul></div><div><h2>Liens officiels</h2><ul><li><a${addAttribute(SITE.youtube.url, "href")} rel="noopener">Chaîne YouTube ${SITE.youtube.handle}</a></li><li><a${addAttribute(SITE.stream.publicPage, "href")} rel="noopener">Page publique de la radio</a></li><li><a href="https://radio-iqra-bf-pwa.fly.dev/" rel="noopener">Application d’écoute (PWA)</a></li><li><a href="/sources/">Sources et corrections</a></li><li><a href="/confidentialite/">Confidentialité</a></li></ul></div></div><div class="footer-bottom"><span>© ${year} RADIO IQRA BF. Tous droits réservés.</span><span>Site statique, sans traceur ni publicité.</span></div></div></footer>`;
}, "/src/components/Footer.astro", void 0);
// src/components/GlobalPlayer.astro
var $$GlobalPlayer = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="global-player" data-global-player role="region" aria-label="Lecteur audio" hidden><div class="global-player-info"><span class="badge-live" data-player-live hidden>EN DIRECT</span><p class="global-player-title" data-player-title></p><p class="global-player-subtitle" data-player-subtitle></p><p class="global-player-error" data-player-error role="alert" hidden></p></div><div class="global-player-controls"><button type="button" data-player-prev aria-label="Piste précédente" disabled>⏮</button><button type="button" data-player-toggle aria-label="Lecture">▶</button><button type="button" data-player-next aria-label="Piste suivante" disabled>⏭</button><button type="button" data-player-close aria-label="Fermer le lecteur">✕</button></div><div class="global-player-progress" data-player-progress hidden><div data-player-progress-bar></div></div></div>${renderScript($$result, "/src/components/GlobalPlayer.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/GlobalPlayer.astro", void 0);
// src/layouts/BaseLayout.astro
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const { title, description = SITE.description, canonicalPath, ogType = "website", ogImage = "/icons/icon-512.png", jsonLd, noindex = false } = Astro.props;
	const pageTitle = title ? `${title} · ${SITE.name}` : SITE.title;
	const canonical = new URL(canonicalPath ?? Astro.url.pathname, SITE.url).toString();
	const image = new URL(ogImage, SITE.url).toString();
	const jsonLdList = jsonLd ? Array.isArray(jsonLd) ? jsonLd : [jsonLd] : [];
	return renderTemplate`<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script>
      try {
        const theme = localStorage.getItem('iqra.site.theme');
        if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
      } catch {}
    <\/script><title>${pageTitle}</title><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(canonical, "href")}>${noindex && renderTemplate`<meta name="robots" content="noindex, nofollow">`}<meta name="theme-color" content="#073D32"><link rel="icon" href="/icons/icon-192.png" type="image/png"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="RADIO IQRA BF"><meta property="og:type"${addAttribute(ogType, "content")}><meta property="og:site_name"${addAttribute(SITE.name, "content")}><meta property="og:title"${addAttribute(pageTitle, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:url"${addAttribute(canonical, "content")}><meta property="og:image"${addAttribute(image, "content")}><meta property="og:locale" content="fr_FR"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(pageTitle, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(image, "content")}>${jsonLdList.map((data) => renderTemplate`<script type="application/ld+json">${unescapeHTML(toJsonLd(data))}<\/script>`)}${renderTemplate`<script>
        if ('serviceWorker' in navigator) {
          window.addEventListener('load', function () {
            navigator.serviceWorker.register('/sw.js').catch(function () {});
          });
        }
      <\/script>`}${renderHead($$result)}</head><body><a class="skip-link" href="#contenu">Aller au contenu</a>${renderComponent($$result, "Header", $$Header, {})}<main id="contenu">${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "Footer", $$Footer, {})}${renderComponent($$result, "GlobalPlayer", $$GlobalPlayer, {})}</body></html>`;
}, "/src/layouts/BaseLayout.astro", void 0);
export { renderScript as n, $$BaseLayout as t };
