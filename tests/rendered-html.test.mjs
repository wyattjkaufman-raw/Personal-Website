import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

async function renderHtml(pathname) {
  const response = await render(pathname);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("server-renders the finished portfolio homepage", async () => {
  const html = await renderHtml("/");

  assert.match(html, /Wyatt Kaufman/);
  assert.match(html, /Exploring economics, AI, and the ideas shaping our future\./);
  assert.match(html, /wyattjkaufman@gmail\.com/);
  assert.match(html, /linkedin\.com\/in\/wyattkaufman/);
  assert.doesNotMatch(html, /coming soon|placeholder|add your|insert/i);
  assert.match(html, /href="\/#top">Home<\/a>/);
  assert.match(html, /href="\/#top" aria-label="Wyatt Kaufman, home"/);
  for (const section of ["top", "about", "contact"]) {
    assert.equal([...html.matchAll(new RegExp(`id="${section}"`, "g"))].length, 1);
    assert.match(html, new RegExp(`href="/#${section}"`));
  }
});

test("server-renders complete projects without the Abridge section", async () => {
  const html = await renderHtml("/projects");

  assert.match(html, /Projects/);
  assert.match(html, /Networthy/);
  assert.match(html, /Speaker systems/i);
  assert.match(html, /Questions worth/);
  assert.doesNotMatch(html, /a[bc]ridge|coming soon|placeholder|add (the|your|setup)|insert/i);
});

test("server-renders the full photography archive", async () => {
  const html = await renderHtml("/photography");

  assert.match(html, /42 photographs/);
  assert.match(html, /UW Football/);
  assert.match(html, /Travel &amp; Street/);
  assert.match(html, /Headshot/);
  assert.match(html, /Motion &amp; Commissioned/);
});
