import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
// src/lib/content.ts
/** Contenu éditable depuis le panneau d'administration (stocké hors du dépôt en production). */
var ContactSchema = z.object({
	email: z.email().nullable(),
	phone: z.string().min(3).max(40).nullable()
});
var CommunitySchema = z.object({
	whatsapp: z.url().nullable(),
	telegram: z.url().nullable(),
	facebook: z.url().nullable()
});
var DailyVerseSchema = z.object({
	enabled: z.boolean(),
	arabic: z.string().max(1e3),
	french: z.string().max(2e3),
	reference: z.string().max(200)
});
var SiteContentSchema = z.object({
	contact: ContactSchema,
	community: CommunitySchema.default({
		whatsapp: null,
		telegram: null,
		facebook: null
	}),
	dailyVerse: DailyVerseSchema.default({
		enabled: false,
		arabic: "",
		french: "",
		reference: ""
	})
});
var AnnouncementSchema = z.object({
	id: z.string().min(1),
	title: z.string().min(3).max(120),
	body: z.string().min(3).max(4e3),
	published: z.boolean(),
	createdAt: z.string().min(1)
});
var AnnouncementsSchema = z.array(AnnouncementSchema);
var DEFAULT_SITE_CONTENT = {
	contact: {
		email: null,
		phone: null
	},
	community: {
		whatsapp: null,
		telegram: null,
		facebook: null
	},
	dailyVerse: {
		enabled: false,
		arabic: "",
		french: "",
		reference: ""
	}
};
var ProgramsSchema = z.record(z.string(), z.string().max(2e3));
var SITE_FILE = "site.json";
var ANNOUNCEMENTS_FILE = "announcements.json";
var PROGRAMS_FILE = "programs.json";
function getDataDir() {
	return process.env.DATA_DIR ?? path.join(process.cwd(), "data");
}
async function readValidated(fileName, schema, fallback) {
	try {
		const raw = await readFile(path.join(getDataDir(), fileName), "utf8");
		const parsed = JSON.parse(raw);
		const result = schema.safeParse(parsed);
		if (result.success) return result.data;
		console.error(`Contenu invalide dans ${fileName} : schéma non respecté.`);
	} catch {}
	return fallback;
}
async function writeValidated(fileName, schema, value) {
	const validated = schema.parse(value);
	const directory = getDataDir();
	await mkdir(directory, { recursive: true });
	const target = path.join(directory, fileName);
	const temp = `${target}.${process.pid}.${Date.now()}.tmp`;
	await writeFile(temp, `${JSON.stringify(validated, null, 2)}\n`, "utf8");
	try {
		await rename(temp, target);
	} catch {
		await unlink(target).catch(() => void 0);
		await rename(temp, target);
	}
}
async function readSiteContent() {
	return readValidated(SITE_FILE, SiteContentSchema, DEFAULT_SITE_CONTENT);
}
async function saveSiteContent(content) {
	await writeValidated(SITE_FILE, SiteContentSchema, content);
}
async function saveDailyVerse(dailyVerse) {
	await writeValidated(SITE_FILE, SiteContentSchema, {
		...await readSiteContent(),
		dailyVerse
	});
}
async function readAnnouncements() {
	return [...await readValidated(ANNOUNCEMENTS_FILE, AnnouncementsSchema, [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
async function readPublishedAnnouncements() {
	return (await readAnnouncements()).filter((announcement) => announcement.published);
}
async function saveAnnouncements(list) {
	await writeValidated(ANNOUNCEMENTS_FILE, AnnouncementsSchema, list);
}
async function readPrograms() {
	return readValidated(PROGRAMS_FILE, ProgramsSchema, {});
}
async function savePrograms(programs) {
	await writeValidated(PROGRAMS_FILE, ProgramsSchema, programs);
}
function createAnnouncement(input) {
	return {
		id: randomUUID(),
		title: input.title.trim(),
		body: input.body.trim(),
		published: input.published,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
export { ProgramsSchema as a, readAnnouncements as c, readSiteContent as d, saveAnnouncements as f, saveSiteContent as h, DailyVerseSchema as i, readPrograms as l, savePrograms as m, CommunitySchema as n, createAnnouncement as o, saveDailyVerse as p, ContactSchema as r, getDataDir as s, AnnouncementSchema as t, readPublishedAnnouncements as u };
