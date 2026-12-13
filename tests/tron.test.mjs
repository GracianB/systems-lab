import test from "node:test";
import assert from "node:assert/strict";
import {scenarios} from "../tron/scenarios.js";

test("the five TRON choices have translated, distinct and reproducible consequences", () => {
  assert.deepEqual(Object.keys(scenarios),["success","data","pricing","ai","automation"]);
  for (const [id, scenario] of Object.entries(scenarios)) {
    assert.equal(scenario.choices.length,2,id);
    for (const field of [scenario.name,scenario.brief,scenario.proof,scenario.question,...scenario.choices,...scenario.metrics]) {
      assert.equal(field.length,3,id);
      assert.ok(field.every(Boolean),id);
    }
    const before=scenario.evaluate(0), after=scenario.evaluate(1);
    assert.ok([...before,...after].every(Number.isFinite),id);
    assert.notDeepEqual(before,after,id);
  }
  assert.deepEqual(scenarios.pricing.evaluate(0),[4000,1520]);
  assert.deepEqual(scenarios.pricing.evaluate(1),[4500,1400]);
  assert.deepEqual(scenarios.data.evaluate(1),[97.5,3]);
  assert.deepEqual(scenarios.automation.evaluate(1),[20,140]);
});
