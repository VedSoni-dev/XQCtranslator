<div align="center">

# 🧃 xQc Translator

### Mumbo jumbo in. Proper AI terminology out.

*"bro it keeps logging me out and the page jumps around when it loads"*
↓
*"Session expires too early (refresh-token lifetime). Fix layout shift (CLS) on load."*

**A skill for Claude Code and Codex. You say it however it comes out, typed or dictated. Your agent hears it in the words an engineer would use, so it knows exactly what to do. Then it does it.**

🌐 **[Try it in your browser](https://vedsoni-dev.github.io/XQCtranslator/)**

![license](https://img.shields.io/badge/license-MIT-green) ![deps](https://img.shields.io/badge/dependencies-0-blue) ![juice](https://img.shields.io/badge/juice-100%25-orange) ![works with](https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex-purple)

</div>

---

## 🤔 What it does

You know what you want. You just don't know what it's called. So you talk to your coding agent the way you actually talk, typed or through dictation (Wispr Flow, SuperWhisper, macOS dictation, whatever):

```
so basically my app thing it keeps logging me out like every five minutes and the page
jumps around when it loads and on my phone it looks weird, oh and make the AI not make
stuff up, it should like know about our docs
```

Before writing a single line of code, the agent replies:

```
🧃 TRANSLATED (juice level: Mild Juicer)

Goal: Fix three UX bugs and ground the assistant's answers in the docs.

Do:
- Session expiry: extend the session or refresh the token silently (currently ~5 min)
- Layout shift on load: reserve space for images and fonts (CLS)
- Responsive layout bug at phone widths
- Retrieval-augmented generation (RAG) over /docs, answers cite their sources

Assumed: "the AI" = the chat assistant in src/assistant/, "our docs" = /docs markdown.

🧐 SENIOR ENGINEER'S CALL
- Plan first. This touches auth and the AI pipeline. You don't freestyle that.
- Model: strongest model, high reasoning. This needs thinking, not typing.
- Checkpoint: commit before it starts.
- Verify: reproduce the logout first. Then prove it's fixed.

→ Plan first (recommended) / Just do it
```

…then it builds that, and ends with:

```
📖 Word of the day: CLS (cumulative layout shift) — how much the page jumps while loading.
```

So you get what you meant **and** you slowly learn the words.

### 🧐 Then the senior engineer weighs in

Translating the words is half of it. The other half is knowing **how** to run the job, and that's what separates a pro from someone yelling at Codex. So right under the translation, the skill makes the call a professional AI engineer would make, sternly:

- **Plan first, or just do it.** Three changes touching auth? Plan mode. A typo? Don't you dare plan a typo.
- **Which model and how much reasoning.** Strongest model and high reasoning for architecture, security and mystery bugs. Fast model for a margin tweak. Tells you the `/model` command.
- **Subagents or not.** Yes for truly independent parts, capped. *No* when you asked to swarm a one-file job.
- **Checkpoint.** Commit before it starts.
- **Verify.** Reproduce, fix, prove. "Should work now" is not proof.

And it doesn't just lecture: when a plan is the right call, you get the choice, **Plan first (recommended)** or **Just do it**, and in Claude Code it switches into plan mode when you pick it.

### It works on anything

| You say | Your agent hears |
| --- | --- |
| "it keeps logging me out" | session expiry (refresh-token lifetime) |
| "the page jumps around when it loads" | layout shift (CLS) |
| "remember the result so it's faster" | caching |
| "do it every night" | a scheduled job (cron) |
| "it just spins forever" | the request hangs (missing timeout) |
| "only admins can see it" | role-based access control |
| "it works on my machine but not on the server" | environment mismatch (dev vs prod config) |
| "the AI makes stuff up" | hallucinations (ground answers in sources) |
| "the AI forgets what we said" | context window / conversation memory |
| "make the AI know about my docs" | retrieval-augmented generation (RAG) |
| "let it search the web" | tool use / function calling |
| "it freezes for a sec when you hit" | hit-stop |
| "swarm it" | parallel subagent fan-out |

Web, backend, data, AI apps, games, scripts. The built-in glossary covers the common ones; for everything else your agent already knows the terminology. You just never had to know it.

### The game dev one (where it started)

```
ok chat so like when my guy hits the other guy i want the screen to like shake and stuff
and it like freezes for a sec when you hit you know what i mean and also more guys come
the longer you play WHAT no no no no and the game is so laggy bro and dont break the menu thing
```

becomes:

```
🧃 TRANSLATED (juice level: Full Juicer)

Goal: Add hit feedback and scaling enemy waves, and fix performance.

Do:
- On player→enemy hit: screen shake (short, decaying camera trauma)
- On hit: hit-stop, freeze gameplay ~60–80ms
- Escalating spawn rate: enemy count increases over time (wave system)
- Investigate frame-rate drops in the game loop

Don't:
- Change the main menu / title screen

Assumed: "my guy" = Player in src/player.js, "other guy" = Enemy.
```


### Features

- 🌍 **Works for everyone, on any project.** You don't need to know a single term. That's the point.
- 🧐 **A stern senior engineer built in.** Tells you when to plan, which model and reasoning level to use, and when swarming is just burning money. Then offers plan mode.
- 🎙️ **Built for dictation.** Handles run-ons, no punctuation, stutters (`no no no no`), mid-sentence mind changes (last one wins), and random `WHAT`.
- 🐝 **Speaks the swarm dialect.** "Swarm it", "zerg it", "PAUSE", "board meeting", "make Astra the boss": translated *and* acted on. [See below](#-the-swarm-dialect).
- 🧠 **Resolves "the thing" from your actual code.** "The guy" becomes `Player.ts`, not a guess.
- 🗂️ **Never drops a requirement** just because you said it badly. Never invents one either: guesses go under **Assumed**.
- 🧃 **Juice level rating:** `Clear` → `Mild Juicer` → `Certified Juicer` → `Full Juicer` → `Codex TED Talk 🎤`
- 📖 **Word of the day** so you level up your prompting vocabulary.
- 🤫 **Leaves clear prompts alone.** If you already said it right, it just does the task.
- 🔌 **Offline CLI** (`juicer`) with 110+ built-in translations, zero dependencies.

## 📺 Where it came from: you might have seen this clip

> **"XQC JUST REALIZED HE NEEDS TO BUILD A TRANSLATOR FOR HIMSELF 😭"**
> 🎥 [Watch the clip on X](https://x.com/vishalvinjapuri/status/2132267315928674490/video/1) · via [@vishalvinjapuri](https://x.com/vishalvinjapuri)

The context, as [@wirelyss summed it up](https://x.com/wirelyss/status/2132268710236766616):

> xQc is a natural & a genius prompter
> \> gets told to ask AI for terminology so he can describe what he wants better
> \> decides to build a translator
> \> when he speaks it translates it for him with better terminology for AI

Also from the same stream: he spent **three and a half minutes yelling a single prompt at Codex.** This skill has a juice level for exactly that. It's called `Codex TED Talk 🎤`.

He was right, and not just for him. Everyone who talks to an AI hits the same wall: you know what you want, not what it's called. So here's the translator he described. Open source, for everyone. 🫡

---

---

## ⚡ Install

### Claude Code (plugin, easiest)

Inside Claude Code:

```
/plugin marketplace add VedSoni-dev/XQCtranslator
/plugin install xqc-translator@xqc-translator
```

### Claude Code + Codex (copy the skill)

```bash
git clone https://github.com/VedSoni-dev/XQCtranslator.git
cd XQCtranslator
./install.sh        # macOS / Linux / Git Bash
```

```powershell
.\install.ps1       # Windows PowerShell
```

This copies `skills/xqc-translator` into:

| Agent | Location |
| --- | --- |
| Claude Code | `~/.claude/skills/xqc-translator` |
| Codex | `~/.codex/skills/xqc-translator` |

Restart the agent. That's it.

> **Per-project instead?** Copy the folder into `.claude/skills/` (Claude Code) or `.codex/skills/` (Codex) inside your repo and commit it, so your whole team gets translated.

---

## 🎤 Usage

Just yap. It triggers on its own when your prompt looks dictated or rambly.

Force it any time:

- Claude Code: `/xqc-translator <your ramble>`
- Codex: `$xqc-translator <your ramble>` or say "juicer mode"
- Either: start with "translate this:"

### Offline CLI

No API, no model, just the dictionary. Good for a quick check or for piping your dictation through before pasting.

```bash
node skills/xqc-translator/scripts/juicer.js "make the guy go boing when he bonks the other guy"
echo "the game is so laggy bro" | node skills/xqc-translator/scripts/juicer.js
node skills/xqc-translator/scripts/juicer.js --json "..."     # machine-readable
```

Or install it globally: `npm i -g .` and then just `juicer "..."`.

Example output:

```
🧃 TRANSLATED (juice level: Full Juicer)

Do:
- When the player character hits enemy entities make the screen shake (camera trauma) and hit-stop (freeze frames on impact)
- An escalating spawn rate (wave system) the longer you play
- The game has frame-rate drops / frame pacing issues

Don't:
- Dont break the menu thing

Yap stats: 62 words in → 45 out · 13 filler · 1 stutters · ~23s of talking · 1 CAPS YELLS · 1× WHAT
📖 Word of the day: screen shake (camera trauma) — Short random camera offset that decays over time.
```

The CLI is dumb on purpose (it only knows the glossary). The skill uses your actual agent, which is way smarter, so that's where the real translation happens.

---

## 🐝 The Swarm Dialect

Straight from the vibe-coding streams. In one week of building a Roblox game with Claude Code (and then Codex), a whole vocabulary for running AI agents showed up. The skill doesn't just translate these, it **acts on them**: say "swarm it" and your agent actually fans the work out to parallel subagents.

| On stream | Proper AI term | What the skill makes the agent do |
| --- | --- | --- |
| "swarm it" / "swarming" / "zerg it" | **parallel subagent fan-out** | Splits the work into independent tasks, one subagent each (default cap ~5) |
| "sub-agents out the wazoo" | **high-concurrency fan-out** | Same, more agents, and says the token cost first |
| "MEGA SWARM" / "swarm everything" | **unbounded concurrency** | Warns you. Then does it anyway. You asked. |
| "let's swarm a little bit less" | **concurrency cap / throttling** | Lowers the number of parallel agents |
| "PAUSE" (screamed) | **kill switch** | Stops every running agent first, then reports |
| "my workers" / "AI employees" | **worker subagents** (orchestrator-worker pattern) | — |
| "make Astra the boss" | **orchestrator / lead agent** | That model plans and delegates, the rest execute |
| "fire Claude" | **model swap** | Warns that the new model has to re-read everything, writes a handoff note |
| "board meeting" | **status sync** | One done / doing / blocked line per agent |
| "get everybody back to work" | **re-dispatch idle agents** | Restarts stalled tasks |
| "the workers took a break" | **off-task drift** | Checks what they actually did, tightens the prompts |
| "let it cook" | **autonomous execution** | Works the whole spec without stopping to ask |
| "I overcooked it" | **descoping / rollback** | Reverts the over-scoped change |
| "discovers git" / "use git" | **checkpoint commits** | Commits before big changes |
| "my job is to write slop prompt" | **underspecified prompt** | …which is why this skill exists |
| "rageprompting" | **unstructured all-caps prompting** | Ignores the caps, keeps the details |
| "multi-PC my PC" | **distributed agent execution** | Explains what that would actually need |
| "orchestra conductor" | **multi-agent orchestration** | That's literally the job. Respect. |
| "code words" | **shared conventions in CLAUDE.md / AGENTS.md** | Offers to write your slang into the project so every agent knows it |

### 📜 Lore (why the safety rails exist)

- 50 subagents running at once, one of them assigned to give **75 guards arms**. Screamed PAUSE. PC crashed. A minute later: "swarm everything." ([AGI Hunt](https://agihunt.info/en/p/1a26bceea0ad380e59b862f231f))
- The AI workers "took a break" to go playtest the day/night cycle and the weapons. ([Dexerto](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/))
- Had Claude install Codex, then had to get Claude to explain to the new agents what "swarm" means, because they didn't know the code words yet. ([X](https://x.com/dummerspast39/status/2131718074302640347)) ← *this skill is that explanation, permanently.*
- "I'm overspending on useless prompts but I CANT STOP" ([Virtual Uncle](https://virtualuncle.com/xqc-vibe-coding-roblox-claude/))
- 15-minute highlight reel of the whole saga: [@alexmichael on X](https://x.com/alexmichael/status/2131886301737574643)

So the skill ships with rails: only fan out tasks that are really independent, never let two agents edit the same file, check that the pieces fit together afterwards. **A swarm that crashes the PC is not faster.**

> Agent counts and dollar amounts above come from fan clips and stream recaps, not official numbers.

---

## 📖 The Juicer Dictionary (sample)

| You say | Say this instead |
| --- | --- |
| "it freezes for a sec when you hit" | **hit-stop** |
| "you can still jump after the ledge" | **coyote time** |
| "jump higher if you hold it" | **variable jump height** |
| "the box where he gets hit" | **hitbox / hurtbox** |
| "boing / bouncy / squishy" | **squash-and-stretch** |
| "the guys chase you" | **seek steering / pathfinding** |
| "falls through the floor" | **tunneling** (use continuous collision) |
| "it's laggy / choppy" | **frame-rate drops / frame pacing** |
| "make it smooth" | **delta time + lerp** |
| "make it remember my stuff" | **persistent state / save system** |
| "don't break the other stuff" | **no regressions** |
| "clean it up" | **refactor** |
| "make it go brrr" | **optimize the hot path** |
| "the thingy" | **name it.** things with names can be fixed |

Full list: [`skills/xqc-translator/references/glossary.md`](skills/xqc-translator/references/glossary.md)

---

## 🤝 Contributing

PRs welcome, especially new dictionary entries. Every new streamer-ism makes the world a better place.

1. Add an entry to [`skills/xqc-translator/scripts/dictionary.js`](skills/xqc-translator/scripts/dictionary.js):
   ```js
   [/\bthe (?:shiny|glowy) floor\b/, "a reflective material (screen-space reflections)", "Floor that mirrors the scene."],
   ```
2. Regenerate the glossary: `npm run glossary`
3. Run the tests: `npm test`
4. Open a PR with the funniest example sentence you can come up with.

### Repo layout

```
.claude-plugin/              Claude Code plugin + marketplace manifest
skills/xqc-translator/
  SKILL.md                   the skill (works in Claude Code and Codex)
  references/glossary.md     generated slang → term glossary
  scripts/dictionary.js      the Juicer Dictionary™
  scripts/juicer.js          offline CLI
site/                        the GitHub Pages site (live demo runs the same engine)
scripts/build-site.js        assembles the site into _site/
scripts/deploy-site.js       `npm run deploy`: publishes _site/ to the gh-pages branch
test/                        node:test suite (zero deps)
install.sh / install.ps1     copy the skill into Claude Code + Codex
```

---

## 🧃 Related juicer projects

Other people built xQc skills too, go look:

- [xqcify](https://github.com/9a9a9a9a9a/xqcify): the opposite direction, turns a normal prompt *into* xQc
- [XqC-skill](https://github.com/ShivamChavan01/XqC-skill): xQc-style agent rules
- [xqc-skills](https://github.com/mattppal/xqc-skills): uses the streams to teach real engineering discipline

This one goes **juicer → engineer**.

## ⚠️ Disclaimer

This is a fan-made meme project inspired by a public stream clip. It is **not affiliated with, endorsed by, or made by xQc**, or by Anthropic or OpenAI. No clips are included in this repo, only links to the original posts. All love. 🧃

## 📄 License

[MIT](LICENSE). Do whatever you want. Juice responsibly.
