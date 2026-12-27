import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = "https://www.paras-car-rentals.shop";
const TODAY = new Date().toISOString().split("T")[0];

const STATIC_ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/cars", changefreq: "weekly", priority: "0.9" },
  { path: "/about-us", changefreq: "monthly", priority: "0.7" },
  { path: "/inquiry", changefreq: "monthly", priority: "0.7" },
  { path: "/coupons", changefreq: "weekly", priority: "0.7" },
  { path: "/sitemap", changefreq: "monthly", priority: "0.3" },
];

async function fetchCarIds() {
  const apiBaseUrl = process.env.VITE_BASE_URL || "";
  if (!apiBaseUrl) {
    console.warn(
      "[sitemap] VITE_BASE_URL is not set — generating sitemap with static routes only."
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
      console.warn(`[sitemap] HTTP ${res.status} from ${endpoint} — static routes only.`);
      return [];
    }

    const data = await res.json();
    if (!data?.success || !Array.isArray(data.cars)) {
      console.warn(`[sitemap] Unexpected response from ${endpoint} — static routes only.`);
      return [];
    }

    const ids = data.cars.filter((car) => car && car._id).map((car) => car._id);
    console.log(`[sitemap] Included ${ids.length} car detail URL(s) from ${endpoint}`);
    return ids;
  } catch (err) {
    console.warn(`[sitemap] Could not reach ${endpoint} (${err.message}) — static routes only.`);
    return [];
  }
}

function buildUrlEntry(routePath, changefreq, priority) {
  return `  <url>
    <loc>${SITE_URL}${routePath}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

async function main() {
  const carIds = await fetchCarIds();
  const entries = [
    ...STATIC_ROUTES.map((r) => buildUrlEntry(r.path, r.changefreq, r.priority)),
    ...carIds.map((id) => buildUrlEntry(`/car-details/${id}`, "weekly", "0.8")),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`;

  const outPath = path.resolve(__dirname, "../public/sitemap.xml");
  fs.writeFileSync(outPath, xml, "utf8");
  console.log(`[sitemap] Wrote ${entries.length} URL(s) to ${outPath}`);
}

main();
