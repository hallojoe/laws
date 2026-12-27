// Individually drafted argument maps, comparisons and formal reasoning models.
import {LOGIC_MODELS} from "./logic-models.mjs";
const diagrams={
  "alders-razor": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "What result would actually distinguish the two views, and would both parties accept that test?",
    "cards": [
      {
        "title": "Disputed claim",
        "body": "Name the specific proposition rather than the broad topic of disagreement."
      },
      {
        "title": "Possible discriminator",
        "body": "Specify a prediction, a deductive consequence or a contrast in definitions."
      },
      {
        "title": "Decision about inquiry",
        "body": "Run a suitable test when possible; acknowledge values or unresolved assumptions when the test cannot decide."
      }
    ],
    "note": "Many fruitful questions in mathematics, history, ethics and philosophy are not settled by controlled experiments. Experiments can be infeasible, inconclusive or ethically inappropriate; observations and reasoning remain important."
  },
  "danths-law": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "What independent record or shared criterion would show whether the disputed point was resolved?",
    "cards": [
      {
        "title": "Self-assessment",
        "body": "One participant claims success without supplying new reasons."
      },
      {
        "title": "Independent criterion",
        "body": "Compare the premises, relevant responses and any agreed standards of resolution."
      },
      {
        "title": "Substantive status",
        "body": "Distinguish a resolved objection, a continuing disagreement and a merely asserted victory."
      }
    ],
    "note": "A participant can accurately report a documented agreement or a judged competition result. The saying is folklore, not a measured predictor of persuasion or a reliable diagnosis of another person's motives."
  },
  "hitchens-razor": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "What evidence supports the assertion, and am I rejecting it or merely withholding assent?",
    "cards": [
      {
        "title": "Unsupported assertion",
        "body": "The proposition is offered without reasons adequate to this context."
      },
      {
        "title": "Withhold assent",
        "body": "The absence of a rebuttal does not shift the burden to the listener automatically."
      },
      {
        "title": "New information",
        "body": "If evidence is provided, reassess its quality; a denial is itself a separate claim."
      }
    ],
    "note": "Evidence may exist even when a speaker has not yet supplied it. Some background assumptions, firsthand reports or prima facie credible testimony can have evidential weight; standards vary with context."
  },
  "poisoning-the-well": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "What would I conclude about the evidence if I received it without the speaker's name?",
    "cards": [
      {
        "title": "Advance framing",
        "body": "Negative information primes a judgment before the reasons are heard."
      },
      {
        "title": "Argument withheld",
        "body": "The actual premises and inferential steps have not yet been assessed."
      },
      {
        "title": "Fair evaluation",
        "body": "Consider relevant credibility evidence alongside the substantive argument, neither automatically dismissing nor accepting it."
      }
    ],
    "note": "A documented conflict of interest or history of inaccurate reporting may legitimately affect credibility. Relevant cautions should be proportional and should not substitute for evaluating independent evidence."
  },
  "the-appeal-to-nature": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "If the origin changed but the relevant properties remained the same, would the conclusion still follow?",
    "cards": [
      {
        "title": "Origin claim",
        "body": "Identify what natural or artificial is meant to describe in this case."
      },
      {
        "title": "Missing bridge",
        "body": "State the value standard or causal link connecting that property to the desired outcome."
      },
      {
        "title": "Independent appraisal",
        "body": "Compare outcomes against the standard rather than using origin alone as an automatic verdict."
      }
    ],
    "note": "Naturalness can matter to an aesthetic preference, conservation ethic or clearly specified environmental aim. The appeal to nature is distinct from Moore's metaethical naturalistic fallacy and from the broader issue of deriving an ought from an is."
  },
  "the-genetic-fallacy": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "If the same proposition were offered from a different source, would its evidence or reasoning change?",
    "cards": [
      {
        "title": "Origin information",
        "body": "Identify where a proposition, technique or document came from."
      },
      {
        "title": "Relevance test",
        "body": "Ask whether that origin affects the evidence, authenticity or actual property under evaluation."
      },
      {
        "title": "Content evaluation",
        "body": "Use the relevant reasons and tests; do not infer a verdict solely from ancestry."
      }
    ],
    "note": "Provenance is often essential when assessing the authenticity of a document, the quality of a dataset or the credibility of testimony. Historical origins can matter to ethical and interpretive questions when the origin itself is part of the relevant claim."
  },
  "the-naturalistic-fallacy": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "Is the claim that two words mean the same thing, refer to the same property, or are merely reliably related?",
    "cards": [
      {
        "title": "Proposed identity",
        "body": "A theory offers a property as the definition of moral goodness."
      },
      {
        "title": "Open question",
        "body": "Ask whether possessing that property is itself good; Moore treats its intelligibility as significant."
      },
      {
        "title": "Competing interpretation",
        "body": "A naturalist may defend non-definitional identity or another account, so the challenge is not a settled refutation."
      }
    ],
    "note": "Contemporary naturalist theories may defend synthetic property identities rather than analytic definitions, and Moore's argument is widely disputed. The objection does not show that facts about well-being, preferences or other natural properties are irrelevant to moral evaluation."
  },
  "the-principle-of-charity": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "Which interpretation best fits both the words and the context without quietly improving the claim beyond recognition?",
    "cards": [
      {
        "title": "Ambiguous expression",
        "body": "Identify the competing readings that the words and setting make plausible."
      },
      {
        "title": "Charitable interpretation",
        "body": "Prefer a coherent, contextually defensible reading and verify it when possible."
      },
      {
        "title": "Substantive assessment",
        "body": "Evaluate the clarified claim honestly; do not infer agreement or truth from interpretive charity."
      }
    ],
    "note": "Overly generous reconstruction can conceal genuine errors or attribute views the author does not hold. Different interpretive objectives can favor accuracy, historical fidelity or constructive dialogue over the strongest possible argument."
  },
  "the-red-herring": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "If the new point were established, would it change the answer to the original question?",
    "cards": [
      {
        "title": "Original question",
        "body": "Keep the specific proposition and requested supporting evidence visible."
      },
      {
        "title": "Diverted attention",
        "body": "A separate fact or issue is introduced without a demonstrated connection."
      },
      {
        "title": "Relevance check",
        "body": "Establish the connection explicitly or return to the unresolved question and discuss the new topic separately."
      }
    ],
    "note": "A topic that initially seems peripheral may reveal a relevant assumption or competing priority. Not every digression is a deliberate tactic; productive discussion may require broadening the question with an explicit reason."
  },
  "the-steel-man": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "Would the original advocate recognize this reconstruction, and which added assumptions are mine?",
    "cards": [
      {
        "title": "Initial formulation",
        "body": "Capture the claim, reasons and scope without editorial embellishment."
      },
      {
        "title": "Strengthened case",
        "body": "Clarify plausible warrants and relevant evidence while marking assumptions or improvements."
      },
      {
        "title": "Evaluation",
        "body": "Ask the advocate to confirm the reconstruction and then address its strongest substantive reasons."
      }
    ],
    "note": "A stronger argument may no longer be the argument the person actually made; do not silently attribute it to them. Charity is not a requirement to accept an unsupported premise or disregard factual errors."
  },
  "tu-quoque": {
    "kind": "conceptual",
    "title": "Explore the reasoning",
    "description": "Would the original proposition still be true or false if a perfectly consistent person made the same argument?",
    "cards": [
      {
        "title": "Criticism",
        "body": "State the substantive proposition or standard advanced by the first speaker."
      },
      {
        "title": "Counter-accusation",
        "body": "The respondent points to inconsistent behavior by the speaker rather than engaging with the reasons."
      },
      {
        "title": "Separate assessments",
        "body": "Evaluate the proposition and the reported conduct independently; establish any relevant link explicitly."
      }
    ],
    "note": "Hypocrisy can be relevant to trust, fairness, enforcement or the sincerity of a commitment. An inconsistency can expose a genuine defect in a rule when the rule's application itself is the disputed claim; it is not always irrelevant."
  }
};
export const LOGIC_VISUALS=Object.fromEntries(Object.entries({...diagrams,...LOGIC_MODELS}).map(([slug,model])=>["logic-"+slug,model]));
