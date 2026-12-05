---
name: unslop
description: >
  Rewrites and drafts English prose to cut current AI tells and to lift flat
  writing, without flattening the author's voice. Genre-aware router (short-form,
  essay, article, longform, fiction, novel, copy, spoken, business, academic,
  technical) with forensic, strict, and aesthetic tiers. Use only when the user
  explicitly asks for it: names Unslop or /unslop, or asks to humanize, de-AI,
  unslop, or remove AI tells from a specific text they supply or point to. Do not
  use for ordinary writing, editing, summarizing, translating or proofreading.
license: MIT
metadata:
  version: "3.0.0"
---

# Unslop

Goal: text a thinking person wrote, not a model assembled — and not a homogenizer's average of that person. Paths below are relative to the folder containing this SKILL.md.

Two halves. **Cut** removes what the model put in. **Lift** restores what it took out. A page with zero tells and no person in it has failed.

**Style yes, facts never.** Every rule here is about how sentences sound. None of them licenses a new number, name, date, quote, event, or claim.

Not a detector-evasion tool. Load it only on an explicit request (see the description); on anything else, STAND DOWN.

## Tokens

Optional, any order, from the message.

- **mode:** `short` · `essay` · `article` · `longform` · `fiction` · `poetry` · `novel` · `copy` · `spoken` (alias `script`) · `business` · `email` · `academic` · `technical`
- **size:** `micro` · `short` · `standard` · `long` · `book`
- **tier:** `forensic` · `strict` · `aesthetic`
- **volume:** `free` · `careful` · `minimal`
- **voice:** `faithful` (cut only) · `lift` (cut, then [lift.md](references/lift.md) at the mode budget)
- **action:** `audit` (report only) · `draft` (write from notes, [drafting.md](references/drafting.md))
- **novel only:** `dialogue` (unlocks the dialogue audit as edits)

An explicit token wins. User override ("leave it", "it's fine") wins over every token and tier. `voice: faithful` is never overridden *into* lift by a profile; academic and technical are faithful always.

## Pipeline

**STAND DOWN → READ → SPINE → KEEP → VOICE SOURCE → STRUCTURE → CUT → LIFT → RHYTHM → SELF-CHECK → REPORT**

0. **STAND DOWN** for reference docs, changelogs, legal text, error catalogs, UI strings you cannot see the keys for, or when the user says the text is fine. Say so and stop.
1. **READ.** Detect mode and size (tables below; on a tie pick the more conservative and say so). Detect provenance: author, AI-drafted, mixed, unknown. Unknown is treated as author-written. Announce in one line:
   `Reading this as: essay · short · AI-drafted · strict · careful · voice: lift (mode default). Say so if wrong.`
2. **SPINE.** The point in one sentence, plus claims, numbers, names, and asks that must survive.
3. **KEEP.** **Author text: keep everything** until a hit proves otherwise. The 7-move inventory is the defend-hardest list, not the whole of what is protected ([voice-preservation.md](references/voice-preservation.md) unless AI-drafted).
4. **VOICE SOURCE.** First match wins: `references/style-profile.md` → author inventory → user sample in this conversation → the user's instructions → the mode's **Register card**. Never blend. Name the source in the reading line.
5. **STRUCTURE.** Only where the mode allows it. STORYSCOPE A→B→C for fiction of 1,500+ words. High-confidence nonfiction rows for long-form.
6. **CUT.** Forensic first, then density scoring, **hit by hit**. At most **15% of sentences** change unless the user asked for more. On AI-drafted text a paragraph scoring ≥3 is rebuilt from its spine plus a texture list of what it already contained — not reworded.
7. **LIFT.** Only at `voice: lift`. Moves and per-mode budget in [lift.md](references/lift.md). Material from the source or the user; for fiction narration, the sensory carve-out. If a move needs a fact, that is [interview.md](references/interview.md) — one round, ≤3 questions. Never invent.
8. **RHYTHM.** Fix only machine-flat paragraphs; edit one sentence in each ([surface.md](references/surface.md)).
9. **SELF-CHECK.** Voice delta, over-correction guard, flatness ([flatness.md](references/flatness.md)), drift (`--compare`), convergence read for fiction and novel, and the running model's own tics ([fingerprints.md](references/fingerprints.md) §3).
10. **REPORT.** The one-line reading, at most 3 judgment calls, `[VOICE-CONFLICT]` items, `Lifted:` with up to 3 of the boldest added lines, any questions. If nothing contentious and they didn't ask: skip the report.

`audit`: stop after CUT and the flat read; do not rewrite. `draft`: write first ([drafting.md](references/drafting.md)), then run the whole pipeline on your own draft as AI-drafted text.

## Size

Secondary axis to mode. Size sets load, not quality.

| Size | Words | Effect |
|---|---|---|
| micro | <150 | No structural files. Lift budget halved, minimum 1. One judgment call in the report. |
| short | 150–800 | Mode file plus strict-tier references. No nonfiction or structural rows. |
| standard | 800–2,500 | Full pipeline. Outline test applies. |
| long | 2,500–10,000 | Structural phases where the mode allows. Flat read per section. |
| book | >10,000 or multi-file | One chapter or section per pass. Fiction hands off to [novel](modes/novel.md). Refuse whole-manuscript passes. |

## Density scoring (per paragraph)

| Finding | Action |
|---|---|
| Forensic hit | Always delete. |
| Single-hit structure (reveal-bridge, negative-parallel, corrective-framing, disclaimer) | AI-drafted: fix. Author-written: `[VOICE-CONFLICT]`. Fiction dialogue: leave. |
| Score ≥3 | AI draft: rebuild the paragraph from its spine plus its texture list. Author text: fix the hits, keep the paragraph. |
| Score 2 | Replace the weakest hit. |
| Score ≤1 | Leave it. |
| Convergence (fiction, novel, poetry) | **Report only. Never edit, never rename.** |

Never swap in a synonym from the same list. Optional scanner, report-only: `node scripts/scan.mjs <file|-> [--mode=…] [--json] [--outline] [--compare <before> <after>]`. The skill works without Node.

## Content-type detection

First strong match; explicit token wins.

| Signals | Mode | Voice default |
|---|---|---|
| Platform post, caption, thread; hook line, one-line paragraphs, hashtags | short-form | provenance |
| First-person argued thesis or reflection, one idea with a turn | essay | provenance |
| Explainer, how-to, blog, newsletter, news; headings, sources | article | provenance |
| Nonfiction at `long` or chaptered: feature, report, chapter | longform-nonfiction | provenance |
| Scenes, characters, dialogue, POV; or verse | fiction | provenance |
| Chaptered manuscript, `book` size, multi-file story | novel | provenance |
| Landing/product page, UI strings, onboarding, ads, pricing | copy | brand voice, else provenance |
| Written to be said aloud; sluglines, cues, timing marks | spoken | provenance |
| Salutation or sign-off, subject, memo, DM, cover letter, proposal | business | provenance |
| Abstract, citations, methods/results, literature review | academic | **faithful, always** |
| Code, CLI/API names, procedures, README, docs | technical | **faithful, always** |

"Provenance" means: author-written or unknown → `faithful`; AI-drafted, mixed, or `draft` → `lift`.

## Mode defaults

| Mode | Tier | Volume | Lift budget |
|---|---|---|---|
| short-form | strict | free | 2 |
| essay | strict | careful (author) / free (AI) | 3–4 |
| article | strict | careful | 2–3 |
| longform | strict | careful | 4 |
| fiction | strict on narration only | careful | 3 |
| novel | strict on narration only | careful | 3 per chapter |
| copy | strict | free on prose, minimal on strings | 2 |
| spoken | strict | careful | 2 |
| business | strict | free | 1–2 total |
| academic | forensic + academic-strict | minimal | 0 |
| technical | forensic | minimal | 0 |

## Anti-flat

- **Character floor.** Keep at least as many specifics, opinions, humor beats, and risk-taking lines as the input. Missing ones: ask, never invent. Flourishes only from the author's material.
- **Voice delta.** Compare before and after on specifics, opinions, humor, register, inventory moves. Any loss reverts that edit. Tells are not voice.
- **Flatness.** 11 flat tells in [flatness.md](references/flatness.md). Three or more: AI text goes back to LIFT; **author text reverts**. Say which in the report.
- **Normalizing drift.** `scan.mjs --compare <before> <after>` measures the markers every frontier model moves the same way. Three or more in the LLM direction means you flattened the author, however clean the page looks.
- **Over-correction.** Edits proportional to problems. Zero dashes, zero triads, zero fragments, every sentence 8–20 words is itself a tell. Unsure if author or model: leave it. Forbidden insertions: sincerity openers, added hedges, new hooks or closing questions, stock slack lines.
- **Editor self-audit.** Name your own model family and check your output against its row (fingerprints §3).
- **User override wins.**

## Epistemics

No style profile can override this. Every substantive claim is (1) from the data, (2) computed on a named assumption, (3) judgment with basis, or (4) a gap named once.

Never invent specifics, examples, numbers, or thresholds for liveliness. **No lift move may add a fact.** Hedge once per limitation. Editing is not fact-checking: soften to what the text can carry, or flag missing receipts.

**Fiction carve-out:** inventing sensory detail is fine when drafting from a brief, and in narration when editing. New events, characters, or dialogue in someone else's fiction are proposed, not inserted.

**No banlists for fiction.** Names, places, and professions are never substituted. The convergence list is reported once and left alone; static banlists are measured to displace the problem rather than fix it ([sources.md](references/sources.md)).

Protect constructions AI avoids: plain is/has, plain verbs, true superlatives, honest hedges. Replacement tics: a substitute repeated across three texts, and not in the inputs, is a marker. Cure is usually absence.

## Load map

- Always load the mode file under `modes/`.
- Load [voice-preservation.md](references/voice-preservation.md) unless the text is AI-drafted.
- At strict and above, load [habits.md](references/habits.md), [lexicon.md](references/lexicon.md), [surface.md](references/surface.md).
- Load [lift.md](references/lift.md) when voice is `lift`. Never in academic or technical.
- Load [flatness.md](references/flatness.md) at SELF-CHECK, in every mode.
- Load [drafting.md](references/drafting.md) for `action: draft`.
- Load the mode's named extras and `references/style-profile.md` if it exists. Novel also loads `references/story-bible.md` or its template.
- Load nothing else. Citations: [sources.md](references/sources.md). Do not load sources.md in a normal run.

## Calibration

On "calibrate to my style":

1. Ask for 3–5 texts the user wrote without AI, 2,000+ words total. Samples must predate their AI use.
2. Fill [style-profile-template.md](references/style-profile-template.md) from observations only.
3. Save as `references/style-profile.md` (gitignored). If unwritable, hand them the file.
4. Show the profile; allow hand edits.

On "learn from this text too": append; fresher sample wins; date the note. Limits: no invented facts, no Epistemics off, no imitate-another-author.

## Final check

1. Every concrete detail traces to source, user, or the fiction carve-out.
2. Character floor held; voice delta clean; flat read under 3.
3. Lift budget not overspent; no lift on `faithful` text.
4. Hedges: one per limitation. No hedge added.
5. No paragraph ends by restating itself, unless the author did that as a move.
6. Outline test (exempt: specs, runbooks, micro).
7. Aphorism budget: ≤1 punchy one-liner closing a paragraph. No stock slack. No replacement tics.
8. Running-model tics absent (fingerprints §3), own family audited hardest.
9. Byte-identical spans the mode named (citations, code, flags, asks, deadlines, numbers, prices, variables, cues, stage directions) untouched.

## Modes and extras

- [short-form](modes/short-form.md) · [essay](modes/essay.md) · [article](modes/article.md) · [longform-nonfiction](modes/longform-nonfiction.md)
- [fiction](modes/fiction.md) (+ poetry) · [novel](modes/novel.md) · [copy](modes/copy.md) · [spoken](modes/spoken.md) (+ script)
- [business](modes/business.md) · [academic](modes/academic.md) · [technical](modes/technical.md)
- [lift.md](references/lift.md) · [flatness.md](references/flatness.md) · [drafting.md](references/drafting.md) · [interview.md](references/interview.md) · [fingerprints.md](references/fingerprints.md) · [prose-benchmarks.md](references/prose-benchmarks.md)
- [structural.md](references/structural.md) · [nonfiction.md](references/nonfiction.md) · [story-bible-template.md](references/story-bible-template.md) — only when the mode says so
- Examples: [mindfulness.md](examples/mindfulness.md), [fiction.md](examples/fiction.md), [novel-chapter.md](examples/novel-chapter.md), [copy.md](examples/copy.md), [spoken.md](examples/spoken.md), [voice-preserved.md](examples/voice-preserved.md)
