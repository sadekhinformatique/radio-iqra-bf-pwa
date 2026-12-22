import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import * as OTPAuth from "otpauth";
import { z } from "zod";
import { s as getDataDir } from "./content_C6pgiuA4.mjs";
// src/lib/totp.ts
/** Second facteur TOTP (application d'authentification), stocké sur le volume. */
var ISSUER = "RADIO IQRA BF";
var LABEL = "admin";
var AUTH_FILE = "auth.json";
var TotpFileSchema = z.object({ totpSecret: z.string().min(16).nullable() });
var EMPTY = { totpSecret: null };
async function readTotpState() {
	try {
		const raw = await readFile(path.join(getDataDir(), AUTH_FILE), "utf8");
		const parsed = TotpFileSchema.safeParse(JSON.parse(raw));
		return parsed.success ? parsed.data : EMPTY;
	} catch {
		return EMPTY;
	}
}
async function saveTotpSecret(secret) {
	const directory = getDataDir();
	await mkdir(directory, { recursive: true });
	const target = path.join(directory, AUTH_FILE);
	const temp = `${target}.${process.pid}.${Date.now()}.tmp`;
	const value = TotpFileSchema.parse({ totpSecret: secret });
	await writeFile(temp, `${JSON.stringify(value, null, 2)}\n`, "utf8");
	try {
		await rename(temp, target);
	} catch {
		await unlink(target).catch(() => void 0);
		await rename(temp, target);
	}
}
function generateTotpSecret() {
	return new OTPAuth.Secret({ size: 20 }).base32;
}
function buildTotp(secret) {
	return new OTPAuth.TOTP({
		issuer: ISSUER,
		label: LABEL,
		algorithm: "SHA1",
		digits: 6,
		period: 30,
		secret: OTPAuth.Secret.fromBase32(secret)
	});
}
/** URI otpauth:// à encoder en QR code pour l'application d'authentification. */
function totpUri(secret) {
	return buildTotp(secret).toString();
}
/** Vérifie un code à 6 chiffres, avec une tolérance d'une période. */
function verifyTotp(secret, code) {
	if (!/^\d{6}$/.test(code)) return false;
	try {
		return buildTotp(secret).validate({
			token: code,
			window: 1
		}) !== null;
	} catch {
		return false;
	}
}
export { verifyTotp as a, totpUri as i, readTotpState as n, saveTotpSecret as r, generateTotpSecret as t };
