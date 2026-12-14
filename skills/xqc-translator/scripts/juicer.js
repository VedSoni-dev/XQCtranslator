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
"use strict";
const { TERMS, FILLERS } = require("./dictionary.js");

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
      return kind === "directive" ? `. ${term.trim()}. ` : term;
    });
  }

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
        .replace(/[\s,]+$/g, "")
        .replace(/\s{2,}/g, " ")
        .trim()
    )
    .filter((c) => wordCount(c) >= 2);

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
  return { do: dos, dont: donts, matches, stats };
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

module.exports = { translate, format, glossary };

if (require.main === module) {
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
