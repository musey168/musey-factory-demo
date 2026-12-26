import assert from "node:assert/strict";
import test from "node:test";

import { truncateText } from "../src/truncateText.js";

test("returns the original text when it fits within maxLength", () => {
  assert.equal(truncateText("hello", 10), "hello");
  assert.equal(truncateText("hello", 5), "hello");
  assert.equal(truncateText("", 5), "");
});

test("treats null and undefined as empty strings", () => {
  assert.equal(truncateText(null, 5), "");
  assert.equal(truncateText(undefined, 5), "");
  assert.equal(truncateText(null, 0), "");
  assert.equal(truncateText(undefined, 2), "");
});

test("returns an empty string when maxLength is zero or negative", () => {
  assert.equal(truncateText("hello", 0), "");
  assert.equal(truncateText("hello", -1), "");
  assert.equal(truncateText("hello", -10), "");
});

test("truncates with an ellipsis when maxLength is greater than 3", () => {
  assert.equal(truncateText("abcdef", 4), "abc…");
  assert.equal(truncateText("abcdef", 5), "abcd…");
  assert.equal([...truncateText("abcdef", 4)].length, 4);
  assert.equal([...truncateText("abcdef", 5)].length, 5);
});

test("keeps the first maxLength code points without an ellipsis for maxLength 1, 2 and 3", () => {
  assert.equal(truncateText("abcdef", 1), "a");
  assert.equal(truncateText("abcdef", 2), "ab");
  assert.equal(truncateText("abcdef", 3), "abc");
});

test("counts code points so emoji are never split", () => {
  assert.equal(truncateText("😀😁😂😃😄", 3), "😀😁😂");
  assert.equal(truncateText("😀😁😂😃😄", 4), "😀😁😂…");
  assert.equal([...truncateText("😀😁😂😃😄", 4)].length, 4);
  assert.equal(truncateText("😀😁😂😃😄", 10), "😀😁😂😃😄");
});

test("counts code points so Chinese characters are not split", () => {
  assert.equal(truncateText("你好世界和平", 2), "你好");
  assert.equal(truncateText("你好世界和平", 4), "你好世…");
  assert.equal(truncateText("你好世界和平", 6), "你好世界和平");
});
