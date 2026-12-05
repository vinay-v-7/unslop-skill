# Mode: copy

Load when: landing pages, product pages, UI strings, in-app empty states, onboarding, ads, pricing pages, release notes written to sell. Token: `copy`.
Default tier: strict
Default volume: free on prose, **minimal on strings**
Default voice: faithful (author or brand) / lift (AI-drafted or mixed)
Typical size: micro to short
Structural phases: none

## 1 What good human writing looks like here

It says what the thing does. A reader can tell what they get and what it costs. UI strings fit the box, in every language the box is translated into. The best button label is usually a verb the user already said in their head.

## 2 Register card

Last resort only, and in this mode there is usually something better: **brand voice is a style profile.** Ask for the voice doc, a tone-of-voice page, or three shipped pages before falling back here.

Fallback: second person. Present tense. Verbs for actions, nouns for things. Sentence case. No exclamation marks. One claim per line, and the claim is checkable.

## 3 Tells that matter most

1. **unlock · supercharge · elevate · empower · seamless · robust · effortless · game-changer · revolutionize · transform** — the promotional verb family, and the fastest read in the genre
2. "more than just a X, it's a Y" on a product page
3. "In today's fast-paced world" and the Argon stock set ("bridges the gap", "crystal clear", "gold standard", "half the battle")
4. Intensifiers doing the work a number should do ("incredibly fast", "truly powerful")
5. Benefit-without-mechanism: a promise with no sentence explaining how
6. Triads in every heading ("Simple. Powerful. Yours.")
7. Fake scarcity and fake social proof the source cannot support
8. Empty-state cheerfulness ("Nothing here yet — the adventure begins!")

## 4 Byte-stable — never touch

Treat these the way academic mode treats citations.

- **Prices, plan names, limits, percentages, trial lengths, currencies**
- **Legal and compliance lines**: disclaimers, terms references, licence text, accessibility statements, regulated claims
- **Interpolated variables and placeholders**: `{{count}}`, `%s`, `$name`, `<Trans>` children, ICU plural branches
- **Keys and identifiers**: i18n keys, test ids, CSS class names, BEM blocks, analytics event names
- **Glyph-only strings**: an em dash used as an empty-state placeholder (`agent: "—"`) is a glyph, not prose. Leave it.
- Anything inside a code fence or a `.json` / `.po` / `.strings` value whose key you cannot see

When in doubt about a string, report it instead of editing it. A broken interpolation ships to every user at once.

## 5 Flat tells here

- Every heading the same length and the same shape
- The one specific number replaced by an adjective
- Brand voice averaged into generic SaaS
- Microcopy that used to be funny, now informative

## 6 Lift here

Budget: **2 moves** ([lift.md](../references/lift.md)).

Preferred: Commit · Particular over generic. Both are subtraction plus precision, and both are safe inside a character limit.

**Never** spend a lift move on a string whose length is constrained unless you can keep it at or under the original character count. Say the count in the report if you changed a constrained string.

## 7 Lift, before and after

Before: *Unlock the full potential of your team with our seamless, powerful collaboration platform.*

After (Commit + Particular): *Shared docs, shared inbox, one bill. Up to 50 seats on the Team plan.*

"50 seats" and "Team plan" came from the pricing table, which stays byte-identical. Nothing was promised that the page did not already claim.

## 8 Structural work

None on prose. On a page, keep the section order and the heading hierarchy the designers built; copy length changes break layouts.

## 9 Voice moves

- Required: prices, legal lines, variables, keys, character limits
- Allowed: one concrete mechanism sentence in place of a benefit claim, if the mechanism is documented
- Forbidden: new product claims, new numbers, new testimonials, new urgency, rewriting an error string into a joke, changing a CTA verb that analytics is keyed to

## 10 Questions to ask the author

Is there a brand voice doc? Which strings have character limits, and what are they? Which lines are legal or reviewed? Is this copy translated, and into how many languages? Which CTA labels are tracked?

## 11 Length and volume

Micro to short. Free on body prose; minimal on anything that lives in a UI. Translated copy: careful, and report the before/after character counts.

## 12 Mode final check

Prices, legal lines, variables, keys untouched. No new claim the page cannot support. Character limits respected and reported. Promotional verb family gone. Empty-state glyphs still glyphs.

## References to load

This file. Voice file unless AI-drafted — and prefer a brand voice doc as the style profile. Strict+: habits, lexicon, surface. Lift file when voice is `lift`. Optional style-profile.
