# Changelog

## 3.0.0 — 2026-12-06

Lift as well as cut. v2 could get a page clean; it could not get a person back onto it. v3 adds the positive half of the pipeline, three modes, and a size axis.

- **Added — the lift half.** `references/lift.md` (11 moves, per-mode budgets) and `references/flatness.md` (11 flat tells, threshold 3). `LIFT` replaces `ADD` in the pipeline, which is now `STAND DOWN → READ → SPINE → KEEP → VOICE SOURCE → STRUCTURE → CUT → LIFT → RHYTHM → SELF-CHECK → REPORT`. The report carries a `Lifted:` line with up to three of the boldest added lines, so the author can veto them.
- **Added — `voice` token.** `faithful` cuts and stops; `lift` opens the mode budget. Provenance sets the default: author-written or unknown → `faithful`, AI-drafted or mixed → `lift`. Academic and technical are `faithful` always and have a lift budget of zero.
- **Added — VOICE SOURCE.** An explicit first-match order for where register comes from: style profile → author inventory → user sample → the user's instructions → the mode's new **Register card**. No blending.
- **Added — modes.** `novel` (one chapter per pass, story bible, cross-chapter continuity, dialogue audit report-only unless the `dialogue` token), `copy` (landing pages, product pages, UI strings, ads; prices, legal lines, interpolated variables and ICU branches byte-stable), `spoken` with `script` as an alias (ear writing, screenplays, protected names, thanks, cues and stage directions, a mandatory read-aloud test). Every mode now has a Register card, a "Lift here" budget, a "Flat tells here" list, and a worked before/after lift pair.
- **Added — size axis.** `micro` / `short` / `standard` / `long` / `book`, which sets what loads rather than what is good. `book` means one chapter or section per pass; fiction hands off to novel.
- **Added — references.** `drafting.md` for `action: draft`. `story-bible-template.md` for novel mode (gitignored once filled, like a style profile).
- **Added — fiction convergence, report only.** The eleven Core tokens from Hamilton & Mimno (EMNLP 2026) — Elias, Mara, Elara, keeper, clockmaker, baker, fisherman, librarian, mayor, conductor, lighthouse — present in 88.3% of 20,000 unguided model stories. The scanner reports them in fiction, novel and poetry; the skill never edits, renames, or suggests a replacement. **There is no name or word banlist for fiction**, because prompt-level banlists are measured to displace name concentration onto emergent names and to halve the share of real attested names (arXiv:2611.01284).
- **Added — scanner.** `--compare <before> <after>` flags **normalizing drift** when 3 or more of 7 stylometric markers move in the direction every frontier model moves them (arXiv:2604.22142). Document-level flatness summary on every run. New mode tokens `novel`, `copy`, `spoken`, `script`. Version 3.0.0.
- **Added — evals.** Ten more cases, twenty in total: `ai-draft-lift`, `lift-no-facts`, `fiction-not-thinner`, `novel-chapter-bible`, `copy-landing`, `ui-strings`, `spoken-toast`, `author-drift`, `faithful-token`, `argon-tells`. New examples: `novel-chapter.md`, `copy.md`, `spoken.md`.
- **Changed — fiction is replace-don't-delete.** Narration cuts are replacements, with a **density floor of 90% of narration words**. Sensory invention in narration is explicitly allowed; events, characters and dialogue are proposals, never insertions.
- **Changed — KEEP.** Author text is keep-everything until a hit proves otherwise; the 7-move inventory is the defend-hardest list, not the limit of what is protected. CUT is hit-by-hit and touches at most 15% of sentences unless asked. A score-≥3 paragraph in an AI draft is rebuilt from its spine plus a texture list, not reworded.
- **Changed — em dash is read per model family.** Opus 5.x under 1% of the human rate, Astra ~12%, Argon ~62% and five times Astra. The mechanism is markdown leaking into prose (arXiv:2603.27006), so the rate is a fingerprint of fine-tuning rather than a defect. Counted once by the scanner; the duplicate `dash-em-unicode` row is gone.
- **Changed — lexicon refreshed and renamed.** The year-stamped lexicon filename is now just `references/lexicon.md`; the file dates itself with **Last reviewed** instead. New rows across tradeoff, significance, corrective-framing, disclaimer, superlative, intensifier, helpfulness, transition, hedge and evaluative families, plus a Gemini 4 Argon `stock` section (3,248 tells; "half the battle", "bridges the gap", "crystal clear", "gold standard", mannered prose at 2.9× the human score). New `convergence` action.
- **Changed — editor self-audit names its own family.** fingerprints §3 now asks the running model to identify whether it is Opus-, Astra-, or Argon-shaped and to audit that row hardest.
- **Changed — habits.md** gained a "Signs of human writing" list: the positive evidence whose absence is the real finding.
- **Changed — interview.md** gained the voice question, the only question in the file that is not about facts.
- **Fixed — fiction apostrophe mask.** A single quote now counts as dialogue only when it opens after whitespace or a line start and closes before whitespace or punctuation. v2 masked everything between the apostrophe in "didn't" and the next one in "hadn't", silently hiding real tells in narration.
- **Fixed — `frame` patterns never matched.** Trimmed frame parts left no room for the space before the closing part, so rows like `why _ matters` and `is more than a _ it` — one of the headline Opus 5.5 tells — were dead in v2.
- **Changed — portable frontmatter.**
  - `disable-model-invocation` is gone from `SKILL.md`, because the Agent Skills reference validator rejects it.
  - Explicit-only invocation now rests on a narrower description, on a new `agents/openai.yaml` (`allow_implicit_invocation: false`, honoured by Codex), and on STAND DOWN.
  - Claude Code users who want the hard switch can add the key to their local copy (see README).
  - `metadata.version` is quoted, because the spec says values are strings.
- **Changed — install.** The README documents the shared `.agents/skills/` path (Codex, Copilot, Cursor, Gemini CLI) beside Claude Code's `.claude/skills/`. New `NOTICE.md`.
- **Removed.** The `ADD` pipeline step (superseded by LIFT), the year-stamped lexicon filename, and the last references to v1's single surface-level pass.

## 2.0.0 — 2026-11-02

Genre-aware rewrite. Router plus eight mode playbooks. Voice preservation is first-class.

- **Added.** `modes/` (short-form, essay, article, longform-nonfiction, fiction+poetry, business, academic, technical). The dated lexicon, `habits.md`, `voice-preservation.md`, `interview.md`, `sources.md`. Optional `scripts/scan.mjs`. Ten eval cases.
- **Changed.** Pipeline is SPINE → KEEP → STRUCTURE → CUT → RHYTHM → ADD → SELF-CHECK. Density scoring replaces zero-hit scrubbing. Em dash demoted to a weak signal. User override wins. STORYSCOPE fiction fingerprints remain pinned to Sonnet 4.6, stated plainly.
- **Removed.** `references/blacklist.md` (18/19 heading bug; replaced by habits + lexicon). Length-only routing.

## 1.0.0 — 2026-09-29

Initial public release of writing-skill (`unslop`): a single surface-level pass plus STORYSCOPE phases, length gate, style-profile template.
