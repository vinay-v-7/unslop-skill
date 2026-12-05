# Unslop

An [Agent Skill](https://agentskills.io/specification) that rewrites and drafts English prose so it reads like a person chose the sentences. v3 is a router plus eleven genre playbooks. It cuts current AI tells, **lifts flat writing back up**, refuses to flatten the author's voice, and asks for specifics instead of inventing them.

Two halves. **Cut** removes what the model put in. **Lift** restores what it took out — the reasons, the position, the particulars, the uneven emphasis. A page with zero tells and no person in it has failed.

**Style yes, facts never.** No rule in here licenses a new number, name, date, quote, event, or claim. Not even to make a sentence land.

Not a detector-evasion tool. It does not game classifiers, upload text to detectors, or promise a “human” score.

Successor of the `writing-skill` repo. Install the folder as **`unslop`** (the `SKILL.md` `name`). The GitHub repo is named `unslop-skill`. One `SKILL.md`, always.

## Requirements

- None for the skill itself. Any tool that loads a `SKILL.md` folder can run it.
- Node 18+ is optional, only for the report-only scanner (`scripts/scan.mjs`). The skill works without Node. The scanner never rewrites.

## Install

One copy of the folder. The on-disk directory must be named `unslop`. Do **not** also copy it into a second skills root or the same agent will register it twice.

### Fast path (many agents)

```bash
npx skills add vinay-v-7/unslop-skill
```

Pass `--agent` for the tools you use (`cursor`, `claude-code`, `github-copilot`, `codex`, `windsurf`, `gemini-cli`, `cline`, `continue`, …). The CLI copies into each agent's skills directory.

### Clone once, then link

```bash
git clone https://github.com/vinay-v-7/unslop-skill.git unslop
```

Then point **one** skills directory at that clone (junction on Windows, symlink elsewhere). Never `rm -rf` or `Remove-Item -Recurse` a junction: those follow the link and delete the repo. Delete the link itself instead.

**Windows (PowerShell)** — junction into Claude's skills root (Cursor also loads this path):

```powershell
$skills = "$HOME\.claude\skills"
$repo   = "C:\path\to\unslop"   # the clone, folder named unslop
New-Item -ItemType Directory -Force $skills | Out-Null
if (Test-Path "$skills\unslop") { (Get-Item "$skills\unslop").Delete() }
New-Item -ItemType Junction -Path "$skills\unslop" -Target $repo
```

If Cursor does not follow the junction, enable Windows Developer Mode and use a symlink to the same clone, still only once:

```powershell
New-Item -ItemType SymbolicLink -Path "$HOME\.cursor\skills\unslop" -Target $repo
```

**macOS / Linux**

```bash
ln -s /path/to/unslop ~/.claude/skills/unslop
```

### Where each tool looks

Every tool below reads the same `SKILL.md` folder ([Agent Skills](https://agentskills.io/specification) format). The on-disk folder must be named `unslop`.

| Tool | User-level folder | Project-level folder |
|---|---|---|
| Claude Code | `~/.claude/skills/unslop/` | `.claude/skills/unslop/` |
| OpenAI Codex (CLI, IDE, app) | `~/.agents/skills/unslop/` | `.agents/skills/unslop/` (any folder from cwd up to the repo root) |
| GitHub Copilot (CLI, cloud agent, VS Code / Visual Studio / JetBrains agent mode) | `~/.copilot/skills/unslop/` or `~/.agents/skills/unslop/` | `.github/skills/unslop/`, `.agents/skills/unslop/` or `.claude/skills/unslop/` |
| Cursor | `~/.cursor/skills/unslop/` or `~/.agents/skills/unslop/` (also reads `~/.claude/skills/`) | `.cursor/skills/unslop/` or `.agents/skills/unslop/` |
| Gemini CLI | `~/.gemini/skills/unslop/` or `~/.agents/skills/unslop/` | `.gemini/skills/unslop/` or `.agents/skills/unslop/` |
| Windsurf | `~/.codeium/windsurf/skills/unslop/` | `.windsurf/skills/unslop/` |
| Cline, Amp, other Agent Skills clients | `~/.agents/skills/unslop/` | `.agents/skills/unslop/` |

`.agents/skills/` is the shared location: one link there covers Codex, Copilot, Cursor, Gemini CLI and most newer clients. Claude Code needs its own `.claude/skills/` link.

Cursor reads both `~/.claude/skills/` and `~/.agents/skills/`. If you link both and Cursor lists the skill twice, remove one of the links. Never keep two *copies*: link one clone.

**Windows (PowerShell)**: a junction from the shared path to the same clone:

```powershell
$src = "$HOME\.claude\skills\unslop"     # or wherever the clone lives
New-Item -ItemType Directory -Force "$HOME\.agents\skills" | Out-Null
New-Item -ItemType Junction -Path "$HOME\.agents\skills\unslop" -Target $src
```

**macOS / Linux**

```bash
mkdir -p ~/.agents/skills && ln -s ~/.claude/skills/unslop ~/.agents/skills/unslop
```

Never `rm -rf` or `Remove-Item -Recurse` a junction or symlink: both follow the link and delete the clone. Delete the link itself (see Safe uninstall).

**Aider** has no skills folder: `aider --read /path/to/unslop/SKILL.md`, or `read: [/path/to/unslop/SKILL.md]` in `.aider.conf.yml`.

**ChatGPT, Claude.ai and other chat apps:** upload the folder as a skill where the app supports skills (zip it with `SKILL.md` at the top level); otherwise paste `SKILL.md` as a custom instruction and attach the files it links to.

### Safe uninstall

```powershell
(Get-Item "$HOME\.claude\skills\unslop").Delete()
```

```bash
rm ~/.claude/skills/unslop
```

## Usage

The skill is meant to load when you ask for it, not on any writing request. Three layers keep it that way:

1. **The description** tells every agent to use it only on an explicit unslop, humanize or de-AI request about a specific text, and never for ordinary writing, editing or proofreading.
2. **Codex** reads [`agents/openai.yaml`](agents/openai.yaml), which sets `allow_implicit_invocation: false`, so Codex loads the skill only on `$unslop`.
3. **STAND DOWN**, the first pipeline step, stops on reference docs, changelogs, legal text, error catalogs, and anything you have said is fine. If an agent loads the skill when you did not ask, say “leave it”: user override beats every tier.

For a hard explicit-only switch in Claude Code, add `disable-model-invocation: true` to your local copy's frontmatter. It is left out of the published file because it is not part of the [Agent Skills spec](https://agentskills.io/specification), and validators reject it.

- `/unslop` — detect mode and size, then the pipeline
- `/unslop fiction` — force fiction; prints `Reading this as: …`
- `/unslop novel` — one chapter per pass, against a story bible
- `/unslop copy` — landing pages and UI strings; prices and variables byte-stable
- `/unslop spoken` — read-aloud writing; `script` is an alias
- `/unslop email audit` — report only
- `/unslop essay faithful` — cut the tells, change nothing else
- `/unslop essay lift` — spend the lift budget on my own prose too

Tokens (any order):

| Axis | Values |
|---|---|
| mode | `short` `essay` `article` `longform` `fiction` `poetry` `novel` `copy` `spoken`/`script` `business` `email` `academic` `technical` |
| size | `micro` `short` `standard` `long` `book` |
| tier | `forensic` `strict` `aesthetic` |
| volume | `free` `careful` `minimal` |
| voice | `faithful` `lift` |
| action | `audit` `draft` |

An explicit token wins. “Leave it” / “it's fine” wins over everything. Voice defaults by provenance: author-written or unknown → `faithful`; AI-drafted, mixed, or `draft` → `lift`. Academic and technical are `faithful` always.

The pipeline is in [SKILL.md](SKILL.md):

```
STAND DOWN → READ → SPINE → KEEP → VOICE SOURCE → STRUCTURE → CUT → LIFT → RHYTHM → SELF-CHECK → REPORT
```

Optional scanner:

```
node scripts/scan.mjs path/to/draft.md --mode=essay
node scripts/scan.mjs draft.md --mode=fiction      # adds the report-only convergence read
node scripts/scan.mjs --compare before.md after.md # normalizing-drift check on your own edit
node scripts/scan.mjs --selftest
node --test scripts/scan.test.mjs
```

`--compare` measures the seven stylometric markers that every frontier model moves the same way when it rewrites a personal narrative. Three or more moving in that direction means the edit flattened the author, however clean the output looks.

## Layout

| Path | Role |
|---|---|
| `SKILL.md` | Router, pipeline, size table, density table, load map |
| `agents/openai.yaml` | Codex metadata: display name, explicit-invocation-only policy |
| `modes/` | short-form, essay, article, longform-nonfiction, fiction (+poetry), novel, copy, spoken (+script), business, academic, technical |
| `references/lexicon.md` | Dated, scanner-parseable word/phrase lists, plus the report-only convergence rows |
| `references/habits.md` | Evergreen habits, and the signs of human writing |
| `references/voice-preservation.md` | VOICE SOURCE, character floor, voice delta, `[VOICE-CONFLICT]` |
| `references/lift.md` | The 11 lift moves and the per-mode budget |
| `references/flatness.md` | The 11 flat tells, threshold 3, and what the scanner can and cannot see |
| `references/drafting.md` | `action: draft` — writing from notes |
| `references/interview.md` | One round, ≤3 questions, plus the voice question |
| `references/surface.md` | Typography + RHYTHM; em dash read per model family |
| `references/fingerprints.md` | STORYSCOPE fiction pin (Sonnet 4.6) + 2026 nonfiction tics + editor self-audit |
| `references/story-bible-template.md` | Novel mode: canon, characters, timeline |
| `references/sources.md` | Evidence, URLs, access dates |
| `examples/` | Worked rewrites, each naming the lift moves it spent |
| `evals/` | Twenty cases with graders |
| `scripts/scan.mjs` | Optional report-only scanner (Node 18+) |
| `CHANGELOG.md` | Release history |
| `LICENSE` | MIT, with upstream copyright lines |
| `NOTICE.md` | What was inherited, from where, and what was not taken |

Do not commit a filled `references/style-profile.md` or `references/story-bible.md`. Both are gitignored. `git clean -fdx` will delete them; back them up first.

## Calibration

3–5 texts you wrote without AI, 2,000+ words, samples that predate your AI use. Save as `references/style-profile.md` from the template. Epistemics stay on: a style profile cannot authorize invented facts. It is the first entry in VOICE SOURCE, so once it exists nothing else is consulted for register.

For `copy`, a brand voice doc plays the same role. For `novel`, fill `references/story-bible.md` from the template — but that holds facts, not style, and the editor only ever reads from it.

## Fiction convergence

Eleven words appear in 88.3% of unguided model stories: *Elias, Mara, Elara, keeper, clockmaker, baker, fisherman, librarian, mayor, conductor, lighthouse*. In `fiction`, `novel` and `poetry`, the skill reports hits once and **never edits them**. There is no name banlist and never will be: prompt-level banlists are measured to displace name concentration onto fresh names and to halve the share of real attested names. A lighthouse keeper called Elias is a legitimate story. Whether to keep him is the author's call.

## Attribution

LICENSE is the legal record and [NOTICE.md](NOTICE.md) the full attribution. This section is the short human version: what was inherited, what was not, and what is original.

### Original to this package

Copyright (c) 2026 Vinay. Genre router, eleven mode playbooks under `modes/`, the lift moves and budgets, the flatness list, STORYSCOPE rubric files, voice-preservation rules, evals, and `scripts/scan.mjs` are original to this skill.

### Adapted (MIT) — text and structure

**[asavvin-pixel/unslop](https://github.com/asavvin-pixel/unslop)** — MIT, Copyright (c) 2026 Afanasiy.

- **Taken:** the typography / vocabulary / structural split that the v1 skill was packaged around.
- **Not taken:** Afanasiy's repo as a drop-in skill; this package rewrote the workflow as an Agent Skill with a genre router.

### Ideas assimilated, not copied wholesale (MIT)

**[sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills)** — MIT, Copyright (c) 2026 Sergey Bulaev.

Taken from **linkedin-humanizer V3:** paragraph-density scoring, tier names, RHYTHM pass, ADD from source, over-correction guard, preserve list / `[VOICE-CONFLICT]`, “never swap a synonym from the same list.”

Taken from **linkedin-interviewer / repurposer / hook-extractor:** press soft answers, chase the reversal, extract a short spine, treat edited text as untrusted.

- **Dropped:** LinkedIn reach statistics, hook formulas, hashtag rules, detector-upload scripts.
- **Inverted here:** user override wins over every tier.

The LinkedIn-specific playbooks were not vendored. Only the editing mechanics above were carried into this general-purpose writer.

### Research cited, not code

Counts, papers, and access dates live in [references/sources.md](references/sources.md): Graphite AI Tells (including the Gemini 4 Argon update), the *Nature Human Behaviour* homogenization paper, STORYSCOPE arXiv:2604.03136, Hamilton & Mimno's EMNLP 2026 convergence paper, "Voice Under Revision" arXiv:2604.22142 (the flatness markers and `--compare`), "The Last Fingerprint" arXiv:2603.27006 (em dash per model family), arXiv:2611.01284 (why there is no banlist), and Wikipedia:Signs of AI writing. Those sources are evidence for the lexicon, the lift moves, and the habits — not copied repositories.

## License

MIT. See [LICENSE](LICENSE) and [CHANGELOG.md](CHANGELOG.md).
