export function repeatText(text, times, separator = " ") {
  if (!Number.isInteger(times) || times < 0) {
    throw new RangeError("times must be a non-negative integer");
  }

  const value = String(text ?? "");
  return Array(times).fill(value).join(separator);
}
