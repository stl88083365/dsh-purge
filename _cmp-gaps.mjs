import fs from "node:fs";

const paths = {
  mmparko: "C:/Users/lbxp/dsh-purge-mmparko/lib/core.js",
  mine: "C:/Users/lbxp/dsh-purge-patched/lib/core.js",
};

for (const [k, p] of Object.entries(paths)) {
  const t = fs.readFileSync(p, "utf8");
  const ids = [...t.matchAll(/id:\s*(\d+),\s*name:\s*"([^"]+)"/g)].map((m) => Number(m[1]));
  const max = Math.max(...ids);
  const set = new Set(ids);
  const gaps = [];
  for (let i = 1; i <= max; i++) if (!set.has(i)) gaps.push(i);
  console.log(`${k}: count=${ids.length} max=${max} gaps=[${gaps.join(",")}] dupes=${ids.length - set.size}`);
}

console.log("\nscreenshots.json:");
console.log(fs.readFileSync("C:/Users/lbxp/dsh-purge-mmparko/screenshots.json", "utf8").slice(0, 400));
