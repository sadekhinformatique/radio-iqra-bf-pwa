import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { t as appendAudit } from "./audit_Cyb4fVKU.mjs";
import { c as verifyCsrf } from "./auth_C6l1gHbY.mjs";
import { d as readSiteContent, h as saveSiteContent, n as CommunitySchema, r as ContactSchema } from "./content_C6pgiuA4.mjs";
import { t as seeOther } from "./http_AczOC-gY.mjs";
// src/pages/admin/actions/contact.ts
var contact_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	const form = await context.request.formData();
	if (!verifyCsrf(context.locals.session ?? null, form.get("csrf"))) return seeOther("/admin/contact/?error=csrf");
	const value = (name) => String(form.get(name) ?? "").trim();
	const nullable = (name) => {
		const raw = value(name);
		return raw.length > 0 ? raw : null;
	};
	const contact = ContactSchema.safeParse({
		email: nullable("email"),
		phone: nullable("phone")
	});
	const community = CommunitySchema.safeParse({
		whatsapp: nullable("whatsapp"),
		telegram: nullable("telegram"),
		facebook: nullable("facebook")
	});
	if (!contact.success || !community.success) return seeOther("/admin/contact/?error=invalid");
	try {
		const current = await readSiteContent();
		await saveSiteContent({
			...current,
			contact: contact.data,
			community: community.data
		});
		await appendAudit({
			actor: "admin",
			action: "contact-updated"
		});
	} catch {
		return seeOther("/admin/contact/?error=storage");
	}
	return seeOther("/admin/contact/?ok=1");
};
// \0virtual:astro:page:src/pages/admin/actions/contact@_@ts
var page = () => contact_exports;
export { page };
