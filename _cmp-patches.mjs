import fs from "node:fs";

const files = {
  mmparko: "C:/Users/lbxp/dsh-purge-mmparko/lib/core.js",
  mine: "C:/Users/lbxp/dsh-purge-patched/lib/core.js",
};

function collect(path) {
  const text = fs.readFileSync(path, "utf8");
  const out = [];
  const re = /id:\s*(\d+),\s*name:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(text)) !== null) out.push({ id: Number(m[1]), name: m[2] });
  return { text, out };
}

const a = collect(files.mmparko);
const b = collect(files.mine);

const idsA = new Map(a.out.map((p) => [p.id, p.name]));
const idsB = new Map(b.out.map((p) => [p.id, p.name]));

console.log("mmparko file bytes:", a.text.length, "patch defs:", a.out.length, "max id:", Math.max(...a.out.map((p) => p.id)));
console.log("mine    file bytes:", b.text.length, "patch defs:", b.out.length, "max id:", Math.max(...b.out.map((p) => p.id)));

const onlyA = a.out.filter((p) => !idsB.has(p.id));
const onlyB = b.out.filter((p) => !idsA.has(p.id));
console.log("\n--- only in mmparko (" + onlyA.length + ") ---");
for (const p of onlyA) console.log(`#${p.id} ${p.name}${idsB.has(p.id) ? " (same id diff name: " + idsB.get(p.id) + ")" : ""}`);
console.log("\n--- only in mine (" + onlyB.length + ") ---");
for (const p of onlyB) console.log(`#${p.id} ${p.name}`);

const renamed = a.out.filter((p) => idsB.has(p.id) && idsB.get(p.id) !== p.name);
console.log("\n--- same id, different name (" + renamed.length + ") ---");
for (const p of renamed) console.log(`#${p.id} theirs=${p.name} | mine=${idsB.get(p.id)}`);
