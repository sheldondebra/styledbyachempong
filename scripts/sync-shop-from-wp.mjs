#!/usr/bin/env node
/**
 * Sync product catalog from styledbyacheampong.com WooCommerce store API.
 * Writes src/data/wp-catalog.json and downloads product images locally.
 *
 * Usage: npm run sync:shop
 *
 * Uses DNS-over-HTTPS when local DNS cannot resolve styledbyachempong.com.
 */

import { execFileSync } from "node:child_process";
import dns from "node:dns/promises";
import fs from "node:fs";
import https from "node:https";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CATALOG_PATH = path.join(ROOT, "src/data/wp-catalog.json");
const IMG_DIR = path.join(ROOT, "public/images/products");
const WP_HOST = "styledbyachempong.com";
const WP_API = `https://${WP_HOST}/wp-json/wc/store/v1/products?per_page=100`;
const FEATURED = new Set(["ach001", "floralkiki", "jiji"]);

/** Last-resort A records when all DNS lookups fail. */
const FALLBACK_IPS = ["107.178.108.50"];

const SLUG_EXTRA_IMAGES = {
  ye: {
    "243A7385.jpg": "ye-7385.jpg",
    "243A7375.jpg": "ye-7375.jpg",
    "243A7394.jpg": "ye-7394.jpg",
  },
};

function createLookup(ip) {
  return (_hostname, options, callback) => {
    if (options?.all) callback(null, [{ address: ip, family: 4 }]);
    else callback(null, ip, 4);
  };
}

function httpsGet(url, { ip, accept = "*/*", timeoutMs = 45_000 } = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const options = {
      hostname: u.hostname,
      path: u.pathname + u.search,
      headers: { Host: u.hostname, Accept: accept },
      servername: u.hostname,
      timeout: timeoutMs,
    };
    if (ip) options.lookup = createLookup(ip);

    const req = https.get(options, (res) => {
      if (res.statusCode && res.statusCode >= 400) {
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        res.resume();
        return;
      }

      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve(Buffer.concat(chunks)));
    });

    req.on("timeout", () => req.destroy(new Error(`Timed out after ${timeoutMs}ms`)));
    req.on("error", reject);
  });
}

async function resolveViaDoh(hostname) {
  const endpoints = [
    `https://cloudflare-dns.com/dns-query?name=${hostname}&type=A`,
    `https://dns.google/resolve?name=${hostname}&type=A`,
  ];

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/dns-json" },
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) continue;
      const data = await response.json();
      const answer = data.Answer ?? data.answer;
      const ip = answer?.find((row) => row.type === 1)?.data;
      if (ip) return ip;
    } catch {
      // try next resolver
    }
  }

  return null;
}

async function resolveHostIp(hostname = WP_HOST) {
  try {
    const records = await dns.resolve4(hostname);
    if (records[0]) return records[0];
  } catch {
    // fall through
  }

  const dohIp = await resolveViaDoh(hostname);
  if (dohIp) return dohIp;

  for (const server of ["1.1.1.1", "8.8.8.8", "9.9.9.9"]) {
    try {
      const out = execFileSync("dig", ["+short", hostname, `@${server}`], {
        encoding: "utf8",
      }).trim();
      const ip = out.split("\n").find((line) => /^\d+\.\d+\.\d+\.\d+$/.test(line));
      if (ip) return ip;
    } catch {
      // try next resolver
    }
  }

  return FALLBACK_IPS[0] ?? null;
}

async function candidateIps(hostname = WP_HOST) {
  const ip = await resolveHostIp(hostname);
  return ip
    ? [ip, ...FALLBACK_IPS.filter((candidate) => candidate !== ip)]
    : [...FALLBACK_IPS];
}

async function fetchJson(url) {
  const errors = [];
  const urls = [
    url,
    url.replace(`://${WP_HOST}`, `://www.${WP_HOST}`),
  ].filter((value, index, list) => list.indexOf(value) === index);

  for (const candidateUrl of urls) {
    try {
      const response = await fetch(candidateUrl, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(45_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    } catch (err) {
      errors.push(`fetch (${candidateUrl}): ${err.message}`);
    }
  }

  for (const candidateUrl of urls) {
    for (const ip of await candidateIps(new URL(candidateUrl).hostname)) {
      try {
        const body = await httpsGet(candidateUrl, {
          ip,
          accept: "application/json",
        });
        return JSON.parse(body.toString("utf8"));
      } catch (err) {
        errors.push(`https via ${ip} (${candidateUrl}): ${err.message}`);
      }
    }
  }

  throw new Error(
    `Could not reach ${WP_HOST}.\n${errors.map((e) => `  - ${e}`).join("\n")}\n` +
      "Your network may not be resolving styledbyachempong.com. Try switching DNS to 1.1.1.1 or 8.8.8.8, then rerun.\n" +
      "Existing catalog was left unchanged."
  );
}

async function downloadBuffer(url) {
  const errors = [];
  const urls = [
    url,
    url.replace(`://${WP_HOST}`, `://www.${WP_HOST}`),
  ].filter((value, index, list) => list.indexOf(value) === index);

  for (const candidateUrl of urls) {
    try {
      const response = await fetch(candidateUrl, { signal: AbortSignal.timeout(60_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (err) {
      errors.push(`fetch (${candidateUrl}): ${err.message}`);
    }
  }

  for (const candidateUrl of urls) {
    for (const ip of await candidateIps(new URL(candidateUrl).hostname)) {
      try {
        return await httpsGet(candidateUrl, { ip, timeoutMs: 60_000 });
      } catch (err) {
        errors.push(`https via ${ip} (${candidateUrl}): ${err.message}`);
      }
    }
  }

  throw new Error(errors.join("; "));
}

function minorToMajor(value) {
  return Number(value) / 100;
}

function stripHtml(html) {
  return (html || "").replace(/<[^>]+>/g, "").trim();
}

function localImageName(slug, url) {
  const file = path.basename(new URL(url).pathname);
  const extras = SLUG_EXTRA_IMAGES[slug];
  if (extras?.[file]) return extras[file];
  if (slug === "mini-chantilly-expose") return "mini-chantilly-expose.jpg";
  return `${slug}.jpg`;
}

async function downloadImage(url, dest) {
  if (fs.existsSync(dest)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const buf = await downloadBuffer(url);
  fs.writeFileSync(dest, buf);
}

function buildCatalog(items) {
  return items.map((p) => {
    const imageUrls = [...new Set(p.images.map((i) => i.src))];
    return {
      wpId: p.id,
      name: p.name,
      slug: p.slug,
      category: p.categories[0]?.name ?? "Ladies",
      imageUrls,
      regularPrice: minorToMajor(p.prices.regular_price),
      salePrice: minorToMajor(p.prices.sale_price),
      onSale: Boolean(p.on_sale),
      rating: Number(p.average_rating) || 0,
      reviewCount: Number(p.review_count) || 0,
      stockQuantity: 10,
      status: "published",
      featured: FEATURED.has(p.slug),
      description:
        stripHtml(p.description) || stripHtml(p.short_description) || undefined,
    };
  });
}

async function main() {
  console.log("Fetching products from WooCommerce…");

  let items;
  try {
    items = await fetchJson(WP_API);
  } catch (err) {
    if (fs.existsSync(CATALOG_PATH)) {
      console.error(err.message);
      console.error(
        `\nUsing existing catalog (${path.relative(ROOT, CATALOG_PATH)}). Images will still be checked.`
      );
      items = null;
    } else {
      throw err;
    }
  }

  let catalog;
  if (items) {
    catalog = buildCatalog(items);
    fs.mkdirSync(path.dirname(CATALOG_PATH), { recursive: true });
    fs.writeFileSync(CATALOG_PATH, `${JSON.stringify(catalog, null, 2)}\n`);
    console.log(
      `Wrote ${catalog.length} products → ${path.relative(ROOT, CATALOG_PATH)}`
    );
  } else {
    catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
    console.log(`Catalog unchanged (${catalog.length} products).`);
  }

  console.log("Downloading product images…");
  for (const product of catalog) {
    for (const url of product.imageUrls) {
      const filename = localImageName(product.slug, url);
      const dest = path.join(IMG_DIR, filename);
      process.stdout.write(`  ${filename}… `);
      try {
        await downloadImage(url, dest);
        console.log(fs.existsSync(dest) ? "ok" : "skip");
      } catch (err) {
        console.log(`failed (${err.message})`);
      }
    }
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
