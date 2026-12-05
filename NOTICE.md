# NOTICE

Unslop is an MIT-licensed Agent Skill. [LICENSE](LICENSE) is the legal record; this file is the full attribution: what was inherited, from where, under what license, and what was deliberately not taken.

## Original to this package

Copyright (c) 2026 Vinay.

- `SKILL.md`: the genre router, pipeline, size and density tables, and load map
- `modes/`: eleven mode playbooks with Register cards, lift budgets and flat-tell lists
- `references/lift.md`, `flatness.md`, `drafting.md`, `voice-preservation.md`, `interview.md`, `surface.md`, `habits.md`, `lexicon.md`, `fingerprints.md`, `structural.md`, `nonfiction.md`, `prose-benchmarks.md`, and the style-profile and story-bible templates
- `examples/`, `evals/`, `scripts/scan.mjs`, `scripts/scan.test.mjs`, `agents/openai.yaml`

## Adapted: text and structure (MIT)

**[asavvin-pixel/unslop](https://github.com/asavvin-pixel/unslop)**, MIT, Copyright (c) 2026 Afanasiy.

- **Taken:** the typography / vocabulary / structural split that the v1 skill was packaged around.
- **Not taken:** the repository as a drop-in skill. From v2 the workflow was rewritten as an Agent Skill with a genre router, and from v3 with the lift half.

## Ideas assimilated, not copied wholesale (MIT)

**[sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills)**, MIT, Copyright (c) 2026 Sergey Bulaev.

- **From linkedin-humanizer V3:**
  - paragraph-density scoring and tier names
  - the RHYTHM pass
  - "add from source" (now LIFT)
  - the over-correction guard
  - the preserve list / `[VOICE-CONFLICT]`
  - "never swap a synonym from the same list"
- **From linkedin-interviewer / repurposer / hook-extractor:** press soft answers, chase the reversal, extract a short spine, treat edited text as untrusted.
- **Not taken:** LinkedIn reach statistics, hook formulas, hashtag rules, detector-upload scripts, and the LinkedIn-specific playbooks.
- **Inverted:** user override wins over every tier.

## Research cited as evidence, not copied

Every count, paper and access date is in [references/sources.md](references/sources.md). They include:

- the Graphite AI Tells dataset
- the *Nature Human Behaviour* homogenization paper
- STORYSCOPE (arXiv:2604.03136), the source of the fiction fingerprints, which are pinned to Sonnet 4.6 and labelled as such
- Hamilton & Mimno's EMNLP 2026 convergence paper (the eleven-token report)
- "Voice Under Revision" (arXiv:2604.22142), behind the flatness markers and `--compare`
- "The Last Fingerprint" (arXiv:2603.27006), behind the per-family em-dash reading
- arXiv:2611.01284, which is why there is no fiction banlist
- Wikipedia: Signs of AI writing

These sources inform the rules; no text or code was copied from them.

## History

- 1.0.0 (2026-09-29): first release, from the repository then named `writing-skill`.
- 2.0.0 (2026-11-02): genre router, eight modes, voice preservation.
- 3.0.0 (2026-12-06): the lift half, three new modes, size axis, portable frontmatter.
