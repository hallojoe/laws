// Individually drafted argument maps, comparisons and teaching models.
import {PHILOSOPHY_MODELS} from "./philosophy-models.mjs";
const diagrams={
  "aesthetic-experience": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What changes when attention shifts from an object's usefulness to its experienced qualities?",
    "cards": [
      {
        "title": "Encounter",
        "body": "A person engages with the perceptible or expressive features of an object."
      },
      {
        "title": "Attentive experience",
        "body": "Context, imagination and perceptual organization contribute to the encounter."
      },
      {
        "title": "Evaluation",
        "body": "Different accounts explain why the experience may have value."
      }
    ],
    "note": "Not all aesthetic experiences are pleasurable, disinterested or confined to art. The concept does not establish a universal standard of taste or measurable experience intensity."
  },
  "catharsis": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How would purgation and clarification accounts interpret the same response differently?",
    "cards": [
      {
        "title": "Tragic representation",
        "body": "A fictional action provides an organized focus for emotional response."
      },
      {
        "title": "Emotional engagement",
        "body": "Pity, fear or other responses may arise through understanding the drama."
      },
      {
        "title": "Interpretation",
        "body": "Catharsis could concern purification, release or clarification depending on the reading."
      }
    ],
    "note": "Aristotle's precise meaning remains disputed. Engaging with sad art does not guarantee emotional relief or establish a therapeutic effect."
  },
  "chestertons-fence": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What evidence would show that the original purpose remains important but is better served by another arrangement?",
    "cards": [
      {
        "title": "Existing arrangement",
        "body": "A rule or safeguard appears unnecessary from the current viewpoint."
      },
      {
        "title": "Investigate purpose",
        "body": "Identify historical constraints, beneficiaries and unintended consequences."
      },
      {
        "title": "Reassess",
        "body": "Compare modification, replacement and removal under present-day conditions."
      }
    ],
    "note": "A harmful or obsolete rule may merit prompt change; origins do not determine present legitimacy. Sometimes historical reasons are unavailable, so bounded investigation and risk-sensitive review are needed."
  },
  "compatibilism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Why might an absence of coercion be relevant even if every event has a cause?",
    "cards": [
      {
        "title": "Causal history",
        "body": "An agent's dispositions and circumstances have antecedent causes."
      },
      {
        "title": "Deliberative capacity",
        "body": "The person responds to reasons and constraints in the situation."
      },
      {
        "title": "Freedom condition",
        "body": "Compatibilists evaluate agency without requiring an uncaused action."
      }
    ],
    "note": "Compatibilist accounts disagree about manipulation, alternate possibilities and responsibility. The position is philosophical, not a scientific finding that every voluntary-looking action is free."
  },
  "consequentialism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Would two consequentialist theories agree if they valued different kinds or distributions of outcomes?",
    "cards": [
      {
        "title": "Proposed alternatives",
        "body": "Actions or rules have different possible consequences."
      },
      {
        "title": "Value theory",
        "body": "Specify and compare relevant outcomes, stakeholders and uncertainty."
      },
      {
        "title": "Normative judgment",
        "body": "The conclusion depends on the consequentialist theory and its assumptions."
      }
    ],
    "note": "Consequences may be difficult to predict or compare and values can conflict. Critics question whether rights, distribution and commitments can be adequately represented by consequences alone."
  },
  "contractualism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How does comparing individual objections differ from comparing total net benefits?",
    "cards": [
      {
        "title": "Proposed principle",
        "body": "A rule governs conduct under specified conditions."
      },
      {
        "title": "Individual objections",
        "body": "Consider each person's relevant reasons and possible burdens."
      },
      {
        "title": "Justifiability",
        "body": "Compare whether an alternative could be justified to each person."
      }
    ],
    "note": "The framework does not specify a simple calculation for reasonableness or all conflicts. Contractualism differs from historical consent and from mutual-advantage contractarian theories."
  },
  "deontology": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Which independent obligation might matter even if violating it produced a benefit elsewhere?",
    "cards": [
      {
        "title": "Relevant duties",
        "body": "Identify commitments, rights and constraints established by the ethical account."
      },
      {
        "title": "Possible conflict",
        "body": "Some reasons may compete or be defeasible in context."
      },
      {
        "title": "Justified action",
        "body": "Explain how the chosen account handles duties, exceptions and consequences."
      }
    ],
    "note": "Duties can conflict and theories disagree about resolution, exceptions and moral status. Not all legal rules are moral duties, and consequences may still matter within constraints."
  },
  "dualism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How does property dualism differ from the claim that mind is a separate substance?",
    "cards": [
      {
        "title": "Mental phenomena",
        "body": "Experience, thought and other mental properties require explanation."
      },
      {
        "title": "Physical phenomena",
        "body": "Physical states and processes have their own descriptions."
      },
      {
        "title": "Proposed distinction",
        "body": "Dualist accounts differ about substances, properties and relations."
      }
    ],
    "note": "Evidence that experience correlates with brain processes does not alone decide metaphysical interpretations. Dualist theories face questions about interaction, causal closure and explanatory adequacy."
  },
  "eliminative-materialism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What evidence would favor replacement over a revised scientific account of an ordinary mental category?",
    "cards": [
      {
        "title": "Ordinary explanation",
        "body": "Familiar mental terms organize descriptions and expectations."
      },
      {
        "title": "Scientific revision",
        "body": "Research may distinguish processes previously grouped together."
      },
      {
        "title": "Interpretive options",
        "body": "Retain, reduce, refine or eliminate categories according to explanatory arguments."
      }
    ],
    "note": "Neuroscientific progress does not establish that all ordinary mental categories are false. Critics question whether reasoning and assertions can coherently dispense with beliefs or related concepts."
  },
  "empiricism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Does experience furnish a concept, justify a belief, or both in a particular example?",
    "cards": [
      {
        "title": "Experience",
        "body": "Observations provide content or evidence for inquiry."
      },
      {
        "title": "Inference",
        "body": "Reasoning draws conclusions beyond the immediate observation."
      },
      {
        "title": "Epistemic assessment",
        "body": "Consider uncertainty, assumptions and whether experience supports the claim."
      }
    ],
    "note": "Experience can be misleading and does not by itself resolve the problem of induction. Mathematical knowledge, innate capacities and theoretical interpretation complicate strong empiricist claims."
  },
  "ethical-egoism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can a theory recognize another person's welfare as a reason independent of benefits to oneself?",
    "cards": [
      {
        "title": "Agent's standpoint",
        "body": "Identify the agent's interests over the relevant time horizon."
      },
      {
        "title": "Alternative outcomes",
        "body": "Assess how different options relate to those interests and other people."
      },
      {
        "title": "Normative dispute",
        "body": "Evaluate whether self-interest alone is sufficient to explain moral obligations."
      }
    ],
    "note": "The theory is challenged by conflicts of interest, impartiality and independent reasons to respect others. Self-interest is not universally measurable and descriptive motivation does not establish normative obligation."
  },
  "ethos-pathos-logos": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Which part of an argument would remain evidentially relevant if its emotional and credibility cues were removed?",
    "cards": [
      {
        "title": "Ethos",
        "body": "Examine the relevance and credibility of the source and its commitments."
      },
      {
        "title": "Pathos",
        "body": "Notice how feelings or salient examples affect the reception of a claim."
      },
      {
        "title": "Logos",
        "body": "Evaluate premises, evidence and inference independently of presentation."
      }
    ],
    "note": "Rhetorical effectiveness does not establish soundness or ethical acceptability. These categories are interpretive and not exhaustive; credibility must be checked against relevant evidence."
  },
  "fallibilism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What distinguishes a well-supported fallible belief from mere unsupported opinion?",
    "cards": [
      {
        "title": "Evidence",
        "body": "Independent observations and reasoning support a conclusion."
      },
      {
        "title": "Warrant without certainty",
        "body": "A belief can be reasonable even if error remains possible."
      },
      {
        "title": "Revision",
        "body": "New evidence can change confidence or justify correction."
      }
    ],
    "note": "Fallibilism does not imply all beliefs are equally uncertain or that false beliefs are knowledge. It faces questions about knowledge thresholds, skeptical alternatives and context."
  },
  "formalism-in-art": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can two visually identical objects differ artistically because of their histories or functions?",
    "cards": [
      {
        "title": "Formal features",
        "body": "Identify relations of shape, contrast, arrangement and proportion."
      },
      {
        "title": "Perceptual organization",
        "body": "Examine how those relations shape experienced structure."
      },
      {
        "title": "Interpretive limits",
        "body": "Compare formal evaluation with content, context and artistic purpose."
      }
    ],
    "note": "Pure formalism can struggle with conceptual art and culturally situated meaning. The salience of form does not establish that content, context or intended use is irrelevant."
  },
  "foundationalism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What could justify a belief without requiring a further justified belief as its premise?",
    "cards": [
      {
        "title": "Basic grounds",
        "body": "Experience or other proposed noninferential reasons support initial beliefs."
      },
      {
        "title": "Inferential support",
        "body": "Further beliefs receive support through warranted relations."
      },
      {
        "title": "Defeasibility",
        "body": "Different versions allow foundations to be revised under appropriate evidence."
      }
    ],
    "note": "Identifying genuinely basic beliefs and understanding their justification are contested. Formal axioms are not automatically epistemically self-justifying, and basic beliefs need not be infallible."
  },
  "free-will": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Would random selection provide the kind of control required by a theory of free will?",
    "cards": [
      {
        "title": "Capacity and circumstance",
        "body": "An agent faces options within physical and social constraints."
      },
      {
        "title": "Competing accounts",
        "body": "Theories evaluate alternative possibilities, sourcehood and responsive control differently."
      },
      {
        "title": "Responsibility",
        "body": "Whether freedom suffices for moral responsibility remains a separate question."
      }
    ],
    "note": "Neuroscientific observations alone do not resolve every conceptual or normative dispute about agency. Moral responsibility may require further conditions beyond some notion of free action."
  },
  "incommensurability": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How could two paradigms share observations while disagreeing about the categories used to explain them?",
    "cards": [
      {
        "title": "Framework A",
        "body": "A theory supplies concepts, standards and salient questions."
      },
      {
        "title": "Framework B",
        "body": "An alternative may organize observations differently."
      },
      {
        "title": "Comparison",
        "body": "Clarify translation, shared evidence and remaining points of disagreement."
      }
    ],
    "note": "Incommensurability is not literal inability to communicate or proof that all theories are equally valid. Accounts vary, and shared predictive achievements, translation and criticism can still be possible."
  },
  "inference-to-the-best-explanation": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How could a new hypothesis undermine confidence in the best explanation previously considered?",
    "cards": [
      {
        "title": "Observed evidence",
        "body": "Specify the facts requiring explanation and their reliability."
      },
      {
        "title": "Candidate accounts",
        "body": "Compare multiple hypotheses and their explanatory strengths and weaknesses."
      },
      {
        "title": "Provisionally favor",
        "body": "Retain the possibility of revision if new evidence or alternatives arise."
      }
    ],
    "note": "The best considered explanation may be false if all available candidates are poor. Criteria for explanatory quality can conflict and do not guarantee calibrated probabilities."
  },
  "instrumentalism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can a model be useful without its idealized objects being literal descriptions of reality?",
    "cards": [
      {
        "title": "Model construction",
        "body": "Theoretical terms organize the observations and relationships of interest."
      },
      {
        "title": "Prediction",
        "body": "Assess whether the model predicts specified findings within its domain."
      },
      {
        "title": "Interpretation",
        "body": "Instrumentalists distinguish successful use from literal ontological commitment."
      }
    ],
    "note": "Predictive usefulness alone may not answer questions about explanation, intervention or why a model works. Instrumentalism is not the claim that all theoretical entities are false or that truth is irrelevant in every context."
  },
  "intentionality": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How can a mental state be about something nonexistent or incorrectly represented?",
    "cards": [
      {
        "title": "Mental state",
        "body": "A belief, desire or perception occurs for an agent."
      },
      {
        "title": "Directed content",
        "body": "The state concerns an object or possible condition, whether real or not."
      },
      {
        "title": "Interpretive question",
        "body": "Theories differ about how the relation of aboutness is established."
      }
    ],
    "note": "Not all mental phenomena are agreed to be intentional, and aboutness is not identical to agency. The nature of content and how it relates to the world remain contested."
  },
  "kairos": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could an accurate statement be unhelpful at one point in a discussion and valuable at another?",
    "cards": [
      {
        "title": "Occasion",
        "body": "The context establishes current goals and informational needs."
      },
      {
        "title": "Relevant contribution",
        "body": "Timing and content affect whether a contribution can be understood and considered."
      },
      {
        "title": "Ethical judgment",
        "body": "Allow adequate opportunity for independent evaluation rather than treat timing as leverage."
      }
    ],
    "note": "Appropriateness varies across people, cultures and situations; there is no universal timing formula. Timely communication must not be confused with creating urgency or pressuring others."
  },
  "mimesis": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How does representation differ from a literal reproduction of every feature of its subject?",
    "cards": [
      {
        "title": "Subject or action",
        "body": "A work relates to an aspect of reality or a possible event."
      },
      {
        "title": "Artistic transformation",
        "body": "Selection and organization shape rather than mechanically copy the subject."
      },
      {
        "title": "Interpretation",
        "body": "The representation may support different readings and judgments."
      }
    ],
    "note": "Not all art imitates recognizable objects or actions, and imitation alone does not establish artistic value. Historical theories differ in their assessment of mimesis and its relation to truth."
  },
  "molyneuxs-problem": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What would distinguish failure to discriminate shapes visually from failure to match them to touch representations?",
    "cards": [
      {
        "title": "Tactile knowledge",
        "body": "A shape is recognized using touch and previous experience."
      },
      {
        "title": "New visual representation",
        "body": "Visual information supplies another modality with its own demands."
      },
      {
        "title": "Cross-modal match",
        "body": "Recognition across senses may depend on learned relations and individual context."
      }
    ],
    "note": "Individual histories, acuity, timing and task design affect cross-modal observations. No conclusion about an individual's ability follows from the historical thought experiment; this is not a vision assessment."
  },
  "moral-luck": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Should a difference in outcome change blame, the need for repair, both or neither under the chosen account?",
    "cards": [
      {
        "title": "Same or comparable choice",
        "body": "Agents exercise similar control and use similar information."
      },
      {
        "title": "Different circumstances",
        "body": "Contingency can produce different realized outcomes."
      },
      {
        "title": "Moral assessment",
        "body": "Theories distinguish evaluation of action, agent and consequences."
      }
    ],
    "note": "Different moral theories distinguish blame, responsibility, obligations to repair and evaluation of consequences. The concept does not eliminate accountability or establish that identical choices must receive identical judgments."
  },
  "moral-realism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Would widespread acceptance of an unjustified practice settle its moral status under realism?",
    "cards": [
      {
        "title": "Moral proposition",
        "body": "A statement about what is right, wrong or valuable is considered."
      },
      {
        "title": "Truth and endorsement",
        "body": "Realists distinguish its truth conditions from existing approval."
      },
      {
        "title": "Epistemic question",
        "body": "How people can justify moral beliefs remains a further debate."
      }
    ],
    "note": "Realism alone does not establish which moral claims are true or how to resolve disagreements. Critics raise challenges about explanation, epistemic access, disagreement and motivation."
  },
  "moral-relativism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What further premise would be required to infer moral relativism from evidence of cultural disagreement?",
    "cards": [
      {
        "title": "Different frameworks",
        "body": "People or traditions may employ different standards and concepts."
      },
      {
        "title": "Metaethical thesis",
        "body": "Relativists propose an account of moral truth or justification relative to a framework."
      },
      {
        "title": "Further argument",
        "body": "Descriptive variation alone does not decide the truth of that thesis."
      }
    ],
    "note": "Cultural variation does not logically entail relativism, and relativism does not necessarily imply tolerance or approval of all practices. Critics examine cross-framework criticism, moral disagreement and the definition of relevant standpoints."
  },
  "natural-rights": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can a person possess a moral right that a given legal system fails to recognize?",
    "cards": [
      {
        "title": "Person's moral status",
        "body": "An account proposes grounds for rights independent of enactment."
      },
      {
        "title": "Rights and duties",
        "body": "Normative claims imply corresponding obligations or constraints under the theory."
      },
      {
        "title": "Institutional assessment",
        "body": "Evaluate practices against the proposed rights without equating moral and legal validity."
      }
    ],
    "note": "Natural-rights theorists disagree about foundations, specific rights and exceptions. A philosophical rights claim does not establish current legal entitlements or enforceability."
  },
  "nominalism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Does sharing a meaningful predicate require literally sharing one independently existing entity?",
    "cards": [
      {
        "title": "Particular objects",
        "body": "Several items are classified as sharing a feature."
      },
      {
        "title": "Ontological question",
        "body": "Nominalists question whether a universal must exist in addition to the items."
      },
      {
        "title": "Alternative accounts",
        "body": "Resemblance, language or other resources may explain common predication."
      }
    ],
    "note": "Nominalism faces questions about objective similarity, generalization and truth of predication. The label covers substantially different theses and is not simply denial of every nonconcrete object."
  },
  "panpsychism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Would fundamental experiential aspects of constituents imply that every collection is itself a conscious subject?",
    "cards": [
      {
        "title": "Fundamental proposal",
        "body": "Some theories posit experiential or proto-experiential properties at a basic level."
      },
      {
        "title": "Combination question",
        "body": "Explain how or whether basic aspects relate to unified subjects."
      },
      {
        "title": "Metaphysical comparison",
        "body": "Assess the proposed explanation alongside competing theories."
      }
    ],
    "note": "Panpsychism faces combination, individuation and empirical assessment problems. No evidence about an object's consciousness follows merely from its being composed of matter."
  },
  "paradigm-shift": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Which features would distinguish a change within a paradigm from a change of broader framework?",
    "cards": [
      {
        "title": "Normal inquiry",
        "body": "Exemplary problems and accepted methods organize a research community."
      },
      {
        "title": "Possible crisis",
        "body": "Difficulties and alternatives may challenge commitments, though anomalies are common."
      },
      {
        "title": "Reorganization",
        "body": "A new framework can change classifications, standards and explanatory practices."
      }
    ],
    "note": "Scientific change can be gradual or preserve important parts of earlier theories. The concept is contested in scope; calling a change a paradigm shift does not establish its importance or truth."
  },
  "pascals-wager": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What assumptions are required for an infinite proposed reward to dominate the decision calculation?",
    "cards": [
      {
        "title": "Possible commitments",
        "body": "The argument considers different responses to religious uncertainty."
      },
      {
        "title": "Stipulated world states",
        "body": "Benefits and costs are assumed to differ under different possibilities."
      },
      {
        "title": "Unresolved premises",
        "body": "Belief, probability, utility and alternative possibilities require justification."
      }
    ],
    "note": "The two-state matrix oversimplifies competing theological possibilities and does not settle probabilities or values. Belief may not be voluntarily chosen in the way an ordinary action is, and infinite arithmetic has special problems."
  },
  "personal-identity": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could multiple successors have equivalent psychological continuity yet fail to be numerically identical to one predecessor?",
    "cards": [
      {
        "title": "Earlier individual",
        "body": "Specify the person at one time and relevant continuity relations."
      },
      {
        "title": "Change or branching",
        "body": "Memories, body and characteristics may change or be shared by successors."
      },
      {
        "title": "Identity criterion",
        "body": "Competing theories evaluate whether numerical identity persists."
      }
    ],
    "note": "Continuity and identity are distinct, and identity is transitive whereas similarity can branch. The theories do not supply a clinical test or legal determination of identity."
  },
  "philosophical-skepticism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What standard of evidence would be required to rule out the proposed skeptical alternative?",
    "cards": [
      {
        "title": "Ordinary claim",
        "body": "A person believes something on apparently adequate evidence."
      },
      {
        "title": "Skeptical alternative",
        "body": "An incompatible possibility is proposed that challenges an assumption."
      },
      {
        "title": "Epistemic response",
        "body": "Evaluate relevant justification standards and whether the alternative must be excluded."
      }
    ],
    "note": "Skeptical alternatives can be logically possible without being equally probable or evidentially supported. The force of skeptical arguments depends on contested knowledge standards and inference principles."
  },
  "physicalism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a physicalist accept irreducible higher-level explanatory descriptions without positing nonphysical substances?",
    "cards": [
      {
        "title": "Physical basis",
        "body": "The theory identifies physical states and processes as fundamental or exhaustive."
      },
      {
        "title": "Higher-level phenomenon",
        "body": "A mental or other property requires an explanation of its relation to that basis."
      },
      {
        "title": "Competing relations",
        "body": "Identity, realization, grounding and supervenience offer different accounts."
      }
    ],
    "note": "The definition of physical and the status of consciousness pose substantive philosophical challenges. Evidence of physical dependence does not directly settle all versions of grounding, reduction or identity."
  },
  "qualia": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Would a complete functional description explain the aspect of experience meant by the particular definition of qualia?",
    "cards": [
      {
        "title": "Experience",
        "body": "A subject undergoes a sensory or other conscious episode."
      },
      {
        "title": "Description",
        "body": "Physical, functional and verbal accounts characterize different aspects."
      },
      {
        "title": "Philosophical question",
        "body": "What accounts for the subjective character, and which definition is being used?"
      }
    ],
    "note": "The term has disputed definitions and need not imply nonphysical properties. Subjective reports are evidence about experience but do not alone decide metaphysical theories or establish another person's precise qualia."
  },
  "rationalism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "When does a proof establish a general result independently of a survey of examples?",
    "cards": [
      {
        "title": "Premises or principles",
        "body": "An argument starts from specified concepts and grounds of justification."
      },
      {
        "title": "Reasoning",
        "body": "Valid inference relates premises to conclusions under stated rules."
      },
      {
        "title": "Scope",
        "body": "Determine which premises depend on evidence and which are claimed a priori."
      }
    ],
    "note": "Rationalists disagree about which principles and domains are knowable independently of experience. A valid inference does not make unsupported premises true or settle empirical facts by reasoning alone."
  },
  "research-programmes": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What evidence would distinguish a progressive modification from an ad hoc accommodation?",
    "cards": [
      {
        "title": "Hard core",
        "body": "A research programme maintains certain central commitments across revisions."
      },
      {
        "title": "Protective belt",
        "body": "Auxiliary hypotheses and methods can change to address problems."
      },
      {
        "title": "Problem shift",
        "body": "Assess whether successive versions produce novel and corroborated findings."
      }
    ],
    "note": "The distinction between novel prediction and accommodation can depend on historical context and timing. Lakatos's framework is not a mechanical rule for when a research programme must be abandoned."
  },
  "russells-teapot": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How does a claim's compatibility with observations differ from observations making the claim more plausible?",
    "cards": [
      {
        "title": "Unsupported assertion",
        "body": "A possibility is proposed without adequate independent evidence."
      },
      {
        "title": "No decisive refutation",
        "body": "Existing methods cannot rule it out conclusively."
      },
      {
        "title": "Epistemic assessment",
        "body": "Suspending judgment or withholding acceptance is distinct from proving falsity."
      }
    ],
    "note": "Lack of current evidence is not deductive proof of falsity; some claims become testable as methods improve. Burden of proof depends on context and background knowledge; the analogy does not settle every religious or metaphysical claim."
  },
  "scientific-realism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can empirical success justify commitment to some parts of a theory without commitment to all of it?",
    "cards": [
      {
        "title": "Empirical achievements",
        "body": "A theory explains and predicts multiple specified findings."
      },
      {
        "title": "Realist interpretation",
        "body": "Some components may be considered approximately true or referentially successful."
      },
      {
        "title": "Ongoing scrutiny",
        "body": "Compare alternative explanations and retain openness to revision."
      }
    ],
    "note": "Success does not logically entail truth, and historical theories have been predictively useful while later revised. Realists disagree about how selective their commitments should be and how to interpret approximate truth."
  },
  "semantic-externalism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can two people share the same internal descriptions but refer to different kinds under different histories?",
    "cards": [
      {
        "title": "Internal state",
        "body": "A speaker possesses beliefs, dispositions and descriptions associated with a term."
      },
      {
        "title": "External relation",
        "body": "Community practice or environmental history helps connect a term to its referent."
      },
      {
        "title": "Meaning debate",
        "body": "Externalists and internalists differ about which factors constitute content."
      }
    ],
    "note": "Externalism does not entail that all aspects of meaning are externally determined. The thought experiments and their implications for concepts, knowledge and narrow content remain disputed."
  },
  "speech-act-theory": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can the same literal sentence perform different illocutionary acts in different settings?",
    "cards": [
      {
        "title": "Locution",
        "body": "Identify the words used and their linguistic content."
      },
      {
        "title": "Illocution",
        "body": "Ask what communicative act the utterance performs in its context."
      },
      {
        "title": "Perlocution",
        "body": "Distinguish actual effects on a listener from the act's intended force."
      }
    ],
    "note": "Words, illocutionary force and effects do not always correspond one-to-one. Authority, consent and conventions matter; speech acts do not automatically establish legal effects."
  },
  "substance": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could an object be accounted for entirely by a bundle of properties, or is a further bearer needed?",
    "cards": [
      {
        "title": "Individual entity",
        "body": "Identify what is proposed as the bearer or organized whole."
      },
      {
        "title": "Changing properties",
        "body": "Features may vary over time while an identity question remains."
      },
      {
        "title": "Ontological account",
        "body": "Different theories posit substances, bundles or other dependence relations."
      }
    ],
    "note": "Substance has different meanings in metaphysics and chemistry, and historical systems cannot be treated as interchangeable. The existence of changing properties does not alone establish an underlying independent substratum."
  },
  "the-a-priori": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a person learn the concepts through experience while justifying a proposition about them a priori?",
    "cards": [
      {
        "title": "Concept acquisition",
        "body": "A person learns the terms and symbols needed for an inquiry."
      },
      {
        "title": "Justification",
        "body": "Assess whether evidence for the proposition requires particular empirical observations."
      },
      {
        "title": "Modal distinction",
        "body": "Necessity, analyticity and a priori status answer different questions."
      }
    ],
    "note": "Accounts disagree about a priori knowledge, conceptual learning and whether certain apparently a priori claims are revisable. Not every seemingly obvious proposition is a priori, true or necessary."
  },
  "the-aesthetic-attitude": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can someone appreciate an object's aesthetic qualities while also caring about its use or history?",
    "cards": [
      {
        "title": "Ordinary object",
        "body": "The object can serve practical, social or other purposes."
      },
      {
        "title": "Shift in attention",
        "body": "Perceptible or expressive qualities become a focus in their own right."
      },
      {
        "title": "Critical question",
        "body": "Consider whether this is a distinctive attitude or ordinary engaged attention."
      }
    ],
    "note": "Disinterested appreciation can coexist with ethical, cultural and practical concerns. Not all aesthetic theories accept a special attitude, and no universal experiential test follows."
  },
  "the-beetle-in-a-box": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a public language continue functioning if the box contents differed among speakers?",
    "cards": [
      {
        "title": "Private content",
        "body": "Each participant is stipulated to access only their own box."
      },
      {
        "title": "Shared word",
        "body": "Participants use the same expression under public language practices."
      },
      {
        "title": "Meaning question",
        "body": "Ask what supplies shared criteria if the private object cannot be compared."
      }
    ],
    "note": "Interpretations of the private language passages vary substantially. The analogy does not establish that sensations are unreal or that all meaning depends entirely on observable behavior."
  },
  "the-brain-in-a-vat": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Does knowledge require eliminating every logical possibility that is consistent with one's experience?",
    "cards": [
      {
        "title": "Ordinary hypothesis",
        "body": "Experience is interpreted as involving an external environment."
      },
      {
        "title": "Skeptical alternative",
        "body": "A hypothetical different source yields stipulated matching experiences."
      },
      {
        "title": "Epistemic question",
        "body": "Evaluate whether reasons and the concept of knowledge require ruling the alternative out."
      }
    ],
    "note": "The scenario is a philosophical stipulation, not evidence that anyone lives in a simulation or that ordinary experience is false. Indistinguishability by stipulated experience does not establish equal probability, and proposed responses remain debated."
  },
  "the-categorical-imperative": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How would universal adoption of the proposed maxim affect the practice it relies upon?",
    "cards": [
      {
        "title": "Maxim proposed",
        "body": "Specify the principle, relevant circumstances and purpose of the action."
      },
      {
        "title": "Universalization",
        "body": "Consider whether the maxim could be coherently willed as a universal principle."
      },
      {
        "title": "Humanity",
        "body": "Examine whether persons are respected as ends and autonomous participants."
      }
    ],
    "note": "Descriptions of maxims influence the analysis; interpreting contradiction and conflicting obligations is contested. The formulations are philosophical principles, not an automatic decision algorithm or proof that all moral questions have simple answers."
  },
  "the-causal-theory-of-reference": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a speaker refer successfully even if one of their associated descriptions is mistaken?",
    "cards": [
      {
        "title": "Initial designation",
        "body": "A naming practice establishes a connection to an entity or kind."
      },
      {
        "title": "Transmission",
        "body": "Other speakers learn the name through a linguistic community or records."
      },
      {
        "title": "Reference assessment",
        "body": "Investigate chains, ambiguity and possible shifts without assuming each descriptive belief is correct."
      }
    ],
    "note": "Reference chains can break, change or branch and descriptions can help fix or disambiguate reference. Not every kind of expression is best explained by a causal-historical theory."
  },
  "the-consequence-argument": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Which additional premise is required to conclude lack of freedom from the inability to alter the past or laws?",
    "cards": [
      {
        "title": "Fixed premises",
        "body": "Determinism stipulates a complete past and laws sufficient for later states."
      },
      {
        "title": "Transfer principle",
        "body": "The argument connects lack of power over premises to lack of power over consequences."
      },
      {
        "title": "Compatibilist dispute",
        "body": "Different notions of ability and control can challenge this inference."
      }
    ],
    "note": "The argument is not simply a restatement of causal determinism; its modal and ability principles are disputed. Formal validity under one interpretation does not settle the truth of the premises."
  },
  "the-courtiers-reply": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "When is a request to learn prerequisites helpful rather than a substitute for answering an objection?",
    "cards": [
      {
        "title": "Objection raised",
        "body": "A critic identifies a purported flaw or missing premise."
      },
      {
        "title": "Expertise considered",
        "body": "Relevant qualifications and technical background can inform evaluation."
      },
      {
        "title": "Substantive response",
        "body": "Address the reasoning and distinguish warranted testimony from credential-only dismissal."
      }
    ],
    "note": "Appeal to appropriate expertise is not inherently fallacious, and understanding complex arguments can require background knowledge. The label is rhetorical and must not be used to dismiss substantive expert responses."
  },
  "the-definition-of-art": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Which borderline work would challenge a definition requiring that every artwork be beautiful?",
    "cards": [
      {
        "title": "Candidate definition",
        "body": "Identify the proposed conditions of artistic status."
      },
      {
        "title": "Test cases",
        "body": "Compare representative works and difficult borderline cases."
      },
      {
        "title": "Revision or pluralism",
        "body": "Consider whether to revise conditions or recognize multiple overlapping concepts."
      }
    ],
    "note": "No single definition is accepted across aesthetics, and artistic status differs from artistic merit. Counterexamples depend on the target concept and should not be taken as final verdicts about particular traditions."
  },
  "the-demarcation-problem": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How could a claim be testable yet poorly supported, and what does that imply for demarcation?",
    "cards": [
      {
        "title": "Candidate criterion",
        "body": "Different proposals emphasize testing, progress, evidence or practice."
      },
      {
        "title": "Difficult cases",
        "body": "Scientific and non-scientific activities vary in method and aims."
      },
      {
        "title": "Contextual evaluation",
        "body": "State the type of claim and appropriate standards of assessment."
      }
    ],
    "note": "No widely accepted single criterion captures every case, and falsifiability alone can be insufficient. Demarcation is distinct from truth, usefulness, ethics and the value of humanities or mathematics."
  },
  "the-doctrine-of-double-effect": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Would an adverse effect be a means to the goal, or would the goal be achieved even if the adverse effect did not occur?",
    "cards": [
      {
        "title": "Proposed action",
        "body": "Specify the goal, circumstances and applicable constraints."
      },
      {
        "title": "Means versus side effect",
        "body": "Examine whether an effect is part of the causal route to the intended goal."
      },
      {
        "title": "Further conditions",
        "body": "Consider proportionality, alternatives and responsibility for foreseeable consequences."
      }
    ],
    "note": "Intention can be ambiguous and morally relevant constraints and risks require separate assessment. Critics question whether intention and foresight distinguish all cases; the doctrine supplies no blanket permission to cause harm."
  },
  "the-drowning-child": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Which differences between nearby and distant assistance would actually affect the strength of the analogy?",
    "cards": [
      {
        "title": "Stipulated case",
        "body": "A clear opportunity to prevent serious harm at modest cost motivates an intuition."
      },
      {
        "title": "Comparison case",
        "body": "Distance changes while other morally relevant features are held fixed in the thought experiment."
      },
      {
        "title": "Normative question",
        "body": "Debate which actual differences affect obligations and limits of the principle."
      }
    ],
    "note": "The analogy stipulates low risk and clear benefit; actual situations contain uncertainty, personal safety concerns and competing obligations. Critics debate demandingness, special relationships and institutional roles; no personal financial or emergency recommendation follows."
  },
  "the-experience-machine": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "If every experience were identical, what reasons might still favor a genuinely realized activity?",
    "cards": [
      {
        "title": "Experienced satisfaction",
        "body": "The hypothetical machine supplies the desired subjective experience."
      },
      {
        "title": "External reality",
        "body": "Actual actions and relationships are stipulated to differ between cases."
      },
      {
        "title": "Value question",
        "body": "Ask whether experience exhausts well-being or whether other features matter independently."
      }
    ],
    "note": "Reactions vary and may depend on framing, uncertainty and attachment to existing life. The thought experiment does not conclusively refute every hedonist theory or measure the worth of anyone's life."
  },
  "the-explanatory-gap": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Would a better relation between physical and phenomenal concepts bridge the gap without adding new substances?",
    "cards": [
      {
        "title": "Physical description",
        "body": "Mechanisms and behavior are described in objective terms."
      },
      {
        "title": "Phenomenal description",
        "body": "A subject's experiential character is the target of an additional question."
      },
      {
        "title": "Explanatory issue",
        "body": "Different theories debate whether and how the accounts can be connected."
      }
    ],
    "note": "An apparent explanatory gap does not by itself establish substance dualism or irreducibility. Different theories dispute the adequacy of the demanded form of explanation and the status of phenomenal concepts."
  },
  "the-expression-theory-of-art": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a work express sadness even if its maker was not sad while composing it?",
    "cards": [
      {
        "title": "Expressive organization",
        "body": "Form, representation and conventions can communicate or articulate qualities."
      },
      {
        "title": "Perceived expression",
        "body": "An audience may recognize those qualities without identical personal feelings."
      },
      {
        "title": "Interpretative distinction",
        "body": "The work, creator and audience provide different kinds of evidence."
      }
    ],
    "note": "Some works do not primarily express emotion, and apparent expression does not verify the creator's mental state. Theories differ about whether expression is necessary for art or one important function among others."
  },
  "the-general-will": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a majority-supported proposal fail to represent a common good, and what evidence would matter?",
    "cards": [
      {
        "title": "Private preferences",
        "body": "Individuals pursue diverse purposes and interests."
      },
      {
        "title": "Common standpoint",
        "body": "Rousseau distinguishes shared political interests of citizens from their aggregate preferences."
      },
      {
        "title": "Legitimacy question",
        "body": "How common interests are identified without erasing dissent remains contested."
      }
    ],
    "note": "The general will is not automatically whatever a ruler, majority or speaker claims it to be. The theory faces questions about dissent, coercion and defining common interests in diverse societies."
  },
  "the-golden-mean": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Why might the fitting response in one situation look excessive or deficient in another?",
    "cards": [
      {
        "title": "Deficiency",
        "body": "A relevant disposition or response may fall short of what the situation calls for."
      },
      {
        "title": "Contextual mean",
        "body": "Practical judgment identifies an appropriate response rather than an arithmetic midpoint."
      },
      {
        "title": "Excess",
        "body": "An apparently similar disposition can become inappropriate when circumstances and purpose differ."
      }
    ],
    "note": "The doctrine does not imply compromise is always morally right or that all actions have a virtuous midpoint. Appropriateness depends on substantive ethical judgment rather than measurable ratios."
  },
  "the-golden-rule": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How can the golden rule be interpreted without assuming another person shares your preferences?",
    "cards": [
      {
        "title": "Current standpoint",
        "body": "Identify how a proposed action treats another person."
      },
      {
        "title": "Role reversal",
        "body": "Consider what would be acceptable from the other person's perspective."
      },
      {
        "title": "Respect actual preferences",
        "body": "Account for consent, differing circumstances and independent obligations."
      }
    ],
    "note": "People can reasonably prefer different treatment and consent remains essential. Reciprocity is not the entirety of moral theory; power, rights, duties and harms can require separate consideration."
  },
  "the-gricean-maxims": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How can a seemingly less-than-fully informative response convey additional meaning through context?",
    "cards": [
      {
        "title": "Context and purpose",
        "body": "A conversation has a practical or interpretive goal shared imperfectly by participants."
      },
      {
        "title": "Expected contribution",
        "body": "Quantity, quality, relation and manner organize cooperative expectations."
      },
      {
        "title": "Inference",
        "body": "Apparent departures may invite clarification or contextual implicature."
      }
    ],
    "note": "Maxims are not strict universal rules, and communication varies by genre, culture, context and relationship. Flouting and violation are distinct; apparent uncooperativeness does not establish a speaker's intent."
  },
  "the-hard-problem-of-consciousness": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could explaining every report and discrimination also explain subjective experience, or would something remain?",
    "cards": [
      {
        "title": "Functional questions",
        "body": "Explain discrimination, integration, report and other specified capacities."
      },
      {
        "title": "Phenomenal question",
        "body": "Ask what accounts for subjective experience accompanying those capacities."
      },
      {
        "title": "Theoretical disagreement",
        "body": "Compare accounts of whether the questions are ultimately separable."
      }
    ],
    "note": "The hard/easy distinction is contested and neither empirical correlations nor thought experiments alone settle consciousness metaphysics. No inference about a particular machine or person's experience is warranted solely from this framework."
  },
  "the-harm-principle": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How would one distinguish a demonstrable harm to others from mere dislike of someone else's conduct?",
    "cards": [
      {
        "title": "Individual liberty",
        "body": "A person's choice falls within a social and institutional context."
      },
      {
        "title": "Effects on others",
        "body": "Identify concrete, relevant consequences and uncertainties rather than disapproval alone."
      },
      {
        "title": "Justification",
        "body": "Consider proportionality, rights and alternative responses within the chosen ethical framework."
      }
    ],
    "note": "Defining harm, consent, risk and public interests is difficult and contested. The principle does not establish what is legally permitted in a particular jurisdiction or settle all ethical duties."
  },
  "the-institutional-theory-of-art": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a work be art outside existing formal institutions, and how would different accounts explain it?",
    "cards": [
      {
        "title": "Object or event",
        "body": "An artifact or practice has perceptible and contextual properties."
      },
      {
        "title": "Artworld relation",
        "body": "Artists, practices and audiences may confer or recognize artistic status."
      },
      {
        "title": "Critical issue",
        "body": "Assess whether institutional status is sufficient, necessary or overly restrictive."
      }
    ],
    "note": "Artworld status does not entail high artistic quality or legitimate authority to exclude traditions. Circularity, outsider art and historical variation remain substantive objections."
  },
  "the-intentional-fallacy": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a creator's stated intention conflict with features that are publicly discernible in the work?",
    "cards": [
      {
        "title": "Public work",
        "body": "Text, form and conventions provide evidence available to interpreters."
      },
      {
        "title": "Authorial evidence",
        "body": "Private or stated intention may supply a different kind of information."
      },
      {
        "title": "Interpretive question",
        "body": "Theories disagree about the priority and relevance of each evidential source."
      }
    ],
    "note": "The thesis itself is contested, and intentions can be important to some genres, utterances and aesthetic questions. Disregarding private intention does not require ignoring all historical or contextual evidence."
  },
  "the-knowledge-argument": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could Mary gain a new skill or mode of acquaintance without discovering a new nonphysical fact?",
    "cards": [
      {
        "title": "Complete description",
        "body": "The thought experiment stipulates complete relevant physical facts."
      },
      {
        "title": "Novel experience",
        "body": "Mary gains the stipulated kind of experience for the first time."
      },
      {
        "title": "Interpretive options",
        "body": "Debate factual knowledge, ability, acquaintance and implications for physicalism."
      }
    ],
    "note": "The completeness of Mary's stipulated knowledge and what she learns are disputed. The scenario is conceptual; it does not involve depriving anyone of sensory experience or testing an individual's vision."
  },
  "the-last-man": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What could make an ecosystem valuable independently of anyone's future enjoyment or use of it?",
    "cards": [
      {
        "title": "Human-centered assumptions",
        "body": "The imagined case removes a particular class of future human interests."
      },
      {
        "title": "Nonhuman value",
        "body": "Consider whether living beings or ecosystems matter independently."
      },
      {
        "title": "Normative comparison",
        "body": "Different theories explain the intuition using different sources of moral value."
      }
    ],
    "note": "The scenario is highly idealized, and moral judgments may also reflect character, respect or duties to living beings. An intuition does not establish a complete environmental ethic or justify real-world harm."
  },
  "the-marketplace-of-ideas": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What institutional conditions help participants identify errors rather than merely reward the most visible ideas?",
    "cards": [
      {
        "title": "Open inquiry",
        "body": "Alternative claims can be presented and questioned."
      },
      {
        "title": "Conditions of evaluation",
        "body": "Evidence, access and accountability affect which claims receive scrutiny."
      },
      {
        "title": "Provisional conclusions",
        "body": "Claims are better supported through checking, not solely through winning attention."
      }
    ],
    "note": "Popularity, persuasive presentation or visibility do not establish truth; information markets may be distorted. The metaphor does not determine legal speech rules or excuse threats or harmful conduct."
  },
  "the-mind-body-problem": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Why is evidence of dependence not automatically evidence of identity between mental and physical properties?",
    "cards": [
      {
        "title": "Mental description",
        "body": "Experience, thought and agency are characterized at a mental level."
      },
      {
        "title": "Physical description",
        "body": "Bodily and neural mechanisms are investigated with empirical methods."
      },
      {
        "title": "Proposed relation",
        "body": "Different metaphysical theories explain the connection in different ways."
      }
    ],
    "note": "There is no universally accepted resolution and the problem includes several distinct questions. A conceptual view is not a clinical explanation, diagnosis or claim about the inner state of a particular person."
  },
  "the-no-miracles-argument": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What alternative explanation of successful prediction would undermine the no-miracles inference?",
    "cards": [
      {
        "title": "Scientific success",
        "body": "A theory explains and predicts specified findings."
      },
      {
        "title": "Realist explanation",
        "body": "Approximate truth or successful reference is proposed as an explanation."
      },
      {
        "title": "Competing accounts",
        "body": "Evaluate rival explanations of success and historical cases of revision."
      }
    ],
    "note": "Predictive success does not deductively entail truth, and historical counterexamples motivate selective realism and antirealism. The argument depends on the availability and comparative adequacy of alternative explanations."
  },
  "the-noble-lie": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could an arrangement genuinely respect citizens' agency while relying on deception about its justification?",
    "cards": [
      {
        "title": "Proposed civic narrative",
        "body": "A story is presented as supporting unity or legitimacy."
      },
      {
        "title": "Ethical tension",
        "body": "Examine truthfulness, hierarchy, consent and paternalism."
      },
      {
        "title": "Independent justification",
        "body": "A claim of collective benefit requires scrutiny and does not justify deception by itself."
      }
    ],
    "note": "The idea is contested and does not establish that myths are necessary for social order. Purported public benefit does not establish the truth or legitimacy of deceptive communication; do not treat it as a persuasion strategy."
  },
  "the-paradox-of-fiction": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Which premise must be rejected if genuine emotion does not require belief that its object exists?",
    "cards": [
      {
        "title": "Recognized fiction",
        "body": "A reader knows a character or event belongs to a fictional work."
      },
      {
        "title": "Experienced response",
        "body": "The reader nevertheless has an emotional reaction to the representation."
      },
      {
        "title": "Theoretical tension",
        "body": "Different accounts explain emotion without requiring mistaken belief in actuality."
      }
    ],
    "note": "The premises are contested, especially the existence-belief requirement. Emotional engagement does not establish confusion about reality or literal belief in a fictional character."
  },
  "the-paradox-of-tragedy": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can an experience be valuable as a whole even when some of its components are unpleasant?",
    "cards": [
      {
        "title": "Unpleasant response",
        "body": "A represented event evokes sorrow, fear or another difficult feeling."
      },
      {
        "title": "Broader engagement",
        "body": "The work may also offer insight, form or imaginative significance."
      },
      {
        "title": "Overall value",
        "body": "Different accounts explain how these aspects can coexist without assuming universal pleasure."
      }
    ],
    "note": "Some people avoid tragic art, and distress may outweigh artistic value in particular contexts. No single explanation applies to every audience or work; aesthetic value is not proof of psychological benefit."
  },
  "the-pessimistic-induction": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Does historical replacement undermine belief in all parts of a current theory or only particular theoretical components?",
    "cards": [
      {
        "title": "Earlier success",
        "body": "A historical theory achieves specified explanatory or predictive results."
      },
      {
        "title": "Theory change",
        "body": "Later evidence and methods prompt revision or rejection of some commitments."
      },
      {
        "title": "Inductive challenge",
        "body": "Compare the relevance of historical cases and realist explanations of continuity."
      }
    ],
    "note": "Selection of historical examples and definitions of success, falsity and approximate truth affect the argument. Revision of one theoretical component does not imply that all components or current empirical findings are false."
  },
  "the-philosophical-zombie": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Does being able to imagine a description establish that the scenario is metaphysically possible?",
    "cards": [
      {
        "title": "Stipulated duplicate",
        "body": "The imagined being shares all relevant physical features with a conscious subject."
      },
      {
        "title": "Phenomenal difference",
        "body": "The thought experiment adds the contested absence of subjective experience."
      },
      {
        "title": "Modal argument",
        "body": "Assess whether conceivability establishes possibility and whether physicalism is thereby challenged."
      }
    ],
    "note": "The stipulation does not prove that such beings are possible or that any individual lacks consciousness. The argument depends on disputed modal and epistemic premises; it is not a classification of real people or machines."
  },
  "the-principle-of-sufficient-reason": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Would a chain of contingent explanations explain why the entire chain exists under a strong formulation of the principle?",
    "cards": [
      {
        "title": "Fact in question",
        "body": "Identify what is proposed to require an explanation."
      },
      {
        "title": "Candidate reason",
        "body": "Different accounts appeal to causal, logical or metaphysical relations."
      },
      {
        "title": "Scope of the principle",
        "body": "Evaluate whether a sufficient reason is required and what would count as one."
      }
    ],
    "note": "The principle's scope, justification and implications are contested; brute facts and indeterministic explanations are debated. Demanding a reason does not make an invented explanation true or demonstrate a predetermined outcome."
  },
  "the-private-language-argument": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What could distinguish an incorrect use of a sign from one that merely seems correct if no criterion is available?",
    "cards": [
      {
        "title": "Private association",
        "body": "A sign is stipulated to correspond to a subjective sensation."
      },
      {
        "title": "Correctness problem",
        "body": "A later use requires a distinction between correctness and apparent correctness."
      },
      {
        "title": "Rule and practice",
        "body": "Consider what provides that standard without denying private experience."
      }
    ],
    "note": "Interpretations of Wittgenstein differ about rule-following and publicity; a simple verificationist reading is contested. The argument does not imply that inner experiences are unreal or that private writing is impossible."
  },
  "the-problem-of-other-minds": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What kinds of evidence support ordinary knowledge of another person's state without direct access to their experience?",
    "cards": [
      {
        "title": "First-person experience",
        "body": "A subject has access to their own experience in a distinctive way."
      },
      {
        "title": "Interpersonal evidence",
        "body": "Others provide testimony, behavior and contextual information."
      },
      {
        "title": "Epistemic assessment",
        "body": "Consider how such evidence supports understanding without claiming direct access to every detail."
      }
    ],
    "note": "Different theories dispute the motivations of skeptical arguments and what counts as direct or indirect knowledge. The problem does not make sincere testimony irrelevant or imply that particular people lack minds."
  },
  "the-problem-of-universals": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Does the fact that two objects have a shared description entail that they share a numerically identical property entity?",
    "cards": [
      {
        "title": "Particulars",
        "body": "Different objects are classified as having a common feature."
      },
      {
        "title": "Explanatory alternatives",
        "body": "Realists and nominalists propose distinct ontological explanations of common predication."
      },
      {
        "title": "Evaluation",
        "body": "Compare the explanatory and ontological commitments of each account."
      }
    ],
    "note": "Accounts differ substantially about the existence, location and instantiation of universals. Ordinary classification and successful scientific generalization do not by themselves decide the metaphysics of properties."
  },
  "the-ring-of-gyges": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can justice provide a reason for action even if nobody else would learn about the choice?",
    "cards": [
      {
        "title": "External accountability",
        "body": "People may have social or institutional reasons to comply with norms."
      },
      {
        "title": "Hypothetical removal",
        "body": "The story stipulates that observation and sanctions are absent."
      },
      {
        "title": "Independent reasons",
        "body": "The ethical challenge concerns reasons to act justly apart from external incentives."
      }
    ],
    "note": "The story's assumptions deliberately simplify institutions, identity and social relationships. It does not prove what everyone would do or endorse evasion of accountability or unethical action."
  },
  "the-sapir-whorf-hypothesis": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What controls would help isolate a language effect from differences in environment or prior experience?",
    "cards": [
      {
        "title": "Linguistic distinction",
        "body": "Languages can organize descriptions using different categories and constructions."
      },
      {
        "title": "Task and context",
        "body": "Language may interact with attention, memory and cultural experience."
      },
      {
        "title": "Empirical test",
        "body": "Compare controlled tasks and avoid treating correlations as deterministic limits."
      }
    ],
    "note": "Language, culture and environment can be confounded; findings vary by domain and method. Differences in language do not establish limits on a speaker's intelligence, capacity or worldview."
  },
  "the-social-contract": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What is the difference between an actual agreement and a principle that people hypothetically would accept?",
    "cards": [
      {
        "title": "Parties and background",
        "body": "Define who is included and which starting conditions are assumed."
      },
      {
        "title": "Proposed agreement",
        "body": "Specify reciprocal rules, rights, duties and institutional purposes."
      },
      {
        "title": "Legitimacy question",
        "body": "Assess the justificatory role of consent, fairness and the availability of refusal."
      }
    ],
    "note": "Critics question exclusion, coercion, opportunity to refuse and whether hypothetical consent creates actual obligations. The framework does not establish current legal obligations in a jurisdiction or imply that silence always counts as consent."
  },
  "the-standard-of-taste": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can informed critics reasonably disagree even after attending carefully to the same work?",
    "cards": [
      {
        "title": "Initial response",
        "body": "Viewers have differing preferences and experiences."
      },
      {
        "title": "Cultivated judgment",
        "body": "Attention, comparison and contextual understanding may refine evaluation."
      },
      {
        "title": "Remaining pluralism",
        "body": "Critics debate whether and how reasoned standards can coexist with differences."
      }
    ],
    "note": "Qualified judgment does not guarantee universal agreement, and criteria can embed cultural exclusions. The existence of disagreement does not alone disprove all objective aesthetic considerations."
  },
  "the-state-of-nature": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How would different assumptions about cooperation change the argument for political authority?",
    "cards": [
      {
        "title": "Hypothetical starting point",
        "body": "A common formal political authority is absent by stipulation."
      },
      {
        "title": "Different assumptions",
        "body": "Accounts vary in rights, cooperation, competition and available institutions."
      },
      {
        "title": "Justificatory argument",
        "body": "The proposed state or social arrangement responds to assumed conditions."
      }
    ],
    "note": "Actual communities without centralized states can have complex governance, traditions and cooperation. The thought experiment can reflect contested assumptions and should not be used to stereotype societies or claim a universal historical sequence."
  },
  "the-sublime": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How does an experience of magnitude differ from ordinary appreciation of balanced form?",
    "cards": [
      {
        "title": "Perceived vastness",
        "body": "An object or representation challenges habitual scales of appreciation."
      },
      {
        "title": "Experiential response",
        "body": "Awe, astonishment or mixed feelings may arise in context."
      },
      {
        "title": "Philosophical interpretation",
        "body": "Burkean and Kantian accounts emphasize different aspects of the experience."
      }
    ],
    "note": "Theories differ in whether sublimity concerns objects, mental capacities, emotions or cultural judgments. Not everyone experiences the same response, and no danger or induced distress is needed to examine the concept."
  },
  "the-swampman": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Does an identical internal state carry identical reference if its history is entirely different?",
    "cards": [
      {
        "title": "Original history",
        "body": "Prior causal and linguistic interactions help establish use and reference."
      },
      {
        "title": "Stipulated duplicate",
        "body": "A physically matching system lacks that particular history."
      },
      {
        "title": "Content question",
        "body": "Compare externalist and internalist interpretations without equating similarity with identity."
      }
    ],
    "note": "The scenario is physically fantastic and not a claim about actual copied minds or people. Davidson's conclusions about initial thought and meaning are disputed and depend on externalist premises."
  },
  "the-theory-ladenness-of-observation": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What part of a recorded measurement is shared across theories and what part depends on interpretation?",
    "cards": [
      {
        "title": "Observation setup",
        "body": "Instruments and procedures specify how evidence is obtained."
      },
      {
        "title": "Conceptual classification",
        "body": "Prior knowledge influences what patterns are recognized and described."
      },
      {
        "title": "Independent scrutiny",
        "body": "Calibration, agreement and alternative analyses help assess contested interpretations."
      }
    ],
    "note": "Theory-ladenness does not remove external constraints or establish that all frameworks are equally supported. The degree of dependence varies with the task and level of observation."
  },
  "the-trolley-problem": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could two alternatives have the same aggregate outcome yet differ morally because of their means or relationship to persons?",
    "cards": [
      {
        "title": "Stipulated alternatives",
        "body": "A thought experiment isolates different causal relationships and outcomes."
      },
      {
        "title": "Moral dimensions",
        "body": "Theories evaluate aggregate outcomes, rights, intentions and means differently."
      },
      {
        "title": "Limits of analogy",
        "body": "Real choices require evidence, lawful conduct, safety and attention to additional alternatives."
      }
    ],
    "note": "Responses to stylized dilemmas vary with framing and culture, and intuitions are not direct proofs of normative principles. Real situations involve uncertainty, rights, alternatives and safety considerations absent from simplified scenarios; no real-world action guidance follows."
  },
  "the-use-theory-of-meaning": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Can two uses of the same word serve different purposes while remaining related in a linguistic practice?",
    "cards": [
      {
        "title": "Language game",
        "body": "An expression occurs within a shared activity and context."
      },
      {
        "title": "Role of expression",
        "body": "Identify what speakers accomplish with the expression under relevant conventions."
      },
      {
        "title": "Meaning in practice",
        "body": "Appropriate use, correction and understanding inform the interpretation."
      }
    ],
    "note": "Meaning-as-use is not simply frequency of occurrence, and conventions, truth and reference remain relevant. Wittgenstein's later work resists reduction to one simplistic necessary-and-sufficient condition."
  },
  "the-violinist-argument": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What additional premise would connect a right to life with an entitlement to another person's bodily support?",
    "cards": [
      {
        "title": "Stipulated moral status",
        "body": "The argument grants a premise about a dependent individual's status for discussion."
      },
      {
        "title": "Separate entitlement question",
        "body": "Ask whether one right establishes a claim to another person's bodily support."
      },
      {
        "title": "Contested analogy",
        "body": "Consider consent, special obligations and differences between hypothetical and actual cases."
      }
    ],
    "note": "The analogy is contested and different situations can involve further rights, obligations and factual circumstances. It is not a medical, legal or personal recommendation and does not settle every question about abortion or bodily autonomy."
  },
  "verificationism": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "Could a meaningful universal empirical law be conclusively verified by a finite number of cases?",
    "cards": [
      {
        "title": "Proposed statement",
        "body": "Distinguish analytic and empirically substantive claims under the chosen account."
      },
      {
        "title": "Verification criterion",
        "body": "Identify the relevant possibility of observation or confirmation."
      },
      {
        "title": "Critical assessment",
        "body": "Consider difficult cases and distinguish cognitive significance from other forms of meaning."
      }
    ],
    "note": "The original formulations face self-application, universal-law and theoretical-language objections. Meaningfulness, truth, scientific status and practical or ethical significance are distinct questions."
  },
  "virtue-epistemology": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "What distinguishes arriving at truth through intellectual competence from arriving at truth accidentally?",
    "cards": [
      {
        "title": "Inquiry practice",
        "body": "A person gathers and assesses reasons under relevant conditions."
      },
      {
        "title": "Epistemic competence or virtue",
        "body": "Reliable ability and responsible dispositions may contribute to success."
      },
      {
        "title": "Knowledge question",
        "body": "Different theories analyze the relation between success, credit and epistemic luck."
      }
    ],
    "note": "Virtuous efforts can yield false conclusions, and a true belief need not always involve exceptional intellectual character. Accounts differ about the role of epistemic luck, environment and credit."
  },
  "virtue-ethics": {
    "kind": "conceptual",
    "title": "Explore the argument",
    "description": "How might practical wisdom reconcile competing virtues in a particular situation?",
    "cards": [
      {
        "title": "Disposition",
        "body": "A theory identifies stable excellences of character relevant to ethical inquiry."
      },
      {
        "title": "Circumstance",
        "body": "Practical wisdom considers the particulars, relationships and competing reasons."
      },
      {
        "title": "Flourishing and action",
        "body": "The response is evaluated within the account of virtue and a good life."
      }
    ],
    "note": "Virtues can conflict and cultures and theories differ about flourishing and exemplary dispositions. Character evaluation must not ignore circumstances or equate isolated actions with settled character traits."
  }
};
export const PHILOSOPHY_VISUALS=Object.fromEntries(Object.entries({...diagrams,...PHILOSOPHY_MODELS}).map(([slug,model])=>["philosophy-"+slug,model]));
