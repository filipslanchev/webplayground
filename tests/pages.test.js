import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:8080";
const pages = [
  { path: "/", heading: "Todorov & Panteleeva", navHref: "index.html" },
  { path: "/company.html", heading: "За Фирмата", navHref: "company.html" },
  {
    path: "/professionals.html",
    heading: "Професионалисти",
    navHref: "professionals.html",
  },
  { path: "/services.html", heading: "Услуги", navHref: "services.html" },
  { path: "/contacts.html", heading: "Контакти", navHref: "contacts.html" },
];

for (const page of pages) {
  test(`${page.path} renders an intact page`, async () => {
    const pageUrl = new URL(page.path, baseUrl);
    const response = await fetch(pageUrl);

    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/html/i);

    const html = await response.text();
    assert.match(html, /<!doctype html>/i);
    assert.match(html, /<html\b/i);
    assert.match(html, /<head\b/i);
    assert.match(html, /<title>Todorov & Panteleeva Law Firm<\/title>/);
    assert.ok(html.includes(`<h1>${page.heading}</h1>`), "page heading is missing");
    assert.ok(html.includes(`href="${page.navHref}"`), "page navigation link is missing");
    assert.match(html, /<body\b/i);
    assert.match(html, /<\/body>\s*<\/html>\s*$/i);

    const stylesheetUrl = new URL("assets/css/styles.css", pageUrl);
    const stylesheetResponse = await fetch(stylesheetUrl);
    assert.equal(stylesheetResponse.status, 200, "site stylesheet is unavailable");
  });
}
