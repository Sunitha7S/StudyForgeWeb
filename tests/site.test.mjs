import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { matches } = require("../course-search.js");

const pages = ["index.html", "about.html", "courses.html", "contact.html"];

test("all pages exist", () => {
  for (const page of pages) assert.ok(existsSync(page), page);
});

test("local links and images point at real files", () => {
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
      if (/^(https?:|mailto:|tel:)/.test(ref)) continue;
      assert.ok(existsSync(ref), `${page} -> ${ref}`);
    }
  }
});

test("course search matches titles case-insensitively", () => {
  assert.equal(matches("Python for Beginners", "python"), true);
  assert.equal(matches("Python for Beginners", "  PYTHON "), true);
  assert.equal(matches("Python for Beginners", "design"), false);
  assert.equal(matches("Python for Beginners", ""), true);
});

test("no placeholder copy or dead links", () => {
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    assert.doesNotMatch(html, /lorem ipsum/i, page);
    assert.doesNotMatch(html, /href="#"/, page);
  }
});
