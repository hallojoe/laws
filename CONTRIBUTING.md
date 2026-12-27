# Contributing to the knowledge base

## Propose a contribution (no code required)

1. Search the library and [existing proposals](https://github.com/hallojoe/laws/issues) for the idea and its aliases.
2. Open the [contribution page](https://hallojoe.github.io/laws/contribute/), or follow **Suggest an improvement**, **Add a source**, or **Suggest a relationship** from a concept page. You can also use the [GitHub issue template](https://github.com/hallojoe/laws/issues/new?template=contribution.md) directly.
3. Choose a contribution type, explain your proposal, and include sources when available. Choose existing concepts by name or stable ID for changes to the catalog. For relationships, identify both concepts and describe the direction and rationale.
4. Review the generated issue draft and open it on GitHub. Nothing has been submitted until you sign in and choose **Submit new issue**. Longer drafts can be copied into the GitHub issue body manually. Issues are public; do not include private information.
5. Discuss the proposal with editors. They may request changes or close duplicate or unsupported proposals. An issue is a suggestion, not approval of a claim or a modification to the catalog.

## Editorial workflow

- **Triage:** Determine whether the issue is in scope, duplicates an existing concept/issue, or needs clarification. Keep the issue open while evidence or an editorial decision is pending.
- **Review:** Use the checklist below. Check the original source when feasible, distinguish reported attribution from verified attribution, and preserve uncertainty. Relationships need an explicit rationale; an analogy alone is not evidence of causation.
- **Implement:** An editor or contributor creates a branch and proposed canonical changes. Follow the data rules below; reference the issue in the pull request (e.g. `Closes #<issue number>` only when the change resolves it). The website form never writes to the data or approves a proposal automatically.
- **Validate and merge:** Run `npm run validate`, `npm test`, `npm run build`, and `npm run build:site`. Review the PR and merge only after the checks and editorial review pass. The Pages workflow publishes changes from `main`.

Version 1.1 deliberately uses GitHub issues rather than a separate contributor database or automated editorial approval. Duplicate and source review remain human responsibilities.

## Add a concept

1. Search canonical names, aliases and statements for an equivalent concept before creating a new record.
2. Choose a stable ID (`law-ext-<initial slug>`), a unique slug, and a type. Put the record in `data/laws/<slug>.json`.
3. Supply a concise statement, an original explanation, applicable domains and themes, known limitations, and source references. Do not copy external explanations. Use explicit unknown values for uncertain origin or evidence.
4. Distinguish the discoverer, formulator, namesake, and popularizer. Existing legacy attribution labels are not independently validated.
5. Register sources with citation and URL (null when genuinely unavailable). Primary means the original publication or direct testimony, not necessarily conclusive evidence; a secondary description of a primary work is secondary.
6. Assign a new stable source/person/relationship ID by hashing its identity with the `hash` algorithm visible in `scripts/model.mjs`, or choose an unused 16-character hexadecimal suffix and keep it immutable. Put source/relationship entries in the shard matching the first character of that suffix. Reference IDs, never slugs, in graph links and collections.
7. For new graph edges, select exact semantics, provide a rationale and supporting sources. Do not assert causal influence based solely on analogy. Do not manually duplicate symmetric edges.
8. Set new/editorially modified material to `draft`; change to `reviewed` or `verified` only after review. Evidence and attribution statuses are independent.
9. Run `npm run validate`, `npm test`, `npm run build`, and `npm run build:site` before opening a PR. Address alias collision warnings by adding disambiguation or removing incorrect aliases.

## Work through a review batch

Run `npm run audit -- --domain <discipline> --limit 25` (for example, `economics`), or inspect the `editorial-audit` CI artifact for the full concept and relationship queues.

1. Choose one discipline or a specific small set of stable IDs. Treat P1/P2/P3 as an ordering for work, not a judgment of scientific merit. Check the original citations against the actual claim and seek better supporting or critical sources where needed. A Wikipedia-only or inherited-only signal calls for review, not immediate deletion; primary is a reference type, not a quality grade.
2. Update the statement, examples, limits, type, evidence or attribution only when evidence warrants it. Preserve legitimate uncertainty and distinguish editorial drafting from assessment of scientific or legal evidence. Correct an inherited relationship only with a rationale and sources; keep its original edge records and endpoints. If redundant imported relationship records express the same revised connection, retain one existing ID, preserve all original directed assertions and document the retired duplicate IDs.
3. Preserve the original imported source evidence (citation, URL and type) and legacy classification. When an imported citation is misleading or outdated, register a corrected or supplementary citation; do not silently overwrite the original provenance. Two records may use the same URL for distinct claims.
4. Ensure new concepts have an original explanation, mechanisms, at least two examples, limitations, applications, a reflective question, references and a relevant teaching visual (a qualitative diagram is acceptable). Add meaningful controlled themes only where applicable, and leave evidence/attribution unknown when that is the supported conclusion.
5. Keep changes in draft until an independent reviewer has checked the claims, citations and examples. For a focused evidence pass, use `evidence.notes` to explain the assessment and scope in plain language. Use the definition or theoretical-model basis for defined measures and explanatory models rather than giving them a misleading mathematical-proof or empirical-research label. Establishment of a conditional result is not empirical confirmation of its applicability. A human editor may then deliberately promote the editorial status to reviewed or verified; that status is independent of evidence and origin statuses. Re-run the audit to compare the remaining queue. Record review decisions and source changes in the pull request.
6. Run validation, tests and both builds. Discipline regression suites cover the original enrichment cohort by stable ID; add regression tests for new models or changes to existing model behavior. Review the browser check before merge.

The audit is intentionally offline; it does not fetch links, infer credibility, automatically approve evidence, or require every concept to have a primary citation. Correcting a flag is not equivalent to a full review.

## Review checklist

- [ ] Name and aliases are distinct and accurate.
- [ ] The type, domains and themes fit the concept.
- [ ] Attributions and dates are sourced; uncertain values are labeled unknown or reported.
- [ ] Statements are appropriately conditional, not universalized.
- [ ] Primary references are identified when possible and support the relevant claims.
- [ ] Examples are clearly hypothetical or documented; limits and counterexamples are present when useful.
- [ ] Graph edges have the correct direction and support.
- [ ] Imported provenance, original source evidence, original relationship endpoints, reliability labels and both original snapshots remain intact.
- [ ] Third-party rights and attribution have been respected.

A contributor may correct canonical statements or historical claims after checking evidence; preserve the immutable original snapshot, original identity and provenance, and explain the correction in the PR. The migration test separately proves fidelity of the initial import, rather than freezing every canonical statement forever.
