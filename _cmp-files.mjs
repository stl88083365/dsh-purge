import fs from "node:fs";
import path from "node:path";

function walk(root, base = root, acc = []) {
  for (const e of fs.readdirSync(root, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules") continue;
    const p = path.join(root, e.name);
    if (e.isDirectory()) walk(p, base, acc);
    else acc.push(path.relative(base, p).replace(/\\/g, "/"));
  }
  return acc;
}

const a = new Set(walk("C:/Users/lbxp/dsh-purge-mmparko"));
const b = new Set(walk("C:/Users/lbxp/dsh-purge-patched"));

const onlyA = [...a].filter((f) => !b.has(f)).sort();
const onlyB = [...b].filter((f) => !a.has(f)).sort();

console.log("mmparko files", a.size, "| mine files", b.size);
console.log("\n--- only theirs (count " + onlyA.length + ") ---");
console.log(onlyA.join("\n"));
console.log("\n--- only mine (count " + onlyB.length + ") ---");
console.log(onlyB.join("\n"));
