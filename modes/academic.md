# Mode: academic

Load when: abstract, citations, methods/results, literature review. Token: `academic`.
Default tier: forensic + academic-strict
Default volume: minimal
Default voice: **faithful, always.** No lift, no exceptions, no token override.
Typical size: any
Structural phases: none

## 1 What good human writing looks like here

Claims scaled to evidence. Citations point at specific works. Methods can be passive and dull. Hedging marks a real limit. Jargon is field language, not decoration.

## 2 Register card

Last resort only, and barely needed: the genre is the register. Field conventions win over every default in this skill. IMRaD order, passive in methods, hedges that mark real limits, citations in the journal's style. Where the field and this skill disagree, the field wins.

## 3 Tells that matter most

1. Forensic leakage (cutoff language, chatbot artifacts)
2. Overclaiming ("cannot be overstated", causal language from correlational data)
3. "Sits at the intersection of"
4. Adverb inflation ("clearly demonstrates", "strongly suggests" without numbers)
5. Significance tics ("this matters", "why X matters") in a paper
6. Corrective framing as a topic sentence habit
7. Outlook / "future directions" boilerplate with no programme

## 4 Not tells here (protect)

- "Utilize" and other field verbs
- Stacked transitions in a literature review
- Passive voice in methods
- Formal hedging (`may`, `to our knowledge`, `suggests`)
- IMRAD headings, abstracts, keywords
- **Citations, stay byte-identical** (keys, years, dois, quotes)

## 5 Flat tells here

Report them; do not fix them. Flat academic prose is often correct academic prose. The one worth a line in the report: hedges that used to sit on specific claims now smeared across the whole discussion — that is a meaning change disguised as style, and it goes back to the author.

## 6 Lift here

**None.** Budget zero. `voice: faithful` is not overridable in this mode, including by a style profile or an explicit token. If the user insists, say that lift is off in academic mode and offer `audit` instead.

## 7 Lift, before and after

There is no after. The one permitted edit is subtraction inside the author's own prose:

Before: *This finding clearly demonstrates the critical importance of the intervention.*

After: *This finding is consistent with an effect of the intervention (p = .03).*

The p-value was already in the results table. Nothing was added, an overclaim was removed, and the hedge now sits where the uncertainty is.

## 8 Structural work

None. Do not re-order IMRaD. Do not "humanize" an abstract into an essay.

## 9 Voice moves

- Required: every citation and number unchanged
- Allowed: cutting a significance tic in the author's own prose
- Forbidden: new citations, new p-values, new hedges that change the claim, synonym-cycling paper titles, any lift move

## 10 Questions to ask the author

Which claims are theirs vs cited? Any sentence they consider load-bearing legal/scientific language? Never ask the voice question here.

## 11 Length and volume

Any. Minimal: only unambiguous AI constructions and forensic hits. Abstracts: even tighter.

## 12 Mode final check

Citations byte-identical. No new results. Hedging they wrote still sits on the same claims. Forensic clean. Zero lift moves spent.

## References to load

This file. Voice file unless AI-drafted. Load lexicon + habits for academic-strict (forensic always; density only on overclaim / intersection / significance tics). Surface optional. Do **not** load the lift file. Optional style-profile.
