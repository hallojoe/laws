import {BIOLOGY_MODELS} from "./biology-models.mjs";
const card=(title,body)=>({title,body});
const diagram=(title,description,cards,note)=>({kind:"conceptual",title,description,cards,note});
const diagrams={
 "anfinsens-dogma":diagram("Sequence, free-energy landscape, folded ensemble","Separate the information in the sequence from conditions and pathways.",[
 card("Primary sequence","Residue identities and order determine many possible interactions with each other and the surrounding solvent."),
 card("Conformational landscape","A suitable environment permits biased exploration of accessible structures rather than exhaustive enumeration."),
 card("Native ensemble or alternative states","Some proteins form a stable folded ensemble; others require partners, cofactors or chaperones, or remain disordered.")],"The thermodynamic hypothesis is conditional on protein and environment. It does not imply autonomous folding or a single rigid structure for every protein."),
 "batesons-rule":diagram("Orientation of repeated appendages","Compare two possible patterns of lateral duplication.",[
 card("Original polarity","An asymmetric lateral appendage has a definite orientation, that can be described by a proximal–distal axis and other positional axes."),
 card("Identical repeat","Simply making a second structure of the same orientation would preserve its handedness."),
 card("Mirror duplication","Some developmental duplications instead have opposite orientation across a new symmetry boundary, creating a reflected pair.")],"Historical morphological generalization; such an arrangement suggests altered patterning but does not establish a unique developmental cause."),
 "cell-theory":diagram("Cells organize living systems","Three connected components of modern cell theory.",[
 card("Cellular unit","A bounded cell organizes biological information and molecular activity, whether it is one organism or part of a larger one."),
 card("Collective organization","In multicellular organisms specialized cells cooperate in tissues and organs while remaining parts of cellular organization."),
 card("Cell continuity","Present-day cells arise from existing cells through division and related processes, retaining inherited organization.")],"Viruses, syncytia and the origin of the first cells require distinctions; this framework is not a definition of every disputed boundary of life."),
 "copes-rule":diagram("Body-size trends have multiple possible origins","Compare how a clade's average can change over time.",[
 card("Within-lineage expansion","Some lineages evolve increasing body size as ecological and reproductive tradeoffs shift."),
 card("Changes in lineage representation","Larger lineages may originate or persist more often, changing clade average even without within-lineage increases."),
 card("Reversal or stasis","Other lineages remain small, become smaller, or vary in different directions as environmental conditions change.")],"Cope's rule is an empirical comparative tendency subject to phylogeny, preservation and sampling, not an evolutionary direction or goal."),
 "dollos-law":diagram("Loss does not erase evolutionary history","Compare original, lost and superficially regained traits.",[
 card("Complex ancestral feature","A structure depends on interacting developmental mechanisms and regulatory states."),
 card("Loss and subsequent change","After a phenotype disappears, elements of its developmental basis may be retained, repurposed or lost."),
 card("Similar feature again","Retained mechanisms or convergence may produce a similar phenotype; the exact historical genetic and developmental state need not return.")],"A probabilistic historical asymmetry, not an absolute prohibition of trait regain. Phylogeny and developmental evidence distinguish alternative explanations."),
 "emerys-rule":diagram("Strict and loose host-relatedness hypotheses","Three phylogenetic possibilities for a social parasite.",[
 card("Strict form","The parasite and host are each other's closest relatives on a sufficiently sampled phylogeny."),
 card("Loose form","Host and parasite share a close common ancestor but have other closer relatives, so they are not sister species."),
 card("Alternative","A parasite may exploit a more distant host if compatibility evolved independently or changed through host shifts.")],"Shared ecology and resemblance do not establish ancestry; broad molecular phylogenetic sampling is needed to test the distinct forms."),
 "fermentation":diagram("Redox balance in fermentative metabolism","Trace the abstract energy and electron accounting without operational directions.",[
 card("Carbon metabolism","A pathway such as glycolysis can convert carbohydrate-derived material to intermediates, yielding ATP and reducing cofactors."),
 card("Cofactor regeneration","Internal organic electron acceptors can accept reducing equivalents, replenishing the oxidized cofactors required for continuing metabolism."),
 card("Different product classes","Different pathways give distinct products such as lactate or ethanol and may occur alongside other microbial processes.")],"Metabolic mechanism only; fermentation differs from anaerobic respiration and does not establish the safety or preservation of foods."),
 "fosters-rule":diagram("Body-size shifts after island colonization","Compare the possible directions of ecological change.",[
 card("Mainland reference","The relevant comparison uses a suitable mainland relative or reconstructed ancestor and a consistent size measure."),
 card("Large-bodied lineage","Restricted resources, changed mortality or other conditions may favor smaller body size in some island descendants."),
 card("Small-bodied lineage","Ecological release or altered interactions may instead favor larger bodies; neither shift is inevitable.")],"The island rule is a variable comparative tendency. Islands differ in area, resources, predators, climate and evolutionary history."),
 "glogers-rule":diagram("Pigmentation correlates with environment, but why?","Separate a broad observation from alternative causal mechanisms.",[
 card("Geographical association","Pigment patterns may correlate with humidity or temperature within a suitably compared group."),
 card("Alternative mechanisms","Background matching, feather durability, thermal exchange and other processes could generate differing fitness effects."),
 card("Discriminating evidence","Measure pigment type, climate, ancestry and ecological variables to distinguish mechanisms or identify exceptions.")],"No universal color–humidity relationship is implied; the temperature association and the explanatory mechanisms remain context-dependent."),
 "haldanes-rule":diagram("The heterogametic sex differs by system","Compare sex chromosome configurations and the expected hybrid asymmetry.",[
 card("XY system","An XY individual carries different sex chromosomes; in many such species hybrid males show the affected reproduction or viability."),
 card("ZW system","A ZW individual is heterogametic, often female in these groups; the corresponding asymmetry can therefore occur in females."),
 card("Mechanistic alternatives","Recessive sex-linked incompatibilities and sex-specific evolution can contribute, potentially through different pathways.")],"A probabilistic pattern across some hybrid crosses, not a guarantee or a general prediction of the health of either sex."),
 "hormesis":diagram("A nonmonotonic response is endpoint-specific","Conceptual contrast of response regimes, with no numerical exposure values or recommendations.",[
 card("Chosen baseline","A study defines a specific measured biological endpoint with a comparison condition."),
 card("Possible compensatory response","In some systems a limited perturbation shifts that one endpoint in an opposite direction from the response to stronger disruption."),
 card("Disruption and other endpoints","More disruption may overwhelm compensation, while separate endpoints can already differ or show harm.")],"Schematic pattern only; it is not evidence that harmful exposure is safe or beneficial and provides no exposure levels or treatment advice."),
 "mullerian-mimicry":diagram("Defended species reinforce a shared signal","Contrast separate warnings with shared warning recognition.",[
 card("Different appearances","A predator may need separate recognition or learning experiences for each defended species."),
 card("Convergent warning","Visually similar defended species can contribute adverse experiences associated with a common warning pattern."),
 card("Unequal defense","When defenses vary, participants may gain or lose differently, creating a continuum of mimicry relationships.")],"Conceptual learning and signal-sharing account. Predator perception, local abundance and defense strength must be measured to determine mutual benefit."),
 "mullers-ratchet":diagram("The least-loaded class can disappear","Track a hypothetical population's mutation-count classes without a numerical biological risk estimate.",[
 card("Several load classes","Individuals carry differing numbers of deleterious changes; selection can favor the least-loaded class."),
 card("Stochastic loss","Finite descendant sampling can eliminate the least-loaded class even if its members have an average reproductive advantage."),
 card("A ratchet click","In a model without restoring processes, the smallest represented load is then higher. Recombination or compensatory changes may alter the situation.")],"The abstract ratchet model does not imply inevitable genomic collapse; restoring processes and population structure can change dynamics."),
 "pasteurization":diagram("Microbial reduction is not sterilization","Distinguish validated treatment, product quality and subsequent handling.",[
 card("Specific product and hazard","A validated process is designed for relevant microorganisms and a particular product matrix."),
 card("Verified reduction","Appropriate process control supports hazard reduction, but quality attributes alone cannot verify microbial outcomes."),
 card("After treatment","Surviving hazards or recontamination can still matter. Commercial safety depends on validated handling and process controls.")],"Nonprocedural public-health explanation only. No process settings, times, temperatures or home-treatment recommendations."),
 "pasteurs-swan-neck-flask-experiment":diagram("Separating air contact from contamination","Interpret the logical structure of Pasteur's historical observations.",[
 card("Competing explanations","Routine spontaneous generation and contamination make different predictions about the origin of observed microbial growth."),
 card("Distinguished exposures","The historical vessel arrangement distinguished contact with air from particulate entry."),
 card("Inference","Growth associated with access by contaminating material supported the contamination explanation under those conditions.")],"Historical logic only, not a reconstruction of culture or apparatus operations and not an experiment to perform."),
 "petos-paradox":diagram("Why a naive cell-count model is incomplete","Compare the reasoning behind the paradox with evolutionary alternatives.",[
 card("Naive expectation","More susceptible cell lineages over longer lifetimes could create more opportunities for damaging somatic changes if all per-unit probabilities were constant."),
 card("Cross-species observation","Comparative data do not show cancer mortality rising simply in direct proportion to body mass or longevity."),
 card("Evolved differences","Cancer-suppression mechanisms, tissue organization, reproductive history and measurement differences may help explain the discrepancy.")],"Conceptual evolutionary question, not a cancer risk calculator. Cancer incidence and mortality are distinct and comparative data are limited."),
 "photo-51":diagram("Indirect measurement constrains molecular structure","Three stages of interpreting the historically significant diffraction evidence.",[
 card("Ordered molecular sample","Repeated dimensions and structural organization influence how waves scatter from a fibrous DNA sample."),
 card("Diffraction evidence","The reciprocal-space pattern, including its cross-like geometry and periodic features, constrains possible structures."),
 card("Integrated structural model","Franklin and Gosling's results, base-composition evidence and modeling contributed to the double-helix explanation.")],"This schematic does not reproduce Photo 51 or purport to be measured diffraction data. It credits Rosalind Franklin and Raymond Gosling."),
 "protein-denaturation":diagram("Folded, altered and aggregated states","Compare conformation with primary amino acid sequence.",[
 card("Native ensemble","Residue interactions and solvent conditions favor a set of functional conformations."),
 card("Conformational disruption","A changed environment may shift the folded ensemble and expose buried residues without necessarily cleaving peptide bonds."),
 card("Possible outcomes","Some proteins regain their native conformation; others aggregate, remain altered or undergo additional chemical changes.")],"Qualitative state diagram. No universal thresholds or practical food-processing or biochemical procedure are implied."),
 "redis-experiment":diagram("Distinguish insect access from decay","Follow the causal logic of Redi's historical comparisons.",[
 card("Alternative claims","Maggots might have been attributed either to insect reproduction or to nonliving material itself."),
 card("Different access","Historical comparisons distinguished physical access by flies from other environmental exposure."),
 card("Observed association","The association between access by flies and maggots supported the insect-reproduction explanation under the tested conditions.")],"Historical interpretation only; no decomposition activity, organism-growing directions or laboratory reproduction procedure."),
 "the-avery-macleod-mccarty-experiment":diagram("Narrowing the candidate hereditary material","Follow the logic of converging historical molecular evidence.",[
 card("Transformation observation","A stable inherited property could be transmitted, motivating investigation of the information-bearing substance."),
 card("Competing molecular classes","Chemical and biochemical evidence distinguished DNA from alternative candidate classes."),
 card("Supported conclusion","The transforming activity was associated with DNA in the studied system, strengthening the molecular heredity hypothesis.")],"Nonprocedural historical account only. The visual omits all experimental operations, organisms, materials, transformation and propagation details."),
 "the-baldwin-effect":diagram("Plasticity changes the selective environment","Trace the distinction between flexible phenotypes and inherited genetic change.",[
 card("Environmental change","Existing inherited variation and flexible behavior affect how individuals respond to altered circumstances."),
 card("Plastic response","Learning or developmental flexibility can influence reproductive success without changing DNA to encode the acquired behavior."),
 card("Selection over generations","Selection can favor heritable differences in response, learning or costs, or maintain flexibility rather than fix a single phenotype.")],"The Baldwin effect is not inheritance of acquired habits. Establishing it requires evidence about fitness, plasticity and heritable variation."),
 "the-biogenetic-law":diagram("Historical claim versus modern developmental evidence","Contrast literal recapitulation with conserved developmental mechanisms.",[
 card("Historical claim","Haeckel proposed that development repeated the evolutionary history of the lineage."),
 card("Evidence of homology","Embryos can share structures and developmental programs inherited through common ancestry."),
 card("Modern interpretation","Development evolves, including changes in timing and early stages. Embryos do not pass through adult forms of other species.")],"Literal adult-stage recapitulation is rejected; the entry preserves historical significance without presenting it as an established biological law."),
 "the-central-dogma-of-molecular-biology":diagram("Sequence information versus other influences","Describe transfers without equating all cellular information flow with templating.",[
 card("Nucleic acid ↔ nucleic acid","DNA replication, transcription, reverse transcription and RNA copying can transfer sequence information in established contexts."),
 card("RNA → protein","Translation maps nucleotide codons to amino-acid sequence using molecular machinery."),
 card("Protein regulation ≠ reverse translation","Proteins can influence transcription or transmit conformational states without serving as residue-by-residue nucleic-acid sequence templates.")],"Crick's central dogma concerns residue sequence information; simplified arrows should not be read as a prohibition of RNA-to-DNA transfer or epigenetic regulation."),
 "the-competitive-exclusion-principle":diagram("Why overlap does not always imply exclusion","Compare constant limiting-resource competition with coexistence mechanisms.",[
 card("Same limiting requirement","Two consumers rely on a resource whose availability can be reduced by both."),
 card("Unequal maintenance threshold","In a simple homogeneous model, the stronger competitor reduces the shared resource below the other's requirement, leading to exclusion."),
 card("Stabilization","Differences in resource use, spatial niches, changing conditions or interactions can enable each species to recover when rare.")],"Simplified resource-competition reasoning, not a universal exclusion prediction. Coexistence and transient abundance require careful measurements."),
 "the-endosymbiotic-theory":diagram("From independent partner to integrated organelle","Explain bacterial ancestry through broad evolutionary stages.",[
 card("Ancestral association","A bacterial lineage became associated with the ancestor of a eukaryotic cell lineage."),
 card("Integration","Metabolic coupling, host regulation and transfer of genetic information altered the dependencies between partner and host."),
 card("Modern organelle","Mitochondria and plastids retain molecular traces of bacterial ancestry while relying on many host nuclear genes.")],"Evidence strongly supports bacterial origins; this is a schematic evolutionary relationship, not a precise chronology of all ancestral events."),
 "the-error-catastrophe":diagram("Preserving information under imperfect copying","An abstract symbolic-state interpretation of a mutation–selection model.",[
 card("Favored symbolic state","One sequence in a theoretical state space has a relative replication advantage."),
 card("Imperfect copying","Probability flows from that state into alternative states, while selection influences their representation."),
 card("Distribution changes","Some ideal models lose localization near the favored state beyond a transition, whereas other landscapes show different behavior.")],"Conceptual mathematical interpretation only; no organism-specific error threshold, mutation tolerance or practical means of altering a biological system."),
 "the-griffith-experiment":diagram("A hereditary phenomenon precedes molecular identification","Use only the historical inference and follow-up question.",[
 card("Initial question","Could a biological property become stably inherited in a lineage that previously lacked it?"),
 card("Historical finding","Griffith's reported observations demonstrated hereditary transformation in the particular studied system."),
 card("Unresolved identity","Later evidence associated the relevant transforming material with DNA, which Griffith's findings alone had not identified.")],"Nonprocedural historical evidence only. No pathogen, experimental operations, transformation protocol or materials are specified."),
 "the-hershey-chase-experiment":diagram("Distinguish hereditary information from other components","Focus on the logic of historical evidence, not the laboratory procedure.",[
 card("Competing candidates","DNA and protein were plausible candidate materials for biological heredity at the time."),
 card("Discriminating molecular evidence","The historical study distinguished the candidate constituents and their association with heredity."),
 card("Conclusion","The results supported DNA rather than the bulk of protein as hereditary material in the system studied, complementing other evidence.")],"Nonprocedural historical description. No organism preparation, labeling, infection, separation or propagation instructions are supplied."),
 "the-latitudinal-diversity-gradient":diagram("Latitude is a pattern, not a single cause","Distinguish observation from ecological and historical hypotheses.",[
 card("Broad richness pattern","Many groups have greater richness at low latitudes, after accounting for suitable sampling and area."),
 card("Ecological explanations","Energy, habitat diversity, climate and species interactions may affect coexistence and distributions."),
 card("Historical explanations","Diversification, extinction, geographical opportunity and past climates may contribute to richness accumulated over time.")],"Actual gradients vary among groups and regions; latitude is not a causal mechanism or universal richness prediction."),
 "the-lock-and-key-model":diagram("Complementarity and dynamic recognition","Move from the classic rigid model to modern enzyme binding accounts.",[
 card("Static fit","The classic analogy emphasizes compatible shape, charges and interaction groups at an active site."),
 card("Conformational change","Enzyme and substrate can sample or change conformations, allowing induced fit or conformational selection."),
 card("Catalytic consequences","Recognition, transition-state stabilization and product release all matter; strong binding alone does not establish efficient catalysis.")],"The lock and key is a simplification, not a literal rigid molecular shape or an equation for enzyme rate."),
 "the-lyon-hypothesis":diagram("Cell lineages can express different X copies","Compare early cellular choices and later mosaic expression.",[
 card("Two X copies","Many XX mammalian cells begin with two X chromosomes whose expression must be regulated during development."),
 card("Lineage-specific inactivation","One X copy is largely silenced in a cell, and that state can be maintained as its descendants proliferate."),
 card("Mosaic tissue","Distinct cell lineages can retain different active X copies, so a tissue can contain patches of different allelic expression.")],"Simplified dosage-compensation model; escape genes, skewing, imprinted inactivation and species or cell-type differences qualify the pattern."),
 "the-medea-hypothesis":diagram("Biological feedback can amplify or damp change","Compare two feedback directions without assuming either dominates Earth history.",[
 card("Environmental transformation","Metabolism and ecosystems alter atmospheric, oceanic and geochemical conditions."),
 card("Amplifying loop","An alteration may favor processes that reinforce the original change and threaten some existing lineages."),
 card("Damping or counteracting loop","Other processes can oppose changes or create conditions favorable to different forms of life.")],"Medea is a provocative debated hypothesis, not a proven law of inevitable biosphere collapse. Drivers, timescales and feedback strengths require independent evidence."),
 "the-miller-urey-experiment":diagram("Abiotic organics are not living systems","Separate three claims of increasing strength.",[
 card("Nonliving chemistry","Chemical reactions can occur without a living cell or biological enzyme."),
 card("Organic building blocks","The historical findings supported formation of some amino acids in simulated prebiotic chemistry."),
 card("Open origin-of-life questions","Self-maintaining organization, heredity, compartmentalization and selection require additional explanations.")],"Historical conceptual evidence only, not a reconstruction of apparatus, mixture, energy input or procedure and not proof that life was generated."),
 "the-one-gene-one-enzyme-hypothesis":diagram("From a pathway model to complex gene products","Show why the historical insight was useful and why its literal wording is incomplete.",[
 card("Specific biochemical defect","A genetic change can affect a particular step in a metabolic pathway."),
 card("Gene-product relationship","A gene can influence a polypeptide or functional RNA involved in biochemical function."),
 card("Many-to-many relationships","Alternative transcripts, protein complexes and regulatory networks break the simple one gene–one enzyme mapping.")],"Historical hypothesis refined by molecular biology. A phenotype or altered pathway step need not reveal a unique gene or enzyme."),
 "the-red-queen-hypothesis":diagram("Reciprocal selection changes the adaptive landscape","Follow a possible cycle of antagonistic coevolution.",[
 card("Lineage A changes","A heritable characteristic changes the outcome of an interaction with another lineage."),
 card("Lineage B responds","Altered relative fitness can favor variants in the interacting lineage that respond to the new situation."),
 card("Changed selection on A","The response of B creates a different selective environment for A, possibly maintaining ongoing reciprocal change.")],"A coevolutionary feedback hypothesis, not universal cycles or continual improvement. Mutualisms, stable outcomes and extinction are also possible."),
 "the-selfish-gene":diagram("Gene-centered selection without intention","Distinguish variant transmission from metaphors about organisms.",[
 card("Heritable alternatives","Different variants have different effects on transmission, expression or reproduction depending on their context."),
 card("Phenotypes and interactions","Those effects may operate through direct survival and reproduction or effects on genetically associated recipients."),
 card("Differential persistence","Variants can increase in frequency across generations without having goals or implying selfish organismal behavior.")],"A perspective on selection, not genetic determinism, moral advice or a claim that alternative organismal or multilevel accounts are invalid."),
 "the-weismann-barrier":diagram("Hereditary lineages versus somatic change","Distinguish typical germline transmission from other influences.",[
 card("Somatic lineages","Many acquired changes are confined to body cells and do not enter the hereditary cell lineage."),
 card("Reproductive lineage","Germ cells transmit genetic information to the next generation in organisms with segregated germlines."),
 card("Qualifications","Germline regulation, epigenetic transmission and different developmental life histories can permit additional inherited influences without ordinary reverse copying of acquired structures.")],"Qualitative distinction, not a complete prohibition of communication between soma and germline or a universal rule across all organisms."),
 "umami":diagram("A taste quality is one component of flavor","Compare chemical detection with the complete sensory experience.",[
 card("Relevant ligands","Glutamate and some interacting nucleotides can contribute to an umami-associated receptor response."),
 card("Taste signaling","Gustatory responses are integrated with other taste signals and vary with the food matrix and sensory context."),
 card("Multimodal flavor","Olfaction, texture, temperature and expectation contribute to overall flavor, beyond the umami quality alone.")],"Mechanistic sensory explanation, not a recommendation for dietary intake or a calibrated taste-intensity or nutritional model."),
 "von-baers-laws":diagram("Shared development and later divergence","Compare developmental homology without literal recapitulation.",[
 card("Shared features","Related animals can develop homologous structures through conserved developmental organization."),
 card("Specialization","Lineages differ in timing, regulation, patterning and later morphology as development proceeds."),
 card("Important qualification","Some early stages vary considerably and embryos do not pass through the adult forms of other species.")],"Historical comparative principles with exceptions; degree of similarity depends on the stage, trait and phylogenetic context."),
 "willistons-law":diagram("Repeated structures can specialize in different ways","Compare possible changes to serially homologous parts.",[
 card("Repeated ancestral units","A lineage can inherit a sequence of similar structures with shared developmental origins."),
 card("Differentiation or fusion","Changes in regional identity, function or relative growth can specialize units and sometimes reduce their number."),
 card("Other directions","Duplication, retention and increases in count can also be favored; specialization need not be accompanied by reduction.")],"Historical comparative tendency, not a universal progression. Comparative anatomy and developmental evidence are needed to infer part homology and direction of change.")
};
const all={...BIOLOGY_MODELS,...diagrams};
export const BIOLOGY_VISUALS=Object.fromEntries(Object.entries(all).map(([slug,cfg])=>["biology-"+slug,cfg]));
