import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { isDemoMode } from "./demo.ts";

describe("isDemoMode", () => {
  const original = process.env.NEXT_PUBLIC_DEMO_MODE;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.NEXT_PUBLIC_DEMO_MODE;
    } else {
      process.env.NEXT_PUBLIC_DEMO_MODE = original;
    }
  });

  it("stays on when the flag is unset", () => {
    delete process.env.NEXT_PUBLIC_DEMO_MODE;
    assert.equal(isDemoMode(), true);
  });

  it("stays on for the string true", () => {
    process.env.NEXT_PUBLIC_DEMO_MODE = "true";
    assert.equal(isDemoMode(), true);
  });

  it("closes only for the exact string false", () => {
    process.env.NEXT_PUBLIC_DEMO_MODE = "false";
    assert.equal(isDemoMode(), false);
  });
});
