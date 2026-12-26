// Individually drafted teaching diagrams and interactive models.
import {SOCIOLOGY_MODELS} from "./sociology-models.mjs";
const diagrams={
  "anomie": {
    "kind": "conceptual",
    "title": "Established expectations → Social adjustment",
    "description": "How would you distinguish weak regulation from conflicting but clearly established norms?",
    "cards": [
      {
        "title": "Established expectations",
        "body": "Shared rules and institutions previously guided social coordination."
      },
      {
        "title": "Rapid or unequal change",
        "body": "Rules, roles and available opportunities no longer align clearly."
      },
      {
        "title": "Social adjustment",
        "body": "New expectations and accessible opportunities may be negotiated over time."
      }
    ],
    "note": "Different norms can coexist, and departures from established norms can support beneficial change. Measures of social regulation and strain vary; anomie should not be inferred simply from undesirable outcomes."
  },
  "collective-effervescence": {
    "kind": "conceptual",
    "title": "Shared occasion → After the occasion",
    "description": "How could a study distinguish newly strengthened belonging from pre-existing commitment among those who chose to attend?",
    "cards": [
      {
        "title": "Shared occasion",
        "body": "People attend a meaningful event with shared symbols and attention."
      },
      {
        "title": "Mutual response",
        "body": "Emotion and coordinated expression may reinforce a sense of connection."
      },
      {
        "title": "After the occasion",
        "body": "Participants may reinterpret group membership or remember the experience differently."
      }
    ],
    "note": "Crowds can also produce exclusion, discomfort, disagreement or no sense of unity; participation does not guarantee shared feelings. Reported solidarity can reflect prior identification, and causal effects of specific ritual elements are difficult to isolate."
  },
  "conspicuous-consumption": {
    "kind": "conceptual",
    "title": "Functional attributes → Contextual interpretation",
    "description": "What evidence would distinguish a preference for visible status from a preference for product quality?",
    "cards": [
      {
        "title": "Functional attributes",
        "body": "A product or activity offers practical, aesthetic or experiential benefits."
      },
      {
        "title": "Visible meaning",
        "body": "A reference group may attach additional status or identity significance."
      },
      {
        "title": "Contextual interpretation",
        "body": "Examine observed preferences and alternative explanations rather than presume motives."
      }
    ],
    "note": "Expensive purchases do not prove status motivation; quality, personal enjoyment and circumstances matter. Status signals vary across cultures and can favor understated products or nonmaterial achievements instead of visible luxury."
  },
  "cultural-hegemony": {
    "kind": "conceptual",
    "title": "Institutional practices → Alternatives and contestation",
    "description": "How might you distinguish a genuinely shared conclusion from an institutional pattern that marginalizes alternatives?",
    "cards": [
      {
        "title": "Institutional practices",
        "body": "Repeated practices and explanations provide culturally familiar meanings."
      },
      {
        "title": "Normalized interpretation",
        "body": "A viewpoint may come to feel ordinary or self-evident."
      },
      {
        "title": "Alternatives and contestation",
        "body": "Historical evidence and diverse perspectives can expose competing interpretations."
      }
    ],
    "note": "Dominant meanings are heterogeneous and can coexist with disagreement and countervailing institutions. A widely shared belief is not evidence that it is imposed, false or intentionally coordinated; conclusions require specific historical evidence."
  },
  "deindividuation": {
    "kind": "conceptual",
    "title": "Reduced identifiability → Varied outcomes",
    "description": "How would behavior differ if the same anonymous context had different shared norms?",
    "cards": [
      {
        "title": "Reduced identifiability",
        "body": "Personal identifying features may be less salient in a particular context."
      },
      {
        "title": "Group norms and identity",
        "body": "Shared meanings can guide conduct, depending on the setting."
      },
      {
        "title": "Varied outcomes",
        "body": "Behavior may become cooperative, unchanged or problematic; assess actual evidence."
      }
    ],
    "note": "Anonymity alone does not establish disinhibition or antisocial action; studies vary substantially in manipulation and context. Identification with a group does not eliminate personal agency or explain all crowd behavior."
  },
  "iron-law-of-oligarchy": {
    "kind": "conceptual",
    "title": "Growth and complexity → Countervailing accountability",
    "description": "What observations would distinguish necessary delegation from durable concentration of unaccountable power?",
    "cards": [
      {
        "title": "Growth and complexity",
        "body": "A group increasingly delegates administration and specialized tasks."
      },
      {
        "title": "Leadership advantages",
        "body": "Access to information and resources can become asymmetrical."
      },
      {
        "title": "Countervailing accountability",
        "body": "Transparent procedures, participation and review can constrain concentration."
      }
    ],
    "note": "Concentrated authority is not identical to abuse, and delegation can be accountable and effective. The inevitability claim is disputed and results vary across institutional designs, cultures and organizational histories."
  },
  "moral-panic": {
    "kind": "conceptual",
    "title": "Initial concern → Independent assessment",
    "description": "What baseline and corroborating evidence would be required to evaluate proportionality fairly?",
    "cards": [
      {
        "title": "Initial concern",
        "body": "A real, alleged or ambiguous issue receives attention."
      },
      {
        "title": "Amplified representation",
        "body": "Repeated narratives and institutional reactions can alter perceived significance."
      },
      {
        "title": "Independent assessment",
        "body": "Evaluate evidence, context and impact while respecting affected people."
      }
    ],
    "note": "Assessing proportionality requires clear definitions, evidence and attention to actual harm; not every intense concern is unwarranted. Avoid using labels to dismiss affected people or stigmatize social groups; discourse and incidence may influence each other."
  },
  "overton-window": {
    "kind": "conceptual",
    "title": "Proposals under discussion → Multiple audiences",
    "description": "Could two different communities have different ranges of acceptability for the same proposal, and how would you measure that?",
    "cards": [
      {
        "title": "Proposals under discussion",
        "body": "Several options have different perceived levels of acceptability."
      },
      {
        "title": "Context and evidence",
        "body": "Institutional rules, public values and events may change what is considered feasible."
      },
      {
        "title": "Multiple audiences",
        "body": "Different communities can define different boundaries; no single fixed window exists."
      }
    ],
    "note": "No objective universal boundary defines the window, and acceptability varies across institutions and groups. The framework is not a proven linear sequence or a guide to manipulating opinion; feasibility does not establish ethical merit."
  },
  "pournelles-iron-law-of-bureaucracy": {
    "kind": "conceptual",
    "title": "Substantive mission → Outcome review",
    "description": "Which processes provide genuine mission value, and which are retained without a clear contribution?",
    "cards": [
      {
        "title": "Substantive mission",
        "body": "The institution exists to provide a service or achieve a stated outcome."
      },
      {
        "title": "Internal incentives",
        "body": "Process adherence and continuity may also receive attention and resources."
      },
      {
        "title": "Outcome review",
        "body": "Evaluate whether organizational requirements serve or displace the mission."
      }
    ],
    "note": "Mission support and organizational maintenance frequently overlap; not all administrative work is wasteful. The aphorism does not establish a motive or outcome for a particular organization without evidence."
  },
  "sayres-law": {
    "kind": "conceptual",
    "title": "Visible issue → Clarify the dispute",
    "description": "What hidden consequence might make an apparently small disagreement important to participants?",
    "cards": [
      {
        "title": "Visible issue",
        "body": "The immediate decision appears limited to an outside observer."
      },
      {
        "title": "Underlying stakes",
        "body": "Status, fairness, relationships or precedent may matter independently."
      },
      {
        "title": "Clarify the dispute",
        "body": "Identify participants' actual concerns and compare possible resolutions fairly."
      }
    ],
    "note": "Stakes are multidimensional and cannot reliably be reduced to a single monetary value. High-stakes disagreements can also be intense; the aphorism must not be used to belittle others' concerns."
  },
  "shirky-principle": {
    "kind": "conceptual",
    "title": "Problem and mission → Alignment review",
    "description": "What evidence would show that program funding aligns with reducing the underlying need?",
    "cards": [
      {
        "title": "Problem and mission",
        "body": "An institution is established to address a documented need."
      },
      {
        "title": "Internal dependencies",
        "body": "Resources and practices may become linked to continued case volume."
      },
      {
        "title": "Alignment review",
        "body": "Assess reduced need, prevention and alternative roles using evidence."
      }
    ],
    "note": "Persistence of a problem may reflect real complexity, underfunding or changing circumstances rather than institutional self-interest. Prevention and maintenance can be legitimate ongoing work; discontinuing services can have harmful consequences."
  },
  "social-capital": {
    "kind": "conceptual",
    "title": "Bonding → Linking",
    "description": "What is the difference between the resources available within a close group and the connections linking groups?",
    "cards": [
      {
        "title": "Bonding",
        "body": "Close connections can support reciprocal assistance and belonging."
      },
      {
        "title": "Bridging",
        "body": "Connections across groups can provide different information and opportunities."
      },
      {
        "title": "Linking",
        "body": "Relationships across institutional levels may affect access to resources and decision making."
      }
    ],
    "note": "Networks can exclude outsiders, reproduce inequalities or impose burdens; strong internal trust is not automatically beneficial to everyone. Trust, network ties and outcomes are distinct measures; correlation does not establish direction of causation."
  },
  "social-facts": {
    "kind": "conceptual",
    "title": "Shared practice → Reproduction and change",
    "description": "What evidence would indicate that a practice persists beyond its current participants?",
    "cards": [
      {
        "title": "Shared practice",
        "body": "A convention or rule exists across a social group or institution."
      },
      {
        "title": "Individual participation",
        "body": "People encounter expectations that they did not individually create."
      },
      {
        "title": "Reproduction and change",
        "body": "Repeated action, negotiation and institutional mechanisms sustain or alter the practice."
      }
    ],
    "note": "Externality and constraint vary in form and degree; conventions can also enable action and be collectively changed. An aggregate regularity is not automatically evidence of a coercive social fact; the relevant mechanisms require investigation."
  },
  "stiglers-law": {
    "kind": "conceptual",
    "title": "Discovery and development → Historical attribution",
    "description": "How would you record a concept whose earliest documented proof and best-known name refer to different people?",
    "cards": [
      {
        "title": "Discovery and development",
        "body": "Multiple contributors may develop or independently rediscover a result."
      },
      {
        "title": "Dissemination and naming",
        "body": "Publications and communities establish recognizable terminology."
      },
      {
        "title": "Historical attribution",
        "body": "Review dated evidence and distinguish credit from familiar names."
      }
    ],
    "note": "No literal universal claim follows; many discoveries are appropriately named and priority records may be incomplete. Priority is sometimes dependent on what counts as equivalent discovery, proof or application; names are not evidence of wrongdoing."
  },
  "the-broken-windows-theory": {
    "kind": "conceptual",
    "title": "Visible conditions → Separate evaluation",
    "description": "What evidence would distinguish a direct causal effect of physical disorder from common structural causes?",
    "cards": [
      {
        "title": "Visible conditions",
        "body": "A public space displays physical maintenance issues or other observed conditions."
      },
      {
        "title": "Possible pathways and confounders",
        "body": "Perceptions, institutional support and structural conditions may affect multiple outcomes."
      },
      {
        "title": "Separate evaluation",
        "body": "Measure quality of life, reported incidents, equity and legitimacy rather than assume causation."
      }
    ],
    "note": "Disorder does not inevitably cause serious crime and statistical associations may reflect shared causes. Different interventions have different effects; aggressive enforcement can damage trust or impose inequitable burdens. No policing recommendation follows from the theory alone."
  },
  "the-diderot-effect": {
    "kind": "conceptual",
    "title": "Existing collection → Separate evaluation",
    "description": "Which additional changes solve a functional problem rather than merely satisfy a new reference point?",
    "cards": [
      {
        "title": "Existing collection",
        "body": "Current possessions are organized around practical and aesthetic preferences."
      },
      {
        "title": "New reference item",
        "body": "A new object changes perceived compatibility or coherence."
      },
      {
        "title": "Separate evaluation",
        "body": "Some complements are necessary, optional or unnecessary depending on actual needs."
      }
    ],
    "note": "Complementary purchases may be necessary for interoperability or independently valuable, rather than driven by a psychological effect. Preferences and budget constraints vary; the anecdote does not establish a quantitative law or purchase recommendation."
  },
  "the-iron-cage": {
    "kind": "conceptual",
    "title": "Rationalized procedure → Accountable revision",
    "description": "How can an institution preserve consistency and fairness while responding to cases that do not fit standard categories?",
    "cards": [
      {
        "title": "Rationalized procedure",
        "body": "Formal rules, categories and measures enable repeatable coordination."
      },
      {
        "title": "Limits of categories",
        "body": "Some substantive needs do not align with established procedures."
      },
      {
        "title": "Accountable revision",
        "body": "Evaluate whether rules serve their purpose and what legitimate flexibility is needed."
      }
    ],
    "note": "Rules can protect rights, reduce arbitrariness and enable predictable cooperation; discretion can introduce its own inequities. Rationalization and its consequences vary across domains and institutions; the metaphor is not a testable universal mechanism as stated."
  },
  "the-looking-glass-self": {
    "kind": "conceptual",
    "title": "Imagined appearance → Self-understanding",
    "description": "How could actual observer feedback differ from the judgment the person imagines?",
    "cards": [
      {
        "title": "Imagined appearance",
        "body": "A person considers how their actions might appear to others."
      },
      {
        "title": "Imagined judgment",
        "body": "They interpret cues and infer an evaluation, which may be mistaken."
      },
      {
        "title": "Self-understanding",
        "body": "The interpretation may affect self-feeling alongside evidence and prior experience."
      }
    ],
    "note": "People do not passively absorb others' views; actual feedback, agency and context matter. The theory is descriptive and should not be used to infer someone's private beliefs or diagnose self-esteem."
  },
  "the-presentation-of-self": {
    "kind": "conceptual",
    "title": "Encounter context → Other settings",
    "description": "Why can different presentations in different settings both be authentic and appropriate?",
    "cards": [
      {
        "title": "Encounter context",
        "body": "Participants understand roles, expectations and the immediate audience."
      },
      {
        "title": "Shared interaction",
        "body": "Communication and behavior help coordinate impressions and mutual understanding."
      },
      {
        "title": "Other settings",
        "body": "People may use different relevant roles and preserve legitimate privacy without deception."
      }
    ],
    "note": "Dramaturgy is an interpretive framework, not proof that all conduct is deliberately staged. Self-presentation varies with culture, relationship, power and context; privacy or role variation does not imply dishonesty."
  },
  "the-protestant-ethic": {
    "kind": "conceptual",
    "title": "Historical meanings → Contested interpretation",
    "description": "What evidence would distinguish a cultural contribution to economic change from an interpretation that arose after that change?",
    "cards": [
      {
        "title": "Historical meanings",
        "body": "Specific religious and ethical traditions give particular meanings to work and conduct."
      },
      {
        "title": "Institutional context",
        "body": "Economic, legal and material arrangements also shape opportunities and practices."
      },
      {
        "title": "Contested interpretation",
        "body": "Compare chronology and alternatives; no group-level character judgment follows."
      }
    ],
    "note": "The thesis has extensive historical and empirical criticisms, including questions about chronology, causal identification and omitted factors. It does not establish traits or economic outcomes of contemporary adherents of any religious tradition."
  },
  "verstehen": {
    "kind": "conceptual",
    "title": "Observed action → Interpretive explanation",
    "description": "How could two outwardly identical actions have different subjective meanings, and how would you establish those meanings responsibly?",
    "cards": [
      {
        "title": "Observed action",
        "body": "A researcher documents behavior in its social and historical context."
      },
      {
        "title": "Participant meaning",
        "body": "Accounts and other evidence clarify what the action means to participants."
      },
      {
        "title": "Interpretive explanation",
        "body": "Compare plausible understandings, contextual evidence and competing causal accounts."
      }
    ],
    "note": "A researcher's interpretation can misrepresent participants' meanings; people may also give incomplete or changing accounts. Understanding a stated motive does not by itself establish causation, moral justification or agreement with the action."
  }
};
export const SOCIOLOGY_VISUALS=Object.fromEntries(Object.entries({...diagrams,...SOCIOLOGY_MODELS}).map(([slug,model])=>["sociology-"+slug,model]));
