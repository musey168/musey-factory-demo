const MAX_RESULT_LENGTH = 10000;

export function repeatText(text, times, separator = " ") {
  if (!Number.isInteger(times) || times < 0) {
    throw new RangeError("times must be a non-negative integer");
  }

  const value = String(text ?? "");
  const sep = String(separator);
  const length = value.length * times + sep.length * Math.max(times - 1, 0);
  if (length > MAX_RESULT_LENGTH) {
    throw new RangeError(`result must not exceed ${MAX_RESULT_LENGTH} characters`);
  }
  if (length === 0) {
    return "";
  }

  return Array(times).fill(value).join(sep);
}
