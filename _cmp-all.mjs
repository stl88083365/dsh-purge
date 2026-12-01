import fs from "node:fs";
import path from "node:path";

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".git") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(js|mjs|cjs)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

for (const [label, root] of [
  ["mmparko", "C:/Users/lbxp/dsh-purge-mmparko"],
  ["mine", "C:/Users/lbxp/dsh-purge-patched"],
]) {
  const files = walk(root);
  const byFile = [];
  const ids = new Map();
  for (const f of files) {
    let text = "";
    try { text = fs.readFileSync(f, "utf8"); } catch { continue; }
    const re = /id:\s*(\d+),\s*name:\s*"([^"]+)"/g;
    let m; let n = 0;
    while ((m = re.exec(text)) !== null) { n++; ids.set(Number(m[1]), m[2]); }
    if (n) byFile.push([f.replace(root + "/", "").replace(/\\/g, "/"), n]);
  }
  console.log(`\n## ${label}: total defs=${[...ids.keys()].length} maxId=${Math.max(...ids.keys())}`);
  for (const [f, n] of byFile.sort((a, b) => b[1] - a[1])) console.log(`  ${f}: ${n}`);
}
