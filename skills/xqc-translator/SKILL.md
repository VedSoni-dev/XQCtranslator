---
name: xqc-translator
description: Translate rambling, dictated, voice-to-text or slang-heavy prompts ("chat make the guy go boing when he bonks the other guy, you know what I mean") into a precise technical spec before doing the work. Use when the user's message is long and stream-of-consciousness, full of filler (bro, chat, like, you know, or something), vague nouns (thing, thingy, the guy, stuff), repeated words, missing punctuation, or obvious speech-to-text artifacts, or when they say "translate", "juicer mode" or "what I mean is". Also use on /xqc-translator.
---

# xQc Translator 🧃

The user talks fast. The user does not know the word for the thing. The user said "thing" eleven times and meant four different things.
Your job: figure out what they *meant*, say it back in words an engineer (and you) can act on, then go do it.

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
   - Swap vague words for the real term. Check `references/glossary.md` for the common ones (e.g. "freezes for a sec when you hit" → *hit-stop*, "can still jump after the ledge" → *coyote time*, "it's laggy" → *frame-rate drops*).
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

3. **Then do the work** using the translated spec, not the raw ramble.
   - If something important is genuinely ambiguous (two readings that lead to different code, or anything destructive), ask **one** short question first, quoting their words: *"When you said 'make it go away', did you mean delete the enemy or hide it?"*
   - Otherwise don't stop to ask "is this right?". Go. They can correct you.

4. **Teach one word.** At the end, add one line: `📖 Word of the day: <term> — <what it means in ~10 words>`, picking the most useful term from this translation so next time they can say it directly. Skip it if the prompt needed no translation.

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

## Example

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
