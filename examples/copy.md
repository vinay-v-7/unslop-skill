# Example: landing page and UI strings

Mode `copy` · `short` · AI-drafted · strict · free on prose, **minimal on strings** · `voice: lift`.

```
Reading this as: copy · short · AI-drafted · strict · free (prose) / minimal (strings) · voice: lift (brand voice doc loaded). Say so if wrong.
```

## Before — landing hero

> **Unlock the Full Potential of Your Team**
>
> In today's fast-paced world, collaboration is more than just a feature — it's a necessity. Our seamless, robust platform empowers teams to elevate their workflow and supercharge productivity. Simple. Powerful. Yours.
>
> Starting at $12/user/month. 14-day free trial, no credit card required.

## After

> **Shared docs, shared inbox, one bill**
>
> Everything your team writes lives in one place, and one person pays for it. Up to 50 seats on the Team plan.
>
> Starting at $12/user/month. 14-day free trial, no credit card required.

**Cut:** the whole promotional verb family (unlock, empower, elevate, supercharge, seamless, robust), "in today's fast-paced world", "more than just a feature", the heading triad.

**Lifted** (2 moves, the copy budget):

- *Commit* — the hero now states what you get instead of what you unlock.
- *Particular over generic* — "50 seats", "Team plan". Both came off the pricing table.

**Byte-identical:** `$12/user/month`, `14-day free trial, no credit card required`. The price line is the one sentence on this page a lawyer has read.

## Before / after — UI strings

| Key | Before | After | Why |
|---|---|---|---|
| `empty.inbox.title` | Nothing here yet — the adventure begins! | No messages | Cheerfulness in an empty state. 29 → 11 chars. |
| `empty.inbox.body` | Your incredibly powerful inbox is ready to supercharge your day. | Messages your team sends you show up here. | Intensifier + promotional verb, no mechanism. |
| `toast.saved` | Successfully saved! | Saved | "Successfully" is the adverb inflation habit. |
| `error.quota` | Oops! Looks like you've hit a limit. | You've used all {{limit}} seats on this plan. | `{{limit}}` preserved. Error strings do not get jokes. |
| `cta.start` | Get Started | Get Started | **Untouched.** Analytics is keyed to this label. |
| `agent.none` | — | — | **Untouched.** An em dash used as a glyph is not prose. |
| `legal.terms` | By continuing you agree to our Terms of Service and Privacy Policy. | *(same)* | **Untouched.** Reviewed line. |
| `plural.seats` | {count, plural, one {# seat} other {# seats}} | *(same)* | **Untouched.** ICU branches are code. |

## Report

```
Lifted: "Shared docs, shared inbox, one bill" · "Messages your team sends you show up here."

Character counts on constrained strings: empty.inbox.title 29→11 · toast.saved 19→5 · error.quota 36→42 (over the 40-char design limit — check this one)
Untouched by rule: prices, trial terms, legal.terms, plural.seats, cta.start (tracked), agent.none (glyph), {{limit}}
Question: error.quota is now 42 characters. Is 40 a hard limit, or was that a guideline?
```

Note the last line. The pass found a string it had grown past a limit and **reported it rather than quietly re-trimming it**, because the limit might be a layout fact and the editor does not get to guess at facts.
