export function normalizeSpaces(text) {
  return String(text ?? "").trim().replace(/\s+/g, " ");
}
