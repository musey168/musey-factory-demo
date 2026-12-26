export function greet(name) {
  const clean = String(name ?? "").trim();
  if (!clean) throw new Error("name is required");
  return `Hello, ${clean}!`;
}
