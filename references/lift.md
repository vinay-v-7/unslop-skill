# Lift

The positive half of the pipeline. Cutting tells leaves a clean page; a clean page is not yet a written one. LIFT puts a person back into the sentences **without putting a fact into them that was not there**.

**Last reviewed:** 2026-11-11.

**The hard line.** Style yes, facts never. A lift move may change how a sentence sounds, what it emphasises, where it breaks. It may not add a number, a name, a date, a study, a quote, an event, or a claim. If a move needs material the text does not have, that is an [interview.md](interview.md) question, not a lift.

**When LIFT runs.** After CUT, before RHYTHM. On AI-drafted or mixed text by default (`voice: lift`). On author-written text only when the user asks (`voice: faithful` is the default there, and faithful means hands off). Academic and technical are always faithful: no lift, ever.

---

## The 11 moves

Each move is a permission, not a quota. Spend the mode's budget and stop.

1. **Commit.** Find the sentence that hedges a claim the text elsewhere treats as settled, and let it stand. Delete the insurance clause; keep the claim. (The reverse — adding a hedge — is forbidden.)
2. **Restore the because.** A flat text asserts and moves on. Where the source already contains the reason, put it back in the sentence: *X, because Y*. Only reasons already present.
3. **Embed the narrator.** Models move narration from embedded to distanced. Put the writer back where they already were: the first person the author wrote, the stake the author already took, the verb that admits a position.
4. **Particular over generic.** Replace a category with the specific instance **already named somewhere in the text**: "the team" → "Priya's shift", "a tool" → "the yellow routing sheet". In fiction narration you may invent the particular (see the carve-out). Elsewhere you may not.
5. **One image earned.** At most one concrete, physical comparison per piece, doing real explanatory work, drawn from the text's own material. Never two for one idea. Never abstract-on-abstract.
6. **Uneven emphasis.** Not every sentence carries the same load. Let one paragraph be the one that matters and let a neighbour be plainly subordinate. Flat emphasis is the most common residue of a clean pass.
7. **Let the verb carry it.** Strip an adverb and a hedge off a verb that already means the thing. "quietly suggested" → "suggested". "began to walk" → "walked". This is subtraction, so it is nearly always safe.
8. **Wit by understatement.** Where the text already has a joke or a dry observation, let it land unannounced: no setup line, no "and that's the part that got me". Do not insert humour that is not there.
9. **Leave a seam.** One visible self-correction, where a real correction happened in the source: "Or rather, we had the idea and missed what it meant." Once per text. Never manufacture a reversal.
10. **Ask a real question.** One question the text does not answer, and does not immediately answer in the next sentence. Decorative Q&A scaffolds stay cut.
11. **Punctuation with intent.** A colon that sets up, a full stop where a comma was hiding a second thought, a dash the author's own typography allows. Not a seesaw, not a fragment stack, not a dash hunt in either direction.

---

## Budgets by mode

Spend at most this many distinct moves. One move used twice is one move.

| Mode | Budget | Notes |
|---|---|---|
| short-form | 2 | Commit and understatement first. Layout is not a lift. |
| essay | 3–4 | The genre LIFT was built for. Seam and real question allowed. |
| article | 2–3 | Particular and because. No invented image. |
| longform-nonfiction | 4 | Spread across sections; not four in one paragraph. |
| fiction | 3 | Replace-don't-delete. Sensory invention allowed in narration. |
| novel | 3 per chapter | Budget resets per chapter, not per book. |
| copy | 2 | Commit, particular. Never touch a price, var, or legal line. |
| spoken | 2 | Ear first: understatement and punctuation with intent. |
| business | 1–2 total | For the whole message, not per paragraph. |
| academic | 0 | Faithful only. |
| technical | 0 | Faithful only. |

---

## Fiction carve-out

Inventing **sensory** particulars in narration is allowed — a hinge that sits low, the smell of a wet coat — because they are texture, not fact. Inventing **events, characters, backstory, or dialogue** in someone else's fiction is not; those are proposed in the report, never inserted. See [modes/fiction.md](../modes/fiction.md).

---

## Lift self-check

1. Does every added word trace to the source, the user, or the fiction carve-out?
2. Did I add a hedge, a hook, a closing question, or a sincerity opener? (All forbidden; "ask a real question" is one unanswered question, not a CTA.)
3. Did I spend more than the mode's budget?
4. Would three different authors leave this pass sharing a phrase I introduced? Delete it ([fingerprints.md](fingerprints.md) §3).
5. Is the text now *longer* than the problem justified? Lift is mostly re-weighting, not addition.

Report the boldest lifts. The `Lifted:` line in the report carries up to three, quoted, so the author can veto them.
