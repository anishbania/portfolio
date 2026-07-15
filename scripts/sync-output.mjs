import { cp, mkdir, rm } from "node:fs/promises";
import { basename, resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = resolve(root, "out");
const target = resolve(root, "dist");

if (!target.startsWith(`${root}${sep}`) || basename(target) !== "dist") {
  throw new Error("Refusing to replace an unexpected output directory.");
}

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });
console.log("Static export copied to dist for the existing Cloudflare Pages configuration.");
