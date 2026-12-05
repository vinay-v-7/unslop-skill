# Surface — typography and rhythm

Load at strict tier and above, with [habits.md](habits.md) and [lexicon.md](lexicon.md).

**Last reviewed:** 2026-11-11. Em dash is a **weak** signal and the direction now depends on which model wrote the text. Density is informational. Do not "fix" a single dash.

### Em dash by model family

Rates relative to pre-ChatGPT human writing; counts in [sources.md](sources.md).

| Family | Dash rate vs human | What a dash hunt costs you |
|---|---|---|
| Claude Opus 5.x | under 1% | Nothing to hunt. Dashes in this text are probably the author's. |
| GPT-6 Astra | ~12% | Near-absence is the tell, not presence. |
| Gemini 4 Argon | ~62%, five times Astra | Still below human. Cap only genuine excess. |
| Gemini 3.1 Pro | elevated | Pairs with formal transitions; cut the transitions first. |
| Human, pre-2023 | 1× (the baseline) | — |

The mechanism is markdown leaking into prose: the em dash is the one structural marker that survives an instruction to write plain prose, because it is already prose-legal. Rate is a fingerprint of fine-tuning, not a defect. Zero dashes across a long piece is as much a signal as too many.

---

## Typography

Defaults; a style profile may override (never Epistemics).

- **Em dashes:** weak, family-dependent (table above). Cap genuine excess (about 1 per 100 words) with a comma, colon, parentheses, or a rewrite — not a period, not a hunt-to-zero. Hyphens stay in compounds. Scanner counts the character once and reports density only.
- **Quotes:** pick one style and hold it. Default for web: straight.
- **Headings:** sentence case. Title Case On Every Word is the habit.
- **Bold:** only where the reader gets lost without it.
- **Lists:** flowing prose stays prose. Fewer than four items, keep as a paragraph.
- **Emoji** in headings/bullets: no, unless the genre demands it.
- **No "Conclusion" / "In summary" / "Overall"** restatements. End on a decision, next step, consequence, or stop.
- **Markdown / chatbot debris:** forensic. Delete silently. See lexicon leakage rows.

---

## RHYTHM pass

Fix only machine-flat paragraphs. Never manufacture burstiness. RHYTHM runs **after** LIFT, so most emphasis problems are already solved; what is left is mechanical.

A paragraph is machine-flat when it has ≥4 sentences and sentence-length SD is very low (scanner flags this). Then edit **one** sentence in that paragraph — lengthen or split — so a subordinate clause does real work. Leave the rest.

### The four rules

1. **One edit per flat paragraph.** Not two, and not a rewrite. If the paragraph needs a rewrite it was a CUT finding, not a rhythm finding.
2. **Variance is a diagnostic, never a target.** Do not chase an SD number. Human paragraphs of three mid-length sentences are fine.
3. **Borrow the author's own variance.** Look at their other paragraphs and match what they already do. If the whole text is uniform and the author wrote it, the text is uniform. Leave it.
4. **Subtract before you add.** Splitting a sentence or dropping a clause is safer than writing a new one. A new sentence in RHYTHM is a lift move spent out of order.

Do **not**:

- Alternate long / short / long / short across the piece (seesaw = humanizer fingerprint)
- Insert stock slack lines from [prose-benchmarks.md](prose-benchmarks.md)
- Stack fragments. At most **2** fragments in the whole text, unless the author already used more (then KEEP)
- Turn "The X? Y." reveals into a rhythm trick; those are reveal bridges — cut them
- Force a variance target. Variance is a diagnostic. Human paragraphs of three mid-length sentences are fine

Standalone fragments: "Worth it." once can be voice. Three in a row is a pattern.

Layout is not rhythm. One-line paragraphs in short-form stay. See modes/short-form.md.

---

## Cut vs leave

| Class | Rule |
|---|---|
| Forensic leakage | Always delete |
| Structure family | SKILL.md density table (AI fix / author flag / fiction dialogue leave) |
| Stock openers / sincerity | Delete the frame; keep any fact that follows |
| Legacy GPT-4 word, isolated | Leave |
| One triad, one dash, one fragment | Leave |
| Machine-flat paragraph | Edit one sentence |

---

## 60-second scan

1. Forensic strings: `oaicite`, `turn0search`, `chatgpt.com`, `Would you like me`
2. Structure: `here's what`, `not just`, `not simply`, `the result?`
3. Significance tics: `this matters`, `why … matters`
4. Outline test: first sentence of every paragraph — tidy summary → machine-shaped (exempt specs)
5. Ending: recap or "Agree?" → cut
6. Rhythm: any paragraph of identical-length sentences → one edit
7. Character floor: specifics still there?
