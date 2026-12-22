import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { t as appendAudit } from "./audit_Cyb4fVKU.mjs";
import { c as verifyCsrf } from "./auth_C6l1gHbY.mjs";
import { i as DailyVerseSchema, p as saveDailyVerse } from "./content_C6pgiuA4.mjs";
import { t as seeOther } from "./http_AczOC-gY.mjs";
// src/pages/admin/actions/verse.ts
var verse_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	const form = await context.request.formData();
	if (!verifyCsrf(context.locals.session ?? null, form.get("csrf"))) return seeOther("/admin/verset/?error=csrf");
	const parsed = DailyVerseSchema.safeParse({
		enabled: form.get("enabled") === "on",
		arabic: String(form.get("arabic") ?? "").trim(),
		french: String(form.get("french") ?? "").trim(),
		reference: String(form.get("reference") ?? "").trim()
	});
	if (!parsed.success) return seeOther("/admin/verset/?error=invalid");
	if (parsed.data.enabled && parsed.data.arabic.length === 0 && parsed.data.french.length === 0) return seeOther("/admin/verset/?error=invalid");
	try {
		await saveDailyVerse(parsed.data);
		await appendAudit({
			actor: "admin",
			action: "daily-verse-updated"
		});
	} catch {
		return seeOther("/admin/verset/?error=storage");
	}
	return seeOther("/admin/verset/?ok=1");
};
// \0virtual:astro:page:src/pages/admin/actions/verse@_@ts
var page = () => verse_exports;
export { page };
