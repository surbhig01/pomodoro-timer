import { test } from "node:test";
import assert from "node:assert/strict";
import { format, nextMode, remaining } from "../timer.js";

test("format pads minutes and seconds", () => {
  assert.equal(format(1500), "25:00");
  assert.equal(format(65), "01:05");
  assert.equal(format(0.2), "00:01");
  assert.equal(format(-3), "00:00");
});

test("every 4th focus session earns a long break", () => {
  assert.equal(nextMode("focus", 1), "short");
  assert.equal(nextMode("focus", 4), "long");
  assert.equal(nextMode("short", 2), "focus");
});

test("remaining uses the end time, so a busy tab doesn't drift", () => {
  assert.equal(remaining(10_000, 4_000), 6);
  assert.equal(remaining(10_000, 12_000), 0);
});
