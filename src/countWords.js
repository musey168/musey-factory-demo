export function countWords(text) {
  if (text == null) return 0;
  const clean = String(text).trim();
  if (!clean) return 0;
  return clean.split(/\s+/).length;
}
