/* xQc Translator site: the live translator, the word crossfade, the accordion, entrances.
   The translation runs on the same engine as the skill's offline CLI (dictionary.js + juicer.js). */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- the live translator ---------- */
  const yap = $("#yap");
  const rowsEl = $("#rows");
  const meta = $("#meta");
  const callLines = $("#call-lines");
  const callChoice = $("#call-choice");
  const callAnswer = $("#call-answer");
  const examples = [
    "bro it keeps logging me out and the page jumps around when it loads and it looks weird on my phone, oh and the ai makes stuff up",
    "ok chat so like when my guy hits the other guy i want the screen to like shake and stuff and it like freezes for a sec when you hit you know what i mean and also more guys come the longer you play",
    "it works on my machine but not on the server and theres a red x on github, put it online",
    "so like the ai forgets what we said and i want it to like know about my docs and let it search the web",
    "chat swarm it, make claude the boss and the workers do the cars and the island, WHAT PAUSE everybody stop, swarm a little bit less and use git",
    "add a dark mode toggle to the settings page",
    "swarm it and fix the typo in the footer",
    "i want it to like remember the result so its faster and do it every night and dont break the other stuff",
  ];
  let exampleIndex = 0;
  let selected = 0;
  let last = null;

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function fit() {
    yap.style.height = "auto";
    yap.style.height = yap.scrollHeight + 2 + "px";
  }

  function render() {
    fit();
    if (!window.Juicer) return;
    const text = yap.value.trim();
    if (!text) {
      rowsEl.innerHTML = "";
      meta.textContent = "Say something. Anything. Badly.";
      callLines.innerHTML = "";
      callChoice.hidden = true;
      return;
    }
    const r = window.Juicer.translate(text);
    last = r;
    const lines = [
      ...r.do.map((t) => ({ t, dont: false })),
      ...r.dont.map((t) => ({ t: t.replace(/^(?:don'?t|do not)\s+/i, ""), dont: true })),
    ];
    if (!lines.length) lines.push({ t: "Nothing actionable yet. Keep talking.", dont: false });
    if (selected >= lines.length) selected = 0;

    rowsEl.innerHTML = lines
      .map((line, i) => {
        const low = line.t.toLowerCase();
        const m = r.matches.find((x) => low.includes(x.term.toLowerCase()));
        const said = m ? `from "${esc(m.said)}"` : "kept as you said it";
        const why = m ? m.why : "No jargon needed here. Just minus the filler.";
        const on = i === selected;
        return `<li role="option" aria-selected="${on}" class="row${on ? " is-on" : ""}${line.dont ? " is-dont" : ""}" data-i="${i}">` +
          `<span class="row-term">${esc(line.t)}</span><span class="row-said">${said}</span><span class="row-why">${esc(why)}</span></li>`;
      })
      .join("");

    const s = r.stats;
    meta.textContent = `Juice level: ${s.juiceLevel} · ${s.wordsIn} words in, ${s.wordsOut} out · ${s.fillerWords} filler` +
      (s.repeats ? ` · ${s.repeats} stutter${s.repeats > 1 ? "s" : ""}` : "") +
      (s.capsYells ? ` · ${s.capsYells} caps yell${s.capsYells > 1 ? "s" : ""}` : "");

    callLines.innerHTML = r.call.lines.map((l) => `<li>${esc(l)}</li>`).join("");
    callChoice.hidden = !r.call.plan;
    callAnswer.textContent = "";
  }

  function select(i) {
    const rows = $$(".row", rowsEl);
    if (!rows.length) return;
    selected = (i + rows.length) % rows.length;
    rows.forEach((row, k) => {
      const on = k === selected;
      row.classList.toggle("is-on", on);
      row.setAttribute("aria-selected", String(on));
    });
  }

  let t;
  yap.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { selected = 0; render(); }, 120);
  });
  yap.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" && e.altKey) { e.preventDefault(); select(selected + 1); }
    if (e.key === "ArrowUp" && e.altKey) { e.preventDefault(); select(selected - 1); }
  });
  rowsEl.addEventListener("mouseover", (e) => {
    const row = e.target.closest(".row");
    if (row) select(Number(row.dataset.i));
  });
  rowsEl.addEventListener("click", (e) => {
    const row = e.target.closest(".row");
    if (row) select(Number(row.dataset.i));
  });

  $("#another").addEventListener("click", () => {
    exampleIndex = (exampleIndex + 1) % examples.length;
    yap.value = examples[exampleIndex];
    selected = 0;
    render();
  });

  $("#copy").addEventListener("click", async (e) => {
    if (!last) return;
    const r = last;
    const text = [
      "Here's what I need (translated):",
      ...r.do.map((d) => `- ${d}`),
      ...(r.dont.length ? ["", "Constraints:", ...r.dont.map((d) => `- ${d}`)] : []),
      "",
      "How to run it:",
      ...r.call.lines.map((l) => `- ${l}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      e.target.textContent = "Copied";
    } catch {
      e.target.textContent = "Copy failed";
    }
    setTimeout(() => (e.target.textContent = "Copy as a prompt"), 1600);
  });

  callChoice.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-choice]");
    if (!b) return;
    callAnswer.textContent =
      b.dataset.choice === "plan"
        ? "Good. In Claude Code this switches to plan mode: the agent writes the plan, you read it, then it builds. In Codex it writes the plan and waits for your go."
        : "Your call. Straight to code. Commit first, and don't come crying when it rewrites the auth.";
  });

  /* dictation, where the browser supports it */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mic = $("#mic");
  if (SR) {
    mic.hidden = false;
    let rec = null;
    mic.addEventListener("click", () => {
      if (rec) { rec.stop(); return; }
      rec = new SR();
      rec.lang = "en-US";
      rec.continuous = true;
      rec.interimResults = true;
      const base = "";
      yap.value = "";
      rec.onresult = (ev) => {
        let s = base;
        for (const res of ev.results) s += res[0].transcript + " ";
        yap.value = s.trim();
        render();
      };
      rec.onend = () => { rec = null; mic.setAttribute("aria-pressed", "false"); mic.textContent = "Dictate"; };
      rec.onerror = () => rec && rec.stop();
      rec.start();
      mic.setAttribute("aria-pressed", "true");
      mic.textContent = "Stop";
    });
  }

  render();
  window.addEventListener("resize", fit);

  /* ---------- signature move: the giant words crossfade ---------- */
  const pairs = [
    ["yap", "spec"],
    ["laggy", "FPS"],
    ["swarm", "fan-out"],
    ["boing", "squash"],
    ["forgets", "context"],
    ["thingy", "widget"],
  ];
  const said = $("[data-said]");
  const heard = $("[data-heard]");
  let p = 0;
  let timer = null;
  function next() {
    p = (p + 1) % pairs.length;
    [said, heard].forEach((el) => el.classList.add("is-out"));
    setTimeout(() => {
      said.textContent = pairs[p][0];
      heard.textContent = pairs[p][1];
      said.style.setProperty("--n", Math.max(3, pairs[p][0].length));
      heard.style.setProperty("--n", Math.max(3, pairs[p][1].length));
      [said, heard].forEach((el) => el.classList.remove("is-out"));
    }, 1600);
  }
  function start() { if (!reduce && !timer) timer = setInterval(next, 5600 + 1600); }
  function stop() { clearInterval(timer); timer = null; }
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  start();

  /* ---------- accordion ---------- */
  const panels = $$(".panel");
  panels.forEach((panel) => {
    $(".panel-tab", panel).addEventListener("click", () => {
      panels.forEach((x) => {
        const open = x === panel;
        x.classList.toggle("is-open", open);
        $(".panel-tab", x).setAttribute("aria-expanded", String(open));
      });
    });
  });

  /* ---------- entrances: the parts of each section, staggered ---------- */
  $$(".dict-rows, .rows, .call-lines, .hero-row").forEach((el) => el.classList.add("stagger"));
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          if (el.classList.contains("stagger")) {
            [...el.children].forEach((c, i) => (c.style.transitionDelay = `${Math.min(i, 10) * 70}ms`));
          }
          el.classList.add("is-in");
          io.unobserve(el);
        });
      }, { threshold: 0.12 })
    : null;
  const targets = $$(".reveal, .stagger");
  targets.forEach((el, i) => {
    if (el.classList.contains("reveal") && el.closest(".hero")) el.style.transitionDelay = `${i * 90}ms`;
    if (io && !reduce) io.observe(el);
    else el.classList.add("is-in");
  });
})();
