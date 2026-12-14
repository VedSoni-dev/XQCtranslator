const test = require("node:test");
const assert = require("node:assert");
const { translate } = require("../skills/xqc-translator/scripts/juicer.js");

test("decodes the classic", () => {
  const r = translate("ok chat so like when my guy hits the other guy it like freezes for a sec when you hit you know what i mean");
  const terms = r.matches.map((m) => m.term);
  assert.ok(terms.includes("the player character"));
  assert.ok(terms.includes("enemy entities"));
  assert.ok(terms.some((t) => t.startsWith("hit-stop")));
  assert.ok(r.stats.fillerWords >= 5);
  assert.notStrictEqual(r.stats.juiceLevel, "Clear (no juice)");
});

test("leaves clear prompts alone", () => {
  const r = translate("Add a dark mode toggle to the settings page.");
  assert.strictEqual(r.stats.juiceLevel, "Clear (no juice)");
  assert.strictEqual(r.do[0], "Add a dark theme toggle to the settings page");
});

test("keeps 'like' when it means like", () => {
  const r = translate("I like the menu");
  assert.match(r.do[0], /I like the menu/);
});

test("collapses stutters", () => {
  const r = translate("make it red no no no no blue");
  assert.ok(r.stats.repeats >= 1);
  assert.doesNotMatch(r.do.join(" "), /no no/);
});

test("puts constraints under Don't", () => {
  const r = translate("add a double jump and dont break the menu thing");
  assert.ok(r.dont.length === 1);
});

test("detects a Codex TED Talk", () => {
  const r = translate("make the thing better ".repeat(120));
  assert.strictEqual(r.stats.juiceLevel, "Codex TED Talk 🎤");
});

test("speaks the swarm dialect", () => {
  const r = translate("chat swarm it and make claude the boss WHAT PAUSE swarm a little bit less and use git");
  assert.deepStrictEqual(r.do, [
    "Fan out parallel subagents",
    "The orchestrator (lead agent that plans and delegates)",
    "Halt all running agents (kill switch)",
    "Cap concurrency (limit the number of parallel subagents)",
    "Commit a checkpoint (version control)",
  ]);
});

test("zerg rush counts as a swarm", () => {
  const r = translate("just zerg rush the bugs");
  assert.ok(r.matches.some((m) => m.term === "fan out parallel subagents"));
});

test("works for normal people too (web app)", () => {
  const r = translate("bro it keeps logging me out and the page jumps around when it loads and it looks weird on my phone");
  assert.deepStrictEqual(r.do, [
    "The session expires too early (session / refresh-token lifetime)",
    "Layout shift (CLS) when it loads",
    "A responsive layout bug on small viewports",
  ]);
});

test("works for AI apps", () => {
  const r = translate("so like the ai makes stuff up and it forgets what we said, can you make the ai know about my docs");
  const terms = r.matches.map((m) => m.term);
  assert.ok(terms.some((t) => t.startsWith("hallucinations")));
  assert.ok(terms.some((t) => t.startsWith("context loss")));
  assert.ok(terms.some((t) => t.startsWith("retrieval-augmented generation")));
});

test("works for shipping", () => {
  const r = translate("it works on my machine but not on the server and theres a red x on github, put it online");
  assert.deepStrictEqual(r.do, [
    "An environment mismatch (dev vs prod config): it fails on the server",
    "Failing CI checks",
    "Deploy to production (hosting)",
  ]);
});

test("senior engineer says plan first for risky multi-part work", () => {
  const r = translate("bro it keeps logging me out and the page jumps around when it loads and it looks weird on my phone");
  assert.strictEqual(r.call.plan, true);
  assert.match(r.call.lines[0], /^Plan first/);
});

test("senior engineer says just do it for tiny work", () => {
  const r = translate("add a dark mode toggle to the settings page");
  assert.strictEqual(r.call.plan, false);
  assert.match(r.call.lines.join(" "), /Fast model/);
});

test("senior engineer refuses a pointless swarm", () => {
  const r = translate("swarm it and fix the typo in the footer");
  assert.match(r.call.lines.join(" "), /Subagents: No/);
});
