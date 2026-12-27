import {MEDIA_MODELS} from "./media-models.mjs";
const card=(title,body)=>({title,body});
const diagram=(title,description,cards,note)=>({kind:"conceptual",title,description,cards,note});
const diagrams={
 "betteridges-law":diagram("A question mark does not answer a question","Three different headline–evidence relationships.",[
 card("Implied claim","A headline may raise an enticing possibility without asserting it as a fact; identify the implied proposition."),
 card("Evidence in the article","Look for the original data, direct documentation and qualified interpretations, rather than relying on headline punctuation."),
 card("Possible outcomes","A genuine investigation can support yes, no, a qualified answer or insufficient evidence. Read the underlying argument.")
 ],"A skeptical reading heuristic, not a classifier of true and false headlines or an estimated proportion of negative answers."),
 "cultivation-theory":diagram("Distinguish representation, exposure and belief","Three measurements in a study of cumulative media experience.",[
 card("Recurring portrayals","Analyze how often and in what contexts a topic appears across an intentionally sampled collection."),
 card("Exposure and selection","Assess what audiences have actually seen and what prior interests, access, and experiences guide their selections."),
 card("Beliefs about reality","Measure the relevant perceptions separately and evaluate alternative explanations for any observed association.")
 ],"Conceptual research design, not an assumed causal chain, deterministic media effect or prediction about individual viewers."),
 "cunninghams-law":diagram("Make uncertain ideas easy to check","A constructive collaboration loop.",[
 card("Label a provisional answer","Share a specific initial explanation, clearly marking what is uncertain, rather than intentionally publishing false information."),
 card("Invite verifiable feedback","Provide context and a precise question so a contributor can identify an error or missing condition."),
 card("Revise and credit evidence","Verify the proposed correction, update the draft and preserve the useful explanation for later readers.")
 ],"An ethical interpretation of an informal aphorism. Deliberate misinformation and corrections made without evidence can create new problems."),
 "finagles-law":diagram("Compare disruption with recovery options","The same failure can have different consequences.",[
 card("Normal preparation","Identify a fictional presentation's display, adapter and network dependencies."),
 card("An unexpected failure","A display connection fails just before the demonstration. It is inconvenient, not proof that failures always choose the worst time."),
 card("Recovery","A tested substitute or an offline handout reduces how much the meeting is disrupted.")
 ],"Qualitative illustration of resilience, not a probability model for the timing of failures or a claim that failure is inevitable."),
 "gell-mann-amnesia-effect":diagram("Transfer the verification habit","Recognizing an error is different from judging an unrelated claim.",[
 card("Familiar subject","A knowledgeable reader detects a botanical mistake in a story because they understand the relevant distinctions."),
 card("Unfamiliar subject","The reader lacks the same expertise for a different topic; confidence in the publication alone cannot supply the missing evidence."),
 card("Check independently","Compare the underlying documentation and independent knowledgeable sources. Update confidence in the particular claim rather than assuming all coverage is right or wrong.")
 ],"An editorial heuristic inspired by Crichton's anecdote, not a validated bias scale or automated judgment of a publication."),
 "markedness":diagram("Different criteria can point in different directions","Compare formal structure, distribution and context.",[
 card("Morphological contrast","Book and books differ by an overt plural suffix; the singular is unmarked under this narrow morphological criterion."),
 card("Distributional contrast","Frequency and contexts of use can be measured in a specific corpus; they need not correspond to formal complexity."),
 card("Interpretation","Specify which criterion is meant and examine exceptions instead of treating markedness as a single universal hierarchy.")
 ],"Qualitative language-specific comparison; not a score of naturalness, importance or superiority of forms."),
 "mean-world-syndrome":diagram("Separate three different descriptions of danger","A research-oriented comparison without sensational examples.",[
 card("Portrayed frequency","A media sample may emphasize unusual threatening events; fiction and selected news are not random population samples."),
 card("Actual relevant prevalence","Independent, appropriately defined data describe real conditions and their uncertainty."),
 card("Perceived frequency","Ask how people estimate prevalence, while considering prior experiences, beliefs and their choice of media.")
 ],"These are distinct constructs. The diagram does not predict personal fear, diagnose distress or assume media use is the sole cause."),
 "muphrys-law":diagram("Apply the same review standard to feedback","An editorial process that includes the correction itself.",[
 card("Identify the issue","Compare the original wording with the relevant evidence or writing convention."),
 card("Draft a specific correction","Describe the change and its rationale without confusing the quality of the text with the worth of its writer."),
 card("Review the review","Check the proposed amendment and the newly written explanation for accuracy and clarity.")
 ],"A practical response to an editorial joke; no probability of a mistake and no claim that an incidental typo invalidates a substantive critique."),
 "parasocial-interaction":diagram("Distinguish engagement, familiarity and reciprocity","Three related but nonidentical forms of mediated experience.",[
 card("Momentary engagement","A host's direct address can create a sense of being spoken to during a program."),
 card("Enduring familiarity","Following the same persona across episodes may build recognizable habits and expectations beyond the moment."),
 card("Actual reciprocal contact","A reply or conversation can be real interaction, but mutual ongoing knowledge is a separate question.")
 ],"Conceptual distinction, not a diagnosis of a viewer or a claim that parasocial experiences are necessarily harmful."),
 "poes-law":diagram("The same words can support several readings","Read an ambiguous fictional sentence with different context.",[
 card("Without context","Every meeting needs another meeting before it. This could be a serious proposal, exaggerated criticism or a joke."),
 card("With cues","A clear office-satire label, the speaker's explanation or preceding dialogue can provide evidence of intent."),
 card("Check the inference","If context remains ambiguous, clarify rather than treating one interpretation as established.")
 ],"Intent can sometimes be resolved by evidence. This aphorism does not establish that sincere statements and parodies are always indistinguishable."),
 "sturgeons-law":diagram("Compare like with like","Avoid judging an entire category from a selectively weak sample.",[
 card("Specify quality","Choose criteria relevant to the intended audience and distinguish distinct dimensions of quality."),
 card("Comparable samples","Compare similarly selected collections, rather than the weakest entries in one and prize winners in another."),
 card("Report variation","Describe the distribution and uncertainty; different reviewers can disagree about criteria and individual works.")
 ],"No fixed 90% threshold is measured or implied; the revelation is a humorous warning about unfair generalization."),
 "the-arbitrariness-of-the-sign":diagram("Form and meaning are related through use","Conventional and motivated relationships can coexist.",[
 card("Conventional form","English tree and Danish træ are distinct familiar labels for broadly related concepts; the object does not require either sound sequence."),
 card("Shared conceptual use","A community learns and stabilizes relationships between forms and meanings in context."),
 card("Partial motivation","Onomatopoeia, sound symbolism, iconic signs and morphological patterns can provide cues while retaining conventions.")
 ],"The principle does not deny all iconicity or claim that signs have identical meanings across communities."),
 "the-cnn-effect":diagram("Coverage and policy may influence each other","Separate simultaneous events from possible causal effects.",[
 card("An external event","A fictional disaster changes conditions that matter to journalists, institutions and the public."),
 card("Coverage and attention","Reporting may elevate public attention, while official communications and earlier policy preferences can shape the reporting itself."),
 card("Decision evidence","Compare independently recorded decisions, prior commitments and available information before assigning a role to media pressure.")
 ],"A qualitative research framework, not a prediction of foreign policy, a claim of universal media causation or strategic advice."),
 "the-comparative-method":diagram("From recurring correspondence to a reconstruction","Fictional related-language forms, not attested words.",[
 card("Compare inherited forms","A: pak, pan. B: fak, fan. Match corresponding meanings and consider whether the forms are probable cognates."),
 card("Find a pattern","The repeated initial p/f pairing suggests a correspondence. Additional related varieties and contexts can constrain the direction of change."),
 card("Test an ancestral hypothesis","A reconstruction marked with an asterisk is a proposed ancestral form. Test it against further sets and possible borrowing or analogy.")
 ],"A tiny invented example cannot demonstrate language ancestry or uniquely reconstruct a proto-language; real evidence requires multiple independent correspondences."),
 "the-cooperative-principle":diagram("From literal statement to inferred meaning","An example of a cancelable conversational implication.",[
 card("Question","A person asks whether a café is open."),
 card("Literal reply","A friend says the lights are off. This asserts something about the lights, not the café's exact opening status."),
 card("Contextual inference","The listener may infer closure from relevance. If the friend explains that the lighting is broken but the café is operating, the inference changes.")
 ],"The example distinguishes a pragmatic inference from logical entailment. Shared context and cooperative expectations are not guarantees of correctness."),
 "the-critical-period-hypothesis":diagram("Many factors can affect language outcomes","Age-related patterns are not a personal developmental timetable.",[
 card("Exposure and access","Consider age at first sustained access to language, amount of accessible input and opportunities for interaction."),
 card("Different outcomes","Pronunciation, vocabulary, grammatical performance and conversational proficiency have different measurement and learning histories."),
 card("Competing explanations","Compare age-related patterns with exposure, opportunity, education and learning conditions; avoid treating a single age as a universal cutoff.")
 ],"No age curve, individual ability estimate or claim that adults cannot learn is supplied. The shape and causes of age effects vary across studies and outcomes."),
 "the-csi-effect":diagram("Expectations are not the same as decisions","Separate entertainment, beliefs and research outcomes.",[
 card("Dramatized portrayal","A fictional program depicts scientific testing with unusually simple and conclusive results."),
 card("Expectation","A viewer may expect such testing to be available, but this is an attitude that needs separate measurement."),
 card("Decision outcome","Research must independently examine judgments under comparable evidence, rather than infer an outcome from expectations alone.")
 ],"Evidence for broad effects on trial decisions is mixed; the diagram is not case guidance, a prediction about jurors or a method of influencing them."),
 "the-great-vowel-shift":diagram("Historical vowel systems changed unevenly","Two schematic trajectories and the survival of spellings.",[
 card("Some high long vowels","Earlier long vowels in words like time developed toward diphthongs in many English varieties."),
 card("Some mid long vowels","Earlier long mid vowels in words like meet raised toward high vowels in many varieties."),
 card("Writing and variation","Spelling conventions persisted through overlapping changes; the routes and outcomes varied by dialect and word history.")
 ],"Qualitative historical trajectories, not a full phonetic reconstruction or claim that every long vowel shifted uniformly."),
 "the-hypodermic-needle-model":diagram("Compare a stylized model with audience variability","The historical model assumes more than a message's transmission.",[
 card("One message","The simplified account treats message content as an input."),
 card("Assumed uniform outcome","A strong-effects model predicts essentially identical direct responses from the audience."),
 card("Alternative account","Measure individual interpretation, selection, prior beliefs, relationships and differing outcomes rather than assuming uniformity.")
 ],"A historical foil whose origins and dominance are disputed, not a validated theory of general persuasion or a claim that media cannot have strong effects."),
 "the-neogrammarian-hypothesis":diagram("Specify the conditions of a sound change","An invented example separates a rule from apparent exceptions.",[
 card("State a conditional change","Initial p before a vowel becomes f in the inherited vocabulary of a fictional variety."),
 card("Test eligible and ineligible forms","pa becomes fa and pe becomes fe; an initial pl cluster lacks the specified following vowel, so the rule alone does not change it."),
 card("Investigate exceptions","A form borrowed after the change may retain p. Consider borrowing, analogy, timing and alternative conditioning before revising the hypothesis.")
 ],"A synthetic teaching rule, not attested historical data or proof that all sound changes spread simultaneously."),
 "the-poverty-of-the-stimulus":diagram("One finite sample, more than one generalization","Make a disputed argument's premises explicit.",[
 card("Observed examples","Two candidate grammar rules produce the same outcomes on a fictional finite set."),
 card("Diverging predictions","Find a new example on which the word-order and phrase-structure hypotheses disagree."),
 card("Evaluate learning accounts","Assess actual input, indirect evidence, learner behavior and alternative learning constraints before concluding that a particular constraint is innate.")
 ],"A schematic identification problem, not evidence that real childhood input lacks particular structures or that a specific innate grammar is proven."),
 "the-rule-of-three":diagram("Compare coherent grouping with completeness","The number of elements depends on the information task.",[
 card("Three useful categories","A project update can group information into what changed, what remains and what decision is needed."),
 card("A context with more items","An independent five-condition checklist should retain all five requirements."),
 card("Test the structure","Check whether readers understand and recall the necessary information, rather than assuming a group size guarantees an outcome.")
 ],"A communication convention, not a universal cognitive optimum, memorability prediction or persuasion formula."),
 "the-werther-effect":diagram("Responsible reporting and prevention","A non-sensational public-health editorial framework.",[
 card("Report with dignity","Use accurate, respectful language and avoid sensationalizing or simplifying individual deaths."),
 card("Context and uncertainty","Present the issue as complex and population evidence as aggregate associations rather than attributing individual outcomes to one cause."),
 card("Support and recovery","Follow established public-health guidance, foreground prevention and recovery, and include appropriate ways to obtain support.")
 ],"Based on responsible-reporting guidance and population research. No cases, methods, locations, risk scores or individual predictions are provided."),
 "universal-grammar":diagram("Compare alternative acquisition hypotheses","Innate capacity and language-specific structure are different claims.",[
 card("Propose constraints","Specify the learner's assumed language-specific or general learning resources."),
 card("Predict observations","Derive testable expectations for acquisition and for patterns across diverse languages."),
 card("Compare competing accounts","Evaluate which observations distinguish the hypotheses rather than treating shared patterns as proof of a particular innate grammar.")
 ],"Theories of universal grammar differ and remain debated. The diagram does not make a claim about a person's abilities or a universal inventory of structures."),
 "uses-and-gratifications-theory":diagram("Goals, media selection and actual experience","Three stages distinguish expectations from outcomes.",[
 card("Purpose","Someone may seek practical information, connection, entertainment or several purposes at once."),
 card("Selection and access","Available media, habits, cost, constraints and design affect what a person chooses or is able to use."),
 card("Obtained experience","Actual learning, connection or entertainment can differ from what was sought and inform future choices.")
 ],"An audience-centered research framework, not an assumption of completely unconstrained choice or a formula for satisfying needs."),
 "wackernagels-law":diagram("Where does second position belong?","Two fictional host rules, with C representing a clitic.",[
 card("First-word host","A – C – B – D places the clitic after the first written word A."),
 card("First-constituent host","[A B] – C – D places the clitic after a two-word initial phrase rather than literally second in word order."),
 card("Compare observed clauses","Analyze prosodic and syntactic structure across attested examples to distinguish which rule applies.")
 ],"The sequences are invented teaching examples, not attested ancient language forms. Different languages and analyses can define the relevant initial unit differently."),
 "wiios-laws":diagram("Close the interpretation loop","Track intended, received and confirmed meaning.",[
 card("Ambiguous encoding","A request specifies next Friday, which recipients may interpret as different calendar dates."),
 card("Explicit reference","Specify the date, time and other relevant context instead of assuming everyone shares the same interpretation."),
 card("Confirmation","The recipient restates the requirement, revealing any missing condition before work starts.")
 ],"A communication practice illustrated by a fictional example, not a rate of failure or a guarantee of agreement.")
};
export const MEDIA_VISUALS=Object.fromEntries(Object.entries({...MEDIA_MODELS,...diagrams}).map(([slug,cfg])=>["media-"+slug,cfg]));
