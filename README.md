# Evergreen Laws — knowledge base v2

A structured, extensible catalog of named laws, principles, effects, paradoxes, observations, and mental models. The purpose is to support exploration, cross-disciplinary relationships, and practical explanations, not to suggest every saying is scientifically established.

## Starting release

- 1,116 original Law Tome concepts retained; 30 new concepts, including eleven separately identified Senge systems-thinking principles.
- 24 imported concepts enriched with themes, domains, aliases, context, limitations, or relationships.
- All 2,167 original directed relationships preserved as provenance; symmetric links are normalized into one relationship where possible.
- 2,515 reference records, 642 attribution labels, 1,687 normalized graph relationships, 21 domains, 43 themes, and 6 curated collections.
- Imported assertions and editorial drafts are explicitly marked. Source classification is not independent confirmation of a claim.

## Source of truth

| Path | Purpose |
| --- | --- |
| `data/laws/*.json` | One canonical concept per file |
| `data/manifest.json` | Schema version and dataset provenance |
| `data/people.json` | Stable attribution labels; not all are confirmed unique people |
| `data/sources/*.json` | Source registry, sharded by first character of ID hash |
| `data/relationships/*.json` | Semantic graph edges, similarly sharded |
| `data/domains.json`, `data/themes.json` | Controlled vocabularies |
| `data/collections.json` | Curated learning paths, referencing immutable IDs |
| `imports/law-tome-original.json` | Unmodified original import |
| `data/laws.json` | Original v1 compatibility snapshot; not the canonical v2 catalog |
| `imports/editorial-seed.json` | Initial migration/enrichment inputs; edit canonical records for future contributions |
| `schemas/` | JSON Schema 2020-12 contracts for the record and registry files |
| `scripts/`, `tests/` | Dependency-free Node.js tooling |

The two original snapshots point to the same immutable Git blob. Keep them byte-identical. An imported law uses `law-<original number>` (including leading zeros); newly authored concepts use `law-ext-<initial slug>`. IDs must never change when names or slugs are corrected. If a slug is changed, rename the file, update relevant external redirects, and keep the ID.

## Validate and build

Node.js 22+ is required. No package installation is necessary.

```sh
npm run validate
npm test
npm run build
```

The build produces `dist/laws.json` (complete v2 catalog), `dist/graph.json` (nodes, typed links and bidirectional adjacency), `dist/search-index.json` (indexable metadata), and `dist/stats.json` (counts). The search index is a structured lexical index, not an embedding database. The graph format does not require a specific frontend library. Generated files are not checked in.

To reproduce the initial migration without overwriting canonical edits:

```sh
npm run migrate -- --out migration-preview
```

Use a new empty directory path (the command refuses to overwrite an existing directory). Future editorial changes belong in canonical files, not the migration seed.

## How to explore

A concept can have multiple domains and themes; `type` describes what kind of concept it is. Imported types are title-derived suggestions (`typeStatus: inferred`), not confirmed classifications. Imported reliability labels are retained as `evidence.legacyClassification`, separately from the independently reviewable evidence and attribution statuses. Unknown is preferable to guessed.

Relationship direction is defined as **from concept -> to concept**. `related_to`, `tension_with`, `near_equivalent_to`, `opposes`, `complements`, `contradicts`, and `analogous_to` are symmetric; store a single edge ordered lexically by endpoint ID. Other types are directional. Original `cause` and `consequence` survive as `legacy_cause` and `legacy_consequence` until their semantics are reviewed. Every imported edge remains in `legacyEdges` (including its original direction). New relationships have a rationale and source IDs, but remain draft interpretations until reviewed. A relationship may bridge domains without implying causal or historical influence.

The catalog has a simulation reference for Brooks's Law, intended as a future UI integration. No website or simulation runtime is included. See [CONTRIBUTING.md](CONTRIBUTING.md) and [ATTRIBUTION.md](ATTRIBUTION.md).

## Licensing

The original imported dataset declares CC BY 4.0. Attribution, license and modifications are recorded in [ATTRIBUTION.md](ATTRIBUTION.md). This repository does not imply a license for linked publications or external full-text pages. See [LICENSE](LICENSE) for scope.
