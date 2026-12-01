import fs from "node:fs";

for (const [k, p] of [
  ["mmparko", "C:/Users/lbxp/dsh-purge-mmparko/lib/core.js"],
  ["mine", "C:/Users/lbxp/dsh-purge-patched/lib/core.js"],
]) {
  const t = fs.readFileSync(p, "utf8");
  const re = /id:\s*\d+,\s*name:\s*"[^"]+",\s*layer:\s*"([^"]+)"/g;
  const tally = {};
  let m;
  while ((m = re.exec(t)) !== null) tally[m[1]] = (tally[m[1]] || 0) + 1;
  console.log(k, JSON.stringify(tally, null, 0));
}
