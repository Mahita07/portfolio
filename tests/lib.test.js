const test = require("node:test");
const assert = require("node:assert");
const { formatDate, newestFirst, safeUrl } = require("../lib.js");

test("formatDate", () => {
  assert.equal(formatDate("2026-08-08"), "8 Aug 2026");
  assert.equal(formatDate("2026-08"), "Aug 2026");
  for (const bad of ["", undefined, "[Date]", "2026-13"]) assert.equal(formatDate(bad), "");
});

test("newestFirst puts undated last and leaves the input alone", () => {
  const input = [{ date: "" }, { date: "2026-03-14" }, { date: "2026-08-08" }];
  assert.deepEqual(newestFirst(input).map((i) => i.date), ["2026-08-08", "2026-03-14", ""]);
  assert.equal(input[0].date, "");
});

test("safeUrl allows web, mail and local files", () => {
  for (const ok of ["https://medium.com/@x", "mailto:a@b.co", "talks.html", "deck/the-hard-part.html", "images/slides/slide-1.png", "images/art/memory.svg"])
    assert.equal(safeUrl(ok), ok);
});

test("safeUrl rejects placeholders, scripts and paths that climb out", () => {
  for (const bad of ["", undefined, "#", "javascript:alert(1)", "javascript:x.html", "[email]", "mailto:[email]", "../x.html", "//evil.com/a.png"])
    assert.equal(safeUrl(bad), null, String(bad));
});
