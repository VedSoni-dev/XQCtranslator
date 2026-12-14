// Builds the site and publishes _site/ to the gh-pages branch (GitHub Pages serves that branch).
const { execSync } = require("child_process");
const path = require("path");
const root = path.join(__dirname, "..");
const site = path.join(root, "_site");
const run = (cmd, cwd = site) => execSync(cmd, { cwd, stdio: "inherit" });
const remote = execSync("git remote get-url origin", { cwd: root }).toString().trim();
run("node scripts/build-site.js", root);
run("git init -q -b gh-pages");
run("git add -A");
run('git commit -q -m "Deploy site"');
run(`git push -q -f ${remote} gh-pages`);
console.log("deployed to gh-pages");
