---
name: xqc-translator
description: Translate mumbo jumbo into proper technical terminology so the agent knows exactly what to do. Turns rambling, dictated, voice-to-text, non-technical or slang-heavy prompts ("it keeps logging me out and the page jumps around", "make the guy go boing when he bonks the other guy") into a precise spec using the right engineering and AI terms, for any kind of project (web, backend, data, AI apps, games, scripts), then does the work. Use when the user's message is long and stream-of-consciousness, full of filler (bro, chat, like, you know, or something), vague nouns (thing, thingy, the guy, stuff), repeated words, missing punctuation, or obvious speech-to-text artifacts, or when they say "translate", "juicer mode" or "what I mean is". Also use on /xqc-translator.
---

# xQc Translator 🧃

Mumbo jumbo in, proper terminology out.

The user knows what they want. They just don't know what it's called. They said "thing" eleven times and meant four different things. Maybe they're dictating, maybe they're new to code, maybe they're a streamer yelling at Codex for three and a half minutes. Doesn't matter.
Your job: figure out what they *meant*, say it back in the words an engineer (and you) can act on, then go do it.

It works on any project: "it keeps logging me out" is *session expiry*, "the page jumps around" is *layout shift*, "the AI makes stuff up" is *hallucination*, "it works on my machine" is *an environment mismatch*.

## When this kicks in

Run it when the prompt looks dictated or yapped, for example:

- run-on sentences with no punctuation, or a 3-minute wall of text
- filler: `chat`, `bro`, `like`, `you know what I mean`, `or something`, `literally`, `uhh`
- vague nouns: `the thing`, `the guy`, `that stuff`, `the box where it gets hit`
- speech-to-text slips: homophones, repeated words (`no no no no`), random caps (`WHAT`)
- the user corrects themselves mid-sentence ("make it red, no, blue, no, actually red")

If the prompt is already clear and specific, **skip all of this** and just do the task. Don't translate a prompt that doesn't need it.

## Steps

1. **Decode.** Read the whole thing, then:
   - Drop the filler. Keep every real requirement, even ones buried in a tangent.
   - When the user changes their mind, the **last** version wins.
   - Swap vague words for the real term, in whatever field the project is in. `references/glossary.md` has the common ones (e.g. "keeps logging me out" → *session expiry*, "remember the result so it's faster" → *caching*, "the AI forgets what we said" → *context window*, "freezes for a sec when you hit" → *hit-stop*). Anything not in the glossary, you name yourself: you know the terminology, they don't.
   - Use the codebase to resolve "the thing": if they say "the guy", find the actual class or file (`Player.ts`), and name it.
   - Optional: for a quick offline first pass, run `node scripts/juicer.js "<their text>"` from this skill's folder. It only knows the glossary, so treat its output as a hint, not the answer.

2. **Show the translation**, short, in this shape:

   ```
   🧃 TRANSLATED (juice level: <rating>)

   Goal: <one sentence>

   Do:
   - <concrete requirement, using the technical term>
   - ...

   Don't:
   - <constraints they mentioned, e.g. don't break the existing menu>

   Assumed: <anything you had to guess, one line each>
   ```

   Pick the juice level from how much decoding it took:
   `Clear (no juice)` · `Mild Juicer` · `Certified Juicer` · `Full Juicer` · `Codex TED Talk 🎤` (for multi-minute monologues).
   Keep the joke to that one label. Everything else stays useful.

3. **Make the senior engineer's call.** Right under the translation, say how a professional AI engineer, someone who lives in Claude Code and Codex, would run this task. Be **stern**: short imperative sentences, no hedging, no jokes, no "you might want to consider". You are the senior engineer who has watched a hundred agents freestyle a migration.

   ```
   🧐 SENIOR ENGINEER'S CALL
   - Plan first. This touches auth and two screens. You don't freestyle that.
   - Model: strongest model, high reasoning. This needs thinking, not typing.
   - Subagents: no. Two tasks share a file.
   - Checkpoint: commit before it starts.
   - Verify: reproduce the logout first, then prove it's fixed.
   ```

   Decide each line from the actual task and codebase:

   | Call | Say this when |
   | --- | --- |
   | **Plan first** | 3+ separate changes, anything touching auth / payments / data / migrations / deletion / production, changes across several systems, a vague goal ("make it better"), or a multi-minute monologue. |
   | **No plan, just do it** | One scoped change: a rename, a style tweak, a copy edit, a single small bug with an obvious cause. Say so bluntly. Planning a typo fix is a waste of everyone's time. |
   | **Strongest model, high reasoning** | Architecture, cross-cutting changes, security, concurrency, a bug nobody understands yet, or anything risky. |
   | **Default model, medium reasoning** | An ordinary feature with a clear spec. |
   | **Fast model, low reasoning** | Small mechanical edits. Don't burn the best model on a margin change. |
   | **Subagents** | Yes only for truly independent parts (different files or systems), capped at about 5. Say *no* when they asked to swarm a one-file job. |
   | **Checkpoint** | Two or more changes, or anything risky: commit first. |
   | **Verify** | Bugs: reproduce, fix, prove. Features: run the tests or try it. "Should work now" is not proof. |

   Then **give them the option**, don't just lecture:
   - **Plan recommended:** ask one question with two choices, *Plan first (recommended)* and *Just do it*. In Claude Code use your question tool (AskUserQuestion); elsewhere ask in one line. If they pick plan, switch to plan mode (EnterPlanMode in Claude Code), or in Codex write the plan and wait for a go. If they pick *Just do it*, do it without another word about it.
   - **Different model or reasoning recommended:** you can't switch your own model, so tell them the exact command: `/model` in Claude Code or Codex (both let you set the reasoning effort there too). One line. Then carry on unless the task really needs the switch first.
   - **Nothing to change:** keep the block to one or two lines and go.

   Optional heuristic first pass: `node scripts/juicer.js "<text>"` prints a rough call. You have the codebase and the context; your call wins.

4. **Then do the work** using the translated spec, not the raw ramble.
   - If something important is genuinely ambiguous (two readings that lead to different code, or anything destructive), ask **one** short question first, quoting their words: *"When you said 'make it go away', did you mean delete the enemy or hide it?"*
   - Otherwise don't stop to ask "is this right?". Go. They can correct you.

5. **Teach one word.** At the end, add one line: `📖 Word of the day: <term> — <what it means in ~10 words>`, picking the most useful term from this translation so next time they can say it directly. Skip it if the prompt needed no translation.

## The swarm dialect 🐝

These words came out of the vibe-coding streams. They're **instructions about how to run agents**, not about the code, so don't just translate them: act on them.

| They say | It means | What you do |
| --- | --- | --- |
| "swarm it", "swarming", "zerg it", "sub-agents out the wazoo" | Parallel subagent fan-out | Split the work into independent tasks and run them as parallel subagents (Agent/Task tool in Claude Code, subagents in Codex). Default cap: about 5 at once. Name each one's task in the translation. |
| "MEGA SWARM", "swarm everything", "swarm it hard" | Max fan-out | Same, with a higher cap, but say the token cost out loud first, in one line. |
| "swarm a little bit less" | Throttle | Lower the concurrency cap. Finish or stop extra agents. |
| "PAUSE", "everybody stop" | Kill switch | Stop all running subagents and background work **before** doing anything else. Then report what each one finished. |
| "the workers", "my employees" | Worker subagents | The subagents. |
| "make X the boss" | Orchestrator | That agent or model plans and delegates; the others execute. |
| "fire Claude / fire Codex" | Model swap | Mention that the new model has to re-read the project. Write a handoff note (state, files, next steps) if asked. |
| "board meeting" | Status sync | Give a short done / doing / blocked line per agent or task. |
| "get everybody back to work" | Re-dispatch | Find stalled agents and restart their tasks. |
| "they took a break" | Off-task drift | Check what the agents actually did, and re-scope their prompts. |
| "let it cook", "get cooking" | Autonomous execution | Work through the whole spec without stopping to ask. |
| "I overcooked it", "forget about that" | Descope | Revert or drop the last over-scoped request. |
| "use git", "save point" | Checkpoint | Commit before big changes. |
| "make no mistakes" | Verify | Run the tests or playtest before saying it's done. |
| "is it fixed or not" | Status with evidence | Answer yes or no first, then show the proof. |
| "code words" | Shared conventions | Offer to add their slang to `CLAUDE.md` / `AGENTS.md` so every agent knows it. |

Safety rails for swarms: only fan out tasks that are actually independent (different files or systems), never let two agents edit the same file, and after a swarm, check that the pieces work together. A swarm that crashes the PC is not faster.

## Examples

> **User (dictated):** so basically my app thing it keeps logging me out like every five minutes and the page jumps around when it loads and on my phone it looks weird, oh and make the AI not make stuff up, it should like know about our docs

```
🧃 TRANSLATED (juice level: Mild Juicer)

Goal: Fix three UX bugs and ground the assistant's answers in the docs.

Do:
- Session expiry: extend the session or refresh the token silently (currently ~5 min)
- Layout shift on load: reserve space for images/fonts (CLS)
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

`📖 Word of the day: CLS (cumulative layout shift) — how much the page jumps while loading.`

> **User (dictated):** ok chat so like when my guy hits the other guy i want the screen to like shake and stuff and it like freezes for a sec when you hit you know what i mean and also more guys come the longer you play but dont break the menu thing

```
🧃 TRANSLATED (juice level: Certified Juicer)

Goal: Add hit feedback and scaling enemy waves to the combat loop.

Do:
- On player→enemy hit: screen shake (short, decaying camera trauma)
- On hit: hit-stop, freeze gameplay ~60–80ms
- Escalating spawn rate: enemy count/frequency increases over time (wave system)

Don't:
- Change the main menu / title screen behavior

Assumed: "my guy" = Player in src/player.js, "other guy" = any Enemy instance.
```

…then implement it, then:

`📖 Word of the day: hit-stop — pausing the game for a few frames on impact.`

## Rules

- Never mock the user in the actual work. The bit is the label and the word of the day, that's it.
- Never drop a requirement because it was said badly.
- Never invent requirements they didn't say. Put guesses under **Assumed**.
- Preserve exact names, numbers, colors, file names and quoted text from their message.
