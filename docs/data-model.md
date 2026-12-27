# Data model details

A concept is the central entity. Its immutable ID is referenced by graph edges and learning collections. Its slug is a navigational identifier and may change through a reviewed redirect. Its original number is imported provenance, not a renumberable index.

## Independent classification dimensions

- Type: what the concept is. Imported values are inferred by title; "concept" is a fallback.
- Domains: discipline(s) associated with the concept.
- Themes: cross-disciplinary topics.
- Evidence type/status: a separate editorial assessment; original reliability labels are retained but are not converted into scientific certainty. The optional `evidence.notes` gives the basis, scope and qualifications for the assessment.
  - `definition`: a concept established by a definition or measurement convention (e.g. the HHI).
  - `theoretical-model`: a model-based explanatory or conditional result that does not necessarily amount to a mathematical proof or empirical demonstration.
  - `mathematical-proof`: a formal result under explicitly stated assumptions. Established within those assumptions does not mean empirically verified.
  - `empirical-research`, `professional-observation`, `legal-authority`, `philosophical-argument`, `folklore`, and `unknown` remain distinct. An evidence note explains when a source establishes historical circulation rather than factual validity.
- Origin: date precision, attribution status, and contributor role.
- Editorial status: workflow state, independent from evidence and attribution.

Sources and relationship rationales are retained separately. The source registry deduplicates exact citation/URL/type tuples, not URLs alone: one URL can lead to different cited passages. Attribution labels use exact original text; identity resolution (including whether a label refers to a person or a group) is a later editorial task. URLs supplied as legacy sameAs were downgraded to reference links rather than asserted semantic identity.

## Graph

Each edge stores from, to, type, status, sourceIds, and optional rationale. The legacy edge list records every original directed assertion. Normalizing symmetric relationships avoids duplicate display edges while preserving both source directions. Unclear historical cause/consequence labels are carried as legacy types instead of asserting an interpretation. During editorial correction of genuinely redundant edges on the same pair of endpoints, keep one existing edge ID, preserve every original directed assertion on that edge and document which redundant IDs were retired. Do not merge distinct relationship claims solely because they share endpoints.

Graph builders expose incoming/outgoing adjacency, allowing users to discover neighboring concepts from either endpoint without incorrectly treating directional relations as symmetric.

## Validation

The standard JSON Schema documents are consumed by a dependency-free validator implementing the schema keywords used here: type, enum, const, pattern, anyOf, minLength, minItems, required, items, properties, and additionalProperties. Cross-file semantic checks cover stable IDs, slugs, controlled vocabularies, graph edge semantics, references, collections, and source metadata. Baseline migration tests check every original statement, source and directed relationship for fidelity. Future corrections to canonical records are allowed with preserved imported identity and provenance.

## Limits

The initial import did not independently verify sources. Subsequent enrichment and focused source review use the workflow described in CONTRIBUTING.md; draft evidence assessments are distinct from independent editorial approval. The static website has interactive teaching examples, no live knowledge graph database or embeddings, and an offline audit rather than an automated fact checker.
