# The Laws of Things

*Understanding why things work the way they do.*

A structured, extensible catalog of named laws, principles, effects, paradoxes, observations, and mental models. The purpose is to support exploration, cross-disciplinary relationships, and practical explanations, not to suggest every saying is scientifically established.

## Website v1.1

The static editorial website reads the canonical knowledge base instead of maintaining a second data source. It includes a searchable and filterable library, permanent concept pages with source and evidence metadata, a focused relationship explorer, curated collections, daily and random discoveries, local bookmarks, light/dark themes, interactive experiments (including Brooks's Law and Amdahl's Law), and expanded concept material throughout all 21 disciplines.

Build and serve the site locally with Node.js 22+:

```sh
npm run build:site
npm run serve:site
```

Open http://localhost:4173. The generated website is in `site-dist/`. Do not edit or commit this directory; modify `web/`, `scripts/site-build.mjs`, or the canonical data and rebuild. The site works without an API, account, runtime npm dependencies, or external fonts. Search is lexical with a small synonym list; it is not semantic AI search. Bookmark and theme preferences are stored in the user's browser.

### Psychology — focused editorial quality pass

All 151 Psychology-tagged concepts now include concept-specific evidence assessments, editorial classifications and theme tags, with scholarly and institutional sources for the ten formerly Wikipedia-only entries. The pass distinguishes established perception and learning findings from disputed generalizations, conditional models, historical experiments and professional heuristics. See [the Psychology review log](docs/reviews/psychology.md) for before/after metrics, literature and source methodology, unresolved claims and relationship-ID consolidation. All 302 examples and 151 teaching visualizations remain available; all concepts remain editorial drafts pending independent review.

### Economics — focused editorial quality pass

All 116 Economics-tagged concepts now have explicit evidence-basis and scope notes, editorial concept classifications, and meaningful existing theme tags. The pass supplements all 16 Wikipedia-only entries with non-Wikipedia sources, adds or checks references throughout the discipline, and distinguishes conditional mathematical results, defined measures, empirical hypotheses, and adages. See [the Economics review log](docs/reviews/economics.md) for before/after audit metrics, source review methodology, unresolved questions and relationship-ID consolidation. Every concept remains a draft pending independent review; hypothetical examples and interactive models remain educational, not empirical observations or financial advice.

### Linguistics collection enrichment — all disciplines completed

The six remaining historical sound-law entries (Dahl, Grimm, Verner, Grassmann, Bartholomae and Sievers) now have substantive explanations, 12 historical examples, limitations, applications, reflective questions, and six silent interactive correspondence diagrams. The examples distinguish attested forms from reconstructed or analytical notation and describe the relevant languages and conditioning environments. The evidence classification distinguishes documented sound patterns from disputed reconstruction, chronology and mechanisms; Sievers’s wider interpretation remains mixed, and the traditional account of Bartholomae’s mechanism remains supported rather than settled. Three relationship rationales now clarify the connections among sound laws, including the distinction between analogous dissimilation processes (Dahl and Grassmann); all original relationship evidence and identifiers remain intact.

This completes the first editorial enrichment pass: all 1,116 imported concepts and 30 original additions (1,146 in total) across 21 domains have explanations, at least two examples, mechanisms, limitations, applications, reflective questions, sources and teaching visuals or dedicated experiments. Content is still draft pending independent editorial review, rather than a claim of exhaustive coverage or scientific validation. Desktop base font size remains 16px with responsive typography unchanged.

### Law collection enrichment

All 11 Law-tagged concepts now include expanded explanations, mechanisms, 22 fictional examples, limitations, applications, reflective questions, and 11 original teaching visuals (three interactive categorical comparisons and eight conceptual diagrams). Each concept identifies the relevant legal tradition or jurisdiction, distinguishes U.S. doctrines from comparable international safeguards, and separates procedural, evidentiary and substantive questions. The visuals explain concepts rather than predict verdicts, adjudicate liability, assess custody or estimate damages. The additive `legal-authority` evidence type identifies statutes, treaty provisions, judicial decisions and relevant legal authorities rather than scientific proof. Established status refers to the described doctrine within its stated scope, not universal applicability. Original identifiers, domain assignments, provenance and sources are retained; all new editorial content remains draft for independent review, is educational rather than legal advice, and responsive typography is unchanged.

### Media collection enrichment

All 49 Media-tagged concepts have expanded explanations, mechanisms, examples, limitations, applications and reflective questions. Danth's Law and Knoll's Law of Media Accuracy retain their earlier Logic and Psychology content; the remaining 47 receive new material, 94 new examples and 47 original teaching visuals (20 interactive models and 27 conceptual diagrams). Models use fictional counts, times, scores and hypothetical probabilities, explicitly not empirical effect sizes, or exact geometry, tuning and counting identities with stated assumptions. Music-theory diagrams are silent and show frequency, harmonic and pitch-class relationships without a melody or playback. Folk adages are distinguished from research, media-effects claims remain conditional, and the Werther effect is discussed only through aggregate evidence and prevention-oriented reporting guidance without sensational detail or individual risk estimates. Original identifiers, domain assignments, provenance and sources are retained; all new editorial content remains draft for independent review and responsive typography is unchanged.

### Astronomy collection enrichment

All 36 Astronomy-tagged records have expanded definitions, mechanisms, two examples (72 in total), limitations, applications and reflective questions. The teaching registry adds 31 interactive models and five individual conceptual diagrams for orbital geometry, cosmology, stellar physics, galaxy relationships and astrobiology. Idealized and normalized calculations state their assumptions and units; the rounded NASA/JPL Solar System reference distances are not ephemerides. The models are not observations, forecasts, or mission/navigation tools. The Fermi paradox, Boltzmann brain problem and fine-tuning question include uncertainties; panspermia, the Great Filter and Rare Earth remain unconfirmed hypotheses. The Titius–Bode rule is a heuristic rather than a universal physical law; Hubble's Law includes the Hubble–Lemaître alias. Original identifiers, provenance and sources remain; all enriched records are drafts for independent review, and responsive typography is unchanged.

### Earth Science collection enrichment

All 24 Earth Science-tagged records have expanded definitions, mechanisms, two examples, limitations, applications and reflective questions. The teaching registry adds 19 interactive models and five individual conceptual illustrations for stratigraphy, seismicity, climate, ocean circulation and plate tectonics. Models are explicitly idealized or synthetic except for the observed 1959–2020 annual Mauna Loa CO₂ snapshot, attributed to NOAA and early Scripps observations; original monthly data are linked. The original Fujita scale is distinguished from the Enhanced Fujita scale, the Beaufort scale and Köppen–Geiger classification are categorized as frameworks, and the Snowball Earth and Gaia hypotheses retain mixed evidence status, distinguishing well-supported observations from debated interpretations. Earthquake, climate and circulation models do not predict local events or hazards. All entries remain draft for independent review; original identifiers, provenance and sources are retained and responsive typography is unchanged.

### Medicine collection enrichment

All 29 Medicine-tagged records have expanded definitions, explanations, mechanisms, two worked or conceptual examples, limitations, applications and reflective questions. The teaching registry adds 19 interactive models and ten individual conceptual diagrams covering physiology, neurobiology, epidemiology, cancer biology, anatomy and causal evidence. Numerical models use hypothetical, normalized or explicitly historical model parameters, not patient inputs; the rule of nines visual explores the adult reference partition without estimating injuries, and the therapeutic-index example compares fictional numbers rather than medication doses. The revised Starling principle includes the glycocalyx and lymphatic return; Courvoisier's sign and Bradford Hill's viewpoints are not diagnostic rules, the French paradox and hygiene hypothesis retain mixed evidence status, and Knudson's two-hit model has stated genetic exceptions. Historical infectious-disease research is nonprocedural. The content is educational, not diagnosis, triage, treatment or public-health forecasting; all records remain draft for independent review. Original identifiers, provenance and sources remain, and responsive typography is unchanged.

### Biology collection enrichment

All 79 Biology-tagged records have expanded definitions, explanations, mechanisms, two worked or conceptual examples, limitations, applications and reflective questions. The teaching registry adds 39 interactive models and 40 individually authored conceptual diagrams covering genetics, evolutionary theory, ecology, physiology, microbiology and the history of molecular biology. Models distinguish ideal mathematical identities from variable empirical trends; numbers, diagrams and synthetic trajectories are explicitly illustrative, not evidence, environmental forecasts, clinical estimates or operational biological methods. The literal recapitulation claim of the biogenetic law is identified as rejected, the original handicap principle is presented as disputed, and ecological rules, sex allocation, sexual selection, the neutral theory and metabolic theory include scope and uncertainty. Historical microbiological research and food chemistry are explained nonprocedurally; hormesis does not imply safe or beneficial toxic exposure. Original identifiers, provenance and source links are preserved, and all newly enriched entries remain draft for independent review. Desktop and responsive typography are unchanged.

### Chemistry collection enrichment

All 55 Chemistry-tagged records have expanded definitions, explanations, mechanisms, two worked or conceptual examples, limitations, applications and reflective questions. The teaching registry adds 37 interactive models and 18 concept-specific illustrations covering gas laws, equilibria, kinetics, electrochemical charge accounting, adsorption, atomic configurations, bonding, selectivity and food chemistry. Each quantitative model states its units and limiting assumptions; conceptual diagrams do not imply experimentally measured rates or yields. Bredt’s rule is described as a structural stability guideline rather than an absolute prohibition, with the 2024 anti-Bredt olefin research cited. Food chemistry is explained nonprocedurally, without preservation formulas or safety thresholds. Existing identifiers, provenance, legacy classifications and source links are preserved; the new editorial content remains draft for independent review. Desktop and responsive typography are unchanged.

### Physics collection enrichment

All 129 Physics-tagged records have expanded definitions, explanations, mechanisms, two worked examples, limitations, applications and reflective questions. The teaching registry adds 123 interactive models and six concept-specific diagrams covering optics and color, fields, radiation, mechanics, thermodynamics, fluid transport, material response, quantum states and historical experiments. Models explicitly state the idealizations, units and empirical regimes they assume, distinguish measured phenomena from theoretical predictions, and do not treat simulations or numerical demonstrations as experimental evidence. The Mpemba effect retains a mixed evidence classification, Hawking radiation and the ideal accelerated-detector Unruh effect are theoretical predictions rather than direct detections, and the historical Bohr model is not a literal modern orbit model. Existing identifiers, provenance and sources remain; new editorial content is draft for independent review. Added source links include OpenStax, NIST, CIE, the Nobel Prize and specific primary studies.

### Mathematics collection enrichment

All 53 Mathematics-tagged records have expanded explanations, mechanisms, examples, limitations, applications and reflective questions. Amdahl’s Law and Braess’s Paradox retain their existing content and teaching visuals; 51 new entries receive 43 interactive models and eight bespoke conceptual illustrations. Examples cover prime sieves, modular arithmetic, finite searches, exact polynomial and matrix arithmetic, set cardinality, topology, calculus and complex-plane geometry. Established results are distinguished from open, disputed and active research questions; finite demonstrations are not universal proofs. The Millennium Prize status snapshot is dated 27 December 2026 and follows Clay Mathematics Institute’s classifications, including active evaluations of Riemann, Birch–Swinnerton-Dyer and Navier–Stokes. Original provenance and legacy classifications remain intact; new editorial content is draft for independent review.

### Logic collection enrichment

All 41 Logic-tagged records now have expanded explanations, mechanisms, practical and formal examples, limitations, applications and reflective questions. Thirty interactive models and eleven individually authored conceptual diagrams cover argument comparison, countermodels, truth tables, conditional evidence updates, scope changes, fallacies and paradoxes. Formal results explicitly state their logical assumptions; qualitative cases are not automated fallacy detectors, psychological tests or evidence scores. The Gödel, Russell, noncontradiction and explosion records distinguish established mathematical results under specified assumptions from philosophical interpretations; obvious imported category mismatches are corrected without changing original provenance or legacy classifications. Additional scholarly source links supplement existing references. The unexpected-hanging paradox uses the nonviolent surprise-examination formulation. Draft editorial status is retained.

### Philosophy collection enrichment

All 152 Philosophy-tagged concepts include expanded explanations, mechanisms, practical examples, limitations, applications and reflective questions. Two cross-listed entries retain their existing content; 150 receive new material. Fifty-seven interactive teaching models and 93 individually drafted conceptual diagrams explore ethics, political philosophy, epistemology, metaphysics, philosophy of science, mind and language. Interactive argument comparisons and simulations make explicit the assumptions of thought experiments; mathematical examples illustrate conditional results, not empirical proof or measurements of moral value. Sources and provenance remain intact, with additional scholarly references for selected arguments. Philosophy includes competing positions and open problems, not just laws; the editorial descriptions distinguish these categories and retain draft status for independent review.

### Sociology collection enrichment

All 50 Sociology-tagged concepts now include expanded explanations, mechanisms, practical examples, limitations, applications and reflective questions. Seventeen cross-listed entries retain existing content; 33 receive new editorial material. Twelve interactive models illustrate precise collective-choice counterexamples, network degree weighting and reachability, cumulative advantage, population-rate arithmetic, specialization, allocation of responsibility and hypothetical population-level service and prevention comparisons; 21 individually drafted conceptual diagrams cover historical, interpretive and qualitative concepts. Distinguish exact mathematical results, empirical tendencies, contested historical claims and informal heuristics. Original sources and provenance are preserved and additional scholarly references qualify disputed claims. Numerical social and population examples are hypothetical, not forecasts, electoral advice or personal medical guidance. Draft editorial status is retained for independent review.

### Psychology collection enrichment

All 151 Psychology-tagged concepts include expanded explanations, mechanisms, practical examples, limitations, applications and reflective questions. Seven cross-listed entries retain existing content; 144 receive new material. Forty-six interactive teaching models and 98 conceptual diagrams cover memory, attention, motivation, reasoning, social influence, development and perception. Compare equal-length optical illusions, contextual brightness, Bayesian natural frequencies, hypothetical calibration, psychophysical functions, practice schedules and silent spectral diagrams. Interactive numbers are hypothetical or exact arithmetic under stated assumptions, never measured psychological effect sizes or personal assessments. Historical studies include ethical and methodological limitations; contested theories and replication findings are distinguished from established phenomena. No flashing, auditory induction or diagnostic tests are provided. Original identifiers, relations, provenance and source records are retained; new editorial content remains draft for independent review.

### Economics collection enrichment

All 116 Economics-tagged concepts now include expanded explanations, mechanisms, practical examples, limitations, applications and reflective questions, with formulas where useful. Six cross-listed entries retain their existing content; 110 receive new editorial material. Sixty-two adjustable teaching models illustrate opportunity cost, voting, productivity, monetary identities, inequality, market concentration, game theory, growth, price and risk models. Forty-eight individually drafted conceptual diagrams cover institutional, historical, normative and qualitative mechanisms. Numerical inputs and outputs are hypothetical, not forecasts or individualized financial or legal guidance. Distinguish exact theorem conditions, empirical regularities, historical doctrines and contested hypotheses. Original identifiers, relations, provenance and source records are retained; new editorial content remains draft for independent review.

### Statistics collection enrichment

All 49 Statistics-tagged concepts now include individually expanded explanations, mechanisms, two worked examples, limitations, practical applications and reflection questions, with formulas where useful. Forty-three interactive models show the effects of mathematical assumptions and six conceptual diagrams explain abstract results or analytical pitfalls. Explore Anscombe's four scatterplots, Bayes' base-rate calculation, the central limit approximation, conditional probabilities, sampling and classification biases, confidence and error bounds, distribution shapes, and optimal-stopping puzzles. Numerical examples are explicitly hypothetical except for Anscombe's published numerical quartet; the models distinguish exact theorem conditions, empirical patterns and informal heuristics. Hypothetical clinical research examples illustrate statistics, not medical decisions. Original identifiers, relations, provenance and source records are retained, and new editorial material remains draft pending independent review.

### Planning collection enrichment

All 28 Planning-tagged concepts now include expanded explanations, mechanisms, practical examples, limitations and a teaching visualization. Nine cross-listed concepts retain their existing content; 19 receive new editorial material. Six adjustable models cover budget variance, decision timing, Little's Law, independent failure probability, fictional comparative rates and a shared scheduling game. Thirteen conceptual diagrams cover the remaining entries, including the OODA feedback loop. Historical theories of international relations and conflict are presented as contested explanations with explicit limits and peaceful analogies, not as strategic instructions. Numeric examples are illustrative, not empirical estimates; original identifiers and provenance are preserved and additions remain editorial drafts.

### Engineering collection enrichment

All seven Engineering-tagged concepts are expanded. Six already have complete explanations and teaching models through Software and Management; Braess's Paradox is newly elaborated here, with a four-node interactive traffic network comparing self-chosen routes before and after a shortcut and the system-optimal allocation. Demand and shortcut travel time are adjustable; directed link flows, route splits, and a demand-response curve expose the model's assumptions. The result is a static, deterministic teaching model rather than a prediction of traffic in any real city. Original IDs and provenance are preserved.

### Management collection enrichment

All 41 concepts tagged Management now have an editorial-draft explanation, mechanisms, at least two examples and limitations, practical applications, reflection questions and an original teaching illustration. Six cross-listed Software entries retain their existing content and models; the remaining 35 have 14 new interactive models and 21 new conceptual illustrations, registered in `web/management-visuals.mjs`. All eleven Senge principles have their own distinct explanations, examples and visuals. Models demonstrate defined scenarios and assumptions, not estimated behavioral effects. The imported source provenance and existing stable identifiers are preserved; selected primary and research-review references are added.

### Software collection enrichment

All 73 concepts tagged Software now include substantive editorial-draft explanations, mechanisms, at least two contextual examples, limitations, practical applications and reflection questions. The two existing experiments (Brooks and Amdahl) remain; 14 new interactive models and 57 original conceptual illustrations are registered in `web/software-visuals.mjs` and rendered using the shared teaching-visual component. Model assumptions are explicit; the visualizations are not evidence of empirical effects. Original references and provenance remain intact, and new supporting citations are added selectively. The website reading base is 16px on desktop, 15.5px at widths up to 1100px, and 15px at widths up to 600px; small-screen form input text remains 16px.

### Technology collection enrichment

The 24 technology concepts now contain editorial-draft summaries, mechanisms, two examples per entry, limitations, practical applications and questions. Quantitative entries include formula notes where appropriate. Original statements have been clarified where the earlier wording was too broad; the immutable import and source provenance are retained. Historical observations, hypotheses and mathematical results are distinguished in the explanations, not treated as equally verified.

All 24 concept pages provide purpose-built teaching visuals: 19 parameter-driven models and five qualitative diagrams. Numerical curves are illustrative models rather than historical time series. The optional `visualizationId` in a law record links to a teaching model in `web/technology-visuals.mjs`; to add a model, provide its assumptions, accessible output, a stable identifier and a unit/browser test. It is not a new evidence status or a replacement for `simulationId`.

### Contribute to the collection

Use the [contribution page](https://hallojoe.github.io/laws/contribute/) to propose new concepts, corrections, explanations, examples, relationships, sources, limitations, experiments, or collections. Existing law pages include context-aware contribution links, so the proposed issue identifies the correct concept. The website validates required fields, prepares a Markdown issue, and lets the contributor review or copy it before opening GitHub.

GitHub sign-in is required to actually submit an issue. Submissions are public and **do not** change the knowledge base automatically. Editors review the issue, prepare a canonical data change as a pull request, and run the existing validation/build process. See [CONTRIBUTING.md](CONTRIBUTING.md) for editorial review and technical details. Contributors can also open a [manual contribution issue](https://github.com/hallojoe/laws/issues/new?template=contribution.md).

### Publishing

The included GitHub Pages workflow builds and deploys the static site after changes reach `main`. In **Settings → Pages**, choose **GitHub Actions** as the publishing source; if necessary, manually run the **Deploy website to GitHub Pages** workflow. The default project URL is https://hallojoe.github.io/laws/ (or your configured custom domain). Relative asset paths support project subdirectories. CI runs catalog checks, website unit tests, a Chromium smoke test at desktop and mobile viewport sizes, and uploads a static preview and screenshots.

## First enrichment milestone and ongoing review

At the end of the first enrichment pass: 1,116 original concepts and 30 original additions, with 1,146 complete teaching entries across 21 disciplines, 2,294 examples, 2,878 source records and 1,687 relationships (all 2,167 original directed edges retained as provenance). This describes content coverage, not an independent review of every claim. Use the live audit for current review progress and source counts.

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

The two original snapshots must remain byte-identical and match the original SHA-256 checksum. Live validation also checks original IDs, immutable provenance, the inherited reliability label, original source evidence and the full set of original directed relationship records (including their endpoints). Canonical wording, classification, attribution, relationship semantics and reviewed statuses may be corrected without changing the snapshots. An imported law uses `law-<original number>` (including leading zeros); newly authored concepts use `law-ext-<initial slug>`. IDs must never change when names or slugs are corrected. If a slug is changed, rename the file, update relevant external redirects, and keep the ID.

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

## Editorial audit and review queue

Run the offline audit to plan the next review batch:

```sh
npm run audit
npm run audit -- --domain economics --limit 25
npm run --silent audit -- --json > dist/editorial-audit.json
```

The report is deterministic and generated from canonical data. It lists coverage, evidence and editorial statuses, inherited-only and Wikipedia-only reference coverage, inferred types, untagged themes, shared source URLs, and relationship review needs. Discipline totals include cross-listed concepts, so do not sum them to obtain a global total. P1 prioritizes coverage gaps, Wikipedia-only/no linked reference, or higher-stakes evidence and inherited-reference review (medicine/law); P2 identifies unresolved evidence classification or inherited citations; P3 is remaining editorial, type or theme work. These are **triage rules**, not evidence grades. A shared URL may legitimately support multiple separate citations; no automatic deduplication or promotion to reviewed/verified is performed. The tool does not open or verify external URLs and cannot confirm the truth of a claim. A lack of a primary source, reported attribution, or theme need not be an error.

CI publishes the complete JSON report as the `editorial-audit` workflow artifact. The original enrichment regression suites are scoped to the first-pass stable IDs; new entries also receive general content/visual tests and desktop/mobile smoke coverage. Reviewed and verified imports remain counted as enriched. See [CONTRIBUTING.md](CONTRIBUTING.md) for the actual review procedure.

The first focused source improvement adds a 2023 review of the Monro–Kellie doctrine and a qualification about cranial adaptation over time without changing the original citations or promoting its editorial status.

## How to explore

Cards and detail headers display current evidence status and editorial status separately; the inherited reliability label is retained explicitly in the metadata and the legacy filter. A concept can have multiple domains and themes; `type` describes what kind of concept it is. Imported types are title-derived suggestions (`typeStatus: inferred`), not confirmed classifications. Imported reliability labels are retained as `evidence.legacyClassification`, separately from the independently reviewable evidence and attribution statuses. The `definition` and `theoretical-model` evidence types distinguish formal definitions and conditional explanatory models from empirical research or mathematical proof. An optional `evidence.notes` field states the basis and scope of the draft classification on the detail page. The `legal-authority` evidence type distinguishes legal doctrines grounded in legal authority from empirical research or mathematical proof. An established legal doctrine is established within its stated scope, not universally applicable. Unknown is preferable to guessed.

Relationship direction is defined as **from concept -> to concept**. `related_to`, `tension_with`, `near_equivalent_to`, `opposes`, `complements`, `contradicts`, and `analogous_to` are symmetric; store a single edge ordered lexically by endpoint ID. Other types are directional. Original `cause` and `consequence` survive as `legacy_cause` and `legacy_consequence` until their semantics are reviewed. Every imported edge remains in `legacyEdges` (including its original direction). New relationships have a rationale and source IDs, but remain draft interpretations until reviewed. A relationship may bridge domains without implying causal or historical influence.

The static website includes dedicated Brooks’s Law and Amdahl’s Law experiments plus interactive and conceptual teaching models. The models are explanatory; they are not simulations of every real-world condition. See [CONTRIBUTING.md](CONTRIBUTING.md) and [ATTRIBUTION.md](ATTRIBUTION.md).

## Licensing

The original imported dataset declares CC BY 4.0. Attribution, license and modifications are recorded in [ATTRIBUTION.md](ATTRIBUTION.md). This repository does not imply a license for linked publications or external full-text pages. See [LICENSE](LICENSE) for scope.
