# Data model details

A concept is the central entity. Its immutable ID is referenced by graph edges and learning collections. Its slug is a navigational identifier and may change through a reviewed redirect. Its original number is imported provenance, not a renumberable index.

## Independent classification dimensions

- Type: what the concept is. Imported values are inferred by title; "concept" is a fallback.
- Domains: discipline(s) associated with the concept.
- Themes: cross-disciplinary topics.
- Evidence type/status: a separate editorial assessment; original reliability labels are retained but are not converted into scientific certainty.
- Origin: date precision, attribution status, and contributor role.
- Editorial status: workflow state, independent from evidence and attribution.

Sources and relationship rationales are retained separately. The source registry deduplicates exact citation/URL/type tuples, not URLs alone: one URL can lead to different cited passages. Attribution labels use exact original text; identity resolution (including whether a label refers to a person or a group) is a later editorial task. URLs supplied as legacy sameAs were downgraded to reference links rather than asserted semantic identity.

## Graph

Each edge stores from, to, type, status, sourceIds, and optional rationale. The legacy edge list records every original directed assertion. Normalizing symmetric relationships avoids duplicate display edges while preserving both source directions. Unclear historical cause/consequence labels are carried as legacy types instead of asserting an interpretation.

Graph builders expose incoming/outgoing adjacency, allowing users to discover neighboring concepts from either endpoint without incorrectly treating directional relations as symmetric.

## Validation

The standard JSON Schema documents are consumed by a dependency-free validator implementing the schema keywords used here: type, enum, const, pattern, anyOf, minLength, minItems, required, items, properties, and additionalProperties. Cross-file semantic checks cover stable IDs, slugs, controlled vocabularies, graph edge semantics, references, collections, and source metadata. Baseline migration tests check every original statement, source and directed relationship for fidelity. Future corrections to canonical records are allowed with preserved imported identity and provenance.

## Limits

None of the imported source references have been individually re-verified during migration. The new additions and enriched relationships are drafts. No embeddings, live knowledge graph database, interactive simulations or frontend have been implemented.
