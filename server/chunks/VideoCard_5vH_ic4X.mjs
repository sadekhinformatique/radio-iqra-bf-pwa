import { M as maybeRenderHead, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
// src/components/VideoCard.astro
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$VideoCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$VideoCard;
	const { video } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<a class="video-card"${addAttribute(`/replays/${video.id}/`, "href")}><div class="video-thumb"><img${addAttribute(video.thumbnail, "src")} alt="" width="480" height="360" loading="lazy" decoding="async">${video.durationLabel && renderTemplate`<span class="duration">${video.durationLabel}</span>`}<span class="play-badge" aria-hidden="true">▶</span></div><div class="video-body"><h3>${video.title}</h3><div class="video-meta"><span class="pill">${video.category}</span>${video.live && renderTemplate`<span class="pill pill-live">Direct</span>`}<span>${video.viewsLabel} vues</span>${video.uploadDateLabel && renderTemplate`<span>· ${video.uploadDateLabel}</span>`}</div></div></a>`;
}, "/src/components/VideoCard.astro", void 0);
export { $$VideoCard as t };
