import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { s as getDataDir } from "./content_C6pgiuA4.mjs";
// src/lib/audit.ts
var AUDIT_FILE = "audit.log";
async function appendAudit(entry) {
	try {
		const directory = getDataDir();
		await mkdir(directory, { recursive: true });
		const line = JSON.stringify({
			at: (/* @__PURE__ */ new Date()).toISOString(),
			...entry
		});
		await appendFile(path.join(directory, AUDIT_FILE), `${line}\n`, "utf8");
	} catch {}
}
async function readAudit(limit = 20) {
	try {
		return (await readFile(path.join(getDataDir(), AUDIT_FILE), "utf8")).split("\n").filter((line) => line.trim().length > 0).slice(-limit).reverse().map((line) => {
			try {
				return JSON.parse(line);
			} catch {
				return null;
			}
		}).filter((entry) => entry !== null);
	} catch {
		return [];
	}
}
export { readAudit as n, appendAudit as t };
