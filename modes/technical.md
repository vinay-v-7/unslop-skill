# Mode: technical

Load when: code, CLI/API names, procedures, README, docs. Token: `technical`.
Default tier: forensic
Default volume: minimal
Default voice: **faithful, always.** No lift, no exceptions, no token override.
Typical size: any
Structural phases: none. **Stand down on reference material.**

## 1 What good human writing looks like here

The command runs. The flag is the flag. A README can be tidy. Tutorials may have a little voice; reference pages should not be "humanized".

## 2 Register card

Last resort only. Imperative for steps. Present tense for behaviour. The identifier's exact spelling, every time, including its casing. One sentence per fact. No metaphor for a mechanism that has a name.

## 3 Tells that matter most

1. Forensic leakage in prose wrapping the code
2. Promotional README filler ("unlock", "seamless", "robust", "delve into this comprehensive guide")
3. "In this article, we will explore"
4. Fake casualness in a runbook
5. Corrective framing that restates a spec ("this is not simply a cache, it's a…")
6. Mannered prose for a mechanism that has a name ("the request takes a journey through…")

If the file is a spec, man page, OpenAPI description, changelog, error catalog, or API reference: **stand down**. Say so and stop.

## 4 Not tells here (protect)

- Code, commands, flags, env vars, file paths, identifiers — **byte-identical**
- Tables of parameters
- Heading structure of a reference
- "Utilize" in a POSIX or Java voice
- Dry imperative ("Run:", "Set:")

## 5 Flat tells here

Mostly not applicable: docs are supposed to be even. The one that matters is the reverse — a tutorial that had a human aside and now does not. Report it; restore it if you removed it.

## 6 Lift here

**None.** Budget zero, same as academic. A docs page does not need a seam, an image, or a real question. If the user asks for voice in a tutorial, that is a drafting request, not a lift.

## 7 Lift, before and after

There is no after. Subtraction only:

Before: *This powerful flag unlocks the full potential of the caching layer.*

After: *`--cache-mode=aggressive` keeps entries until eviction.*

The flag name and the behaviour came from the reference page. No new capability was described.

## 8 Structural work

None. Light pass on tutorials and READMEs only: forensic + obvious promotional sentences. Do not reorder procedures.

## 9 Voice moves

- Required: every command, flag, and identifier unchanged
- Allowed: cutting one marketing sentence from a README intro
- Forbidden: rewriting code comments into jokes, inventing examples that were not in the repo, "friendly" rewrites of error strings, any lift move

## 10 Questions to ask the author

Is this reference or a tutorial? Any string that must remain exact (flags, errors, license)? Never ask the voice question here.

## 11 Length and volume

Minimal. If they asked `draft`, still do not invent APIs ([drafting.md](../references/drafting.md)).

## 12 Mode final check

Stood down on reference docs, or said why not. Code and flags byte-identical. No new commands. Zero lift moves spent.

## References to load

This file. Skip voice-preservation on reference docs (stand down first). Forensic: lexicon leakage rows. Tutorials at strict only if they asked. Do **not** load the lift file. Optional style-profile for tutorial voice.
