import fs from "node:fs";

const paths = {
  mmparko: "C:/Users/lbxp/dsh-purge-mmparko/lib/core.js",
  mine: "C:/Users/lbxp/dsh-purge-patched/lib/core.js",
};

const count = (t, re) => {
  const m = t.match(new RegExp(re, "g"));
  return m ? m.length : 0;
};

for (const [k, p] of Object.entries(paths)) {
  const t = fs.readFileSync(p, "utf8");
  console.log(
    k,
    "bytes=" + t.length,
    "id=" + count(t, "\\bid:\\s*\\d+"),
    "nameD=" + count(t, '\\bname:\\s*"'),
    "nameS=" + count(t, "\\bname:\\s*'"),
    "replacements=" + count(t, "\\breplacements:"),
    "markers=" + count(t, "\\bmarkers:"),
    "pattern=" + count(t, "\\bpattern:"),
    "replace=" + count(t, "\\breplace:"),
  );
}

// print first patch object of each for format check
for (const [k, p] of Object.entries(paths)) {
  const t = fs.readFileSync(p, "utf8");
  const idx = t.indexOf("id: 1,");
  console.log("\n=== " + k + " first def ===");
  console.log(t.slice(Math.max(0, idx - 120), idx + 700));
}
