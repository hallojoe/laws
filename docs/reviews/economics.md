# Economics editorial quality pass

**Scope:** 116 first-pass Economics-tagged concepts, including cross-listed entries; 27 December 2026. No concept IDs, slugs, imported reliability labels, original citations, or source snapshots were removed. The first-pass visual models, example count, and responsive typography are unchanged.

## Before / after

Run `npm run audit -- --domain economics --limit 25` for current numbers; the following is this change's baseline comparison.

| Review signal | Before | After |
|---|---:|---:|
| Concepts | 116 | 116 |
| Wikipedia-only source coverage | 16 | 0 |
| Imported-only source records | 103 | 0 |
| Evidence type unknown | 112 | 0 |
| Evidence status unreviewed | 115 | 1 |
| Title-inferred concept types | 112 | 0 |
| Concepts without themes | 106 | 0 |
| Missing teaching material | 0 | 0 |
| Missing visualization | 0 | 0 |
| Priorities P1 / P2 / P3 | 16 / 99 / 1 | 0 / 1 / 115 |
| Imported causal-semantics records touching Economics | 18 | 0 |
| Pending independent editorial review | 116 | 116 |

The metadata-based audit is not a fact-check or a live URL validator. The P3 queue remains pending independent review; there is no blanket promotion to reviewed or verified.

## Evidence and source assessment

Each in-scope law now records a concept-specific `evidence.notes` assessment, displayed on its detail page. Notes identify the support and scope of the **stated proposition**, rather than translating the imported reliability label. The optional schema field and two additional evidence bases, `definition` and `theoretical-model`, distinguish defined statistics and conditional explanatory models from empirical observations and mathematical theorems.

This pass used the original references, targeted searches for primary publications, published abstracts and bibliographic records where full text was inaccessible, authoritative teaching references, literature reviews and counterevidence. References were checked for relevance to the claim; not every inherited reference or full paper has been independently verified. New source records and the 13 specifically checked inherited source records retain draft workflow status. New source records identify actual editions, explanatory sources or distinct publications, not independent replications simply because their URLs differ. Checked references are listed first; all original citation/URL/type tuples and their source IDs are preserved. No new claim is automatically accepted as scientific consensus.

- 124 new source records, including scholarly papers, scholarly reviews, lecture notes, government/institutional materials and bibliographic records.
- 13 previously imported sources changed only from imported to draft following targeted source checks; one previously drafted source was reused.
- Evidence status distribution: 33 established **conditional results or definitions**, 57 supported, 20 mixed, 3 disputed, 2 unverified, 1 unreviewed. Evidence and editorial workflow status are separate.
- Director's law remains unreviewed for evidential strength. Stigler's original paper is identified, but comparative expenditure and tax incidence requires further study.
- Hutber's and Wilson's maxims retain unverified status. Hansard supports the Hutber attribution in 1990—not its claimed first use. Wilson's source documents modern circulation only.
- Attribution changes are limited to documented publications/roles and historical notes. Exact years refer to the identified publications, not necessarily a concept's first appearance. Reported origin uncertainties remain explicit.

Key examples of the distinctions:
- [Black and Scholes (1973), bibliographic record](https://ideas.repec.org/a/ucp/jpolec/v81y1973i3p637-54.html) and [Merton's Nobel lecture](https://www.nobelprize.org/uploads/2018/06/merton-lecture.pdf#page=6) support the conditional option-pricing model; [Fama and French's CAPM review](https://pubs.aeaweb.org/doi/10.1257/0895330042162430) reports empirical limitations of the single-beta model.
- [Mishkin's Fisher-effect study](https://www.nber.org/papers/w3632) distinguishes long-run evidence from weaker short-run evidence. The ex-post Fisher equation is algebra, not the empirical Fisher effect.
- [IMF treatment of the law of one price and PPP](https://www.elibrary.imf.org/view/journals/022/0032/003/article-A013-en.xml) distinguishes individual prices, aggregate price levels and inflation changes.
- [BIS Triffin review](https://www.bis.org/publications/working-paper-684-triffin-dilemma-or-myth) separates the gold-convertibility dilemma from contested modern fiat-currency extensions.
- [Ostrom's lecture](https://www.nobelprize.org/uploads/2018/06/ostrom_lecture.pdf) explains both risks of shared-resource overuse and successful governance.
- [World Bank Gini definition](https://databank.worldbank.org/metadataglossary/jobs/series/SI.POV.GINI) supports a defined measure—not an economic behavioral claim. The statement now specifies twice the Lorenz/equality area on unit axes.

The original explanations and toy examples remain in draft; the evidence notes and additional limitations provide context, not personal financial, legal or policy advice.

## Relationship review

The 18 inherited causal records touching Economics represent 14 distinct endpoint pairs. Their revised meanings are supported by explicit sources and rationales (analogy, conceptual relationship, model derivation or explanation), not unqualified real-world cause or consequence. One pair also had an existing general relationship record. Five redundant parallel edge IDs are retired by consolidating them into the listed surviving records; each of the 2,167 original directed assertions across the catalog remains attached to its original endpoint pair.

| Surviving edge ID | Retired redundant edge ID | Semantics |
|---|---|---|
| `rel-de7e1e5258cc313c` | `rel-51997dce0d1da6a8` | CAPM derives from mean–variance theory (additional assumptions required) |
| `rel-6863fc781c0a5bee` | `rel-c4599b76b8b84d38` | Cobra effect and Goodhart's law are related |
| `rel-8a63f63f76f7cd51` | `rel-ef3804999e6e231f` | Campbell's law and cobra effect are related |
| `rel-a6d5d481f20d8e4f` | `rel-b2a3cd038fef8d65` | Dutch disease can be one resource-curse mechanism; neither entails the other |
| `rel-a7db92db4ae8717d` | `rel-e338b06d770ff44b` | Equilibrium existence and welfare efficiency are separate conditional results |

The remaining nine pair-level interpretations retain their original edge IDs. All amended edges remain in draft. Near-equivalence and other noncausal relationship queues are deferred to later graph review or the discipline of the neighboring concept; this pass does not resolve every relationship in Economics or certify citation completeness.

## Validation

- Catalog verification: zero errors and warnings; both immutable import copies match their baseline, original concept identities and 2,167 directed relationship assertions are retained.
- First-pass Economics record coverage, source presence, evidence distinctions, formula/visual calculations, and corrected graph semantics are exercised in `tests/economics.test.mjs`.
- User-facing evidence annotations, source ordering, filtering, and overflow checks added to `tests/browser-smoke.py`. Browser tests run in CI; the local Chromium wrapper has no executable.
