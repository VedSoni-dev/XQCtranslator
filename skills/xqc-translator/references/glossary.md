# Juicer Glossary

Generated from `scripts/dictionary.js` by `node scripts/juicer.js --glossary`. Do not edit by hand.

Vague thing people say → the word to use instead. The third column is the pattern that triggers it.

| Say this instead | What it means | When they say something like |
| --- | --- | --- |
| cap concurrency (limit the number of parallel subagents) | Said right after the PC crashed. Pick a max, like 5 at a time. | `swarm (a little )?(bit )?less / less swarm(ing)?` |
| maximum parallel subagent fan-out (high concurrency, high token cost) | Every independent task gets its own agent at once. Watch RAM and credits. | `mega ?swarm / swarm everything / swarm it hard / sub-?agents out the wazoo` |
| fan out parallel subagents | Split the work into independent tasks and run one agent per task at the same time. | `zerg(ing)?( rush(ing)?)?( it)? / swarm(ing / s)?( it)?` |
| halt all running agents (kill switch) | Stop every in-flight subagent before anything else happens. | `pause everything / stop everyone / everybody stop / stop (all )?(the )?(agents / workers)` |
| re-dispatch idle agents | Check which subagents stalled and give them their task again. | `get (everybody / everyone / them / the workers) back to work` |
| agents drifted off-task (stalled or looping) | Agents doing something other than the assigned task. Usually a vague prompt. | `(they / the workers / the agents / the ai) (took / are taking / are on / went on) (a )?break` |
| worker subagents | Agents that each do one delegated task and report back (orchestrator-worker pattern). | `(my  / the  / ai )?(workers / employees)` |
| the orchestrator (lead agent that plans and delegates) | One agent splits the work, hands it out, and merges the results. | `make (w+ )?the boss / (the )?(big )?boss (ai / agent / model) / in charge of the (others / workers)` |
| swap the model (switch providers mid-project) | Possible, but the new model has to re-read the whole codebase. | `fire (claude / codex / fable / astra / opus / sonnet / haiku / gpt / grok / the w+ (ai / model / agent))` |
| a status sync (every agent reports progress and blockers) | Ask each subagent for a short summary of done / doing / blocked. | `board meeting` |
| shared conventions (put them in CLAUDE.md / AGENTS.md) | Agents only know your slang if it's written in the project instructions. | `code words?` |
| an underspecified prompt | Vague input in, vague code out. | `slop prompts?` |
| unstructured, all-caps prompting | Caps don't add information. Specific details do. | `rage ?prompt(ing / s)?` |
| descope: roll back the last request | Revert or drop the over-scoped change. | `(i )?overcooked (it / that) / forget (all )?about that` |
| execute autonomously | Let the agent work without stopping to ask. | `(let (it / them / him / her)  / get  / start  / mega ?)cook(ing)? / get cooking` |
| distributed agent execution across machines | Run agents on several computers. Needs shared repo access and coordination. | `multi-?pc( my pc)? / use the other pcs?` |
| commit a checkpoint (version control) | Commit before big changes so you can roll back. | `use git / save points? / go back to (when it / the version that) worked` |
| verify before reporting done (run the tests / playtest) | Agents can't promise zero mistakes, but they can check their work. | `make no mistakes` |
| report status with evidence (test output or repro steps) | "Fixed" means you saw it work, not that the code changed. | `is it fixed( already)? or not` |
| the session expires too early (session / refresh-token lifetime) | Auth tokens have a lifetime; extend it or refresh silently. | `(it )?keeps? (logging / kicking / signing) me out` |
| layout shift (CLS) | Content moving after load, usually images or fonts without reserved space. | `(the )?page (jumps? / shifts? / moves?) (around / when it loads)` |
| slow initial load (bundle size / time to first paint) | Measure with Lighthouse; ship less JavaScript first. | `(it'?s  / it is  / the (page / site / app) is )?(slow to load / takes forever to load / loads? (really )?slow(ly)?)` |
| a blank render (likely an uncaught error on mount) | Open the console; something threw before anything drew. | `(just )?(a )?(white / blank) (screen / page)` |
| state isn't persisted across reloads | Save it to storage, the URL, or the backend. | `(it  / everything )?(goes away / disappears / resets) when (i / you) (refresh / reload)` |
| a responsive layout bug on small viewports | Test at 390px wide; fix with flexible layout and media queries. | `looks? (weird / bad / broken / off / messed up) on (my )?(phone / mobile)` |
| a toast notification | A brief, non-blocking message that dismisses itself. | `(the )?(little )?(message / notification) (thing )?that pops up( and goes away)?` |
| loading spinner | Indicator shown while async work is pending. | `(the )?(spinny / spinning) (thing / wheel / circle)` |
| a select / dropdown menu | A control that reveals a list of options. | `(the )?drop ?down (thing / menu / box)` |
| a search input (debounced queries) | Wait ~300ms after typing stops before searching. | `search (bar )?thing` |
| infinite scroll (paginate on scroll) | Fetch the next page when the user nears the bottom. | `(it )?keeps? loading (more )?(as / when) (i / you) scroll / loads? more when (i / you) scroll` |
| input validation | Check the format before accepting the value, with a clear error. | `make sure (people / they / users) (type / put in / enter) (it  / stuff )?(right / correctly)` |
| the authentication flow | Sign-up, sign-in, sessions, sign-out. | `log ?in (thing / stuff / page) / sign ?in (thing / stuff)` |
| role-based access control (authorization) | Who can do what, checked on the server. | `(only / just) (admins? / me / certain people / some people) can (see / do / access / edit)` |
| the database | Where persistent data is stored and queried. | `where (the / my / all the) (data / stuff / info) (lives / is stored / goes / gets saved)` |
| makes an API request | Client calls an endpoint and handles the response. | `(it )?(sends / talks to / calls / asks) the (server / backend / other (app / site / service))` |
| the request hangs (missing timeout / unresolved promise) | Something is awaited that never resolves. | `(it )?(hangs / just spins / loads forever / never finishes)` |
| fails under load (scalability / concurrency limits) | Load-test it; find the bottleneck. | `(it )?(crashes / dies / breaks) when (a lot of / too many / lots of) (people / users)` |
| a scheduled job (cron) | Runs automatically on a time schedule. | `(do / run) (it / this / that) (every / once a) (day / hour / night / week / morning)` |
| a background job (queue worker) | Work done outside the request so the UI stays fast. | `(do / run) (it / this / that) in the background` |
| caching | Store a computed result and reuse it until it's stale. | `remember (it / the result / the answer / stuff) so it('?s /  is /  gets)? faster` |
| secrets (environment variables, never committed) | Keep keys out of the code and out of git. | `(the )?secret (password / key / stuff / token)s? / api key thing` |
| trigger a notification on the event when | Event-driven email / SMS. | `send (them  / people  / users  / me )?an? (email / text / message) when` |
| integrate with the third-party API | Auth, requests, rate limits, error handling. | `connect (it )?to (the )?w+('s)? (thing / api / stuff)` |
| CSV / tabular data import | Parse rows into typed records. | `(the )?(spreadsheet / excel) (thing / file / stuff)` |
| a data visualization of | Pick the chart from the question, not the other way round. | `(a )?(chart / graph) (thing )?(that / to) shows?` |
| duplicate records (deduplicate) | Detect by a unique key and merge or drop. | `same (thing / row / entry / item) (shows up )?(twice / two times / multiple times)` |
| deploy to production (hosting) | Build, host, set the domain and env vars. | `(put / get) (it / this) (online / on the internet / live)` |
| an environment mismatch (dev vs prod config): it fails | Different env vars, versions or paths. | `works? on my (computer / machine / pc / laptop) but not` |
| failing CI checks | Read the CI log; reproduce locally. | `(the )?(red / failing) (x / check / checks / tests?) on github` |
| revert the last change | Roll back the most recent edit or commit. | `(undo / go back on / revert) (what you just did / the last thing / that change)` |
| upgrade dependencies | Bump versions, then re-run the tests. | `update (all )?the (packages / libraries / stuff it uses)` |
| retrieval-augmented generation (RAG) over the documents | Search relevant chunks and put them in the prompt. | `make the ai (remember / know about / read) (my / the / our) (docs? / files? / stuff / data / notes)` |
| hallucinations (ground answers in sources) | Give it the facts and ask for citations. | `(the ai  / it )?makes (stuff / things / shit) up` |
| context loss (context window / conversation memory) | Older turns fall out; summarize or store them. | `(it  / the ai )?forgets? (what we (said / talked about) / everything / stuff from before)` |
| streaming responses | Show tokens as they arrive. | `(type / write) (it )?out (word by word / as it goes / live)` |
| tool use / function calling | The model asks to call a function; your code runs it. | `let (the ai / it) (use / click / run / call / search) (stuff / tools / things / the web / the w+)` |
| structured output (JSON schema) | Constrain the response to a schema. | `(answer / reply / give it back) in (the same / a fixed / a consistent) (format / shape)` |
| the system prompt | Standing instructions sent before the conversation. | `the (instructions / rules) (the ai / it) (always )?follows` |
| evals | A fixed test set scored automatically, run on every change. | `(check / grade / test) (if / whether) (the ai / it)('s /  is) (good / right / getting better)` |
| duplicated code (extract a shared function / component) | Write it once, call it everywhere (DRY). | `the same (thing / code) (in / on) (a lot of / every / all the / multiple) (places / pages / files) / copy[- ]?pasted? code` |
| error handling with a graceful fallback | Catch, log, show a useful message, keep running. | `(not crash / handle it / don'?t die) when (something / stuff / it) (goes wrong / fails / breaks)` |
| automated tests | Code that verifies behavior on every change. | `(write )?(a )?(thing / code) (to / that) (checks? / makes sure) (it / everything) (still )?works` |
| find the root cause | Reproduce, isolate, explain, then fix. | `why (is it / does it) (doing that / do that / like that)` |
| add game feel polish (easing, particles, screen shake, hit-stop) | Game feel = the tiny effects that make actions satisfying. | `(make (it / the thing) )?(look / feel)s? (juicy / crispy / crunchy / good / nice / sick / fire / clean)` |
| game feel ("juice") | Feedback effects layered on top of core actions. | `juic(e / y / ier)` |
| screen shake (camera trauma) | Short random camera offset that decays over time. | `(screen (to  / go(es)? )?shakw* / shakw* the screen)` |
| hit-stop (freeze frames on impact) | Pausing the game for ~50–100ms on a hit sells the impact. | `(it )?(freezes? / pauses? / stops?) for (a / like a) (sec(ond)? / split second / tiny bit) when (you / he / i / it) (hits? / punch(es)?)` |
| squash-and-stretch with elastic easing | Scale an object along its motion axis to make it feel alive. | `boing+w* / bouncy / squishy` |
| particle effects (emitter burst) | Spawn many short-lived sprites from a point. | `(stuff / things? / bits) (pops? / flies / fly / comes?) out / sparkl(e / es / y)` |
| bloom / glow post-processing | A shader pass that makes bright pixels bleed light. | `glow(y / ing)?` |
| audio / SFX | Sound effects, ideally triggered from gameplay events. | `(the )?(sounds? / noises?)( thing)?` |
| the player character | The entity driven by player input. | `(the )?(guy / dude / man / character / thing) (i / you) (control / play( as)?) / my (guy / dude / man)` |
| enemy entities | Hostile actors, usually with their own AI. | `(the )?(bad / other / enemy) (guys? / dudes? / things?)` |
| NPC AI (finite state machine) | Non-player characters driven by states like idle / chase / attack. | `(the )?(ai (guys? / dudes? / bots?) / bots?)` |
| enemies pursue the player (seek steering / pathfinding) | Move toward a target, optionally around obstacles (A*). | `(guys? / they / enemies / bots?) (chase / follow / run at / go after) (you / me / the player / my guy)` |
| an escalating spawn rate (wave system) | Spawner that increases count/frequency over time. | `more (guys? / dudes? / enemies) (come / show up / appear) / spawns? (more / a lot / a ton)` |
| a difficulty curve that scales over time | Gradually tune enemy stats/spawns upward. | `(gets? )?harder (over time / as you go / the longer you play / later)` |
| variable jump height | Cut upward velocity when the jump button is released early. | `jumps? higher (if / when) (you / i) hold` |
| double jump | Allow one extra jump while airborne. | `jumps? (in the air again / twice / again in the air)` |
| coyote time | A ~100ms grace window to jump after leaving a ledge. | `(can )?still jump (after / off / when (you / i) (leave / fall off)) (the )?(edge / ledge / platform)` |
| wall slide | Clamp fall speed while touching a wall. | `slides? (down  / on )(the )?walls?` |
| a dash mechanic with cooldown | Short burst of velocity in a direction. | `dash(y)? (thing / move) / zoom (thing / move)` |
| frame-rate independent, interpolated movement (delta time + lerp) | Multiply by deltaTime and ease toward targets. | `smooth(er / ly)?` |
| a follow camera that lerps to the player | Camera position eases toward the target each frame. | `(the )?camera (thing )?follows? / screen follows?` |
| hitbox / hurtbox | Invisible collision shapes used for damage. | `(the )?(box / area / zone) (that / where) (it / you / he / they) gets? hit` |
| on collision | Fires when two colliders overlap. | `when (they / the guys? / things? / stuff) touch / bonks?` |
| ability cooldown | A timer that blocks reuse of an ability. | `(wait / delay) before (you / i) can (do / use) it again / cooldown thing` |
| health bar UI | Visual representation of current / max HP. | `health (bar )?thing / the (red / green) bar` |
| a progression system (stat scaling) | XP, levels and stats that increase with play. | `(the )?numbers? (that )?(go(es)? / goes) up` |
| in-game currency | A resource earned and spent by the player. | `money thing / coins? thing` |
| has frame-rate drops / frame pacing issues | Profile the update/render loop to find the hot path. | `(s+is / 's)s+(so  / really  / super  / kinda )?(laggy / choppy / stuttery) / (laggy / choppy / stutter(s / y / ing)?)` |
| clipping through colliders (collision bug) | Collision resolution isn't stopping movement. | `(walks? / goes / clips?) through (the )?walls?` |
| tunneling through the ground collider | Fast objects skip thin colliders; use continuous collision or substeps. | `falls? through (the )?(floor / ground / map)` |
| position jitter / desync | Position is being set from two sources or not interpolated. | `teleports? (randomly / around / everywhere)` |
| rendering flicker (redraw / z-fighting issue) | Two things drawn at the same depth, or clearing at the wrong time. | `flicker(s / ing / y)?` |
| is throwing an error / has a bug | Include the console error and steps to reproduce. | `(it'?s  / it is  / is )?(broken / busted / cooked / bugged) / does(n'?t /  not) work / don'?t work` |
| in a loop | Repeated execution — check for missing exit conditions. | `over and over / again and again` |
| modal dialog | An overlay that blocks the page until dismissed. | `pop ?ups?( thing)?` |
| loading spinner | Indicator shown while async work is pending. | `loading (thing / circle / wheel)` |
| title screen / main menu | Entry scene before gameplay. | `(the )?(start / beginning / first) (screen / thing / page)` |
| HUD / UI overlay | Interface layer drawn above the game. | `the (menu / buttons?) (thing )?(at / on) the (top / bottom / side)` |
| cursor | The pointer. | `(the )?(little )?(arrow / mouse) thing` |
| on input (keydown / click event handler) | Bind a handler to the input event. | `when (i / you) (press / hit / click) (the )?(button / key / keys)` |
| on held input (continuous key state) | Poll key state every frame instead of reacting once. | `holds? (down )?the (button / key)` |
| a responsive layout with touch input | Media queries + pointer/touch events. | `(works? )?on (phones? / mobile)` |
| improved visual design (spacing, typography, color palette, hierarchy) | Design is choices, not vibes. Name the choices. | `(make it )?(pretty / look (better / good / nicer))` |
| a dark theme | Alternate color tokens for low-light UIs. | `(dark / night) mode` |
| persistent state (save system / localStorage) | Serialize state and restore it on load. | `saves? (my / the) (stuff / progress / things?) / (make it )?remember` |
| without regressions to existing functionality | Scope the change; keep everything else passing. | `don'?t (touch / break / mess (with / up)) (the )?other (stuff / things? / code)` |
| refactor for readability and maintainability | Same behavior, better structure. | `clean (it / the code / this / that) up` |
| tightly-coupled code that needs refactoring | Everything depends on everything. | `spaghetti` |
| concurrently / in parallel | Run independent work simultaneously. | `all at (once / the same time)` |
| high performance (optimized hot path) | Measure first, then optimize what's slow. | `go(es)? brr+ / go(es)? fast / zoom(s / y)?` |
| suboptimal | Be specific about WHAT is bad and WHY. | `(garbage / trash / dog ?water / ass)` |
| improve the overall UX and code quality | Ideally, list the three worst things. | `make it not suck` |
| the component | Name it. Things with names can be fixed. | `thingamajig / doohickey / whatchamacallit / thingy` |
