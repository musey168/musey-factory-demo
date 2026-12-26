import assert from "node:assert/strict";
import test from "node:test";

import { repeatText } from "../src/repeatText.js";

test("repeats text with the default space separator", () => {
  assert.equal(repeatText("a", 3), "a a a");
});

test("returns the text unchanged when times is 1", () => {
  assert.equal(repeatText("a", 1), "a");
});

test("returns an empty string when times is 0", () => {
  assert.equal(repeatText("a", 0), "");
});

test("accepts a custom separator", () => {
  assert.equal(repeatText("a", 2, "-"), "a-a");
});

test("throws a RangeError for negative times", () => {
  assert.throws(() => repeatText("a", -1), RangeError);
});

test("throws a RangeError for non-integer times", () => {
  assert.throws(() => repeatText("a", 1.5), RangeError);
  assert.throws(() => repeatText("a", NaN), RangeError);
  assert.throws(() => repeatText("a", Infinity), RangeError);
});

test("throws a RangeError when the result would exceed 10000 characters", () => {
  assert.throws(() => repeatText("a", 5001, "-"), RangeError);
  assert.throws(() => repeatText("a", 1_000_000_000), RangeError);
});

test("allows a result of exactly 10000 characters", () => {
  assert.equal(repeatText("a", 10000, "").length, 10000);
});
