const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const c = require("../content.js");
const { safeUrl } = require("../lib.js");

test("approved hero copy", () => {
  assert.equal(c.hero.heading, "Currently making sense of things.");
  assert.equal(c.hero.intro, "Mostly software, AI agents and the occasional confusing error message. Sometimes I write about it. Sometimes I make a workshop out of it.");
});

test("four articles, one featured", () => {
  assert.equal(c.posts.length, 4);
  assert.equal(c.posts.filter((p) => p.featured).length, 1);
});

test("no resume anywhere", () => {
  assert.doesNotMatch(JSON.stringify(c), /resume/i);
});

test("every link is usable and related posts exist", () => {
  const ids = c.posts.map((p) => p.id);
  for (const s of c.sessions) {
    for (const l of s.links) assert.ok(safeUrl(l.url), l.url);
    for (const id of s.related || []) assert.ok(ids.includes(id), id);
  }
});

test("local files named in content exist", () => {
  for (const file of [c.featured.deck, ...c.featured.slides.map((s) => s.src)])
    assert.ok(fs.existsSync(path.join(__dirname, "..", file)), file);
});
