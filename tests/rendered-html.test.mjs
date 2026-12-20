import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";
import { Miniflare } from "miniflare";

// The built entry uses cloudflare:workers. Exercise it in the Workers runtime.
const server = fileURLToPath(new URL("../dist/server/", import.meta.url));
const config = JSON.parse(await readFile(join(server, "wrangler.json"), "utf8"));
const chunks = (await readdir(server, { recursive: true })).filter(file => file.endsWith(".js"));
const modules = Object.fromEntries(await Promise.all(chunks.map(async file => [
  file, { type: "esm", contents: await readFile(join(server, file)) },
])));
const worker = new Miniflare({
  cf: false,
  workers: [{
    config: {
      name: config.name,
      compatibilityDate: config.compatibility_date,
      compatibilityFlags: config.compatibility_flags,
      manifest: { mainModule: config.main, modules },
    },
  }],
});
after(() => worker.dispose());

async function renderHtml(pathname) {
  const response = await worker.dispatchFetch("http://localhost" + pathname, { headers: { accept: "text/html" } });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("homepage connects Wyatt’s bio with his featured projects and photography", async () => {
  const html = await renderHtml("/");
  assert.match(html, /<h1[^>]*>Wyatt <span>Kaufman<\/span>/);
  assert.match(html, /I study economics at the University of Washington/);
  assert.match(html, /I build software/);
  assert.match(html, /MediaByWyatt/);
  assert.match(html, /Montlake Consulting Group/);
  assert.match(html, /src="\/portraits\/smile.webp"/);
  assert.match(html, /src="\/peaks\/rainier.webp"/);
  assert.match(html, /property="og:image"[^>]+portfolio.png/);
  assert.doesNotMatch(html, /full-length\.webp|wyatt-portrait-final|\bAI\b|artificial intelligence|<em>/i);
  assert.match(html, /mailto:wyattjkaufman@gmail\.com/);
  assert.match(html, /linkedin\.com\/in\/wyattkaufman/);
  assert.match(html, /href="\/#top" aria-label="Wyatt Kaufman, home">Home<\/a>/);
  for (const section of ["top", "about", "contact"]) {
    assert.equal(html.split('id="' + section + '"').length - 1, 1);
    assert.ok(html.includes('href="/#' + section + '"'), section);
  }
  for (const id of ["strana", "networthy"]) {
    assert.ok(html.includes('href="/projects#' + id + '"'), id);
  }
  assert.equal([...html.matchAll(/href="\/photography#[^"]+"[^>]*aria-label=/g)].length, 4);
  assert.match(html, /blue-angels-jet\.webp/);
  assert.doesNotMatch(html, /shoreline-friends-embrace/);
});

test("projects include all four examples and open with the live Networthy preview", async () => {
  const html = await renderHtml("/projects");
  for (const name of ["Strana", "Networthy", "Shortcut Test", "Waitlist"]) {
    assert.ok(html.includes(">" + name + "</a>"), name);
  }
  assert.match(html, /<iframe[^>]+src="https:\/\/networthy.work"/);
  assert.match(html, /Try calculator/);
  assert.match(html, /Open Networthy/);
  assert.doesNotMatch(html, /a[bc]ridge|coming soon|placeholder|<em>/i);
});

test("photography opens with a short selection and links to every collection", async () => {
  const html = await renderHtml("/photography");
  assert.match(html, /40 photographs/);
  assert.match(html, /shoreline-friends-embrace\.webp/);
  for (const label of ["Selected", "UW Football", "Travel &amp; Street", "Portraits", "Motion &amp; Commissioned"]) {
    assert.ok(html.includes(">" + label + "</a>"), label);
  }
  assert.equal(html.match(/aria-haspopup="dialog"/g)?.length, 8);
  assert.equal(html.match(/src="\/thumbs\/[^"]+\.webp"/g)?.length, 8);
});

test("all public thumbnails have corresponding full-size photos", async () => {
  const publicDir = new URL("../public/", import.meta.url);
  const thumbs = await readdir(new URL("thumbs/", publicDir));
  assert.equal(thumbs.filter(name => name.endsWith(".webp")).length, 40);
  await Promise.all(thumbs.filter(name => name.endsWith(".webp")).map(name =>
    access(new URL("photography/" + name.replace(/\.webp$/, ".jpg"), publicDir))
  ));
  assert.deepEqual((await readdir(new URL("portraits/", publicDir))).filter(name => name.endsWith(".webp")), ["smile.webp"]);
});
