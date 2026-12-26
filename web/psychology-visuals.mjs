// Individually drafted teaching diagrams and interactive models.
import {PSYCHOLOGY_MODELS} from "./psychology-models.mjs";
const diagrams={
  "attachment-theory": {
    "kind": "conceptual",
    "title": "Seek proximity → Explore again",
    "description": "How could a child's expectations change after repeated experiences with a new caregiver?",
    "cards": [
      {
        "title": "Seek proximity",
        "body": "In an unfamiliar setting, a child may orient toward a trusted caregiver."
      },
      {
        "title": "Receive support",
        "body": "Responsive interaction can help restore a sense of security."
      },
      {
        "title": "Explore again",
        "body": "When conditions feel safe, attention can return to play and learning."
      }
    ],
    "note": "Attachment classifications are context-sensitive and are not diagnoses or destiny. Culture, temperament, life changes and multiple relationships complicate simple causal stories."
  },
  "baader-meinhof-phenomenon": {
    "kind": "conceptual",
    "title": "Before recognition → Check the denominator",
    "description": "What would distinguish increased attention from increased actual frequency?",
    "cards": [
      {
        "title": "Before recognition",
        "body": "Many encounters are filtered out as irrelevant."
      },
      {
        "title": "After learning",
        "body": "The same feature now receives more attention."
      },
      {
        "title": "Check the denominator",
        "body": "Use counts over comparable periods to examine real change."
      }
    ],
    "note": "True increases in exposure can also occur, including through recommendation algorithms. The phrase describes a family of attentional processes, not a standardized diagnostic effect."
  },
  "belief-perseverance": {
    "kind": "conceptual",
    "title": "Initial claim → Residual story",
    "description": "Which conclusions remain supported when the original evidence is removed?",
    "cards": [
      {
        "title": "Initial claim",
        "body": "An early explanation organizes several observations."
      },
      {
        "title": "Evidence withdrawn",
        "body": "The factual basis is corrected or discredited."
      },
      {
        "title": "Residual story",
        "body": "Reassess the interpretations built on the earlier claim."
      }
    ],
    "note": "Persistence varies with the strength of the correction, prior beliefs and available alternatives. It is not proof that people never update or that disagreement is irrational."
  },
  "blooms-taxonomy": {
    "kind": "conceptual",
    "title": "Recall and understand → Evaluate and create",
    "description": "How could a task combine analysis with remembering rather than treating them as separate stages?",
    "cards": [
      {
        "title": "Recall and understand",
        "body": "Identify ideas and explain relationships using appropriate language."
      },
      {
        "title": "Apply and analyze",
        "body": "Use concepts in a situation and examine how parts interact."
      },
      {
        "title": "Evaluate and create",
        "body": "Judge alternatives using criteria and produce a justified new result."
      }
    ],
    "note": "Levels are not always separable or sequential; expert work combines them. The taxonomy does not measure intelligence or guarantee learning through higher-order tasks alone."
  },
  "classical-conditioning": {
    "kind": "conceptual",
    "title": "Before learning → After learning",
    "description": "Why might an extinguished response reappear in a different context?",
    "cards": [
      {
        "title": "Before learning",
        "body": "A meaningful event elicits a response without the new cue."
      },
      {
        "title": "Cue predicts event",
        "body": "The cue becomes informative through repeated experiences."
      },
      {
        "title": "After learning",
        "body": "The cue may elicit an anticipatory response on its own."
      }
    ],
    "note": "Pairing alone is not always sufficient; contingency and prior associations matter. Learned responses may be context-specific and can return after extinction."
  },
  "cognitive-dissonance": {
    "kind": "conceptual",
    "title": "Commitment → Possible resolution",
    "description": "What evidence would distinguish a genuine preference change from post-decision justification?",
    "cards": [
      {
        "title": "Commitment",
        "body": "A person endorses a principle or makes a choice."
      },
      {
        "title": "Inconsistency",
        "body": "A later observation clashes with that commitment."
      },
      {
        "title": "Possible resolution",
        "body": "Behavior, belief or interpretation can change in different ways."
      }
    ],
    "note": "Not every inconsistency causes discomfort or rationalization. Alternative accounts such as self-perception may explain some study results; cultural and situational conditions matter."
  },
  "cognitive-load-theory": {
    "kind": "conceptual",
    "title": "Task complexity → Growing expertise",
    "description": "When would an initially helpful worked example become unnecessary?",
    "cards": [
      {
        "title": "Task complexity",
        "body": "Interacting unfamiliar elements demand coordinated processing."
      },
      {
        "title": "Presentation choices",
        "body": "Redundant search can consume resources without supporting the goal."
      },
      {
        "title": "Growing expertise",
        "body": "Organized knowledge can make the same task easier to process."
      }
    ],
    "note": "Load measurements and subdivisions of load are debated; there is no universal numerical capacity. Support that helps beginners may become redundant for experts; difficulty can also promote learning."
  },
  "confirmation-bias": {
    "kind": "conceptual",
    "title": "Prior hypothesis → Competing test",
    "description": "Which result would be surprising if your preferred explanation were correct?",
    "cards": [
      {
        "title": "Prior hypothesis",
        "body": "An existing explanation directs the search for evidence."
      },
      {
        "title": "Selective evidence",
        "body": "Congruent results attract disproportionate attention."
      },
      {
        "title": "Competing test",
        "body": "Seek observations that discriminate between plausible explanations."
      }
    ],
    "note": "Testing a promising hypothesis is not itself biased when alternatives are also examined. Bias magnitude depends on goals, knowledge, evidence quality and incentives."
  },
  "decision-fatigue": {
    "kind": "conceptual",
    "title": "Sequence of decisions → Check alternatives",
    "description": "How could you separate fatigue from a changing mix of tasks across the day?",
    "cards": [
      {
        "title": "Sequence of decisions",
        "body": "Each task has a different cost, difficulty and importance."
      },
      {
        "title": "Context changes",
        "body": "Time, motivation and demands may shift across the sequence."
      },
      {
        "title": "Check alternatives",
        "body": "Compare like cases and examine multiple explanations."
      }
    ],
    "note": "Research on ego depletion and decision fatigue is mixed, with heterogeneous methods. Order effects can be confounded by scheduling or case difficulty; avoid diagnosing people from timing."
  },
  "dunbars-number": {
    "kind": "conceptual",
    "title": "Close ties → Uncertain boundary",
    "description": "What definition of a stable relationship would make a proposed limit testable?",
    "cards": [
      {
        "title": "Close ties",
        "body": "Frequent mutual support requires substantial ongoing time."
      },
      {
        "title": "Wider network",
        "body": "Less frequent interactions can sustain broader connections."
      },
      {
        "title": "Uncertain boundary",
        "body": "Network sizes vary with definitions, institutions and context."
      }
    ],
    "note": "Modern reanalyses show wide uncertainty around the original numerical extrapolation. Neither brain size nor 150 establishes a universal organizational or individual capacity."
  },
  "eriksons-stages-of-psychosocial-development": {
    "kind": "conceptual",
    "title": "Early concerns → Continuing development",
    "description": "How might a person revisit earlier developmental concerns after a major life transition?",
    "cards": [
      {
        "title": "Early concerns",
        "body": "Trust, autonomy, initiative and industry are prominent themes."
      },
      {
        "title": "Changing roles",
        "body": "Identity, intimacy and generativity may become salient at different times."
      },
      {
        "title": "Continuing development",
        "body": "Integrity and earlier themes can be reconsidered throughout life."
      }
    ],
    "note": "Stage boundaries and proposed universality are contested across cultures and life histories. The theory is not a diagnostic tool or causal forecast of later adjustment."
  },
  "flashbulb-memory": {
    "kind": "conceptual",
    "title": "Significant event → Confidence and accuracy",
    "description": "How could a longitudinal study compare memory confidence with consistency over time?",
    "cards": [
      {
        "title": "Significant event",
        "body": "Attention and emotion make the moment personally salient."
      },
      {
        "title": "Rehearsed narrative",
        "body": "Later discussion supports accessibility and may alter details."
      },
      {
        "title": "Confidence and accuracy",
        "body": "These properties can diverge; compare independent records."
      }
    ],
    "note": "Vividness and confidence do not guarantee accuracy. Memory for the event itself and its reception circumstances are distinct; emotional effects vary."
  },
  "functional-fixedness": {
    "kind": "conceptual",
    "title": "Ordinary label → Alternative use",
    "description": "Which descriptions of an object reveal alternative affordances without overlooking safety?",
    "cards": [
      {
        "title": "Ordinary label",
        "body": "The object's usual purpose dominates the representation."
      },
      {
        "title": "Inspect properties",
        "body": "Shape, material and connections suggest additional affordances."
      },
      {
        "title": "Alternative use",
        "body": "A feasible new function can become recognizable."
      }
    ],
    "note": "Familiar functions are often useful and safe constraints rather than errors. Solutions depend on material properties, prior experience and task demands."
  },
  "gardners-multiple-intelligences": {
    "kind": "conceptual",
    "title": "Different performances → Uncertain structure",
    "description": "How would you test whether two proposed abilities are empirically distinct?",
    "cards": [
      {
        "title": "Different performances",
        "body": "Tasks draw on different combinations of skills and knowledge."
      },
      {
        "title": "Common criteria",
        "body": "Assess evidence of the intended learning goal across formats."
      },
      {
        "title": "Uncertain structure",
        "body": "Diverse skills do not establish independent intelligence types."
      }
    ],
    "note": "Evidence for independent intelligence modules is disputed; abilities often correlate. Do not confuse the framework with validated learning styles or assign students fixed instruction categories."
  },
  "halo-effect": {
    "kind": "conceptual",
    "title": "Positive cue → Independent evidence",
    "description": "How could blind work-sample scoring reduce spillover from presentation style?",
    "cards": [
      {
        "title": "Positive cue",
        "body": "A salient strength shapes the overall impression."
      },
      {
        "title": "Spillover",
        "body": "Unrelated criteria receive more favorable ratings."
      },
      {
        "title": "Independent evidence",
        "body": "Rate each feature against its own observations."
      }
    ],
    "note": "Attributes may genuinely correlate, so a shared impression is not always a mistaken inference. Effects vary by rating method, context and which quality is salient."
  },
  "hanlons-razor": {
    "kind": "conceptual",
    "title": "Unexpected outcome → Evidence-based response",
    "description": "What observation would distinguish an honest error from a deliberate pattern?",
    "cards": [
      {
        "title": "Unexpected outcome",
        "body": "Describe the action and its consequences without assigning intent."
      },
      {
        "title": "Alternative explanations",
        "body": "Consider error, process failures and deliberate action."
      },
      {
        "title": "Evidence-based response",
        "body": "Investigate fairly while addressing the actual harm."
      }
    ],
    "note": "Errors and intentional harm can coexist; repeated warning signs deserve attention. The heuristic must not excuse abuse, discrimination or other misconduct."
  },
  "hawthorne-effect": {
    "kind": "conceptual",
    "title": "Study starts → Control comparison",
    "description": "How could a comparison distinguish altered reporting from altered performance?",
    "cards": [
      {
        "title": "Study starts",
        "body": "Participants become aware of a new measurement context."
      },
      {
        "title": "Possible changes",
        "body": "Attention, incentives or reporting habits may change."
      },
      {
        "title": "Control comparison",
        "body": "Separate participation effects from other simultaneous changes."
      }
    ],
    "note": "The size and direction of observation effects vary, and Hawthorne is not one precise mechanism. Historical data and designs cannot establish a universal productivity boost."
  },
  "inattentional-blindness": {
    "kind": "conceptual",
    "title": "Focused task → Explicit review",
    "description": "How could changing the observer's task alter whether the same stimulus is noticed?",
    "cards": [
      {
        "title": "Focused task",
        "body": "Attention is allocated to selected items and attributes."
      },
      {
        "title": "Unexpected object",
        "body": "Visible information may fall outside the current attentional goal."
      },
      {
        "title": "Explicit review",
        "body": "A second pass with a different goal may reveal it."
      }
    ],
    "note": "Noticing depends on task difficulty, stimulus similarity, expectations and observer differences. Failure to report is not equivalent to absence of all processing."
  },
  "knolls-law-of-media-accuracy": {
    "kind": "conceptual",
    "title": "Familiar field → Consistent evaluation",
    "description": "What verification habits could transfer from familiar to unfamiliar subjects?",
    "cards": [
      {
        "title": "Familiar field",
        "body": "Specific prior knowledge helps reveal factual inconsistencies."
      },
      {
        "title": "Unfamiliar field",
        "body": "Confidence in presentation may substitute for detailed checking."
      },
      {
        "title": "Consistent evaluation",
        "body": "Inspect sources, methods and independent corroboration."
      }
    ],
    "note": "Expertise can itself be narrow or biased; reliable specialist reporting exists. The aphorism provides neither an error rate nor evidence that all unfamiliar claims are false."
  },
  "kohlbergs-stages-of-moral-development": {
    "kind": "conceptual",
    "title": "Consequences → Principles",
    "description": "Why might two people choose the same action for different moral reasons?",
    "cards": [
      {
        "title": "Consequences",
        "body": "Reasoning may emphasize direct costs, benefits and rules."
      },
      {
        "title": "Social expectations",
        "body": "Justifications can appeal to duties and community conventions."
      },
      {
        "title": "Principles",
        "body": "Some arguments evaluate conventions against rights or broader principles."
      }
    ],
    "note": "Stage universality, cultural applicability and the emphasis on justice reasoning are contested. Reasoning about a hypothetical dilemma does not guarantee corresponding behavior."
  },
  "learned-helplessness": {
    "kind": "conceptual",
    "title": "Uncontrollable outcomes → Reliable feedback",
    "description": "What evidence demonstrates that a changed environment now offers meaningful control?",
    "cards": [
      {
        "title": "Uncontrollable outcomes",
        "body": "Previous efforts do not reliably affect the result."
      },
      {
        "title": "Changed context",
        "body": "An effective opportunity may exist but remain unrecognized."
      },
      {
        "title": "Reliable feedback",
        "body": "Actual contingencies can provide evidence of changed possibilities."
      }
    ],
    "note": "Animal findings and laboratory tasks do not directly explain every human experience of adversity. The term is not a diagnosis and should not be used to blame people for constraints."
  },
  "maslows-hierarchy-of-needs": {
    "kind": "conceptual",
    "title": "Material and safety needs → Meaning and growth",
    "description": "Why might someone pursue creative goals while other needs remain unmet?",
    "cards": [
      {
        "title": "Material and safety needs",
        "body": "Resources and predictable conditions can support participation."
      },
      {
        "title": "Belonging and esteem",
        "body": "Relationships and recognition can motivate alongside other needs."
      },
      {
        "title": "Meaning and growth",
        "body": "Purpose and creativity may coexist with unmet needs."
      }
    ],
    "note": "A universal fixed sequence has weak empirical support and varies across cultures. The framework is not a checklist for diagnosing motivation or judging priorities."
  },
  "naive-realism": {
    "kind": "conceptual",
    "title": "Common observation → Joint inquiry",
    "description": "Which parts of a disagreement can be tested independently of anyone's viewpoint?",
    "cards": [
      {
        "title": "Common observation",
        "body": "People receive overlapping but not necessarily identical information."
      },
      {
        "title": "Different interpretations",
        "body": "Prior knowledge and goals organize the information differently."
      },
      {
        "title": "Joint inquiry",
        "body": "Compare evidence and assumptions without presuming equal accuracy."
      }
    ],
    "note": "Disagreement can reflect genuinely unequal evidence quality or harmful conduct. The concept is not a reason to treat every position as equally supported."
  },
  "operant-conditioning": {
    "kind": "conceptual",
    "title": "Action → Later behavior",
    "description": "How would you distinguish reinforcement from a consequence that did not alter behavior?",
    "cards": [
      {
        "title": "Action",
        "body": "A behavior occurs in a particular context."
      },
      {
        "title": "Consequence",
        "body": "An outcome follows contingent on that action."
      },
      {
        "title": "Later behavior",
        "body": "Observe whether the response becomes more or less frequent."
      }
    ],
    "note": "Behavior depends on context, motivation and competing consequences. Lab schedules do not automatically generalize to complex human goals; avoid coercive practices."
  },
  "peltzman-effect": {
    "kind": "conceptual",
    "title": "Protection introduced → Net outcome measured",
    "description": "What information is needed to distinguish changed exposure from changed risk per exposure?",
    "cards": [
      {
        "title": "Protection introduced",
        "body": "A measure changes the underlying risk for a given situation."
      },
      {
        "title": "Behavior considered",
        "body": "Perception, exposure and reporting may also change."
      },
      {
        "title": "Net outcome measured",
        "body": "Evaluate actual outcomes rather than assume compensation cancels protection."
      }
    ],
    "note": "Evidence varies substantially across protections and contexts; complete offset is not a general result. Confounding and exposure changes can distort comparisons; never use the hypothesis to skip protection."
  },
  "piagets-stages-of-cognitive-development": {
    "kind": "conceptual",
    "title": "Action and representation → Abstract possibilities",
    "description": "How could simplifying task language reveal competence the original task concealed?",
    "cards": [
      {
        "title": "Action and representation",
        "body": "Children learn through action and increasingly represent absent objects."
      },
      {
        "title": "Concrete relationships",
        "body": "Reasoning about familiar quantities and transformations develops."
      },
      {
        "title": "Abstract possibilities",
        "body": "Some tasks increasingly support reasoning about hypothetical relationships."
      }
    ],
    "note": "Age ranges are approximate and performance varies across tasks and cultural settings. The stages are not clinical benchmarks or a justification for withholding learning opportunities."
  },
  "pygmalion-effect": {
    "kind": "conceptual",
    "title": "Initial expectation → Observed outcome",
    "description": "How could an experiment separate expectations from actual prior performance?",
    "cards": [
      {
        "title": "Initial expectation",
        "body": "A person forms a view about another's likely performance."
      },
      {
        "title": "Differential interaction",
        "body": "Opportunity and feedback may change according to that expectation."
      },
      {
        "title": "Observed outcome",
        "body": "Compare later performance while accounting for prior ability."
      }
    ],
    "note": "Effects depend on context and method, and expectations may also reflect actual prior performance. Positive expectations cannot overcome every structural barrier and can become unhelpful pressure."
  },
  "self-determination-theory": {
    "kind": "conceptual",
    "title": "Autonomy → Relatedness",
    "description": "How can a task be structured yet still feel autonomous to its participant?",
    "cards": [
      {
        "title": "Autonomy",
        "body": "Understand and endorse meaningful choices and constraints."
      },
      {
        "title": "Competence",
        "body": "Build capability through attainable challenges and useful feedback."
      },
      {
        "title": "Relatedness",
        "body": "Experience respect, connection and mutual support."
      }
    ],
    "note": "Needs and their expression vary across contexts; autonomy is not unrestricted choice. Associations with well-being and outcomes do not prove every proposed causal pathway."
  },
  "social-facilitation": {
    "kind": "conceptual",
    "title": "Audience or co-action → Variable result",
    "description": "How would you distinguish the effect of mere presence from being evaluated?",
    "cards": [
      {
        "title": "Audience or co-action",
        "body": "Other people are present during individual performance."
      },
      {
        "title": "Task familiarity",
        "body": "Well-practiced and novel tasks demand different responses."
      },
      {
        "title": "Variable result",
        "body": "Compare changes rather than assume the audience helps or harms."
      }
    ],
    "note": "Audience effects are not universal, and performance can improve or decline for many reasons. Social facilitation differs from social loafing, which concerns effort in collective tasks."
  },
  "social-proof": {
    "kind": "conceptual",
    "title": "Uncertain choice → Independent check",
    "description": "When might many apparently agreeing people be relying on the same initial source?",
    "cards": [
      {
        "title": "Uncertain choice",
        "body": "Direct information about alternatives is incomplete."
      },
      {
        "title": "Observed behavior",
        "body": "Other people's choices become one available signal."
      },
      {
        "title": "Independent check",
        "body": "Assess sample quality and the underlying reasons for popularity."
      }
    ],
    "note": "Popularity does not establish accuracy, safety or suitability. Ratings, samples and observed behavior may not be independent or representative."
  },
  "status-quo-bias": {
    "kind": "conceptual",
    "title": "Existing option → Symmetric evaluation",
    "description": "How would preferences change if neither option were described as the current one?",
    "cards": [
      {
        "title": "Existing option",
        "body": "The familiar arrangement serves as a reference and requires little action."
      },
      {
        "title": "Alternative considered",
        "body": "Switching introduces possible costs, benefits and ambiguity."
      },
      {
        "title": "Symmetric evaluation",
        "body": "Compare options using the same evidence and realistic transition costs."
      }
    ],
    "note": "Remaining with an option may be rational when switching costs or uncertainty are substantial. Default effects and status-quo effects overlap but are not identical."
  },
  "the-actor-observer-bias": {
    "kind": "conceptual",
    "title": "Actor's information → Shared context",
    "description": "What relevant information is available to the actor but not the observer?",
    "cards": [
      {
        "title": "Actor's information",
        "body": "Intentions and situational constraints may be known directly."
      },
      {
        "title": "Observer's information",
        "body": "Visible behavior may dominate the available evidence."
      },
      {
        "title": "Shared context",
        "body": "Compare both explanations once missing information is available."
      }
    ],
    "note": "Meta-analytic evidence does not support a simple overall actor-observer rule. People sometimes explain their own failures dispositionally and others' behavior situationally."
  },
  "the-affect-heuristic": {
    "kind": "conceptual",
    "title": "Initial feeling → Evidence check",
    "description": "How could two options with similar evidence evoke different affective judgments?",
    "cards": [
      {
        "title": "Initial feeling",
        "body": "A rapid evaluative reaction becomes readily available."
      },
      {
        "title": "Related judgments",
        "body": "Separate attributes may be interpreted consistently with that reaction."
      },
      {
        "title": "Evidence check",
        "body": "Examine each attribute and uncertainty on its own merits."
      }
    ],
    "note": "Affective reactions can contain valid experiential information. The effect varies with knowledge, context and measurement; feelings are not inherently irrational."
  },
  "the-afterimage": {
    "kind": "conceptual",
    "title": "Stimulus present → Recovery",
    "description": "Why may an afterimage differ in color from the stimulus that preceded it?",
    "cards": [
      {
        "title": "Stimulus present",
        "body": "Visual responses adapt to a particular pattern over time."
      },
      {
        "title": "Stimulus removed",
        "body": "A changed response balance can remain briefly."
      },
      {
        "title": "Recovery",
        "body": "The residual perception typically fades as responses readjust."
      }
    ],
    "note": "Afterimages are variable and not explained by a single simple fatigue mechanism. This entry is explanatory, not an instruction to stare at lights or a vision-health test."
  },
  "the-anchoring-effect": {
    "kind": "conceptual",
    "title": "Initial number → Independent estimate",
    "description": "What would a fair estimate look like if the first number had never been shown?",
    "cards": [
      {
        "title": "Initial number",
        "body": "A starting value enters the estimation context."
      },
      {
        "title": "Judgment shifts",
        "body": "Related possibilities may receive disproportionate attention."
      },
      {
        "title": "Independent estimate",
        "body": "Use evidence and comparable cases without relying on the anchor."
      }
    ],
    "note": "Anchors can contain informative evidence, so influence is not inherently bias. Mechanisms and sizes vary; expertise can help but does not guarantee immunity."
  },
  "the-asch-conformity-experiments": {
    "kind": "conceptual",
    "title": "Individual observation → Public versus private",
    "description": "How could private and public answers help distinguish different forms of conformity?",
    "cards": [
      {
        "title": "Individual observation",
        "body": "A participant makes a perceptual judgment."
      },
      {
        "title": "Group response",
        "body": "A unanimous alternative may create social pressure or uncertainty."
      },
      {
        "title": "Public versus private",
        "body": "Compare expressed agreement with confidential judgments."
      }
    ],
    "note": "The historical samples and procedure limit broad generalization. Agreement may reflect normative pressure, uncertainty or genuine consensus rather than one motive."
  },
  "the-backfire-effect": {
    "kind": "conceptual",
    "title": "False belief measured → Measure change",
    "description": "How would you distinguish backfire from a correction that improved belief only slightly?",
    "cards": [
      {
        "title": "False belief measured",
        "body": "Establish baseline endorsement before presenting a factual correction."
      },
      {
        "title": "Correction given",
        "body": "Provide credible replacement information and relevant context."
      },
      {
        "title": "Measure change",
        "body": "Belief may decrease, remain stable or occasionally increase."
      }
    ],
    "note": "Backfire is not the same as continued influence of misinformation or incomplete attitude change. Generalizing rare effects can discourage beneficial corrections; empirical estimates vary."
  },
  "the-ben-franklin-effect": {
    "kind": "conceptual",
    "title": "Initial attitude → Possible revision",
    "description": "How could prior liking be measured before studying attitude change after a voluntary favor?",
    "cards": [
      {
        "title": "Initial attitude",
        "body": "The person's earlier evaluation may be positive, neutral or negative."
      },
      {
        "title": "Voluntary interaction",
        "body": "Helping provides a new experience or behavioral observation."
      },
      {
        "title": "Possible revision",
        "body": "Attitudes may change for several reasons or remain stable."
      }
    ],
    "note": "A favor may instead create resentment, burden or no attitude change. Selection and prior liking complicate causal interpretations; no obligation to help follows."
  },
  "the-benham-top": {
    "kind": "conceptual",
    "title": "Achromatic pattern → Subjective color",
    "description": "Why is the presence of perceived color not proof of physically colored ink?",
    "cards": [
      {
        "title": "Achromatic pattern",
        "body": "The physical disk is printed using light and dark elements."
      },
      {
        "title": "Temporal processing",
        "body": "Motion changes the timing of luminance reaching visual pathways."
      },
      {
        "title": "Subjective color",
        "body": "A chromatic percept may occur without chromatic printed sections."
      }
    ],
    "note": "Explanations are more complex than simple cone response delays. Flashing and spinning stimuli can cause discomfort; this page deliberately does not animate or require viewing them."
  },
  "the-big-five-personality-traits": {
    "kind": "conceptual",
    "title": "Five dimensions → Interpret cautiously",
    "description": "Why can two people with similar extraversion scores behave differently in particular contexts?",
    "cards": [
      {
        "title": "Five dimensions",
        "body": "Each broad dimension describes a continuum of related tendencies."
      },
      {
        "title": "Facets and situations",
        "body": "Narrower characteristics and context add important information."
      },
      {
        "title": "Interpret cautiously",
        "body": "Scores are estimates from specific measures, not fixed identities."
      }
    ],
    "note": "Measurement and factor structures vary across instruments, languages and populations. Traits are not diagnoses or sufficient grounds for predicting any individual's behavior."
  },
  "the-bobo-doll-experiment": {
    "kind": "conceptual",
    "title": "Observed model → Later setting",
    "description": "What would distinguish short-term copying from enduring learning in a different setting?",
    "cards": [
      {
        "title": "Observed model",
        "body": "A learner sees behavior in a particular context."
      },
      {
        "title": "Representation",
        "body": "The behavior may be remembered as a possible response."
      },
      {
        "title": "Later setting",
        "body": "Reproduction depends on motivation, opportunities and context."
      }
    ],
    "note": "Short-term laboratory imitation differs from long-term real-world behavior. Historical study methods and ethical expectations differ from contemporary standards."
  },
  "the-bystander-effect": {
    "kind": "conceptual",
    "title": "Notice and interpret → Response",
    "description": "How can the same group size support or inhibit helping depending on the situation?",
    "cards": [
      {
        "title": "Notice and interpret",
        "body": "An observer must recognize that assistance may be needed."
      },
      {
        "title": "Responsibility and ability",
        "body": "Social context influences perceived responsibility and available help."
      },
      {
        "title": "Response",
        "body": "Groups may inhibit, encourage or coordinate assistance."
      }
    ],
    "note": "Group size alone does not determine helping; situational danger and relationships matter. Laboratory paradigms do not establish that real-life crowds are invariably passive."
  },
  "the-clever-hans-effect": {
    "kind": "conceptual",
    "title": "Known answer → Blinded comparison",
    "description": "What should happen if the examiner does not know the correct answer?",
    "cards": [
      {
        "title": "Known answer",
        "body": "The examiner has information about the desired response."
      },
      {
        "title": "Unintended signal",
        "body": "Subtle behavior may communicate information to the participant."
      },
      {
        "title": "Blinded comparison",
        "body": "Vary examiner knowledge to test the alternative cue explanation."
      }
    ],
    "note": "Cue sensitivity is itself a legitimate ability and not evidence of intentional deception. Blinding reduces some cues but does not eliminate all alternative explanations."
  },
  "the-cocktail-party-effect": {
    "kind": "conceptual",
    "title": "Multiple streams → Salient interruption",
    "description": "How do spatial separation and voice similarity affect stream segregation?",
    "cards": [
      {
        "title": "Multiple streams",
        "body": "Several sound sources arrive concurrently."
      },
      {
        "title": "Selective attention",
        "body": "Cues and goals help prioritize a candidate stream."
      },
      {
        "title": "Salient interruption",
        "body": "Some competing signals may capture attention."
      }
    ],
    "note": "Attention and intelligibility decline when streams overlap strongly or conditions are poor. Noticing a personally relevant sound is variable and does not imply full comprehension of unattended speech."
  },
  "the-curse-of-knowledge": {
    "kind": "conceptual",
    "title": "Expert schema → Feedback loop",
    "description": "Which assumptions become invisible to an experienced practitioner?",
    "cards": [
      {
        "title": "Expert schema",
        "body": "Familiar concepts and steps are grouped into a compact representation."
      },
      {
        "title": "Missing prerequisites",
        "body": "A new learner cannot infer details that were never stated."
      },
      {
        "title": "Feedback loop",
        "body": "Observe learner questions and revise the explanation accordingly."
      }
    ],
    "note": "Expertise can also improve teaching when experts use learner feedback and pedagogical strategies. Not every communication failure reflects knowledge asymmetry; language and access matter."
  },
  "the-door-in-the-face-technique": {
    "kind": "conceptual",
    "title": "Initial request → Independent consent",
    "description": "What would make a second request independently acceptable apart from its contrast with the first?",
    "cards": [
      {
        "title": "Initial request",
        "body": "A first proposal establishes a comparison context."
      },
      {
        "title": "Subsequent request",
        "body": "The next proposal may seem different relative to that context."
      },
      {
        "title": "Independent consent",
        "body": "Each request should be evaluated without obligation or pressure."
      }
    ],
    "note": "Effects depend on request and context and may reflect several mechanisms. A smaller request is not automatically fair or acceptable merely because a larger one was declined."
  },
  "the-einstellung-effect": {
    "kind": "conceptual",
    "title": "Learned solution → Reframe",
    "description": "Which features of the new problem make the habitual method unnecessary?",
    "cards": [
      {
        "title": "Learned solution",
        "body": "Repeated successes establish a preferred search strategy."
      },
      {
        "title": "New problem",
        "body": "The same strategy is activated despite changed constraints."
      },
      {
        "title": "Reframe",
        "body": "Consider alternative methods and compare actual costs."
      }
    ],
    "note": "A familiar strategy is often efficient and not inherently a bias. Novel alternatives may be costly, unreliable or require knowledge the solver lacks."
  },
  "the-elaboration-likelihood-model": {
    "kind": "conceptual",
    "title": "Message received → Evaluation",
    "description": "When could source expertise be an argument-relevant consideration rather than a peripheral cue?",
    "cards": [
      {
        "title": "Message received",
        "body": "The information appears within a particular motivational context."
      },
      {
        "title": "Degree of elaboration",
        "body": "Resources and goals affect how closely arguments are considered."
      },
      {
        "title": "Evaluation",
        "body": "Evidence and contextual cues can contribute in different ways."
      }
    ],
    "note": "Cues can serve as substantive evidence in some contexts and incidental signals in others. Processing depth and attitude persistence are not directly observable from presentation alone."
  },
  "the-endowment-effect": {
    "kind": "conceptual",
    "title": "Ownership reference → Comparable assessment",
    "description": "What procedures would make buyer and seller valuations meaningfully comparable?",
    "cards": [
      {
        "title": "Ownership reference",
        "body": "An item is already part of someone's current situation."
      },
      {
        "title": "Acquisition versus relinquishment",
        "body": "The two decisions may be valued differently."
      },
      {
        "title": "Comparable assessment",
        "body": "Account for market context, personal relevance and transaction costs."
      }
    ],
    "note": "Willingness-to-pay and willingness-to-accept differences can reflect wealth effects, transaction costs or misunderstanding. Results vary with experience, incentives and procedures; ownership does not always raise value."
  },
  "the-flow-state": {
    "kind": "conceptual",
    "title": "Challenge and skills → Reported experience",
    "description": "How could a researcher distinguish reported absorption from task performance?",
    "cards": [
      {
        "title": "Challenge and skills",
        "body": "Task demands are considered relative to current capability."
      },
      {
        "title": "Clear feedback",
        "body": "Progress becomes evident as attention stays engaged."
      },
      {
        "title": "Reported experience",
        "body": "Absorption may arise, but performance should be measured separately."
      }
    ],
    "note": "Flow is measured largely through self-report and does not necessarily mean high objective performance. People can experience engagement under many challenge levels; unsuitable demands need not be tolerated to seek flow."
  },
  "the-flynn-effect": {
    "kind": "conceptual",
    "title": "Older cohort → Renorm and interpret",
    "description": "Why is a change in raw test performance different from a change in age-normed scores?",
    "cards": [
      {
        "title": "Older cohort",
        "body": "A test has an original reference population and scoring norm."
      },
      {
        "title": "Later cohort",
        "body": "Raw performance may differ on the same or comparable items."
      },
      {
        "title": "Renorm and interpret",
        "body": "Evaluate measurement comparability and changing environmental factors."
      }
    ],
    "note": "Some populations exhibit plateaus or reversals; there is no universal rate of increase. Score changes do not identify their causes or establish changes in every aspect of cognition."
  },
  "the-foot-in-the-door-technique": {
    "kind": "conceptual",
    "title": "First agreement → Separate decision",
    "description": "Would the later request still be acceptable if the earlier agreement had never occurred?",
    "cards": [
      {
        "title": "First agreement",
        "body": "A person voluntarily accepts a bounded request."
      },
      {
        "title": "New request",
        "body": "A distinct proposal may evoke feelings of continuity."
      },
      {
        "title": "Separate decision",
        "body": "Consent remains specific and can be withheld at every step."
      }
    ],
    "note": "Effects vary with request similarity, context, incentives and whether consent felt voluntary. An initial agreement does not imply consent to future actions or a duty of consistency."
  },
  "the-forer-effect": {
    "kind": "conceptual",
    "title": "Generic statement → Discriminating test",
    "description": "Would the same description seem accurate if given to a randomly selected person?",
    "cards": [
      {
        "title": "Generic statement",
        "body": "A broad claim permits many plausible interpretations."
      },
      {
        "title": "Personal examples",
        "body": "A reader supplies experiences that seem to confirm the claim."
      },
      {
        "title": "Discriminating test",
        "body": "Compare accuracy against alternative descriptions and independent criteria."
      }
    ],
    "note": "Shared characteristics can genuinely apply to many people without making a test valid. Not everyone accepts vague feedback, and some standardized assessments have stronger evidence."
  },
  "the-fundamental-attribution-error": {
    "kind": "conceptual",
    "title": "Observed action → Balanced inference",
    "description": "What additional observations would support a stable trait rather than a situational explanation?",
    "cards": [
      {
        "title": "Observed action",
        "body": "An outcome is immediately visible to the observer."
      },
      {
        "title": "Hidden context",
        "body": "Constraints and competing demands may be less apparent."
      },
      {
        "title": "Balanced inference",
        "body": "Compare behavior across relevant situations and inspect constraints."
      }
    ],
    "note": "Trait inferences may be justified when repeated evidence across situations supports them. Cultural and task differences complicate any claim of a universal attribution error."
  },
  "the-garcia-effect": {
    "kind": "conceptual",
    "title": "Sensory cue → Learned association",
    "description": "Why might an association be learned even when the cue did not cause the later event?",
    "cards": [
      {
        "title": "Sensory cue",
        "body": "A flavor or related sensory feature is encountered."
      },
      {
        "title": "Later outcome",
        "body": "A meaningful outcome follows after a variable interval."
      },
      {
        "title": "Learned association",
        "body": "The cue may acquire significance without demonstrating causation."
      }
    ],
    "note": "An acquired aversion does not prove that the associated food caused illness. Animal findings do not establish a uniform response in humans; no exposure or aversion experiment is needed."
  },
  "the-google-effect": {
    "kind": "conceptual",
    "title": "Accessible information → Retrieval and verification",
    "description": "What difference would loss of access make to performance on a content-dependent task?",
    "cards": [
      {
        "title": "Accessible information",
        "body": "An external resource stores details for later retrieval."
      },
      {
        "title": "Encoding choices",
        "body": "Content, location or both may be remembered."
      },
      {
        "title": "Retrieval and verification",
        "body": "External access supports performance when sources remain reliable."
      }
    ],
    "note": "Replication and task generalizability vary; technology use is not uniformly harmful to memory. Reliable access and correct source evaluation remain necessary when relying on external storage."
  },
  "the-harlow-experiments": {
    "kind": "conceptual",
    "title": "Historical theory → Ethical reassessment",
    "description": "Why would a feeding-only theory fail to explain preferences for comforting contact?",
    "cards": [
      {
        "title": "Historical theory",
        "body": "Feeding was proposed as a central source of attachment."
      },
      {
        "title": "Alternative evidence",
        "body": "Contact and social context mattered in the historical observations."
      },
      {
        "title": "Ethical reassessment",
        "body": "Contemporary inquiry requires humane and appropriate research methods."
      }
    ],
    "note": "Severe deprivation paradigms have major ethical and external-validity limitations. Nonhuman findings cannot specify human caregiving requirements or establish individual developmental outcomes."
  },
  "the-horn-effect": {
    "kind": "conceptual",
    "title": "Negative cue → Separate criteria",
    "description": "Which evaluation criteria actually depend on the negative feature you observed?",
    "cards": [
      {
        "title": "Negative cue",
        "body": "One unfavorable experience attracts attention."
      },
      {
        "title": "Spillover",
        "body": "Other attributes receive poorer ratings without fresh evidence."
      },
      {
        "title": "Separate criteria",
        "body": "Assess each attribute against relevant observations."
      }
    ],
    "note": "A negative attribute can legitimately be relevant to some other judgments. The term is descriptive rather than a single standardized mechanism with a fixed effect size."
  },
  "the-illusion-of-transparency": {
    "kind": "conceptual",
    "title": "Internal experience → Compare judgments",
    "description": "How could predicted observer judgments be compared with independently reported judgments?",
    "cards": [
      {
        "title": "Internal experience",
        "body": "Feelings and intentions are directly accessible to the person."
      },
      {
        "title": "External cues",
        "body": "Observers receive only visible and audible information in context."
      },
      {
        "title": "Compare judgments",
        "body": "Reported impressions may differ from predicted impressions."
      }
    ],
    "note": "Some emotions or intentions are genuinely visible; accuracy depends on context and familiarity. This effect does not establish what particular people think or feel."
  },
  "the-illusory-truth-effect": {
    "kind": "conceptual",
    "title": "Repeated exposure → Source check",
    "description": "Would multiple appearances count as separate evidence if they all came from the same source?",
    "cards": [
      {
        "title": "Repeated exposure",
        "body": "The same claim becomes familiar across encounters."
      },
      {
        "title": "Fluency",
        "body": "Recognition may be misinterpreted as credibility."
      },
      {
        "title": "Source check",
        "body": "Assess independent evidence rather than repetition count."
      }
    ],
    "note": "Repetition is not the same as independent corroboration; knowledge and warnings affect responses. Familiarity does not guarantee endorsement and unfamiliar claims can be accurate."
  },
  "the-impostor-phenomenon": {
    "kind": "conceptual",
    "title": "Demonstrated work → Fair assessment",
    "description": "What evidence would distinguish accurate appraisal of skill from systematic discounting of achievement?",
    "cards": [
      {
        "title": "Demonstrated work",
        "body": "Observable performance meets stated criteria."
      },
      {
        "title": "Interpretation",
        "body": "Success may be attributed to luck while errors receive greater weight."
      },
      {
        "title": "Fair assessment",
        "body": "Review evidence and environmental barriers using consistent criteria."
      }
    ],
    "note": "Self-report measures vary and the term does not establish a clinical condition. Structural bias and real skill gaps should not be dismissed as simply individual perception."
  },
  "the-just-world-hypothesis": {
    "kind": "conceptual",
    "title": "Unexpected outcome → Contextual inquiry",
    "description": "Which factors outside an individual's control contributed to the observed outcome?",
    "cards": [
      {
        "title": "Unexpected outcome",
        "body": "An apparent injustice challenges expectations of fairness."
      },
      {
        "title": "Possible attribution",
        "body": "The observer may seek a personal explanation despite limited evidence."
      },
      {
        "title": "Contextual inquiry",
        "body": "Examine documented causes and opportunities for fair response."
      }
    ],
    "note": "Beliefs about justice vary and may motivate efforts to correct actual injustice. A harmful outcome is not evidence that the affected person deserved it."
  },
  "the-kubler-ross-model": {
    "kind": "conceptual",
    "title": "Varied responses → Individual context",
    "description": "Why would a non-linear depiction be more faithful than an obligatory five-step staircase?",
    "cards": [
      {
        "title": "Varied responses",
        "body": "Denial, anger, bargaining, sadness and acceptance were historical themes."
      },
      {
        "title": "No fixed order",
        "body": "Different reactions can coexist, recur or be absent."
      },
      {
        "title": "Individual context",
        "body": "Respect each person's experience without imposing a timetable."
      }
    ],
    "note": "The model is not a timeline, treatment plan or diagnostic checklist. Ordinary variation in grief should not be pathologized when it does not match the model."
  },
  "the-law-of-the-instrument": {
    "kind": "conceptual",
    "title": "Familiar capability → Alternative comparison",
    "description": "What would the problem look like if the familiar tool were unavailable?",
    "cards": [
      {
        "title": "Familiar capability",
        "body": "A tool or method has solved similar problems before."
      },
      {
        "title": "Narrow representation",
        "body": "The problem becomes framed in terms of that method."
      },
      {
        "title": "Alternative comparison",
        "body": "Return to the underlying need and evaluate feasible options."
      }
    ],
    "note": "Familiar tools are often appropriate because of genuine expertise and maintenance advantages. The heuristic does not imply that unfamiliar methods are superior or worth adopting without evidence."
  },
  "the-little-albert-experiment": {
    "kind": "conceptual",
    "title": "Historical hypothesis → Ethical reassessment",
    "description": "What evidence beyond one uncontrolled case would support a general claim about learned fear?",
    "cards": [
      {
        "title": "Historical hypothesis",
        "body": "Emotional responses might be learned through association."
      },
      {
        "title": "Limited evidence",
        "body": "The case design and documentation restrict conclusions."
      },
      {
        "title": "Ethical reassessment",
        "body": "Modern research requires consent, safeguards and nonharmful methods."
      }
    ],
    "note": "A single historical case with questionable measurement cannot establish universality or long-term effects. Its methods are ethically unacceptable by contemporary standards."
  },
  "the-marshmallow-test": {
    "kind": "conceptual",
    "title": "Task behavior → Later association",
    "description": "Which variables could influence both waiting behavior and later educational outcomes?",
    "cards": [
      {
        "title": "Task behavior",
        "body": "A child makes a choice under particular instructions and circumstances."
      },
      {
        "title": "Shared influences",
        "body": "Background, trust and prior skills may influence both measures."
      },
      {
        "title": "Later association",
        "body": "Analyze uncertainty and confounding before inferring causation."
      }
    ],
    "note": "Correlations do not show that increasing waiting causes later achievement. A single trial is not a measure of a child's character, worth or future prospects."
  },
  "the-mccollough-effect": {
    "kind": "conceptual",
    "title": "Joint features → Later percept",
    "description": "Why would an orientation-specific result challenge a uniform color-adaptation explanation?",
    "cards": [
      {
        "title": "Joint features",
        "body": "Color and orientation are represented together in the historical paradigm."
      },
      {
        "title": "Feature-contingent adaptation",
        "body": "Changes can depend on the particular combination."
      },
      {
        "title": "Later percept",
        "body": "Different achromatic orientations may produce different reported colors."
      }
    ],
    "note": "Persistence and magnitude vary by exposure, testing method and observer. This entry uses static conceptual explanations only, not a prolonged viewing or induction procedure."
  },
  "the-mcgurk-effect": {
    "kind": "conceptual",
    "title": "Auditory cue → Integrated percept",
    "description": "How might temporal misalignment change the interpretation of auditory and visual cues?",
    "cards": [
      {
        "title": "Auditory cue",
        "body": "The sound provides evidence for a speech category."
      },
      {
        "title": "Visual cue",
        "body": "Visible articulation provides additional or conflicting evidence."
      },
      {
        "title": "Integrated percept",
        "body": "The listener may report one input or a combined interpretation."
      }
    ],
    "note": "Not all listeners experience fusion or report the same percept. The laboratory illusion does not capture all audiovisual speech understanding; no audio stimulus or hearing test is supplied."
  },
  "the-mere-exposure-effect": {
    "kind": "conceptual",
    "title": "Unfamiliar stimulus → Possible preference",
    "description": "How would you distinguish familiarity-related liking from genuine improvement in usefulness?",
    "cards": [
      {
        "title": "Unfamiliar stimulus",
        "body": "Initial evaluation occurs with limited prior exposure."
      },
      {
        "title": "Repeated encounters",
        "body": "Recognition and processing ease may increase."
      },
      {
        "title": "Possible preference",
        "body": "Liking may change, remain stable or decrease."
      }
    ],
    "note": "Unpleasant stimuli need not become liked through repetition. The relationship with repeated exposure can be nonlinear and depends on prior evaluation and attention."
  },
  "the-milgram-experiment": {
    "kind": "conceptual",
    "title": "Authority context → Ethical interpretation",
    "description": "How could perceived legitimacy and participants' interpretation of a study affect conclusions about obedience?",
    "cards": [
      {
        "title": "Authority context",
        "body": "Institutional roles and expectations may shape perceived obligations."
      },
      {
        "title": "Conflict and response",
        "body": "People may comply, question or refuse in different circumstances."
      },
      {
        "title": "Ethical interpretation",
        "body": "Study design, participant beliefs and contemporary safeguards matter."
      }
    ],
    "note": "The experiments involved serious ethical concerns and debated credibility and demand characteristics. They do not establish that people inevitably obey authority or explain specific real-world atrocities."
  },
  "the-misinformation-effect": {
    "kind": "conceptual",
    "title": "Original event → Reconstruction",
    "description": "How could source-monitoring questions distinguish direct observation from later information?",
    "cards": [
      {
        "title": "Original event",
        "body": "Some features are encoded during the experience."
      },
      {
        "title": "Later information",
        "body": "Descriptions or questions introduce possibly conflicting details."
      },
      {
        "title": "Reconstruction",
        "body": "A later report may mix sources; corroborate with independent records."
      }
    ],
    "note": "Memory-change mechanisms vary and incorrect reports may reflect response strategies as well as altered recollection. Suggestions do not inevitably create false memories; independent records remain important."
  },
  "the-motion-aftereffect": {
    "kind": "conceptual",
    "title": "Motion context → Stationary test",
    "description": "How can the same stationary scene support different perceptions after different viewing histories?",
    "cards": [
      {
        "title": "Motion context",
        "body": "A previous moving pattern engages direction-sensitive responses."
      },
      {
        "title": "Changed balance",
        "body": "Adaptation alters the relative response to directions."
      },
      {
        "title": "Stationary test",
        "body": "Apparent movement can differ from physical movement."
      }
    ],
    "note": "Effects depend on test patterns, adaptation conditions and observer variation. This page avoids moving induction patterns and prolonged viewing tasks."
  },
  "the-negativity-bias": {
    "kind": "conceptual",
    "title": "Negative cue → Complete evidence",
    "description": "Are positive and negative observations equally common, important and informative in this context?",
    "cards": [
      {
        "title": "Negative cue",
        "body": "An unfavorable observation may attract attention."
      },
      {
        "title": "Evaluation",
        "body": "Its meaning depends on severity, diagnosticity and prior expectations."
      },
      {
        "title": "Complete evidence",
        "body": "Compare positive and negative information with appropriate context."
      }
    ],
    "note": "Negative information may legitimately be more consequential or diagnostic in some decisions. Effects vary by age, task and type of stimulus; no fixed positive-to-negative ratio follows."
  },
  "the-nocebo-effect": {
    "kind": "conceptual",
    "title": "Information and context → Careful assessment",
    "description": "Why must adverse event reports be evaluated independently of an expectation-related hypothesis?",
    "cards": [
      {
        "title": "Information and context",
        "body": "Prior experience and expectations contribute to interpretation."
      },
      {
        "title": "Experienced outcome",
        "body": "Multiple expectation-related and non-expectation causes may coexist."
      },
      {
        "title": "Careful assessment",
        "body": "Do not conclude a cause from expectation or symptom reports alone."
      }
    ],
    "note": "Nocebo responses are heterogeneous and do not rule out medical or environmental causes. The concept is not a diagnosis or a reason to dismiss symptoms or withhold risk information."
  },
  "the-opponent-process-theory": {
    "kind": "conceptual",
    "title": "Initial response → Separate theories",
    "description": "Why does evidence for color opponency not automatically support a theory of motivation?",
    "cards": [
      {
        "title": "Initial response",
        "body": "A stimulus engages a response system in a specific theoretical domain."
      },
      {
        "title": "Opposing contribution",
        "body": "A contrasting signal or process can shape the combined response."
      },
      {
        "title": "Separate theories",
        "body": "Sensory coding and affective dynamics require different evidence."
      }
    ],
    "note": "The sensory and motivational theories concern different mechanisms and evidence. Affective opponent-process models are simplified and do not predict every emotional sequence."
  },
  "the-optimism-bias": {
    "kind": "conceptual",
    "title": "Personal forecast → Calibration",
    "description": "Which benchmark would establish that a positive prediction is unrealistically optimistic?",
    "cards": [
      {
        "title": "Personal forecast",
        "body": "An estimate reflects goals, expectations and case-specific information."
      },
      {
        "title": "Comparison data",
        "body": "Relevant outcomes in comparable cases provide a reference."
      },
      {
        "title": "Calibration",
        "body": "Compare predictions with realized outcomes over repeated forecasts."
      }
    ],
    "note": "Optimistic estimates can be accurate when an individual has genuinely different evidence or circumstances. Comparative judgments can be distorted by inappropriate reference groups; optimism is not always harmful."
  },
  "the-overjustification-effect": {
    "kind": "conceptual",
    "title": "Initial interest → Later choice",
    "description": "How could a study distinguish freely chosen engagement from performance during an incentive period?",
    "cards": [
      {
        "title": "Initial interest",
        "body": "An activity is pursued for its own value or enjoyment."
      },
      {
        "title": "Changed reward context",
        "body": "External incentives can change perceived reasons for engagement."
      },
      {
        "title": "Later choice",
        "body": "Measure voluntary engagement without assuming a universal decrease."
      }
    ],
    "note": "Effects depend on reward design, task interest, measurement and context. The theory should not justify withholding fair pay or assuming external rewards are intrinsically harmful."
  },
  "the-paradox-of-choice": {
    "kind": "conceptual",
    "title": "Choice set → Variable outcome",
    "description": "When might additional choices help instead of burden a decision maker?",
    "cards": [
      {
        "title": "Choice set",
        "body": "Options differ in count, complexity and relevance."
      },
      {
        "title": "Decision resources",
        "body": "Preferences, knowledge and time affect comparison demands."
      },
      {
        "title": "Variable outcome",
        "body": "Measure satisfaction, completion and quality rather than assume overload."
      }
    ],
    "note": "Evidence for a general main effect of choice-set size is mixed. Reducing choice indiscriminately can remove important alternatives and limit autonomy."
  },
  "the-picture-superiority-effect": {
    "kind": "conceptual",
    "title": "Representation → Retrieval",
    "description": "Would a picture advantage persist if visual distinctiveness and semantic detail were controlled?",
    "cards": [
      {
        "title": "Representation",
        "body": "Words and pictures can convey overlapping but different features."
      },
      {
        "title": "Encoding",
        "body": "Visual and semantic cues may support memory in complementary ways."
      },
      {
        "title": "Retrieval",
        "body": "The usefulness of cues depends on the test and learning goal."
      }
    ],
    "note": "Complex or decorative images can distract or mislead; abstract concepts may require text and explanation. Recognition and recall outcomes differ, and equivalent informational content is difficult to ensure."
  },
  "the-pratfall-effect": {
    "kind": "conceptual",
    "title": "Established impression → Contextual judgment",
    "description": "How could prior competence information change interpretations of an identical minor slip?",
    "cards": [
      {
        "title": "Established impression",
        "body": "An observer forms a view of competence based on prior information."
      },
      {
        "title": "Minor imperfection",
        "body": "A mistake may alter warmth, credibility or neither."
      },
      {
        "title": "Contextual judgment",
        "body": "Consequences and evidence determine whether impressions should change."
      }
    ],
    "note": "Effects depend on existing impressions, culture, severity and context; some mistakes cause real harm. Historical findings do not establish that deliberately making errors increases likability."
  },
  "the-premack-principle": {
    "kind": "conceptual",
    "title": "Baseline preferences → Measured response",
    "description": "What could change the relative probability of two activities between contexts?",
    "cards": [
      {
        "title": "Baseline preferences",
        "body": "Observe which activities occur more often under freely available conditions."
      },
      {
        "title": "Contingency",
        "body": "Access to one activity follows another under agreed conditions."
      },
      {
        "title": "Measured response",
        "body": "Assess whether likelihood changes without presuming a preferred activity is always reinforcing."
      }
    ],
    "note": "Preferences vary over time, and response deprivation can complicate baseline predictions. The principle does not justify restricting basic needs, coercing participation or making access conditional on compliance."
  },
  "the-rashomon-effect": {
    "kind": "conceptual",
    "title": "Shared event → Triangulation",
    "description": "Which facts are common across accounts and which can be independently verified?",
    "cards": [
      {
        "title": "Shared event",
        "body": "People encounter overlapping parts of the same situation."
      },
      {
        "title": "Divergent accounts",
        "body": "Selective observation and reconstruction produce different narratives."
      },
      {
        "title": "Triangulation",
        "body": "Compare corroboration and uncertainty without equating every account."
      }
    ],
    "note": "Some accounts are better supported than others; not all disagreements are irresolvable. The concept is a descriptive analogy rather than a single experimentally defined effect."
  },
  "the-reciprocity-norm": {
    "kind": "conceptual",
    "title": "Assistance → Boundaries",
    "description": "How can people distinguish an appreciated gift from an agreed reciprocal obligation?",
    "cards": [
      {
        "title": "Assistance",
        "body": "One party provides a benefit in a social context."
      },
      {
        "title": "Expectations",
        "body": "The interaction may create an expectation of mutual support."
      },
      {
        "title": "Boundaries",
        "body": "Any further exchange must remain voluntary and contextually appropriate."
      }
    ],
    "note": "Norms differ across settings, and reciprocity is not always equitable or freely chosen. An unsolicited benefit does not establish consent, legal obligation or entitlement to another favor."
  },
  "the-recognition-heuristic": {
    "kind": "conceptual",
    "title": "Recognition difference → Evidence check",
    "description": "When would an unfamiliar option be more likely to have the desired property?",
    "cards": [
      {
        "title": "Recognition difference",
        "body": "Only one of two options is familiar to the observer."
      },
      {
        "title": "Environmental validity",
        "body": "Familiarity may or may not correlate with the target attribute."
      },
      {
        "title": "Evidence check",
        "body": "Examine why the recognizable option was encountered."
      }
    ],
    "note": "Recognition validity depends on the relationship between exposure and the target criterion. Marketing, regional exposure and selection effects can break that relationship."
  },
  "the-robbers-cave-experiment": {
    "kind": "conceptual",
    "title": "Group context → Ethical design",
    "description": "How might conflicting incentives and mutually beneficial goals affect intergroup behavior differently?",
    "cards": [
      {
        "title": "Group context",
        "body": "Participants identify with groups and their own priorities."
      },
      {
        "title": "Competing or shared goals",
        "body": "Incentives may foster conflict or cooperation depending on context."
      },
      {
        "title": "Ethical design",
        "body": "Evaluate constructive collaboration with fair roles and safeguards."
      }
    ],
    "note": "The historical study involved deception and research practices that warrant ethical criticism. Shared goals alone do not eliminate structural inequality, mistrust or serious conflict."
  },
  "the-rosenhan-experiment": {
    "kind": "conceptual",
    "title": "Historical report → Contemporary evaluation",
    "description": "What evidence would be required to test the reliability of a diagnostic process fairly today?",
    "cards": [
      {
        "title": "Historical report",
        "body": "A controversial study proposed that context affected diagnostic interpretation."
      },
      {
        "title": "Documentation questioned",
        "body": "Later investigation raises uncertainty about the original evidence."
      },
      {
        "title": "Contemporary evaluation",
        "body": "Use ethical methods and current criteria to assess reliability independently."
      }
    ],
    "note": "Historical authenticity and reporting have been challenged; findings should not be treated as settled. The historical institutional context differs from contemporary practice and is not a basis for individual medical judgments."
  },
  "the-rubber-hand-illusion": {
    "kind": "conceptual",
    "title": "Sensory inputs → Separate outcomes",
    "description": "Why are ownership reports and position estimates distinct outcomes?",
    "cards": [
      {
        "title": "Sensory inputs",
        "body": "Vision, touch and position information provide different evidence."
      },
      {
        "title": "Possible integration",
        "body": "Coherence can support an inferred common source."
      },
      {
        "title": "Separate outcomes",
        "body": "Ownership, agency and estimated position need separate measurement."
      }
    ],
    "note": "Subjective ownership and other measures such as perceived position may dissociate. The effect varies substantially, and demand characteristics may influence reports; no induction procedure is provided."
  },
  "the-scarcity-principle": {
    "kind": "conceptual",
    "title": "Availability signal → Independent value",
    "description": "What evidence would distinguish high demand from limited supply for unrelated reasons?",
    "cards": [
      {
        "title": "Availability signal",
        "body": "An option appears limited in quantity or time."
      },
      {
        "title": "Interpretation",
        "body": "Possible explanations include demand, production limits or presentation."
      },
      {
        "title": "Independent value",
        "body": "Compare actual needs, alternatives and credible information."
      }
    ],
    "note": "Scarcity may reduce usefulness or willingness to choose when access is unreliable. Artificial urgency and unverifiable claims can mislead; scarcity does not establish merit."
  },
  "the-self-serving-bias": {
    "kind": "conceptual",
    "title": "Successful outcome → Symmetric review",
    "description": "Would your explanation change if an otherwise comparable colleague experienced the same outcome?",
    "cards": [
      {
        "title": "Successful outcome",
        "body": "Personal contribution may be particularly salient in explanation."
      },
      {
        "title": "Unsuccessful outcome",
        "body": "Situational barriers may receive stronger emphasis."
      },
      {
        "title": "Symmetric review",
        "body": "Evaluate both internal and external factors in each case."
      }
    ],
    "note": "Actual causes may differ across successes and failures, making asymmetric explanations appropriate. Cultural norms and self-critical patterns can yield other attribution tendencies."
  },
  "the-semmelweis-reflex": {
    "kind": "conceptual",
    "title": "Established practice → Transparent review",
    "description": "What result would justify revising an established practice without abandoning appropriate scrutiny?",
    "cards": [
      {
        "title": "Established practice",
        "body": "A familiar model guides current explanations and routines."
      },
      {
        "title": "Conflicting evidence",
        "body": "A new claim challenges the existing interpretation."
      },
      {
        "title": "Transparent review",
        "body": "Apply comparable evidence standards and permit revision when warranted."
      }
    ],
    "note": "Historical circumstances are more complicated than a single resistance mechanism. Novel proposals need appropriate evidence; skepticism is not itself proof of bias."
  },
  "the-skinner-box": {
    "kind": "conceptual",
    "title": "Defined response → Recorded pattern",
    "description": "Why is a precise measurement of a response not sufficient to generalize to complex everyday behavior?",
    "cards": [
      {
        "title": "Defined response",
        "body": "A behavior is operationally specified for measurement."
      },
      {
        "title": "Controlled contingency",
        "body": "The experimental relationship between response and outcome is defined."
      },
      {
        "title": "Recorded pattern",
        "body": "Changes in rates can be compared under ethical, context-appropriate research."
      }
    ],
    "note": "Animal laboratory findings do not directly explain all human learning or motivation. This page provides conceptual explanation only, not a construction or animal-experiment protocol."
  },
  "the-sleeper-effect": {
    "kind": "conceptual",
    "title": "Message and cue → Verification",
    "description": "Does delayed attitude change differ from simply forgetting the source of a claim?",
    "cards": [
      {
        "title": "Message and cue",
        "body": "A claim appears alongside information that affects initial credibility."
      },
      {
        "title": "Different memory changes",
        "body": "Recall of content and source may change at different rates."
      },
      {
        "title": "Verification",
        "body": "Retrieve provenance before reassessing the claim."
      }
    ],
    "note": "The effect is conditional and not simply the claim that all low-credibility messages gain influence. Changes in attitudes can reflect many new experiences beyond memory of a source."
  },
  "the-stanford-prison-experiment": {
    "kind": "conceptual",
    "title": "Original claim → Ethical lesson",
    "description": "How do demand characteristics undermine a claim that responses arose without investigator influence?",
    "cards": [
      {
        "title": "Original claim",
        "body": "Role assignment was presented as explaining behavior in the setting."
      },
      {
        "title": "Archival critique",
        "body": "Researcher involvement and limited controls complicate causal conclusions."
      },
      {
        "title": "Ethical lesson",
        "body": "Participant protection and valid, accountable inquiry are essential."
      }
    ],
    "note": "The design, reporting and participant treatment raise substantial validity and ethical concerns. No universal conclusions about human nature or explanations of real-world atrocities follow from it."
  },
  "the-strange-situation": {
    "kind": "conceptual",
    "title": "Exploration → Contextual interpretation",
    "description": "Why is the amount of distress alone insufficient to classify attachment behavior?",
    "cards": [
      {
        "title": "Exploration",
        "body": "Observe how a child engages with an unfamiliar setting in a caregiver context."
      },
      {
        "title": "Reunion behavior",
        "body": "Patterns of comfort and proximity contribute to structured coding."
      },
      {
        "title": "Contextual interpretation",
        "body": "Culture, relationship history and observer reliability matter."
      }
    ],
    "note": "Classification requires trained assessment and should not be replicated as a home test. Culture, relationship history and situational variation limit deterministic interpretation."
  },
  "the-theory-of-mind": {
    "kind": "conceptual",
    "title": "Different information → Prediction with uncertainty",
    "description": "What does each person actually know, and what is merely inferred about their beliefs?",
    "cards": [
      {
        "title": "Different information",
        "body": "People witness or learn different parts of a situation."
      },
      {
        "title": "Distinct perspectives",
        "body": "A belief can reflect available information rather than actual state."
      },
      {
        "title": "Prediction with uncertainty",
        "body": "Reason about likely understanding without claiming direct access to minds."
      }
    ],
    "note": "Task performance depends on language and executive demands as well as mental-state reasoning. The framework is not a test of empathy, a diagnosis or a basis for stereotyping neurotypes."
  },
  "thorndikes-law-of-effect": {
    "kind": "conceptual",
    "title": "Situation and response → Learning observed",
    "description": "How would behavior differ if the same outcome occurred independently of the response?",
    "cards": [
      {
        "title": "Situation and response",
        "body": "An available action occurs in a particular setting."
      },
      {
        "title": "Outcome follows",
        "body": "The response may change the probability or timing of a consequence."
      },
      {
        "title": "Learning observed",
        "body": "Later recurrence in comparable conditions provides evidence of learning."
      }
    ],
    "note": "Not all satisfying events reinforce a preceding response, and timing alone does not establish a causal contingency. Complex cognition, goals and context limit simple generalization from historical animal experiments."
  },
  "troxler-fading": {
    "kind": "conceptual",
    "title": "Stable input → Perception changes",
    "description": "Why would a change in the stimulus or viewing position affect visibility?",
    "cards": [
      {
        "title": "Stable input",
        "body": "A relatively unchanging peripheral feature is physically present."
      },
      {
        "title": "Adaptation and sampling",
        "body": "Visual processing and eye movements affect visibility."
      },
      {
        "title": "Perception changes",
        "body": "Reduced salience does not mean the physical feature vanished."
      }
    ],
    "note": "Findings depend on viewing conditions and individual perception. The page does not require prolonged fixation or provide a visual health test."
  },
  "zeigarnik-effect": {
    "kind": "conceptual",
    "title": "Task underway → Later measurement",
    "description": "How could a study distinguish goal activation from differences in exposure time?",
    "cards": [
      {
        "title": "Task underway",
        "body": "A person has an active objective and relevant task information."
      },
      {
        "title": "Interrupted or completed",
        "body": "The goal status changes, along with possible rehearsal opportunities."
      },
      {
        "title": "Later measurement",
        "body": "Compare recall or resumption separately under controlled conditions."
      }
    ],
    "note": "Interrupted tasks are not always remembered better; replication and experimental details matter. The effect is not a universal explanation of rumination or evidence that leaving tasks unfinished improves work."
  }
};
export const PSYCHOLOGY_VISUALS=Object.fromEntries(Object.entries({...diagrams,...PSYCHOLOGY_MODELS}).map(([slug,model])=>["psychology-"+slug,model]));
