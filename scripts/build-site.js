// Assembles the GitHub Pages site into _site/: the page plus the same engine the skill uses.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const out = path.join(root, "_site");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(root, "site"), out, { recursive: true, filter: (src) => !src.includes(".taste-skill") });
for (const f of ["dictionary.js", "juicer.js"]) fs.copyFileSync(path.join(root, "skills/xqc-translator/scripts", f), path.join(out, f));
fs.writeFileSync(path.join(out, ".nojekyll"), "");
console.log("built _site/");
