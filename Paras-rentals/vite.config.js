import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const STATIC_PUBLIC_ROUTES = [
  "/",
  "/cars",
  "/about-us",
  "/inquiry",
  "/coupons",
  "/sitemap",
];

async function fetchCarRoutes(apiBaseUrl) {
  if (!apiBaseUrl) {
    console.warn(
      "[SSG] VITE_BASE_URL is not set — skipping dynamic /car-details/:id prerendering. " +
        "Set VITE_BASE_URL to your backend API URL (which exposes GET /api/user/cars) on Vercel to prerender car detail pages."
    );
    return [];
  }

  const endpoint = `${apiBaseUrl.replace(/\/$/, "")}/api/user/cars`;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(endpoint, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) {
      console.warn(
        `[SSG] Failed to fetch cars from ${endpoint} (HTTP ${res.status}) — skipping /car-details/:id prerendering.`
      );
      return [];
    }

    const data = await res.json();
    if (!data?.success || !Array.isArray(data.cars)) {
      console.warn(
        `[SSG] Unexpected response from ${endpoint} — skipping /car-details/:id prerendering.`
      );
      return [];
    }

    const routes = data.cars
      .filter((car) => car && car._id)
      .map((car) => `/car-details/${car._id}`);
    console.log(`[SSG] Found ${routes.length} car route(s) from ${endpoint}`);
    return routes;
  } catch (err) {
    console.warn(
      `[SSG] Could not reach ${endpoint} (${err.message}) — skipping /car-details/:id prerendering. ` +
        "Static public pages will still be prerendered."
    );
    return [];
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiBaseUrl = process.env.VITE_BASE_URL || env.VITE_BASE_URL || "";

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/api": {
          target: "http://localhost:3000", // backend local port
          changeOrigin: true,
          secure: false,
        },
      },
    },
    ssgOptions: {
      dirStyle: "nested",
      script: "async",
      includedRoutes: async () => {
        const carRoutes = await fetchCarRoutes(apiBaseUrl);
        return [...STATIC_PUBLIC_ROUTES, ...carRoutes];
      },
      onPageRendered: (_route, html) => {
        const rootStart = html.indexOf('<div id="root"');
        if (rootStart === -1) return html;

        const headEnd = html.indexOf("</head>");
        if (headEnd === -1) return html;

        const beforeRoot = html.slice(0, rootStart);
        let rootAndAfter = html.slice(rootStart);

        const headTagPattern =
          /<title>[^<]*<\/title>|<meta\s+(?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>|<link\s+rel="canonical"[^>]*>/g;
        const extracted = [];
        let hasPageTitle = false;

        rootAndAfter = rootAndAfter.replace(headTagPattern, (match) => {
          if (match.startsWith("<title>")) hasPageTitle = true;
          extracted.push(match);
          return "";
        });

        if (extracted.length === 0) return html;

        let updatedHead = beforeRoot;
        if (hasPageTitle) {
          updatedHead = updatedHead.replace(/<title>[^<]*<\/title>/, "");
        }

        const insertAt = updatedHead.indexOf("</head>");
        if (insertAt === -1) return html;

        const injected = `\n  ${extracted.join("\n  ")}\n`;
        updatedHead =
          updatedHead.slice(0, insertAt) +
          injected +
          updatedHead.slice(insertAt);

        return updatedHead + rootAndAfter;
      },
    },
  };
});
