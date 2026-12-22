import { t as sequence, ut as defineMiddleware } from "./chunks/sequence_C6gDF8j8.mjs";
import { t as SESSION_COOKIE, u as verifySession } from "./chunks/auth_C6l1gHbY.mjs";
// src/middleware.ts
var ADMIN_PUBLIC_PATHS = /* @__PURE__ */ new Set([
	"/admin/login",
	"/admin/login/",
	"/admin/actions/login",
	"/admin/actions/login/"
]);
var PUBLIC_CSP = [
	"default-src 'self'",
	"script-src 'self' 'unsafe-inline'",
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data: https://i.ytimg.com",
	"font-src 'self'",
	"media-src https://a10.asurahosting.com https://a10.asurahosting.com:8170",
	"connect-src https://a10.asurahosting.com",
	"frame-src https://www.youtube-nocookie.com https://www.youtube.com",
	"frame-ancestors 'none'",
	"base-uri 'self'",
	"form-action 'self'"
].join("; ");
var ADMIN_CSP = [
	"default-src 'self'",
	"script-src 'self'",
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data:",
	"font-src 'self'",
	"frame-ancestors 'none'",
	"base-uri 'none'",
	"form-action 'self'"
].join("; ");
var onRequest$1 = defineMiddleware(async (context, next) => {
	const { pathname } = context.url;
	const isAdmin = pathname.startsWith("/admin");
	const isAdminPublic = ADMIN_PUBLIC_PATHS.has(pathname);
	let response;
	if (isAdmin && !isAdminPublic) {
		const session = verifySession(context.cookies.get(SESSION_COOKIE)?.value);
		if (!session) response = context.redirect("/admin/login/");
		else {
			context.locals.session = session;
			response = await next();
		}
	} else response = await next();
	response.headers.set("X-Content-Type-Options", "nosniff");
	response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
	response.headers.set("X-Frame-Options", "DENY");
	response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
	response.headers.set("Content-Security-Policy", isAdmin ? ADMIN_CSP : PUBLIC_CSP);
	if (context.url.protocol === "https:" || context.request.headers.get("x-forwarded-proto") === "https") response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
	if (isAdmin) response.headers.set("Cache-Control", "no-store");
	return response;
});
// \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
export { onRequest };
