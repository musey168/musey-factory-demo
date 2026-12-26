export function padStart(text, width, fill = " ") {
  return String(text ?? "").padStart(width, fill);
}
