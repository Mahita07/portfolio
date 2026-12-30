const test = require("node:test");
const assert = require("node:assert");
const { buildSteps, applySteps } = require("../typewriter.js");

test("a typo is typed and then fully deleted", () => {
  const steps = buildSteps([["I ", { typo: "store" }, "keep."], ["Bye"]]);
  assert.equal(steps.filter((s) => s.op === "delete").length, 5);
  assert.deepEqual(applySteps(steps), ["I keep.", "Bye"]);
});
