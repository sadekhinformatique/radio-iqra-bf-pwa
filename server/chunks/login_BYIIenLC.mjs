import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { t as appendAudit } from "./audit_Cyb4fVKU.mjs";
import { a as recordFailure, i as rateLimitStatus, l as verifyPassword, n as createSession, o as resetFailures, r as isAdminConfigured, s as sessionCookieOptions, t as SESSION_COOKIE } from "./auth_C6l1gHbY.mjs";
import { t as seeOther } from "./http_AczOC-gY.mjs";
import { a as verifyTotp, n as readTotpState } from "./totp_gRLz4gJr.mjs";
// src/pages/admin/actions/login.ts
var login_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
function clientKey(context) {
	return context.request.headers.get("fly-client-ip") ?? context.clientAddress ?? "inconnu";
}
var GET = () => seeOther("/admin/login/");
var POST = async (context) => {
	if (!isAdminConfigured()) return seeOther("/admin/login/?error=config");
	const key = clientKey(context);
	if (rateLimitStatus(key).blocked) {
		await appendAudit({
			actor: "admin",
			action: "login-blocked",
			ip: key
		});
		return seeOther("/admin/login/?error=blocked");
	}
	const form = await context.request.formData();
	const password = form.get("password");
	if (typeof password !== "string" || !verifyPassword(password)) {
		recordFailure(key);
		await appendAudit({
			actor: "admin",
			action: "login-failed",
			ip: key
		});
		return seeOther("/admin/login/?error=1");
	}
	const totp = await readTotpState();
	if (totp.totpSecret !== null) {
		const code = form.get("code");
		if (typeof code !== "string" || !verifyTotp(totp.totpSecret, code)) {
			recordFailure(key);
			await appendAudit({
				actor: "admin",
				action: "login-failed-2fa",
				ip: key
			});
			return seeOther("/admin/login/?error=2fa");
		}
	}
	resetFailures(key);
	await appendAudit({
		actor: "admin",
		action: "login",
		ip: key
	});
	const session = createSession();
	if (!session) return seeOther("/admin/login/?error=config");
	const secure = context.url.protocol === "https:" || context.request.headers.get("x-forwarded-proto") === "https";
	context.cookies.set(SESSION_COOKIE, session.value, sessionCookieOptions(secure));
	return seeOther("/admin/");
};
// \0virtual:astro:page:src/pages/admin/actions/login@_@ts
var page = () => login_exports;
export { page };
