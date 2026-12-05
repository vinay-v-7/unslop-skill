# Mode: novel

Load when: a chaptered manuscript, a book-length draft, or more than one file of the same story. Token: `novel`. [fiction](fiction.md) hands off here at `book` size.
Default tier: strict on **narration only**
Default volume: careful
Default voice: faithful (author) / lift (AI-drafted or mixed)
Typical size: book
Structural phases: STORYSCOPE A→B→C per chapter, and the cross-chapter checks below.

Everything in [fiction](fiction.md) applies — replace-don't-delete, the 90% density floor, the sensory carve-out, dialogue unscored, convergence report-only. This file adds what only exists at book length.

## 1 One chapter or scene per pass

Never the whole manuscript in one go. The unit of work is a chapter, or a scene inside a long chapter.

- Announce which chapter you are in, every pass.
- Finish the pipeline on that chapter before opening the next one.
- The lift budget is **3 moves per chapter**, and it resets. Do not spend chapter four's budget in chapter one.
- A manuscript-wide "cleanup" is how a book loses its voice in a weekend. Refuse it; offer a chapter order instead.

## 2 Story bible first

Before editing any chapter, read or build `references/story-bible.md` from [story-bible-template.md](../references/story-bible-template.md). It holds names and their spelling, POV and tense, ages, places, timeline, and the author's own rules.

The bible is **facts**. Style yes, facts never: you read from it and never write canon into a chapter from it. A chapter that contradicts the bible produces a report line, not an edit:

```
[CONTINUITY] ch.7 "the depot moved in June" · bible says March (ch.2) · untouched; which is right?
```

If no bible exists and the author will not supply one, say that cross-chapter checks are off and do only the single-chapter work.

## 3 Register card

Last resort only, and weaker here than anywhere: a novel's register is in the manuscript. Read two chapters before you accept this card. Narration in the POV character's diction, chapter opens in scene, chapter ends on an action or an unanswered beat.

## 4 Cross-chapter checks

Run after the chapter pass, against the bible. All of these are **report-only**.

1. **Continuity.** Names and spellings, ages, dates, distances, objects, who knows what.
2. **POV and tense.** A drift mid-chapter is usually the model's, not the author's; a drift between chapters is often deliberate.
3. **Escalation across chapters.** STORYSCOPE's flattest axis. Does chapter 12 raise the stakes above chapter 4, or restate them?
4. **Repetition of beats.** The same reconciliation, the same rainstorm, the same realisation twice.
5. **Chapter-ending shape.** If every chapter ends on a quiet understanding, that is the house tell, not a rhythm.
6. **Convergence across the book.** One `[CONVERGENCE]` line for the whole manuscript, not one per chapter.

## 5 Dialogue audit — report only unless `dialogue`

By default dialogue is byte-stable and **not** edited, exactly as in fiction mode. The audit reports; it does not touch.

Checks, against the bible's speech habits: does each character still sound like themselves; are contractions and dialect spellings consistent per character; do two characters share one voice; does anyone deliver exposition they would not say.

With the explicit `dialogue` token, and only then, dialogue becomes editable — and even then: no new lines, no new information, no corrected grammar that was a character's grammar. Say in the report that the token was used.

## 6 Flat tells here

The fiction list, plus:

- Chapter openings normalised to one shape
- Two characters' dialogue converged on one register
- Narration distance pulled back from close third to reportage
- Chapter lengths evened out

## 7 Lift here

Budget: **3 moves per chapter** ([lift.md](../references/lift.md)). Preferred: Uneven emphasis · Particular over generic · Wit by understatement. Sensory invention allowed in narration; events, characters, and dialogue are proposals.

## 8 Lift, before and after

Before: *Chapter Eleven. The morning brought with it a sense of quiet anticipation, and the house seemed to hold its breath.*

After (Particular + Uneven emphasis): *Chapter Eleven. Someone had left the back door open all night and the kitchen was cold enough to see your breath in.*

The house no longer holds its breath; the cold does the work. The open door is a sensory invention, which narration allows. Nobody new arrived and nothing happened that the chapter did not already contain.

## 9 Voice moves

- Required: POV, tense, names and their spelling, canon from the bible
- Allowed: per-chapter lift at budget; one proposal list per chapter in the report
- Forbidden: whole-manuscript passes, renaming on convergence, editing dialogue without the token, writing canon into a chapter

## 10 Questions to ask the author

Which chapter do you want first? Is there a bible, an outline, or a series note? Anything in the book that must not change? Do you want the dialogue audit acted on or just reported?

## 11 Mode final check

One chapter touched. Narration at or above 90% of its words. Bible read, not written to. `[CONTINUITY]`, `[CONVERGENCE]`, and dialogue-audit lines reported and untouched. Lift at 3 or fewer for this chapter.

## References to load

This file plus [fiction.md](fiction.md). Voice file unless AI-drafted. Strict+: habits, lexicon, surface. Named extras: story-bible-template.md (or the filled bible), structural.md, fingerprints §1. Lift file when voice is `lift`. Flatness in SELF-CHECK. Optional style-profile.
