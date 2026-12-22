import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { t as appendAudit } from "./audit_Cyb4fVKU.mjs";
import { c as verifyCsrf, t as SESSION_COOKIE } from "./auth_C6l1gHbY.mjs";
import { t as seeOther } from "./http_AczOC-gY.mjs";
// src/pages/admin/actions/logout.ts
var logout_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	const form = await context.request.formData();
	if (!verifyCsrf(context.locals.session ?? null, form.get("csrf"))) return seeOther("/admin/?error=csrf");
	await appendAudit({
		actor: "admin",
		action: "logout"
	});
	context.cookies.delete(SESSION_COOKIE, { path: "/" });
	return seeOther("/admin/login/");
};
// \0virtual:astro:page:src/pages/admin/actions/logout@_@ts
var page = () => logout_exports;
export { page };
