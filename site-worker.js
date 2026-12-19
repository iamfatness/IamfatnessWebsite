// Static-asset Cloudflare Worker for iamfatness.us (also reused by the
// SwarmScribe site). Serves ./public with hardened security headers,
// HTTPS upgrade, product-path redirects, trailing-slash normalization and
// a custom 404 page.
//
// HTML responses get a strict CSP with a per-request nonce. Cloudflare copies
// that nonce onto the scripts it injects (bot detection, Web Analytics), so
// they run without 'unsafe-inline'; the beacon loads from
// static.cloudflareinsights.com and reports to same-origin /cdn-cgi/rum.
// Non-HTML assets the worker never sees get the headers in public/_headers.
// wrangler.jsonc runs this worker first for "/" so the homepage is covered.

const BASE_HEADERS = {
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "strict-transport-security": "max-age=31536000",
};

function htmlPolicy(nonce) {
  return [
    "default-src 'none'",
    `script-src 'self' 'nonce-${nonce}' https://static.cloudflareinsights.com`,
    "connect-src 'self'",
    "style-src 'self'",
    "font-src 'self'",
    "img-src 'self' data:",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; ");
}

const ASSET_POLICY = "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'";

function newNonce() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes));
}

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

function withHeaders(response, status = response.status) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(BASE_HEADERS)) {
    headers.set(key, value);
  }
  const isHtml = (headers.get("content-type") || "").includes("text/html");
  headers.set("content-security-policy", isHtml ? htmlPolicy(newNonce()) : ASSET_POLICY);
  return new Response(response.body, {
    status,
    statusText: status === response.status ? response.statusText : "",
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

    // Upgrade plain HTTP (local dev on 127.0.0.1/localhost stays as is).
    if (url.protocol === "http:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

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
    return withHeaders(response, 404);
  },
};
