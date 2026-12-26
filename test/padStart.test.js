import assert from "node:assert/strict";
import test from "node:test";

import { padStart } from "../src/padStart.js";

test("pads on the left with the given fill character", () => {
  assert.equal(padStart("7", 3, "0"), "007");
});

test("returns the text unchanged when it is already long enough", () => {
  assert.equal(padStart("abc", 2), "abc");
  assert.equal(padStart("abc", 3), "abc");
});

test("pads with spaces by default", () => {
  assert.equal(padStart("a", 4), "   a");
});

test("repeats and truncates a multi-character fill", () => {
  assert.equal(padStart("x", 5, "ab"), "ababx");
});

test("treats null and undefined as empty strings", () => {
  assert.equal(padStart(null, 3, "0"), "000");
  assert.equal(padStart(undefined, 3, "0"), "000");
});

test("returns the text unchanged when fill is empty or width is not positive", () => {
  assert.equal(padStart("a", 4, ""), "a");
  assert.equal(padStart("a", 0), "a");
  assert.equal(padStart("a", -2), "a");
});
