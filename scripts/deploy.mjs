import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const commit = execFileSync("git", ["-C", root, "rev-parse", "HEAD"], {
  encoding: "utf8",
}).trim();

const outDir = resolve(root, ".factory");
mkdirSync(outDir, { recursive: true });
writeFileSync(
  resolve(outDir, "deploy-marker.json"),
  `${JSON.stringify(
    {
      deployedAt: new Date().toISOString(),
      commit,
      target: "demo-local",
    },
    null,
    2,
  )}\n`,
);

console.log(`Demo deploy complete for ${commit}`);
