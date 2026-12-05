# Flatness

Tells are what the model put in. Flatness is what it took out. A page can score zero on [lexicon.md](lexicon.md) and still be unmistakably machine-written, because the giveaway is an absence.

**Last reviewed:** 2026-11-11.

**Evidence.** Three frontier models rewriting 300 personal narratives pushed all 13 stylometric markers in the same direction: function words and first-person pronouns down, vocabulary diversity, word length and punctuation elaboration up, contractions down about 31%. Voice-preserving prompts cut the magnitude by ~32% and did not change the direction. Counts and citation in [sources.md](sources.md). Over-cutting reproduces the same signature, which is why this file sits in SELF-CHECK and not in CUT.

---

## The flat tells

Each is a thing missing, so none of them can be fixed by deleting. Fix by going back to [lift.md](lift.md).

1. **No first person where the author had one.** The stake left the sentence. Watch for "one might argue" standing where "I think" stood.
2. **Contractions gone.** "don't" became "do not" across the whole text, with no register reason.
3. **Uniform emphasis.** Every sentence pulls the same weight. No paragraph is the one that matters.
4. **Vocabulary inflated.** Longer words doing the same work: "use" → "utilise", "start" → "commence". Lexical diversity went up and precision went down.
5. **Reasons compressed out.** Claims survive; the *because* behind them was summarised away.
6. **No slack.** Not one sentence written at half pressure. Everything is squeezed to maximum punch — clean slop.
7. **Hedges smeared or absent.** Confidence is uniform across the text. Real knowledge is uneven.
8. **No particulars.** Categories replaced instances: "the team", "a tool", "stakeholders".
9. **Nothing risky left.** No line a committee would delete. No joke, no grudge, no admission.
10. **Punctuation standardised.** Every dash normalised, every aside flattened into a clause, every one-line paragraph merged.
11. **Register averaged.** The text could now have been written by anyone in the genre — the homogenisation failure in [voice-preservation.md](voice-preservation.md).

---

## Threshold

**3 or more flat tells → the text is flat.** Then:

- **AI-drafted or mixed text:** go back to LIFT and spend the mode's budget. Report that you did.
- **Author-written text:** this is your own damage. **Revert** the edits that caused it, starting with the largest. Do not lift over the top of an author's voice you just sanded off.
- **Either way:** say so in the report. "Flat: 4 tells (first person, contractions, no slack, no particulars) — lifted 3 moves" is a useful line.

Fewer than 3: note them if they are cheap to fix, otherwise leave the text alone. Flatness is a diagnostic, not a quota.

---

## Scanner support

`node scripts/scan.mjs <file>` reports the document-level `flatness` block: contraction density, first-person density, mean word length, comma and dash density, sentence-length spread, and the count of machine-flat paragraphs. It cannot see missing reasons, missing risk, or averaged register — items 5, 9, and 11 are read by a person.

`--compare <before> <after>` checks seven of those markers across a pair of files and flags **normalizing drift** when 3 or more move in the documented LLM direction. Use it on your own edits:

```
node scripts/scan.mjs --compare draft-before.md draft-after.md
```

A faithful pass moves 0–2 markers. If your "cleanup" moved 3 or more, you flattened the author.

**What counts as a move** scales with length, because every marker is a rate over a word count and a short text swings on one clause. The threshold is 5% at essay length, about 11% at 120 words, about 23% at 30. The tool prints the figure it used. Below roughly 100 words, read the numbers and ignore the verdict.

The markers are also only valid as a *pair*: they measure the distance travelled, not the quality of either end. Comparing an AI draft with a good rewrite usually moves nothing, because the draft already sits where the models sit.
