import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
// src/lib/auth.ts
/** Authentification du panneau d'administration : un seul administrateur, sessions signées. */
var SESSION_COOKIE = "iqra_admin";
var SESSION_TTL_SECONDS = 28800;
var MIN_PASSWORD_LENGTH = 12;
var MIN_SECRET_LENGTH = 32;
var SCRYPT_SALT = "iqra-site-admin-v1";
var MAX_PASSWORD_INPUT = 256;
var MAX_FAILURES = 5;
var BLOCK_MS = 9e5;
function adminPassword() {
	const value = process.env.ADMIN_PASSWORD;
	return value && value.length >= MIN_PASSWORD_LENGTH ? value : null;
}
function sessionSecret() {
	const value = process.env.SESSION_SECRET;
	return value && value.length >= MIN_SECRET_LENGTH ? value : null;
}
/** Vrai si les deux secrets nécessaires sont fournis (jamais de valeur par défaut). */
function isAdminConfigured() {
	return adminPassword() !== null && sessionSecret() !== null;
}
function derive(value) {
	return scryptSync(value.slice(0, MAX_PASSWORD_INPUT), SCRYPT_SALT, 32);
}
/** Comparaison à temps constant du mot de passe administrateur. */
function verifyPassword(input) {
	const expected = adminPassword();
	if (!expected || typeof input !== "string") return false;
	const givenHash = derive(input);
	const expectedHash = derive(expected);
	return timingSafeEqual(givenHash, expectedHash);
}
function sign(encoded) {
	const secret = sessionSecret();
	if (!secret) return null;
	return createHmac("sha256", secret).update(encoded).digest("base64url");
}
function createSession(now = Date.now()) {
	const payload = {
		csrf: randomBytes(24).toString("base64url"),
		exp: now + SESSION_TTL_SECONDS * 1e3
	};
	const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
	const signature = sign(encoded);
	if (!signature) return null;
	return {
		value: `${encoded}.${signature}`,
		payload
	};
}
function verifySession(value, now = Date.now()) {
	if (!value) return null;
	const [encoded, signature] = value.split(".");
	if (!encoded || !signature) return null;
	const expected = sign(encoded);
	if (!expected) return null;
	const givenBuffer = Buffer.from(signature, "utf8");
	const expectedBuffer = Buffer.from(expected, "utf8");
	if (givenBuffer.length !== expectedBuffer.length || !timingSafeEqual(givenBuffer, expectedBuffer)) return null;
	try {
		const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
		if (typeof payload !== "object" || payload === null || typeof payload.csrf !== "string" || typeof payload.exp !== "number") return null;
		const session = payload;
		return session.exp > now ? session : null;
	} catch {
		return null;
	}
}
function sessionCookieOptions(secure) {
	return {
		httpOnly: true,
		secure,
		sameSite: "strict",
		path: "/",
		maxAge: SESSION_TTL_SECONDS
	};
}
function verifyCsrf(session, token) {
	if (!session || typeof token !== "string" || token.length === 0) return false;
	const given = Buffer.from(token, "utf8");
	const expected = Buffer.from(session.csrf, "utf8");
	return given.length === expected.length && timingSafeEqual(given, expected);
}
var buckets = /* @__PURE__ */ new Map();
function rateLimitStatus(key, now = Date.now()) {
	const bucket = buckets.get(key);
	if (!bucket || bucket.blockedUntil <= now) return {
		blocked: false,
		retryAfterSeconds: 0
	};
	return {
		blocked: true,
		retryAfterSeconds: Math.ceil((bucket.blockedUntil - now) / 1e3)
	};
}
function recordFailure(key, now = Date.now()) {
	const bucket = buckets.get(key) ?? {
		failures: 0,
		blockedUntil: 0
	};
	if (bucket.blockedUntil > now) return;
	bucket.failures += 1;
	if (bucket.failures >= MAX_FAILURES) {
		bucket.failures = 0;
		bucket.blockedUntil = now + BLOCK_MS;
	}
	buckets.set(key, bucket);
}
function resetFailures(key) {
	buckets.delete(key);
}
export { recordFailure as a, verifyCsrf as c, rateLimitStatus as i, verifyPassword as l, createSession as n, resetFailures as o, isAdminConfigured as r, sessionCookieOptions as s, SESSION_COOKIE as t, verifySession as u };
