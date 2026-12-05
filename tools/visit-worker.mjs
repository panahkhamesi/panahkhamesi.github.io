const siteOrigin = "https://panahkhamesi.github.io";
const pages = new Map([
  ["/visit/gallery", "/"],
  ["/visit/easel", "/study-at-the-easel.html"]
]);

export default {
  async fetch(request, env) {
    const page = pages.get(new URL(request.url).pathname);
    if (!page) return new Response(null, { status: 404 });
    if (request.method !== "POST") {
      return new Response(null, { status: 405, headers: { Allow: "POST" } });
    }
    if (request.headers.get("Origin") !== siteOrigin) return new Response(null, { status: 403 });

    const ip = request.headers.get("CF-Connecting-IP");
    if (!ip) return new Response(null, { status: 400 });
    const time = new Date().toISOString();
    const headers = { "Access-Control-Allow-Origin": siteOrigin, "Cache-Control": "no-store" };
    try {
      await env.VISITS.put(`${time}_${crypto.randomUUID()}`, JSON.stringify({ time, page, ip }), {
        expirationTtl: 7 * 24 * 60 * 60
      });
    } catch {
      return new Response(null, { status: 503, headers });
    }
    return new Response(null, { status: 204, headers });
  }
};
