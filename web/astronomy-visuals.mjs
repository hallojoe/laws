import {ASTRONOMY_MODELS} from "./astronomy-models.mjs";
const card=(title,body)=>({title,body});
const diagram=(title,description,cards,note)=>({kind:"conceptual",title,description,cards,note});
const diagrams={
 "boltzmann-brain":diagram("Compare observer-producing histories","Separate the conditional statistical argument from observation.",[
 card("Ordinary history","A low-entropy past permits long-lived stars, chemistry, evolution and observers whose records are correlated with their surroundings."),
 card("Hypothetical fluctuation","Some eternal equilibrium models allow rare fluctuations that briefly produce observer-like configurations without the corresponding past."),
 card("Compare predictions","If a model's chosen measure overwhelmingly favors fluctuated observers, it may poorly account for coherent, reliable observations.")
 ],"A model-selection problem dependent on cosmology, measures and observer definitions. The diagram does not assert such observers exist or question the reader's reality."),
 "fermi-paradox":diagram("Separate expectations, detection and inference","Several distinct explanations can fit the same absence of confirmed detections.",[
 card("Uncertain population","The frequency of life, intelligence and detectable activity is not known. Large numbers of planets alone do not fix these probabilities."),
 card("Incomplete search","A detectable signal must intersect the region, band, time span and sensitivity of a search to be found."),
 card("Compare explanations","Rarity, short detectable lifetimes, limited search coverage and other possibilities have different implications for future observations.")
 ],"No confirmed extraterrestrial technological signal is assumed. The cards are not probability estimates, nor do they establish a preferred resolution."),
 "panspermia":diagram("Transfer is distinct from origin and establishment","Three distinct evidentiary questions must be considered.",[
 card("Departure","Natural events can eject some material from planetary surfaces; meteorites demonstrate exchange between bodies."),
 card("Transit and arrival","Transported material encounters environmental stresses and may reach another world. Transfer of rocks alone is not proof of transfer of viable life."),
 card("Establishment and evidence","Even viable arrival would not establish a biosphere unless conditions allowed persistence. Evidence must distinguish shared ancestry from other explanations.")
 ],"Nonprocedural overview of a hypothesis, not a transfer protocol. No independently confirmed case of interplanetary establishment of life is implied; the origin of life remains a separate question."),
 "the-fine-tuned-universe":diagram("Distinguish sensitivity from probability","Counterfactual calculations and explanatory interpretations have different evidentiary requirements.",[
 card("Specify model","Define which dimensionless parameters change, which constraints are held fixed and what kind of structure or life is under consideration."),
 card("Explore sensitivity","Different parameter choices can affect nuclear processes, stars and large-scale structure; joint variations may change the result."),
 card("Assess explanations","A probability statement requires an independently justified measure. Selection effects, physical necessity and competing interpretations are separate questions.")
 ],"This is a conceptual comparison, not a calculated probability for our universe, evidence of a multiverse, or a demonstration of design."),
 "the-rare-earth-hypothesis":diagram("From suitable environments to complex organisms","Distinguish possible prerequisites from established universal requirements.",[
 card("Environmental context","A planet may need usable energy, suitable chemistry and sustained environments; liquid surface water is one possible indicator."),
 card("Biological history","Origins, ecological interactions and evolutionary transitions may depend on history as well as environment."),
 card("Compare the evidence","Searches can test environmental prevalence and possible biosignatures; a single known inhabited planet cannot establish frequencies of complex life.")
 ],"Candidate factors are not measured independent probabilities or a validated checklist. The hypothesis concerns rarity; it neither proves nor excludes complex life elsewhere.")
};
export const ASTRONOMY_VISUALS=Object.fromEntries(Object.entries({...ASTRONOMY_MODELS,...diagrams}).map(([slug,cfg])=>["astronomy-"+slug,cfg]));
