import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { C as renderComponent, F as unescapeHTML, M as maybeRenderHead, P as addAttribute, j as renderTemplate } from "./sequence_C6gDF8j8.mjs";
import { t as createComponent } from "./astro-component_BNXYa8ID.mjs";
import { t as createAstro } from "./compiler_C_BFIlel.mjs";
import QRCode from "qrcode";
import { t as $$AdminLayout } from "./AdminLayout_Ch9BwUz0.mjs";
import { i as totpUri, n as readTotpState, t as generateTotpSecret } from "./totp_gRLz4gJr.mjs";
// src/pages/admin/securite.astro
var securite_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Securite,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://radio-iqra-bf-site.fly.dev");
var $$Securite = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Securite;
	const enabled = (await readTotpState()).totpSecret !== null;
	const csrf = Astro.locals.session?.csrf ?? "";
	const ok = Astro.url.searchParams.get("ok");
	const error = Astro.url.searchParams.get("error");
	const secret = enabled ? null : generateTotpSecret();
	const qrSvg = secret ? await QRCode.toString(totpUri(secret), {
		type: "svg",
		margin: 1,
		width: 220
	}) : null;
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Sécurité",
		"active": "security"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="admin-subtitle">Double authentification (TOTP) : en plus du mot de passe, un code temporaire de votre application d’authentification sera demandé à chaque connexion.</p>${ok === "enabled" && renderTemplate`<p class="alert alert-ok" role="status">Double authentification activée.</p>`}${ok === "disabled" && renderTemplate`<p class="alert alert-ok" role="status">Double authentification désactivée.</p>`}${error === "code" && renderTemplate`<p class="alert alert-error" role="alert">Code invalide ou expiré. Vérifiez l’heure de votre téléphone et réessayez.</p>`}${error === "csrf" && renderTemplate`<p class="alert alert-error" role="alert">Session expirée. Rechargez la page et réessayez.</p>`}${error === "storage" && renderTemplate`<p class="alert alert-error" role="alert">Enregistrement impossible : stockage du serveur indisponible.</p>`}${enabled ? renderTemplate`<section class="card" style="max-width: 640px;"><h2>2FA activée</h2><p>Un code de vérification est demandé à chaque connexion.</p><form class="form" method="post" action="/admin/actions/totp/"><input type="hidden" name="csrf"${addAttribute(csrf, "value")}><input type="hidden" name="intent" value="disable"><div class="field"><label for="disable-code">Code actuel de l’application d’authentification</label><input id="disable-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></div><div class="btn-row"><button class="btn btn-danger" type="submit">Désactiver la 2FA</button></div></form><p class="muted" style="margin-top: 1rem;">En cas de perte de l’application d’authentification, supprimez<code>/data/auth.json</code> depuis <code>fly ssh console</code>.</p></section>` : renderTemplate`<section class="card" style="max-width: 640px;"><h2>Activer la 2FA</h2><ol class="install-steps" style="margin-bottom: 1rem;"><li>Ouvrez votre application d’authentification (Google Authenticator, Aegis, 1Password…).</li><li>Scannez ce QR code ou saisissez la clé manuellement.</li><li>Entrez le code à 6 chiffres affiché pour confirmer.</li></ol>${qrSvg && renderTemplate`<div class="totp-qr">${unescapeHTML(qrSvg)}</div>`}<p class="muted">Clé manuelle : <code>${secret}</code></p><form class="form" method="post" action="/admin/actions/totp/"><input type="hidden" name="csrf"${addAttribute(csrf, "value")}><input type="hidden" name="intent" value="enable"><input type="hidden" name="secret"${addAttribute(secret, "value")}><div class="field"><label for="enable-code">Code à 6 chiffres</label><input id="enable-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></div><div class="btn-row"><button class="btn" type="submit">Activer la 2FA</button></div></form></section>`}` })}`;
}, "/src/pages/admin/securite.astro", void 0);
var $$file = "C:/Users/HP/Pictures/maquette radio validé/radio-iqra-site/src/pages/admin/securite.astro";
var $$url = "/admin/securite/";
// \0virtual:astro:page:src/pages/admin/securite@_@astro
var page = () => securite_exports;
export { page };
