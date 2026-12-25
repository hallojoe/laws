# Contributing to the knowledge base

## Add a concept

1. Search canonical names, aliases and statements for an equivalent concept before creating a new record.
2. Choose a stable ID (`law-ext-<initial slug>`), a unique slug, and a type. Put the record in `data/laws/<slug>.json`.
3. Supply a concise statement, an original explanation, applicable domains and themes, known limitations, and source references. Do not copy external explanations. Use explicit unknown values for uncertain origin or evidence.
4. Distinguish the discoverer, formulator, namesake, and popularizer. Existing legacy attribution labels are not independently validated.
5. Register sources with citation and URL (null when genuinely unavailable). Primary means the original publication or direct testimony, not necessarily conclusive evidence; a secondary description of a primary work is secondary.
6. Assign a new stable source/person/relationship ID by hashing its identity with the `hash` algorithm visible in `scripts/model.mjs`, or choose an unused 16-character hexadecimal suffix and keep it immutable. Put source/relationship entries in the shard matching the first character of that suffix. Reference IDs, never slugs, in graph links and collections.
7. For new graph edges, select exact semantics, provide a rationale and supporting sources. Do not assert causal influence based solely on analogy. Do not manually duplicate symmetric edges.
8. Set new/editorially modified material to `draft`; change to `reviewed` or `verified` only after review. Evidence and attribution statuses are independent.
9. Run `npm run validate`, `npm test`, and `npm run build` before opening a PR. Address alias collision warnings by adding disambiguation or removing incorrect aliases.

## Review checklist

- [ ] Name and aliases are distinct and accurate.
- [ ] The type, domains and themes fit the concept.
- [ ] Attributions and dates are sourced; uncertain values are labeled unknown or reported.
- [ ] Statements are appropriately conditional, not universalized.
- [ ] Primary references are identified when possible and support the relevant claims.
- [ ] Examples are clearly hypothetical or documented; limits and counterexamples are present when useful.
- [ ] Graph edges have the correct direction and support.
- [ ] Imported provenance and original snapshots remain intact.
- [ ] Third-party rights and attribution have been respected.

A contributor may correct canonical statements or historical claims after checking evidence; preserve the immutable original snapshot, original identity and provenance, and explain the correction in the PR. The migration test separately proves fidelity of the initial import, rather than freezing every canonical statement forever.
