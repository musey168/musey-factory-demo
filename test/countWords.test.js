import assert from "node:assert/strict";
import test from "node:test";

import { countWords } from "../src/countWords.js";

test("countWords counts words separated by spaces", () => {
  assert.equal(countWords("hello world"), 2);
});

test("countWords returns 0 for null, undefined, and empty input", () => {
  assert.equal(countWords(null), 0);
  assert.equal(countWords(undefined), 0);
  assert.equal(countWords(""), 0);
});

test("countWords returns 0 for whitespace-only input", () => {
  assert.equal(countWords("   "), 0);
  assert.equal(countWords("\t\n "), 0);
});

test("countWords splits on mixed whitespace", () => {
  assert.equal(countWords("one\ttwo\nthree"), 3);
});

test("countWords ignores repeated and surrounding whitespace", () => {
  assert.equal(countWords("  one   two \t\n three  "), 3);
});
