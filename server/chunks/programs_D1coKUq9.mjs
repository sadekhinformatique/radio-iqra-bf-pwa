import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { t as appendAudit } from "./audit_Cyb4fVKU.mjs";
import { c as verifyCsrf } from "./auth_C6l1gHbY.mjs";
import { a as ProgramsSchema, m as savePrograms } from "./content_C6pgiuA4.mjs";
import { t as seeOther } from "./http_AczOC-gY.mjs";
// src/pages/admin/actions/programs.ts
var programs_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	const form = await context.request.formData();
	if (!verifyCsrf(context.locals.session ?? null, form.get("csrf"))) return seeOther("/admin/programmes/?error=csrf");
	const programs = {};
	for (const [name, value] of form.entries()) {
		if (!name.startsWith("program:") || typeof value !== "string") continue;
		const category = name.slice(8);
		const description = value.trim();
		if (category.length > 0 && description.length > 0) programs[category] = description;
	}
	const parsed = ProgramsSchema.safeParse(programs);
	if (!parsed.success) return seeOther("/admin/programmes/?error=invalid");
	try {
		await savePrograms(parsed.data);
		await appendAudit({
			actor: "admin",
			action: "programs-updated"
		});
	} catch {
		return seeOther("/admin/programmes/?error=storage");
	}
	return seeOther("/admin/programmes/?ok=1");
};
// \0virtual:astro:page:src/pages/admin/actions/programs@_@ts
var page = () => programs_exports;
export { page };
