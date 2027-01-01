import fs from "node:fs/promises";
import path from "node:path";

const origin = new URL(process.argv[2] || "https://www.netcoder.in/").origin;
const outputPath = path.join(process.cwd(), "data", "netcoder-site-scrape.json");
const maxPages = Number(process.env.NETCODER_SCRAPE_LIMIT || 200);
const maxPageBytes = 1_500_000;
const headers = { "user-agent": "NetcoderSiteContentCrawler/1.0 (public same-site pages)" };

function decodeEntities(value) {
  return value
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)));
}

function absoluteUrl(href, base) {
  try {
    const url = new URL(decodeEntities(href.trim()), base);
    if (url.origin !== origin || !["http:", "https:"].includes(url.protocol)) return null;
    if (/\.(?:pdf|png|jpe?g|gif|webp|svg|ico|css|js|zip|mp4|mp3|woff2?)(?:$|\?)/i.test(url.pathname)) return null;
    url.hash = "";
    url.search = "";
    if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
    return url.href;
  } catch {
    return null;
  }
}

function textContent(html) {
  const main = html.match(/<(?:main|article)\b[^>]*>([\s\S]*?)<\/(?:main|article)>/i)?.[1] || html;
  return decodeEntities(main
    .replace(/<(script|style|noscript|svg|template)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--([\s\S]*?)-->/g, " ")
    .replace(/<(br|\/p|\/div|\/section|\/article|\/main|\/h[1-6]|\/li|\/tr|\/footer)\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/[\t\f\v ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim());
}

function linksFrom(html, base) {
  return [...html.matchAll(/<a\b[^>]*href\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi)]
    .map(([, , href, label]) => ({
      href: absoluteUrl(href, base),
      label: textContent(label).replace(/\s+/g, " ").trim(),
    }))
    .filter((link) => link.href);
}

function imagesFrom(html, base) {
  return [...html.matchAll(/<img\b([^>]*)>/gi)].map(([, attrs]) => {
    const src = attrs.match(/\bsrc\s*=\s*(["'])(.*?)\1/i)?.[2];
    const alt = attrs.match(/\balt\s*=\s*(["'])(.*?)\1/i)?.[2] || "";
    return src ? { src: new URL(decodeEntities(src), base).href, alt: decodeEntities(alt) } : null;
  }).filter(Boolean);
}

function parsePage(html, url) {
  const canonical = html.match(/<link\b[^>]*rel\s*=\s*(["'])canonical\1[^>]*href\s*=\s*(["'])(.*?)\2/i)?.[3];
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "";
  const description = html.match(/<meta\b[^>]*name\s*=\s*(["'])description\1[^>]*content\s*=\s*(["'])(.*?)\2/i)?.[3] || "";
  const headings = [...html.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map(([, level, content]) => ({ level, text: textContent(content).replace(/\s+/g, " ").trim() }))
    .filter((heading) => heading.text);
  return {
    url,
    canonical: canonical ? absoluteUrl(canonical, url) : null,
    title: decodeEntities(textContent(title)),
    description: decodeEntities(description),
    headings,
    text: textContent(html),
    links: linksFrom(html, url),
    images: imagesFrom(html, url),
    html: html.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, ""),
  };
}

async function fetchText(url) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  const contentType = response.headers.get("content-type") || "";
  if (!/text\/html|xml/i.test(contentType)) return null;
  const text = await response.text();
  if (Buffer.byteLength(text, "utf8") > maxPageBytes) throw new Error(`Page exceeded ${maxPageBytes} bytes: ${url}`);
  return text;
}

async function getSitemapUrls() {
  const candidates = [`${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`];
  for (const sitemap of candidates) {
    try {
      const xml = await fetchText(sitemap);
      if (!xml) continue;
      const urls = [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map(([, url]) => decodeEntities(url.trim()));
      if (urls.some((url) => /sitemap/i.test(url))) {
        const nested = [];
        for (const child of urls) {
          try {
            const childXml = await fetchText(child);
            if (childXml) nested.push(...[...childXml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map(([, url]) => decodeEntities(url.trim())));
          } catch (error) {
            console.warn(`Skipping sitemap ${child}: ${error.message}`);
          }
        }
        return nested;
      }
      return urls;
    } catch {
      // Fall back to discovering pages from the homepage when a sitemap is unavailable.
    }
  }
  return [];
}

const startedAt = new Date().toISOString();
const queue = [origin + "/", ...(await getSitemapUrls()).map((url) => absoluteUrl(url, origin)).filter(Boolean)];
const queued = new Set(queue);
const pages = [];
const failures = [];

while (queue.length && pages.length < maxPages) {
  const url = queue.shift();
  try {
    const html = await fetchText(url);
    if (!html) continue;
    const page = parsePage(html, url);
    pages.push(page);
    for (const link of page.links) {
      if (!queued.has(link.href) && queued.size < maxPages * 4) {
        queued.add(link.href);
        queue.push(link.href);
      }
    }
  } catch (error) {
    failures.push({ url, error: error.message });
  }
}

if (!pages.length) {
  throw new Error(`No pages were scraped from ${origin}. Check network access or the site’s bot protection.`);
}

const result = {
  source: origin,
  scrapedAt: startedAt,
  pagesScraped: pages.length,
  failures,
  pages,
};
await fs.writeFile(outputPath, `${JSON.stringify(result, null, 2)}\n`, "utf8");
console.log(`Scraped ${pages.length} pages from ${origin} into ${path.relative(process.cwd(), outputPath)}.`);
if (failures.length) console.log(`Skipped ${failures.length} pages that could not be fetched.`);
