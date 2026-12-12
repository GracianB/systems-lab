import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const models = vm.runInNewContext(readFileSync("lab-scenarios.js","utf8") + "\n;simulators");
const result = (model, input) => models[model].evaluate(input).metrics.map((metric) => metric.value).join(",");

test("renewal scenario responds to intervention, adoption and blockers", () => {
  assert.equal(result("success",{adoption:50,days:20,friction:2,support:0}),"25,40");
  assert.equal(result("success",{adoption:50,days:20,friction:2,support:10}),"5,26");
});
test("data recovery cannot create rows beyond the 120-row import", () => {
  assert.equal(result("data",{valid:117,repaired:7,required:95}),"100,0");
  assert.match(models.data.evaluate({valid:108,repaired:0,required:95}).advice[1],/below/);
});
test("strict automation triage reduces draft volume and increases review demand", () => {
  assert.equal(result("ai",{volume:100,safe:60,confidence:50,minutes:120}),"60,160");
  assert.equal(result("ai",{volume:100,safe:60,confidence:100,minutes:120}),"30,280");
});
test("prototype cost and testable hypotheses remain separate", () => {
  assert.equal(result("product",{budget:3,onboard:2,feedback:2,sessions:1}),"-2,2");
  assert.equal(result("product",{budget:9,onboard:2,feedback:2,sessions:0}),"5,0");
});
