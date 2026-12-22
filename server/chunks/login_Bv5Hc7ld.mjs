import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { N as renderHead, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
/* empty css                */
import { n as SITE } from "./config_CmWR3w3p.mjs";
import { r as isAdminConfigured, u as verifySession } from "./auth_C6l1gHbY.mjs";
import { n as readTotpState } from "./totp_gRLz4gJr.mjs";
// src/pages/admin/login.astro
var login_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Login,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$Login = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Login;
	if (verifySession(Astro.cookies.get("iqra_admin")?.value)) return Astro.redirect("/admin/");
	const error = Astro.url.searchParams.get("error");
	const configured = isAdminConfigured();
	const totpEnabled = (await readTotpState()).totpSecret !== null;
	const messages = {
		"1": "Mot de passe incorrect.",
		"2fa": "Code de vérification incorrect.",
		blocked: "Trop de tentatives. Réessayez dans quelques minutes.",
		config: "Administration non configurée sur ce serveur (secrets manquants).",
		session: "Session expirée, reconnectez-vous."
	};
	return renderTemplate`<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Connexion · Administration ${SITE.name}</title><link rel="icon" href="/icons/icon-192.png" type="image/png">${renderHead($$result)}</head><body><div class="login-page"><main class="login-card"><img src="/logo.png" alt="" width="72" height="72"><h1>Administration</h1><p>${SITE.name} · accès réservé</p>${error && messages[error] && renderTemplate`<p class="alert alert-error" role="alert">${messages[error]}</p>`}${configured ? renderTemplate`<form class="form" method="post" action="/admin/actions/login/"><div class="field"><label for="password">Mot de passe administrateur</label><input id="password" name="password" type="password" autocomplete="current-password" required minlength="12" autofocus></div>${totpEnabled && renderTemplate`<div class="field"><label for="code">Code de vérification (2FA)</label><input id="code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required placeholder="123456"><small>Code à 6 chiffres de votre application d’authentification.</small></div>`}<button class="btn" type="submit">Se connecter</button></form>` : renderTemplate`<p class="notice-block">Les secrets <code>ADMIN_PASSWORD</code> et <code>SESSION_SECRET</code> ne sont pas configurés. Définissez-les avec <code>fly secrets set</code> avant de vous connecter.</p>`}<p style="margin-top: 1.25rem; text-align: center;"><a href="/">← Retour au site</a></p></main></div></body></html>`;
}, "/src/pages/admin/login.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/admin/login.astro";
var $$url = "/admin/login/";
// \0virtual:astro:page:src/pages/admin/login@_@astro
var page = () => login_exports;
export { page };
