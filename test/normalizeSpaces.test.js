import assert from "node:assert/strict";
import test from "node:test";

import { normalizeSpaces } from "../src/normalizeSpaces.js";

test("collapses multiple spaces in a normal sentence", () => {
  assert.equal(
    normalizeSpaces("The  quick    brown fox"),
    "The quick brown fox",
  );
});

test("collapses mixed tabs, newlines and spaces in the middle", () => {
  assert.equal(
    normalizeSpaces("one\ttwo\nthree  four"),
    "one two three four",
  );
});

test("removes leading and trailing whitespace", () => {
  assert.equal(
    normalizeSpaces("  \tleading and trailing\n  "),
    "leading and trailing",
  );
});

test("treats null as an empty string", () => {
  assert.equal(normalizeSpaces(null), "");
});

test("treats undefined as an empty string", () => {
  assert.equal(normalizeSpaces(undefined), "");
});

test("returns an empty string for an empty string", () => {
  assert.equal(normalizeSpaces(""), "");
});

test("returns an empty string for a whitespace-only string", () => {
  assert.equal(normalizeSpaces(" \t\n  "), "");
});

test("leaves text that is already normalized unchanged", () => {
  assert.equal(
    normalizeSpaces("Hello, world!"),
    "Hello, world!",
  );
});
