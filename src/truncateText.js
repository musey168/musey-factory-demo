export function truncateText(text, maxLength) {
  const value = text ?? "";
  if (maxLength <= 0) return "";

  const codePoints = Array.from(value);
  if (codePoints.length <= maxLength) return value;

  if (maxLength <= 3) {
    return codePoints.slice(0, maxLength).join("");
  }
  return `${codePoints.slice(0, maxLength - 1).join("")}…`;
}
