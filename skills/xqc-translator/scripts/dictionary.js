/*
 * The Juicer Dictionary™
 * Vague streamer-speak  →  words an AI actually understands.
 *
 * Each entry: [pattern, technical term, short explanation, kind?]
 * kind "directive" = an instruction about how to run agents; it starts its own line in the output.
 * Patterns are matched case-insensitively against the cleaned transcript.
 * PRs adding new entries are VERY welcome. See CONTRIBUTING in the README.
 */
(function (root) {
  const TERMS = [
    // ---------- the swarm dialect (agent orchestration, straight from the streams) ----------
    // Order matters: specific phrases before the generic "swarm".
    [/\bswarm (?:a little )?(?:bit )?less\b|\bless swarm(?:ing)?\b/, "cap concurrency (limit the number of parallel subagents)", "Said right after the PC crashed. Pick a max, like 5 at a time.", "directive"],
    [/\bmega ?swarm\b|\bswarm everything\b|\bswarm it hard\b|\bsub-?agents out the wazoo\b/, "maximum parallel subagent fan-out (high concurrency, high token cost)", "Every independent task gets its own agent at once. Watch RAM and credits.", "directive"],
    [/\bzerg(?:ing)?(?: rush(?:ing)?)?(?: it)?\b|\bswarm(?:ing|s)?(?: it)?\b/, "fan out parallel subagents", "Split the work into independent tasks and run one agent per task at the same time.", "directive"],
    [/\bpause everything\b|\bstop everyone\b|\beverybody stop\b|\bstop (?:all )?(?:the )?(?:agents|workers)\b/, "halt all running agents (kill switch)", "Stop every in-flight subagent before anything else happens.", "directive"],
    [/\bget (?:everybody|everyone|them|the workers) back to work\b/, "re-dispatch idle agents", "Check which subagents stalled and give them their task again.", "directive"],
    [/\b(?:they|the workers|the agents|the ai) (?:took|are taking|are on|went on) (?:a )?break\b/, "agents drifted off-task (stalled or looping)", "Agents doing something other than the assigned task. Usually a vague prompt.", "directive"],
    [/\b(?:my |the |ai )?(?:workers|employees)\b/, "worker subagents", "Agents that each do one delegated task and report back (orchestrator-worker pattern).", "directive"],
    [/\bmake (?:\w+ )?the boss\b|\b(?:the )?(?:big )?boss (?:ai|agent|model)\b|\bin charge of the (?:others|workers)\b/, "the orchestrator (lead agent that plans and delegates)", "One agent splits the work, hands it out, and merges the results.", "directive"],
    [/\bfire (?:claude|codex|fable|astra|opus|sonnet|haiku|gpt|grok|the \w+ (?:ai|model|agent))\b/, "swap the model (switch providers mid-project)", "Possible, but the new model has to re-read the whole codebase.", "directive"],
    [/\bboard meeting\b/, "a status sync (every agent reports progress and blockers)", "Ask each subagent for a short summary of done / doing / blocked.", "directive"],
    [/\bcode words?\b/, "shared conventions (put them in CLAUDE.md / AGENTS.md)", "Agents only know your slang if it's written in the project instructions.", "directive"],
    [/\bslop prompts?\b/, "an underspecified prompt", "Vague input in, vague code out.", "directive"],
    [/\brage ?prompt(?:ing|s)?\b/, "unstructured, all-caps prompting", "Caps don't add information. Specific details do.", "directive"],
    [/\b(?:i )?overcooked (?:it|that)\b|\bforget (?:all )?about that\b/, "descope: roll back the last request", "Revert or drop the over-scoped change.", "directive"],
    [/\b(?:let (?:it|them|him|her) |get |start |mega ?)cook(?:ing)?\b|\bget cooking\b/, "execute autonomously", "Let the agent work without stopping to ask.", "directive"],
    [/\bmulti-?pc(?: my pc)?\b|\buse the other pcs?\b/, "distributed agent execution across machines", "Run agents on several computers. Needs shared repo access and coordination.", "directive"],
    [/\buse git\b|\bsave points?\b|\bgo back to (?:when it|the version that) worked\b/, "commit a checkpoint (version control)", "Commit before big changes so you can roll back.", "directive"],
    [/\bmake no mistakes\b/, "verify before reporting done (run the tests / playtest)", "Agents can't promise zero mistakes, but they can check their work.", "directive"],
    [/\bis it fixed(?: already)? or not\b/, "report status with evidence (test output or repro steps)", "\"Fixed\" means you saw it work, not that the code changed.", "directive"],

    // ---------- game feel / "juice" ----------
    [/\b(?:make (?:it|the thing) )?(?:look|feel)s? (?:juicy|crispy|crunchy|good|nice|sick|fire|clean)\b/, "add game feel polish (easing, particles, screen shake, hit-stop)", "Game feel = the tiny effects that make actions satisfying."],
    [/\bjuic(?:e|y|ier)\b/, "game feel (\"juice\")", "Feedback effects layered on top of core actions."],
    [/\b(?:screen (?:to |go(?:es)? )?shak\w*|shak\w* the screen)\b/, "screen shake (camera trauma)", "Short random camera offset that decays over time."],
    [/\b(?:it )?(?:freezes?|pauses?|stops?) for (?:a|like a) (?:sec(?:ond)?|split second|tiny bit) when (?:you|he|i|it) (?:hits?|punch(?:es)?)\b/, "hit-stop (freeze frames on impact)", "Pausing the game for ~50–100ms on a hit sells the impact."],
    [/\bboing+\w*\b|\bbouncy\b|\bsquishy\b/, "squash-and-stretch with elastic easing", "Scale an object along its motion axis to make it feel alive."],
    [/\b(?:stuff|things?|bits) (?:pops?|flies|fly|comes?) out\b|\bsparkl(?:e|es|y)\b/, "particle effects (emitter burst)", "Spawn many short-lived sprites from a point."],
    [/\bglow(?:y|ing)?\b/, "bloom / glow post-processing", "A shader pass that makes bright pixels bleed light."],
    [/\b(?:the )?(?:sounds?|noises?)(?: thing)?\b/, "audio / SFX", "Sound effects, ideally triggered from gameplay events."],

    // ---------- characters / entities ----------
    [/\b(?:the )?(?:guy|dude|man|character|thing) (?:i|you) (?:control|play(?: as)?)\b|\bmy (?:guy|dude|man)\b/, "the player character", "The entity driven by player input."],
    [/\b(?:the )?(?:bad|other|enemy) (?:guys?|dudes?|things?)\b/, "enemy entities", "Hostile actors, usually with their own AI."],
    [/\b(?:the )?(?:ai (?:guys?|dudes?|bots?)|bots?)\b/, "NPC AI (finite state machine)", "Non-player characters driven by states like idle / chase / attack."],
    [/\b(?:guys?|they|enemies|bots?) (?:chase|follow|run at|go after) (?:you|me|the player|my guy)\b/, "enemies pursue the player (seek steering / pathfinding)", "Move toward a target, optionally around obstacles (A*)."],
    [/\bmore (?:guys?|dudes?|enemies) (?:come|show up|appear)\b|\bspawns? (?:more|a lot|a ton)\b/, "an escalating spawn rate (wave system)", "Spawner that increases count/frequency over time."],
    [/\b(?:gets? )?harder (?:over time|as you go|the longer you play|later)\b/, "a difficulty curve that scales over time", "Gradually tune enemy stats/spawns upward."],

    // ---------- movement ----------
    [/\bjumps? higher (?:if|when) (?:you|i) hold\b/, "variable jump height", "Cut upward velocity when the jump button is released early."],
    [/\bjumps? (?:in the air again|twice|again in the air)\b/, "double jump", "Allow one extra jump while airborne."],
    [/\b(?:can )?still jump (?:after|off|when (?:you|i) (?:leave|fall off)) (?:the )?(?:edge|ledge|platform)\b/, "coyote time", "A ~100ms grace window to jump after leaving a ledge."],
    [/\bslides? (?:down |on )(?:the )?walls?\b/, "wall slide", "Clamp fall speed while touching a wall."],
    [/\bdash(?:y)? (?:thing|move)\b|\bzoom (?:thing|move)\b/, "a dash mechanic with cooldown", "Short burst of velocity in a direction."],
    [/\bsmooth(?:er|ly)?\b/, "frame-rate independent, interpolated movement (delta time + lerp)", "Multiply by deltaTime and ease toward targets."],
    [/\b(?:the )?camera (?:thing )?follows?\b|\bscreen follows?\b/, "a follow camera that lerps to the player", "Camera position eases toward the target each frame."],

    // ---------- combat ----------
    [/\b(?:the )?(?:box|area|zone) (?:that|where) (?:it|you|he|they) gets? hit\b/, "hitbox / hurtbox", "Invisible collision shapes used for damage."],
    [/\bwhen (?:they|the guys?|things?|stuff) touch\b|\bbonks?\b/, "on collision", "Fires when two colliders overlap."],
    [/\b(?:wait|delay) before (?:you|i) can (?:do|use) it again\b|\bcooldown thing\b/, "ability cooldown", "A timer that blocks reuse of an ability."],
    [/\bhealth (?:bar )?thing\b|\bthe (?:red|green) bar\b/, "health bar UI", "Visual representation of current / max HP."],
    [/\b(?:the )?numbers? (?:that )?(?:go(?:es)?|goes) up\b/, "a progression system (stat scaling)", "XP, levels and stats that increase with play."],
    [/\bmoney thing\b|\bcoins? thing\b/, "in-game currency", "A resource earned and spent by the player."],

    // ---------- bugs ----------
    [/(?:\s+is|'s)\s+(?:so |really |super |kinda )?(?:laggy|choppy|stuttery)\b|\b(?:laggy|choppy|stutter(?:s|y|ing)?)\b/, " has frame-rate drops / frame pacing issues", "Profile the update/render loop to find the hot path."],
    [/\b(?:walks?|goes|clips?) through (?:the )?walls?\b/, "clipping through colliders (collision bug)", "Collision resolution isn't stopping movement."],
    [/\bfalls? through (?:the )?(?:floor|ground|map)\b/, "tunneling through the ground collider", "Fast objects skip thin colliders; use continuous collision or substeps."],
    [/\bteleports? (?:randomly|around|everywhere)\b/, "position jitter / desync", "Position is being set from two sources or not interpolated."],
    [/\bflicker(?:s|ing|y)?\b/, "rendering flicker (redraw / z-fighting issue)", "Two things drawn at the same depth, or clearing at the wrong time."],
    [/\b(?:it'?s |it is |is )?(?:broken|busted|cooked|bugged)\b|\bdoes(?:n'?t| not) work\b|\bdon'?t work\b/, "is throwing an error / has a bug", "Include the console error and steps to reproduce."],
    [/\bover and over\b|\bagain and again\b/, "in a loop", "Repeated execution — check for missing exit conditions."],

    // ---------- UI / web ----------
    [/\bpop ?ups?(?: thing)?\b/, "modal dialog", "An overlay that blocks the page until dismissed."],
    [/\bloading (?:thing|circle|wheel)\b/, "loading spinner", "Indicator shown while async work is pending."],
    [/\b(?:the )?(?:start|beginning|first) (?:screen|thing|page)\b/, "title screen / main menu", "Entry scene before gameplay."],
    [/\bthe (?:menu|buttons?) (?:thing )?(?:at|on) the (?:top|bottom|side)\b/, "HUD / UI overlay", "Interface layer drawn above the game."],
    [/\b(?:the )?(?:little )?(?:arrow|mouse) thing\b/, "cursor", "The pointer."],
    [/\bwhen (?:i|you) (?:press|hit|click) (?:the )?(?:button|key|keys)\b/, "on input (keydown / click event handler)", "Bind a handler to the input event."],
    [/\bholds? (?:down )?the (?:button|key)\b/, "on held input (continuous key state)", "Poll key state every frame instead of reacting once."],
    [/\b(?:works? )?on (?:phones?|mobile)\b/, "a responsive layout with touch input", "Media queries + pointer/touch events."],
    [/\b(?:make it )?(?:pretty|look (?:better|good|nicer))\b/, "improved visual design (spacing, typography, color palette, hierarchy)", "Design is choices, not vibes. Name the choices."],
    [/\b(?:dark|night) mode\b/, "a dark theme", "Alternate color tokens for low-light UIs."],
    [/\bsaves? (?:my|the) (?:stuff|progress|things?)\b|\b(?:make it )?remember\b/, "persistent state (save system / localStorage)", "Serialize state and restore it on load."],

    // ---------- code quality ----------
    [/\bdon'?t (?:touch|break|mess (?:with|up)) (?:the )?other (?:stuff|things?|code)\b/, "without regressions to existing functionality", "Scope the change; keep everything else passing."],
    [/\bclean (?:it|the code|this|that) up\b/, "refactor for readability and maintainability", "Same behavior, better structure."],
    [/\bspaghetti\b/, "tightly-coupled code that needs refactoring", "Everything depends on everything."],
    [/\ball at (?:once|the same time)\b/, "concurrently / in parallel", "Run independent work simultaneously."],
    [/\bgo(?:es)? brr+\b|\bgo(?:es)? fast\b|\bzoom(?:s|y)?\b/, "high performance (optimized hot path)", "Measure first, then optimize what's slow."],
    [/\b(?:garbage|trash|dog ?water|ass)\b/, "suboptimal", "Be specific about WHAT is bad and WHY."],
    [/\bmake it not suck\b/, "improve the overall UX and code quality", "Ideally, list the three worst things."],
    [/\bthingamajig\b|\bdoohickey\b|\bwhatchamacallit\b|\bthingy\b/, "the component", "Name it. Things with names can be fixed."],
  ];

  // Words that carry zero information for a model.
  const FILLERS = [
    "you know what i'm saying", "you know what i mean", "you feel me", "if that makes sense",
    "or something like that", "or something", "and stuff like that", "and stuff", "and whatnot",
    "type shit", "no cap", "fr fr", "on god", "deadass", "i mean", "you know", "kind of", "kinda",
    "sort of", "sorta", "listen", "literally", "basically", "honestly", "actually",
    "chat", "bro", "bruh", "dude", "dawg", "yo", "uh", "uhh", "uhhh", "um", "umm", "erm", "hmm",
  ];

  const api = { TERMS, FILLERS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.JuicerDictionary = api;
})(typeof window !== "undefined" ? window : globalThis);
