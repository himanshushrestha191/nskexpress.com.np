const worker = {
    async fetch(request, env) {
        const url = new URL(request.url);
        let assetRequest = request;
        let response = await env.ASSETS.fetch(assetRequest);

        if (request.method === "GET" && response.status === 404 && !url.pathname.includes(".")) {
            assetRequest = new Request(new URL("/index.html", url), request);
            response = await env.ASSETS.fetch(assetRequest);
        }

        const contentType = response.headers.get("content-type") || "";
        if (contentType.includes("text/html")) {
            const html = (await response.text()).replaceAll("__SITE_ORIGIN__", url.origin);
            const headers = new Headers(response.headers);
            headers.set("content-type", "text/html; charset=utf-8");
            headers.set("x-content-type-options", "nosniff");
            headers.set("referrer-policy", "strict-origin-when-cross-origin");
            return new Response(html, { status: response.status, headers });
        }

        return response;
    },
};

export default worker;
