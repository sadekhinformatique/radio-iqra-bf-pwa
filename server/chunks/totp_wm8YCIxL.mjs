import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { t as appendAudit } from "./audit_Cyb4fVKU.mjs";
import { c as verifyCsrf } from "./auth_C6l1gHbY.mjs";
import { t as seeOther } from "./http_AczOC-gY.mjs";
import { a as verifyTotp, n as readTotpState, r as saveTotpSecret } from "./totp_gRLz4gJr.mjs";
// src/pages/admin/actions/totp.ts
var totp_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	const form = await context.request.formData();
	if (!verifyCsrf(context.locals.session ?? null, form.get("csrf"))) return seeOther("/admin/securite/?error=csrf");
	const intent = String(form.get("intent") ?? "");
	const code = String(form.get("code") ?? "");
	try {
		if (intent === "enable") {
			const secret = String(form.get("secret") ?? "");
			if (secret.length < 16 || !verifyTotp(secret, code)) return seeOther("/admin/securite/?error=code");
			await saveTotpSecret(secret);
			await appendAudit({
				actor: "admin",
				action: "2fa-enabled"
			});
			return seeOther("/admin/securite/?ok=enabled");
		}
		if (intent === "disable") {
			const state = await readTotpState();
			if (!state.totpSecret || !verifyTotp(state.totpSecret, code)) return seeOther("/admin/securite/?error=code");
			await saveTotpSecret(null);
			await appendAudit({
				actor: "admin",
				action: "2fa-disabled"
			});
			return seeOther("/admin/securite/?ok=disabled");
		}
	} catch {
		return seeOther("/admin/securite/?error=storage");
	}
	return seeOther("/admin/securite/?error=code");
};
// \0virtual:astro:page:src/pages/admin/actions/totp@_@ts
var page = () => totp_exports;
export { page };
