# Psychology editorial quality pass

**Scope:** 151 Psychology-tagged concepts, including cross-listed entries; 27 December 2026. All 302 examples and 151 teaching visualizations remain intact (101 conceptual, 50 interactive, including seven earlier-discipline overlaps). The first-pass visual models, concept identities and responsive typography are unchanged.

## Before / after

Run `npm run audit -- --domain psychology --limit 25` for current numbers. The following is this change's baseline comparison.

| Review signal | Before | After |
|---|---:|---:|
| Concepts | 151 | 151 |
| Wikipedia-only source coverage | 10 | 0 |
| Imported-only source records | 128 | 0 |
| Evidence type unknown | 144 | 0 |
| Evidence status unreviewed | 147 | 5 |
| Title-inferred concept types | 144 | 0 |
| Concepts without themes | 141 | 0 |
| Missing teaching material | 0 | 0 |
| Missing visualization | 0 | 0 |
| Priorities P1 / P2 / P3 | 10 / 137 / 4 | 0 / 5 / 146 |
| Imported causal-semantics records touching Psychology | 31 | 0 |
| Pending independent editorial review | 151 | 151 |

The audit is metadata triage, not a live URL validator or independent scientific fact-check. No concept has been promoted to editorial reviewed or verified.

## Evidence and sources

Each concept now has a specific evidence assessment and appropriate classification, with existing theme vocabulary rather than a new taxonomy. Evidence status concerns the scoped proposition; it does not certify every proposed explanation or extrapolation. For example, an established visual illusion is not proof of any single explanation, and the mathematical independence argument in the gambler's fallacy is distinct from research on how often people make that mistake.

- 135 new source records: primary research, reviews and meta-analyses, present-day academic or institutional teaching references, historical records and source-tracing material.
- 10 checked imported source records advanced to draft; existing draft references also reused. Original citation/URL/type tuples and source IDs are retained.
- Source assessment used targeted searches of publisher pages, PubMed abstracts, full-text records where available, bibliographic records, academic references and selected historical accounts. Not all legacy citations, entire papers, external links or replication records were independently rechecked. Bibliographic metadata and abstract review are not full-paper or systematic-review verification.
- Evidence states: 32 established (scoped perceptual phenomena, conditional independence or definitions), 81 supported, 20 mixed, 7 disputed, 6 unverified, 5 unreviewed.
- Unreviewed: frequency illusion as a distinct construct, student syndrome, Ben Franklin effect, horn effect as distinct from halo, and pratfall effect. The sources establish their formulations or initial results, not their broader evidence strengths.
- Unverified: Carlson's law, Hanlon's razor, Knoll's law, the law of the instrument, Semmelweis reflex and Weinberg's second law. These remain useful historical or professional heuristics, not demonstrated general laws.
- Attribution edits refer to specific studies (Ross/Lepper/Hubbard, Garcia/Koelling, Nelson/Reed/Walling); picture-superiority priority remains unresolved and its origin year unknown.

### Important distinctions

- [Ross, Lepper and Hubbard (1975)](https://pubmed.ncbi.nlm.nih.gov/1185517/) found that beliefs could persist after false feedback was discredited; explanatory debriefing reduced persistence.
- [Nelson, Reed and Walling (1976)](https://pubmed.ncbi.nlm.nih.gov/1003125/) found a pictorial recognition advantage can disappear or reverse under specific visual-similarity conditions; images are not automatically superior educational materials.
- [Solomon and Lennie (2007)](https://www.nature.com/articles/nrn2094) review three cone types and color-opponent pathways; [Solomon and Corbit (1974)](https://pubmed.ncbi.nlm.nih.gov/4817611/) formulate a distinct motivational theory. Do not equate their evidence.
- [Dunbar's number reanalysis](https://pubmed.ncbi.nlm.nih.gov/33947220/), [Malle's attribution meta-analysis](https://pubmed.ncbi.nlm.nih.gov/17073526/), and [Wood and Porter's corrections study](https://gwern.net/doc/psychology/cognitive-bias/2018-wood.pdf#page=1) challenge popular universal formulations.
- [Le Texier's archival critique](https://pubmed.ncbi.nlm.nih.gov/31380664/) and [the Rosenhan historical critique](https://pubmed.ncbi.nlm.nih.gov/36737877/) require treating those studies as disputed historical cases, not dependable causal results.
- [Cepeda et al.'s spacing synthesis](https://pubmed.ncbi.nlm.nih.gov/16719566/) and [the practice testing meta-analysis](https://journals.sagepub.com/doi/pdf/10.3102/0034654316689306) support conditional learning strategies, not exact universal schedules.
- [The 2025 interruption meta-analysis](https://www.nature.com/articles/s41599-025-05000-w) distinguishes the recall and resumption effects.
- Historical and educational case studies, hypothetical examples and illustrative visualizations are not individualized clinical, parenting or diagnostic guidance. Seven statements are tightened to prevent conflating mechanisms, historical labels, empirical hypotheses and conditional mathematical claims.

## Relationship review

31 inherited causal/consequence records touching Psychology and four parallel general links represent 22 endpoint pairs. All were normalized to scoped draft conceptual relationships with explicit rationales and source references. For example, a research apparatus is not the cause of operant conditioning; diffusion of responsibility is one proposed bystander-effect mechanism rather than a general causal equivalence. Auditory filtering is not the only determinant of consonance. The original 2,167 directed relationship assertions remain attached to their original endpoint pairs.

13 redundant parallel edge IDs were consolidated as follows:

| Surviving edge ID | Retired redundant edge ID | Endpoint pair |
|---|---|---|
| `rel-e0fd9ad4648b2802` | `rel-5cab783895f79aae` | the-asch-conformity-experiments / groupthink |
| `rel-29187caf7eb8dd79` | `rel-6e37c91d6fbee333` | color-blindness / trichromacy |
| `rel-2d98e518636ce076` | `rel-93c976000f0f77ae` | diffusion-of-responsibility / the-bystander-effect |
| `rel-130a644301450d4d` | `rel-d07c01a997aa9a1f` | complementary-colors / simultaneous-contrast |
| `rel-134399f296d68224` | `rel-1557e80cf6b7c802` | attachment-theory / the-strange-situation |
| `rel-43974dd0a67dac5e` | `rel-abe9f126f2da3e90` | operant-conditioning / the-skinner-box |
| `rel-65aa5dbb0cddb99d` | `rel-ac350701e7dc4a9f` | loss-aversion / the-endowment-effect |
| `rel-00e9ac23f92cf0f5` | `rel-f7ede9bb8cb44935` | consonance-and-dissonance / the-critical-band |
| `rel-06d2d36984d04ec7` | `rel-f1287923dd700bc5` | the-little-albert-experiment / classical-conditioning |
| `rel-fcf70167084dc021` | `rel-8fd09155b968b81b` | kohlbergs-stages-of-moral-development / piagets-stages-of-cognitive-development |
| `rel-218a29cbd2cfa7ed` | `rel-9388519344d6a895` | beats / the-critical-band |
| `rel-9d2496faa94e0e7c` | `rel-bee964547c7f64ba` | the-afterimage / the-opponent-process-theory |
| `rel-51978352ec04a39c` | `rel-f6c0f6e643bac528` | complementary-colors / the-afterimage |

Other noncausal relationship queues remain for later graph review. These draft rationales identify conceptual connections and proposed mechanisms, not universal environmental effects.

## Validation

- Catalog verification preserves 1,116 original IDs, both immutable import copies and 2,167 original directed relationship assertions.
- Unit tests cover evidence classification, source ordering, scope, provenance-sensitive origins and graph semantics alongside the existing visualization tests.
- Browser smoke coverage checks disputed-evidence filtering, evidence notes, source ordering and overflow. Browser execution is delegated to the repository's existing CI job because the local Chromium wrapper has no executable.
