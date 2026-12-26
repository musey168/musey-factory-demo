import assert from "node:assert/strict";
import test from "node:test";

import { greet } from "../src/greet.js";

test("greet returns a trimmed greeting", () => {
  assert.equal(greet("  Musey  "), "Hello, Musey!");
});

test("greet rejects blank input", () => {
  assert.throws(() => greet("   "), /name is required/);
});
