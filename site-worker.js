// Static-asset Cloudflare Worker for iamfatness.us.
// Serves the contents of ./public with hardened security headers,
// trailing-slash normalization, and a custom 404 page.

const SECURITY_HEADERS = {
  "content-security-policy":
    "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; font-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-content-type-options": "nosniff",
  "strict-transport-security": "max-age=63072000; includeSubDomains; preload",
};

// Guessable product paths send visitors to the product's own site instead of the 404 page.
const PRODUCT_REDIRECTS = {
  "/pro": "https://corevideo.io/pro/",
  "/corevideo": "https://corevideo.io/pro/",
  "/corevideo-pro": "https://corevideo.io/pro/",
  "/edge": "https://corevideo.io/edge/",
  "/corevideo-edge": "https://corevideo.io/edge/",
  "/obs": "https://corevideo.io/core-plugin/",
  "/plugin": "https://corevideo.io/core-plugin/",
  "/zcomms": "https://corevideo.io/zcomms/",
  "/trustspan": "https://trustspan.app/",
  "/swarmscribe": "https://swarmscribe.iamfatness.us/",
  "/resonance": "https://resonance.iamfatness.us/",
  "/contact": "/#producer",
};

function productRedirect(url) {
  const key = url.pathname.toLowerCase().replace(/\/+$/, "");
  const target = PRODUCT_REDIRECTS[key];
  return target ? Response.redirect(new URL(target, url).toString(), 302) : null;
}

function withHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function fetchAsset(request, env, pathname) {
  const url = new URL(request.url);
  url.pathname = pathname;
  return env.ASSETS.fetch(new Request(url, request));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    let response = await env.ASSETS.fetch(request);
    if (response.status !== 404) {
      return withHeaders(response);
    }

    const redirect = productRedirect(url);
    if (redirect) {
      return redirect;
    }

    // Redirect extension-less paths to their trailing-slash form.
    if (!url.pathname.endsWith("/") && !url.pathname.includes(".")) {
      url.pathname += "/";
      return Response.redirect(url.toString(), 301);
    }

    // Serve directory index documents.
    if (url.pathname.endsWith("/")) {
      response = await fetchAsset(request, env, `${url.pathname}index.html`);
      if (response.status !== 404) {
        return withHeaders(response);
      }
    }

    // Asset routing serves 404.html at /404; asking for /404.html only returns
    // a bodiless redirect.
    response = await fetchAsset(request, env, "/404");
    return withHeaders(new Response(response.body, {
      status: 404,
      headers: response.headers,
    }));
  },
};
