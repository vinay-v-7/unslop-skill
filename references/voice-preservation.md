# Voice preservation

Anti-flat rules. Load unless the text is AI-drafted (SKILL.md load map). Patterns on the tells list are not voice.

**Last reviewed:** 2026-11-11.

**Meta-risk.** Homogenization is the failure mode this file exists to prevent: LLM rewriting keeps meaning and compresses style. Three frontier models rewriting the same 300 narratives moved all 13 stylometric markers the same way, and a voice-preserving prompt cut the size of the effect by about a third without changing its direction. Citations in [sources.md](sources.md). A "clean" pass that could have been run on any author has failed.

---

## VOICE SOURCE

Before any edit, decide where the register comes from. **First match wins**, and the match is announced in the reading line:

1. `references/style-profile.md`, if it exists
2. The author inventory below (7 moves, quoted from this text)
3. A sample the user supplies in the conversation
4. Instructions the user has already given in this conversation
5. The mode file's **Register card** — the fallback, and the weakest

Never blend sources. Never fall through to the register card because the profile is thin; a thin profile still wins on the entries it has.

**Voice default by provenance.** Author-written or unknown → `faithful`. AI-drafted, mixed, or `action: draft` → `lift`. Academic and technical → `faithful` always. `faithful` means cut tells and stop; `lift` unlocks [lift.md](lift.md) at the mode's budget. An explicit `voice:` token overrides all of it.

---

## Preserve list

Do not sand off, even when they look messy:

- Plain is / has / uses
- Plain verbs and true superlatives the author actually wrote
- Honest hedges sitting on real uncertainty
- Lowercase sentence starts, `..` pauses, one-line paragraphs (short-form)
- Deliberate fragments, parenthetical asides, self-interruptions
- Swearing, jokes, risk-taking opinions
- Named people, numbers, places, tools from the source
- Dialogue, including ungrammatical dialogue
- Explicit emotion labels in fiction ("She was angry.")
- Field jargon and its spelling
- The author's actual first-person (`I think`, `I was wrong`)

---

## Voice inventory (KEEP)

Before editing, list at most **7 signature moves** from this text (or from `references/style-profile.md` if it exists). Each move needs an example quote. No quote, not a move.

Typical slots: opener habit, sentence-length preference, humor, hedging style, paragraph shape, taboo words, how they close.

Protect those seven through every later pass. If an edit would spend one, revert that edit.

---

## Character floor

The output keeps at least as many of each as the input had:

- specifics (names, numbers, dates, tools, places)
- opinions with a stake
- humor beats
- risk-taking lines (claims a committee would delete)

Missing ones are asked for via [interview.md](interview.md), never invented. A flourish is allowed only if it comes from the author's material.

---

## Voice delta

After editing, compare before and after on: specifics, opinions, humor, register, inventory moves. Any loss reverts that edit. Tells from [lexicon.md](lexicon.md) do not count as voice, so removing them is not a loss.

Then run the flat read: [flatness.md](flatness.md), 11 tells, threshold 3. On author text a flat verdict means **revert**, not lift. `node scripts/scan.mjs --compare <before> <after>` measures the markers the models move; 3 or more in the LLM direction is normalizing drift and the pass has failed regardless of how clean the output looks.

---

## Over-correction guard

- Edits stay proportional to problems found. A clean page gets two or three touches, not a quota.
- Zero dashes, zero triads, zero fragments, every sentence 8–20 words: that pattern is itself a tell. Restore variance the author had; do not manufacture a long/short seesaw.
- When unsure whether a pattern is the author's or the model's, leave it.
- Never swap in a synonym from the same lexicon list, or a stock substitute ("delve" → "dive deep").
- Forbidden insertions: sincerity openers ("let me be honest"), hedges the author did not write, new hooks, closing questions, stock slack lines ("We'll see.", "Yeah, that would be nice.") copied from [prose-benchmarks.md](prose-benchmarks.md).

---

## `[VOICE-CONFLICT]` format

When a structure-family hit (reveal bridge, negative-parallel, corrective-framing, disclaimer) appears in **author-written** text, do not silent-substitute.

```
[VOICE-CONFLICT] "<quoted span>" · left in · could be the author; say so if you want it gone
```

Cap at 3 per report. Fiction dialogue: leave, no flag.

---

## User override

If the user says the text is fine, stand down. Report remaining tells only if they ask. Override beats every tier.
