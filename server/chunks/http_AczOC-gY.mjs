// src/lib/http.ts
/** Réponse de redirection après un POST (303 : le navigateur repasse en GET). */
function seeOther(location) {
	return new Response(null, {
		status: 303,
		headers: { Location: location }
	});
}
export { seeOther as t };
