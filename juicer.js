#!/usr/bin/env node
/*
 * juicer.js — offline, zero-dependency first pass of the xQc Translator.
 *
 *   node juicer.js "ok chat so like make my guy go boing"
 *   echo "..." | node juicer.js
 *   node juicer.js --json "..."
 *   node juicer.js --glossary        # prints the glossary as markdown
 *
 * It only knows the dictionary, so it's a hint for the agent, not a replacement for it.
 */
(function (root) {
"use strict";
const { TERMS, FILLERS } =
  typeof module !== "undefined" && module.exports ? require("./dictionary.js") : root.JuicerDictionary;

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const FILLER_RE = new RegExp(
  "\\b(?:" + [...FILLERS].sort((a, b) => b.length - a.length).map(escape).join("|") + ")\\b,?",
  "gi"
);
const wordCount = (s) => (s.match(/[\w']+/g) || []).length;

function rate(stats) {
  const { wordsIn, fillerWords, vagueHits, repeats } = stats;
  if (wordsIn >= 450) return "Codex TED Talk 🎤"; // ~3 minutes of fast talking
  const juice = (fillerWords + repeats * 2 + vagueHits * 0.5) / Math.max(wordsIn, 1);
  if (fillerWords === 0 && repeats === 0) return "Clear (no juice)";
  if (juice < 0.03) return "Clear (no juice)";
  if (juice < 0.12) return "Mild Juicer";
  if (juice < 0.25) return "Certified Juicer";
  return "Full Juicer";
}

function translate(input) {
  const raw = String(input || "").trim();
  const wordsIn = wordCount(raw);
  const capsYells = (raw.match(/\b[A-Z]{3,}\b/g) || []).length;
  const whatCount = (raw.match(/\bwhat\b[?!]*/gi) || []).filter((w) => /^WHAT/.test(w)).length;

  let t = " " + raw.replace(/\s+/g, " ") + " ";

  // 1. strip filler
  let fillerWords = 0;
  t = t.replace(FILLER_RE, (m) => { fillerWords += wordCount(m); return " "; });
  // "like" as filler (not "i like it"): after punctuation/start, or after so/and/just/was
  t = t.replace(/(^|[,.!?]\s*|\b(?:so|and|just|was|is|it|to)\s+)like\b,?\s*/gi, (m, pre) => { fillerWords++; return pre; });
  t = t.replace(/\b(?:ok(?:ay)?|alright|so)\b[, ]+(?=(?:ok(?:ay)?|alright|so)\b)/gi, () => { fillerWords++; return ""; });

  // standalone yelling that carries no meaning
  t = t.replace(/\bPAUSE\b[?!.]*/g, ". everybody stop. ");
  t = t.replace(/\b(?:WHAT|HUH|BRO|DUDE|YO)\b[?!.]*/g, " ");
  t = t.replace(/\bi want (\w+(?: \w+)?) to\b/gi, "make $1");

  // 2. collapse stutters / repeats ("no no no no", "the the")
  let repeats = 0;
  // "no no no no" is a self-correction: treat it as a clause break
  t = t.replace(/\b(?:no|nah)(?:[\s,]+(?:no|nah)\b)+/gi, () => { repeats++; return ". "; });
  t = t.replace(/\b([\w']+)(?:[\s,]+\1\b)+/gi, (m, w) => { repeats++; return w; });

  // 3. vague words → technical terms
  const matches = [];
  for (const [pattern, term, why, kind] of TERMS) {
    const re = new RegExp(pattern.source, "gi");
    t = t.replace(re, (m) => {
      matches.push({ said: m.trim(), term: term.trim(), why });
      return kind === "directive" ? `. ${term.trim()}. ` : `\u0002${term}\u0003`;
    });
  }

  // a translated term starts its own line; drop the dangling words in front of it
  t = t.replace(/(?:[,\s]+(?:and|but|so|also|plus))?\s+(?:(?:can|could) you|i want (?:it to|you to)|i want|i need|there'?s|theres|there is|it'?s|its|it|is)(?:\s+(?:a|an|the))?\s*\u0002/gi, ". \u0002");
  t = t.replace(/(?:,|^|\s(?:and|but|also|plus))\s*(?:(?:a|an|the)\s+)?\u0002/gi, ". \u0002");
  t = t.replace(/[\u0002\u0003]/g, "");
  t = t.replace(/\b(a|an|the)\s+(a|an|the)\b/gi, "$2").replace(/\s{2,}/g, " ");

  // 4. split into requirements
  const clauses = t
    .split(/[.!?;]+|\b(?:and also|and then|also|plus|oh and|on top of that|but also)\b|\band (?=(?:i|it|dont|don't|do not|never|without|make|when|more|then|add|fix|if)\b)/i)
    .map((c) =>
      c
        .replace(/\s+,/g, ",")
        .replace(/^[\s,]*(?:and|so|but|then|ok(?:ay)?|alright|right|anyway)\b[\s,]*/i, "")
        .replace(/^(?:i want you to|i need you to|can you|could you|i want to|i want it to|please)\s+/i, "")
        .replace(/^(?:i want|i need)\s+/i, "add ")
        .replace(/^(?:no|nah)\b[\s,]*/i, "")
        .replace(/[\s,]+(?:no|nah)$/i, "")
        .replace(/[\s,]+(?:and|but|so|or|then|oh|ah)$/i, "")
        .replace(/[\s,]+$/g, "")
        .replace(/\s{2,}/g, " ")
        .trim()
    )
    .filter((c) => wordCount(c) >= 2 || /^[a-z-]{5,}$/i.test(c));

  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const isDont = (c) => /^(?:don'?t|do not|never|without|make sure (?:it )?(?:doesn'?t|does not))\b/i.test(c) || /\bdon'?t (?:break|touch|change|mess)\b/i.test(c);
  const uniq = (xs) => xs.filter((x, i) => xs.findIndex((y) => y.toLowerCase() === x.toLowerCase()) === i);
  const dos = uniq(clauses.filter((c) => !isDont(c)).map(cap));
  const donts = uniq(clauses.filter(isDont).map(cap));

  const stats = {
    wordsIn,
    wordsOut: wordCount(clauses.join(" ")),
    fillerWords,
    repeats,
    vagueHits: matches.length,
    capsYells,
    whatCount,
    secondsOfYapping: Math.round((wordsIn / 160) * 60),
  };
  stats.juiceLevel = rate(stats);
  const result = { do: dos, dont: donts, matches, stats };
  result.call = advise(raw, result);
  return result;
}

/*
 * The senior engineer's call: how a pro would run this task in Claude Code or Codex.
 * Stern on purpose. Heuristics, not magic: the skill makes the real call with full context.
 */
function advise(raw, r) {
  const all = (raw + " " + r.do.join(" ") + " " + r.dont.join(" ")).toLowerCase();
  const directives = new Set(TERMS.filter((t) => t[3] === "directive").map((t) => t[1].trim().toLowerCase()));
  const n = r.do.filter((d) => !directives.has(d.toLowerCase())).length;
  const terms = r.matches.map((m) => m.term.toLowerCase()).join(" | ");
  const risky = /\b(auth|session|log ?in|password|database|schema|migration|delete|drop|payment|billing|secret|api key|production|deploy|access control|permission)/.test(all);
  const debugging = /\b(error|bug|broken|crash|hang|flicker|tunneling|desync|jitter|root cause|frame-rate drops|environment mismatch|failing ci|blank render|doesn'?t work)/.test(all + " " + terms);
  const swarm = /fan out|fan-out|concurrency/.test(terms);
  const halt = /kill switch/.test(terms);
  const ted = r.stats.wordsIn >= 450;
  const tiny = n <= 1 && r.stats.wordsIn < 25 && !risky && !debugging;

  const lines = [];
  let plan = false;

  if (halt) {
    lines.push("Stop everything first. Nothing else happens until every agent is halted and you've read what each one did.");
  }
  if (ted) {
    lines.push("That was a TED talk, not a prompt. Plan mode. Now.");
    plan = true;
  } else if (risky && n >= 2) {
    lines.push("Plan first. This touches " + (all.match(/\b(auth|session|database|schema|migration|payment|billing|secrets?|production|deploy|access control|permissions?)/) || ["critical code"])[0] + " and " + (n - 1) + " other thing" + (n > 2 ? "s" : "") + ". You don't freestyle that.");
    plan = true;
  } else if (n >= 3) {
    lines.push("Plan first. " + n + " separate changes in one breath. Get a plan, read it, then let it build.");
    plan = true;
  } else if (risky) {
    lines.push("Plan first. Small, but it's " + (all.match(/\b(auth|session|database|schema|migration|payment|billing|secrets?|production|deploy|access control|permissions?)/) || ["risky"])[0] + ". Read the plan before anything runs.");
    plan = true;
  } else if (tiny) {
    lines.push("No plan needed. One small change. Just do it.");
  } else {
    lines.push("No plan needed. Scoped enough to go straight to code.");
  }

  let model;
  if (ted || risky || (debugging && n >= 2) || n >= 4) model = "Strongest model, high reasoning. This needs thinking, not typing.";
  else if (tiny) model = "Fast model, low reasoning. Don't spend your best model on this.";
  else if (debugging) model = "Strong model, high reasoning. Debugging is thinking. Cheap models guess.";
  else model = "Default model, medium reasoning. Nothing here needs more.";
  lines.push("Model: " + model);

  if (swarm && n < 3) lines.push("Subagents: No. There aren't enough independent tasks here to swarm. That's just burning tokens.");
  else if (swarm) lines.push("Subagents: Fine. " + Math.min(n, 5) + " in parallel, one task each, never two on the same file. Then check the pieces fit.");
  else if (n >= 4) lines.push("Subagents: Worth it. Split the independent parts and run them in parallel.");

  if (risky || n >= 2) lines.push("Checkpoint: Commit before it starts. If it goes sideways you roll back, you don't argue with it.");
  if (debugging) lines.push("Verify: Reproduce it first. Then fix it. Then prove it's fixed. \"Should work now\" is not proof.");
  else if (!tiny) lines.push("Verify: Run the tests or try it yourself before you call it done.");
  if (r.stats.fillerWords >= 8 && !ted) lines.push("Next time: Type it, or at least say it once, in order.");

  return { plan, lines };
}

function format(r) {
  const out = [];
  out.push(`🧃 TRANSLATED (juice level: ${r.stats.juiceLevel})`, "");
  out.push("Do:");
  (r.do.length ? r.do : ["(nothing actionable found, ask what they meant)"]).forEach((d) => out.push(`- ${d}`));
  if (r.dont.length) {
    out.push("", "Don't:");
    r.dont.forEach((d) => out.push(`- ${d}`));
  }
  if (r.matches.length) {
    out.push("", "Terms:");
    const seen = new Set();
    for (const m of r.matches) {
      if (seen.has(m.term)) continue;
      seen.add(m.term);
      out.push(`- "${m.said}" → ${m.term}`);
    }
  }
  if (r.call) {
    out.push("", "🧐 SENIOR ENGINEER'S CALL");
    r.call.lines.forEach((l) => out.push(`- ${l}`));
    if (r.call.plan) out.push("", "→ Plan first? [Plan first (recommended)] [Just do it]");
  }
  const s = r.stats;
  out.push(
    "",
    `Yap stats: ${s.wordsIn} words in → ${s.wordsOut} out · ${s.fillerWords} filler · ${s.repeats} stutters · ~${s.secondsOfYapping}s of talking` +
      (s.capsYells ? ` · ${s.capsYells} CAPS YELLS` : "") +
      (s.whatCount ? ` · ${s.whatCount}× WHAT` : "")
  );
  if (r.matches.length) {
    const m = r.matches[0];
    out.push(`📖 Word of the day: ${m.term} — ${m.why}`);
  }
  return out.join("\n");
}

function glossary() {
  const rows = TERMS.map(([re, rawTerm, why]) => {
    const term = rawTerm.trim();
    const example = re.source
      .replace(/\\b/g, "")
      .replace(/\(\?:/g, "(")
      .replace(/\|/g, " / ")
      .replace(/\\/g, "");
    return `| ${term} | ${why} | \`${example.replace(/`/g, "")}\` |`;
  });
  return [
    "# Juicer Glossary",
    "",
    "Generated from `scripts/dictionary.js` by `node scripts/juicer.js --glossary`. Do not edit by hand.",
    "",
    "Vague thing people say → the word to use instead. The third column is the pattern that triggers it.",
    "",
    "| Say this instead | What it means | When they say something like |",
    "| --- | --- | --- |",
    ...rows,
    "",
  ].join("\n");
}

const api = { translate, format, glossary, advise };
if (typeof module !== "undefined" && module.exports) module.exports = api;
else root.Juicer = api;

if (typeof require !== "undefined" && typeof module !== "undefined" && require.main === module) {
  const args = process.argv.slice(2);
  if (args.includes("--glossary")) {
    process.stdout.write(glossary());
    process.exit(0);
  }
  const json = args.includes("--json");
  const text = args.filter((a) => !a.startsWith("--")).join(" ");
  const run = (input) => {
    if (!input.trim()) {
      console.error('Usage: node juicer.js "your unhinged prompt"   (or pipe text in)');
      process.exit(1);
    }
    const r = translate(input);
    console.log(json ? JSON.stringify(r, null, 2) : format(r));
  };
  if (text) run(text);
  else {
    let buf = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (d) => (buf += d));
    process.stdin.on("end", () => run(buf));
  }
}
})(typeof window !== "undefined" ? window : globalThis);
