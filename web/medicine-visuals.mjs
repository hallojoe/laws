import {MEDICINE_MODELS} from "./medicine-models.mjs";
const card=(title,body)=>({title,body});
const diagram=(title,description,cards,note)=>({kind:"conceptual",title,description,cards,note});
const diagrams={
 "courvoisiers-law":diagram("An examination finding has more than one explanation","Separate anatomical mechanism, possible findings and diagnostic interpretation.",[
 card("Biliary outflow","Obstruction in a position that prevents drainage while the cystic duct remains patent can permit the gallbladder to distend."),
 card("Distensibility varies","Longstanding inflammatory changes may restrict gallbladder expansion; in other circumstances stones can coexist with enlargement."),
 card("Finding, not diagnosis","Jaundice and a palpable gallbladder are findings that require clinical interpretation, not proof of any specific cause.")],"Courvoisier's sign has exceptions in both directions. Jaundice needs clinical assessment; this diagram is not a self-diagnosis decision tree."),
 "germ-theory-of-disease":diagram("Infectious causation is more than detecting a microbe","Three aspects of the agent–host–environment relationship.",[
 card("Infectious agent","A particular infectious agent can contribute to disease through interactions with the host and its tissues."),
 card("Host and environment","Immune responses, host susceptibility and surrounding conditions influence whether exposure results in infection and illness."),
 card("Causal evidence","Disease mechanisms and convergent clinical, molecular and epidemiological evidence help distinguish causation from incidental presence.")],"Many conditions are noninfectious; detection does not automatically establish a diagnosis. No pathogen handling or experimental procedures are represented."),
 "hiltons-law":diagram("A peripheral nerve can supply related structures","A general anatomical branching relationship.",[
 card("Muscular branches","Motor and sensory fibres associated with muscles participate in movement and feedback around a joint."),
 card("Articular branches","Related nerves can carry sensation from joint structures, contributing to proprioception and protective responses."),
 card("Cutaneous branches","Associated skin regions may receive sensory fibres from related nerves; overlapping innervation is common.")],"An anatomical heuristic, not a complete nerve map or a method to diagnose lesions or perform a procedure."),
 "kochs-postulates":diagram("Historical evidence for a specific infectious cause","An account of the inference rather than a reconstruction of biological experiments.",[
 card("Reproducible association","Koch's classical framework sought a consistent association between a suspected infectious agent and the studied disease."),
 card("Evidence beyond coincidence","The framework distinguished agent identity and causal contribution from incidental presence or competing explanations."),
 card("Modern evidence integration","Molecular, clinical and epidemiological findings may converge on causation even when the classical framework is inapplicable.")],"Historical conceptual explanation only; it omits organism isolation, preparation, inoculation, propagation and other operational methods."),
 "the-bradford-hill-criteria":diagram("Nine viewpoints, not nine boxes to score","Group all nine viewpoints into complementary questions about causal evidence.",[
 card("Association: strength, consistency, specificity","How strong is the observed association, does it recur across independent studies, and how specific are the circumstances or outcomes?"),
 card("Relationship: temporality, gradient, plausibility","Does the relevant exposure precede the outcome, is a gradient present where expected, and are plausible mechanisms consistent with the observed relationship?"),
 card("Convergence: coherence, experiment, analogy","Do results cohere with relevant evidence, can credible interventions or natural experiments inform the inference, and do analogous relationships help generate explanations?")],"These groupings are an editorial teaching arrangement, not Hill's original ordering or a quantitative score. No set of boxes alone proves causality."),
 "the-french-paradox":diagram("An ecological comparison cannot establish individual benefit","Separate national observations from possible confounding and causal evidence.",[
 card("Crude comparison","Historical national coronary mortality estimates and contemporaneous dietary descriptions appeared discordant."),
 card("Alternative explanations","Earlier exposures, measurement, age distributions, healthcare, other dietary factors and lifestyles can vary across countries."),
 card("Causal interpretation","Better controlled evidence is needed to evaluate specific exposures. An aggregate association cannot establish a protective effect of alcohol.")],"The observation is contested, not a dietary recommendation. Alcohol has health harms; do not start drinking on the basis of the paradox."),
 "the-haldane-effect":diagram("Oxygenation changes CO₂ carriage","Compare two equilibrium states at a stipulated equal carbon dioxide partial pressure.",[
 card("Less oxygenated haemoglobin","Deoxygenated haemoglobin has a different proton-buffering capacity and generally supports more carbamino carriage."),
 card("Greater total carbon dioxide content","At comparable carbon dioxide partial pressure, less oxygenated blood can hold more total carbon dioxide through the combined effects of buffering and carriage."),
 card("Oxygenation and release","Haemoglobin oxygenation during pulmonary exchange promotes carbon dioxide release as equilibria shift.")],"Conceptual physiology under comparable conditions, not a measured curve, blood gas interpretation, oxygen target or instructions for manipulating respiration."),
 "the-hygiene-hypothesis":diagram("Microbial exposure and immune development are not a simple cleanliness tradeoff","Compare a research hypothesis with a mistaken practical interpretation.",[
 card("Environmental context","Early-life environments differ in microbial diversity, exposures, genes, diet, pollution, housing and many other variables."),
 card("Potential immune pathways","Microbiota, epithelial responses and immune maturation may contribute to differences in allergic disease risk."),
 card("Distinct role of infection prevention","Research on microbial diversity does not imply that deliberately acquiring an infection or avoiding hygiene or vaccination protects health.")],"The hypothesis is contested and evolving; associations are not safe-exposure prescriptions or recommendations to change infection-prevention practice."),
 "the-warburg-effect":diagram("Aerobic glycolysis can coexist with respiration","Compare metabolic routes without prescribing metabolic interventions.",[
 card("Glucose utilization","Some cancer and other proliferating cells increase glycolytic flux in a context that supports growth and biosynthesis."),
 card("Lactate production with oxygen present","Lactate formation and regeneration of cofactors can continue even when oxygen is available."),
 card("Mitochondria may still function","Oxidative metabolism and other pathways can coexist with glycolysis, and cellular metabolism differs across tumours.")],"A metabolic phenotype, not a universal cancer cause or diagnostic criterion. It does not justify restricting food, changing blood sugar or using unvalidated cancer treatment."),
 "wolffs-law":diagram("Bone adapts to a changing mechanical environment","Distinguish mechanical sensing, remodeling and possible limits.",[
 card("Mechanical cues","Bone cells and local tissue structures experience deformation and associated signals that depend on the loading environment."),
 card("Biological remodeling","Osteocytes and other cell types influence formation and resorption, potentially altering architecture and material properties."),
 card("Limits and context","Adaptation depends on history, age, health, site and recovery; excessive loading may produce injury rather than useful adaptation.")],"Qualitative physiology, not an exercise, rehabilitation, fracture-healing or osteoporosis treatment prescription. No safe loading threshold is implied.")
};
const all={...MEDICINE_MODELS,...diagrams};
export const MEDICINE_VISUALS=Object.fromEntries(Object.entries(all).map(([slug,cfg])=>["medicine-"+slug,cfg]));
