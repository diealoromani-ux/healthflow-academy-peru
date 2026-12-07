import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { solveContribution } from "./finance.ts";
import { solveQueue } from "./queue.ts";
import { answerTutor } from "./tutor.ts";

describe("solveQueue", () => {
  it("matches the M/M/1 waiting-time formula", () => {
    const result = solveQueue(2, 5, 1);
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.ok(Math.abs(result.utilization - 0.4) < 1e-9);
    assert.ok(Math.abs(result.probabilityOfWaiting - 0.4) < 1e-9);
    const expectedWait = 2 / (5 * (5 - 2));
    assert.ok(Math.abs(result.waitInQueueHours - expectedWait) < 1e-9);
  });

  it("rejects a saturated roster", () => {
    const result = solveQueue(9, 3, 3);
    assert.equal(result.ok, false);
  });

  it("accepts the published default sample", () => {
    const result = solveQueue(7.5, 3, 4);
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.ok(Math.abs(result.utilization - 0.625) < 1e-9);
  });
});

describe("solveContribution", () => {
  it("computes the day-surgery sample", () => {
    const result = solveContribution(2400, 1450, 48000);
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.contribution, 950);
    assert.ok(Math.abs(result.breakEvenVolume! - 48000 / 950) < 1e-9);
  });
});

describe("answerTutor", () => {
  it("stays on the local script", () => {
    const answer = answerTutor("Do you call an API key for this?");
    assert.match(answer, /does not call a model provider/i);
  });
});
