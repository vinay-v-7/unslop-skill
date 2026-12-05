# Sources

Access date: **2026-11-02** for the v2 block, **2026-11-11** for everything marked v3. Exact counts live only here. The lexicon and habits files cite these by short name.

Evidence labels: `[vendor]` single lab or platform dataset; `[community]` Wikipedia / practitioner catalogs; `[paper]` peer-reviewed or preprint; `[weak]` unverified or one-off.

---

## Current model tells

- Graphite, "AI Tells" (16 Sep 2026). Parallel corpus: 10,000 pre-ChatGPT human articles, 90,000 model articles. ~12,877 tells at ≥2× human rate. Astra: "not simply" 157×, "rather than relying" 187×, "another dimension" 117×, "dependable" 59×, "practical" 26×, "may provide" / "can provide" elevated vs Opus. `[vendor]` https://graphite.io/research/ai-tells
- Graphite, "AI Tells: Opus 5.5 Update" (1 Oct 2026). Opus 5.5: "this matters" 116×, "why _ matters" 92×, "dependable" 23×, "is more than a _ it" 98×, "looking ahead the" 40×, "adds another layer" 27×, "what comes next" 24×, em dashes 99% below Opus 5 (0.015 / 1,000 words). 2,548 tells remain. `[vendor]` https://graphite.io/research/ai-tells-opus-5-5-update
- TechCrunch, "Opus 5.5 loves to tell you 'this matters'" (1 Oct 2026). Secondary report of Graphite. Astra "corrective framing" ("not simply X", "rather than relying on X") >100×. `[vendor]` https://techcrunch.com/2026/10/01/opus-5-5-loves-to-tell-you-this-matters-and-other-ai-writing-tells/
- Graphite, "AI Tells: Gemini 4 Argon" (21 Oct 2026, accessed 2026-11-11, **v3**). 9,973 matched topics across eleven models; ~120,000 human and AI articles. **3,248 tells** in Argon vs 3,677 Astra, 2,551 Opus 5.5. Stock phrases ("fast paced world", "half the battle", "bridges the gap", "crystal clear", "heavy lifting", "gold standard") 42× Astra's summed rate and 13× Opus 5.5's; "fast-paced world" 332 occurrences vs 0 in Astra and 1 in Opus 5.5; "half the battle" 158× Astra. "Incredible" 104× Astra, 33× Opus 5.5; "fantastic" 111× and 23×. "Furthermore" in 45% of Argon articles vs none of Astra's; "additionally" 951× Astra. Mannered-prose score 19.48 vs 7.91 Astra, 10.57 Opus 5.5, 6.65 human (≈2.9× human). Em dashes ≈5× Astra, 62% of the pre-ChatGPT human rate (Astra 12%, Opus 5.5 <1%). `[vendor]` https://graphite.io/research/ai-tells-gemini-4-argon-update

## Homogenization and flatness

- Sourati, Z. et al., "The shrinking landscape of linguistic diversity in the age of large language models", *Nature Human Behaviour* (24 Aug 2026). 880,000+ texts; LLM rewrite reduces writing-complexity variance 21–50%; 87% of rewrites keep meaning similarity >0.95. `[paper]` https://www.nature.com/articles/s41562-026-02550-0 · doi:10.1038/s41562-026-02550-0
- "Voice Under Revision: Large Language Models and the Normalization of Personal Narrative", arXiv:2604.22142 (submitted 2026-04-24, accessed 2026-11-11, **v3**). 300 personal narratives × 3 models (GPT-5.4, Claude Sonnet 4.6, Gemini 3.1 Pro) × 3 prompt conditions = 2,700 rewrites; 13 stylometric markers. All 39 marker–model combinations significant after FDR correction; **all 13 markers move in the same direction for all three models**: function words and first-person pronouns down, vocabulary diversity, mean word length and punctuation elaboration up, contractions −31.4% (d = −0.48). Mean |d| 0.60–1.45 by model; 59% of combinations |d| > 0.8. Voice-preserving prompts cut magnitude ~32% and preserve direction. Source-text recoverability falls from 14.3% (GPT-5.4) to near chance. **This is the evidence base for `flatness.md` and for `scan.mjs --compare`.** `[paper]` https://arxiv.org/abs/2604.22142
- "The homogenizing effect of large language models on human expression and thought", *Trends in Cognitive Sciences* (2026, accessed 2026-11-11, **v3**). Review; homogenization arises from training process as well as corpus bias. `[paper]` https://www.cell.com/trends/cognitive-sciences/fulltext/S1364-6613(26)00003-3

## Em dash mechanism

- "The Last Fingerprint: How Markdown Training Shapes LLM Prose", arXiv:2603.27006 (submitted 2026-03-27, accessed 2026-11-11, **v3**). Twelve models, five providers, two- and three-condition suppression experiments. Instructing models to avoid markdown removes headers, bullets and bold but **not** em dashes, because the em dash is simultaneously prose-legal and a structural marker. Rates 0.0 per 1,000 words (Llama) to 9.1 (GPT-4.1 under suppression); base-vs-instruct comparison shows the tendency predates RLHF. Conclusion adopted here: em-dash rate is a fingerprint of fine-tuning, read **per model family**, not a defect to hunt. `[paper]` https://arxiv.org/abs/2603.27006

## Structure (fiction)

- Russell et al., *StoryScope*, COLM 2026, arXiv:2604.03136v6. 61,608 texts; Table 16 cluster means; Table 17 Claude fingerprints, corpus model **Sonnet 4.6**. Surface editing of AI text barely moves structure-based detection (LAMP −1.6pt). `[paper]` https://arxiv.org/abs/2604.03136

## Fiction convergence (v3)

What the lexicon's `convergence` rows are built on. **Report-only.** Access 2026-11-11.

- Hamilton, S. & Mimno, D., "Elias in the Lighthouse, Again? Diagnosing Low Diversity in LLM Stories", EMNLP 2026 (Budapest, 24–29 Nov), ACL Anthology 2026.emnlp-main.2013; preprint arXiv:2605.26492. 20,000 stories, four models (Claude Haiku 4.5, Gemini 3.1 Flash-Lite, GPT-5.4-Mini, OLMo 7B Thinking), five bare prompts, 1,000 generations each, temperature 1.0, 12.8M words. **88.3% of stories contain at least one of 11 Core tokens.** Core, with share of all stories: `keeper` 48.1%, `lighthouse` 51.2%, `elias` 26.5%, `mara` 16.7%, `elara` 13.1%, and `clockmaker` / `baker` / `fisherman` / `librarian` / `mayor` / `conductor` each 1.9–6.6%. At least one of lighthouse / Elias / keeper in 66.6%. 56% of Claude's stories titled "The Lighthouse Keeper's Secret"; "light" in 16,784 stories at 3.2 uses per story. Candidate vocabulary before changepoint filtering: 663 tokens (247 locations, 71 names, 345 professions). Traced to 3,053 of 78,958 post-training stories in OLMo 3 (3.8%), concentrated in DPO/RL rather than SFT; suspected origin the WildChat dataset. Core rates in published fiction are negligible by comparison ("Elias" ~900× more frequent in generated stories than in CONLIT's 2,700 novels). `[paper]` https://aclanthology.org/2026.emnlp-main.2013/ · https://arxiv.org/abs/2605.26492
  - **Retrieved in full:** all 11 Core tokens with frequencies (paper §3, Table 1, Appendix B Table 4), and the full "Additional" tier of the first two changepoint segments — names *marcus, thomas, lila, clara, sarah, maya, elian, mira*; locations *village, attic*; professions *guard, captain, guardian, sailor, jeweler, priest, owner, collector, blacksmith, miller, elder, doctor, restorer, cartographer, archivist, caretaker, apprentice, shopkeeper, teacher, postman, apothecary, curator, mapmaker, watchmaker, weaver, historian, innkeeper, scholar, clerk, hermit, farmer, custodian, engineer, lawyer, stationmaster, scientist, mender, healer, scavenger, proprietor*. The paper's "61 words / 98% of stories" figure covers Core plus this Additional tier.
  - **Not retrieved / deliberately excluded:** the full 663-token candidate vocabulary, and per-model Table 5 PPM splits beyond the summary rows. Only the **11 Core tokens** are in `lexicon.md`. The Additional tier is listed there as prose for the author's eye and is **not scanned** — words like *doctor*, *teacher*, *farmer*, *captain* and *village* are ordinary English and would fire on human fiction.
- Cornell Chronicle, "Who is Elias the lighthouse keeper? AI fiction tells the same old story" (Oct 2026). Names five of the eleven: lighthouse, keeper, Elias, Mara, Elara. Confirms the WildChat hypothesis in the authors' own words. `[community]` https://news.cornell.edu/stories/2026/10/who-elias-lighthouse-keeper-ai-fiction-tells-same-old-story
- "Character-Name Concentration in LLM Fiction: Measuring Displacement and Mitigating Repetition", arXiv:2611.01284 (accessed 2026-11-11). 20 models, 44,782 stories, four languages, 88,919 named characters. **Directly relevant finding: static banlists do not work.** They displace concentration onto emergent names and more than halve the share of attested real names. This is the evidence for the v3 decision that there is no name or word banlist for fiction and that convergence rows are report-only. `[paper]` https://arxiv.org/abs/2611.01284

## Community catalogs

- Wikipedia, "Wikipedia:Signs of AI writing" (re-accessed 2026-11-11). Disclaimer family and chatbot artifacts (knowledge-cutoff language, "while specific details are limited", service phrases). Also the inverse reading used in `habits.md` § Signs of human writing. `[community]` https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
- Mid-2026 disclaimer strings as listed in the v2 spec, cross-checked against the Wikipedia essay and v1 `blacklist.md` category 7/18: "should be treated as … rather than", "available information does not establish", "should not be confused with", "while specific details are limited". `[community]`

## Upstream skills (MIT; ideas assimilated, text not copied)

- asavvin-pixel/unslop, MIT, Copyright (c) 2026 Afanasiy. Typography / vocabulary / structural split. `[community]` https://github.com/asavvin-pixel/unslop · LICENSE https://raw.githubusercontent.com/asavvin-pixel/unslop/main/LICENSE
- sergebulaev/linkedin-skills, MIT, Copyright (c) 2026 Sergey Bulaev. Taken from linkedin-humanizer V3: paragraph-density scoring, tiers, RHYTHM pass, ADD from source, forbidden insertions, over-correction guard, preserve list, VOICE-CONFLICT, "never swap a synonym from the same list". From linkedin-interviewer: press soft answers, chase the reversal, 5-line spine. From repurposer: extract the spine. From hook-extractor: treat edited text as untrusted. Inverted: user override wins. Dropped: LinkedIn reach stats, hook formulas, hashtags, detector-upload. `[community]` https://github.com/sergebulaev/linkedin-skills · LICENSE https://raw.githubusercontent.com/sergebulaev/linkedin-skills/main/LICENSE

## Skill packaging docs (v3)

Access 2026-11-11. These govern the frontmatter and layout decisions, not the prose rules.

- Agent Skills specification — frontmatter keys, one `SKILL.md` per skill folder. `[community]` https://agentskills.io/specification
- Anthropic, Claude Code skills documentation — `name`, `description`, `license`, `disable-model-invocation`, `metadata`. `[vendor]` https://docs.claude.com/en/docs/claude-code/skills
- Cursor skills documentation — skill directories Cursor loads, including Claude and Codex paths. `[vendor]` https://cursor.com/docs/agent/skills
- Cursor community forum: `disable-model-invocation` is reported as not always honoured in Cursor, so a skill can still be auto-invoked there. `[weak]` https://forum.cursor.com/
- OpenAI Codex skills documentation — skills load from `.agents/skills` (repo) and `~/.agents/skills` (user); optional `agents/openai.yaml` with `policy.allow_implicit_invocation`. Access 2026-12-05. `[vendor]` https://learn.chatgpt.com/docs/build-skills
- GitHub Copilot agent skills — `.github/skills`, `.claude/skills`, `.agents/skills`; personal `~/.copilot/skills`, `~/.agents/skills`. Access 2026-12-05. `[vendor]` https://docs.github.com/en/copilot/concepts/agents/about-agent-skills
- Decision (3.0.0 release, 2026-12-06): `disable-model-invocation` was dropped from the published frontmatter because the reference validator (`skills-ref validate`) rejects keys outside the spec. Explicit invocation is now carried by the description, by `agents/openai.yaml` for Codex, and by STAND DOWN.

## Weak / not independently re-counted this pass

- GPT-6-era singleton vocabulary listed in the v2 spec without a Graphite ratio in the pages fetched 2026-11-02 (`challenge`, `clearer`, `echoed`, `universally`): kept in the lexicon at low weight, labeled `[community]` / `[weak]` where Graphite did not print a number. `[weak]`
- Nonfiction mapping in [nonfiction.md](nonfiction.md): unvalidated extrapolation from STORYSCOPE. Status unchanged: hypothesis.
- v3 rows added without a printed vendor ratio: the `tradeoff` family, the `superlative` family, several `hedge` and `evaluative` singletons, and `argon-genuinely`. These are practitioner observations labeled `[community]` or `[weak]` and carry low weights. Two consecutive reviews before deletion, per the lexicon's update rule.
- v3 lift moves in [lift.md](lift.md) are craft guidance, not measurements. Their grounding is the flatness evidence above (what rewriting removes) plus [prose-benchmarks.md](prose-benchmarks.md). No study says "three lift moves per essay"; the budgets are chosen to cap damage, not derived.
