// Individually drafted conceptual teaching diagrams; combine with quantitative models.
import {ECONOMICS_MODELS} from "./economics-models.mjs";
const diagrams={
  "caveat-emptor": {
    "kind": "conceptual",
    "title": "Information gap → Applicable protection",
    "description": "Which risks are visible during inspection, and which depend on disclosure or applicable law?",
    "cards": [
      {
        "title": "Information gap",
        "body": "Buyer and seller may know different things about condition."
      },
      {
        "title": "Inspection and terms",
        "body": "Inspect observable features; check promises and disclosures."
      },
      {
        "title": "Applicable protection",
        "body": "Actual allocation of risk depends on the transaction and jurisdiction."
      }
    ],
    "note": "Consumer protection, concealment, fraud and warranty rules can override or limit the doctrine. No general legal conclusion follows for a particular jurisdiction, product or transaction."
  },
  "central-place-theory": {
    "kind": "conceptual",
    "title": "Low threshold → Actual geography",
    "description": "Which services need larger demand thresholds and which constraints shape their ranges?",
    "cards": [
      {
        "title": "Low threshold",
        "body": "Frequently used services can be sustained in many small centers."
      },
      {
        "title": "High threshold",
        "body": "Specialized services need larger catchment areas."
      },
      {
        "title": "Actual geography",
        "body": "Transport networks, density and accessibility reshape idealized regions."
      }
    ],
    "note": "The classical geometry assumes homogeneous terrain, population and transport; real barriers and networks alter catchments. Digital access, economies of scale and historical institutions complicate the hierarchy."
  },
  "creative-destruction": {
    "kind": "conceptual",
    "title": "Established process → Transition",
    "description": "What is created, what is displaced, and who needs support during the transition?",
    "cards": [
      {
        "title": "Established process",
        "body": "Existing firms, skills and infrastructure serve current demand."
      },
      {
        "title": "Innovation and entry",
        "body": "New methods alter costs or capabilities and redirect demand."
      },
      {
        "title": "Transition",
        "body": "New opportunities coexist with displaced activities and adjustment costs."
      }
    ],
    "note": "Innovation is not always socially beneficial; market power, environmental harm and loss of valuable capabilities matter. New jobs do not necessarily appear in the same places or for the same people as displaced jobs."
  },
  "directors-law": {
    "kind": "conceptual",
    "title": "Spending design → Net incidence",
    "description": "Who pays, who benefits directly and indirectly, and how is each measured?",
    "cards": [
      {
        "title": "Spending design",
        "body": "Eligibility and take-up determine immediate recipients."
      },
      {
        "title": "Financing",
        "body": "Tax burdens and indirect effects need separate measurement."
      },
      {
        "title": "Net incidence",
        "body": "Compare benefit minus burden across groups; test rather than assume the hypothesis."
      }
    ],
    "note": "Political institutions, welfare systems and tax incidence differ across jurisdictions and time. Income brackets and valuation of public goods can change apparent distribution; the hypothesis must be tested rather than assumed."
  },
  "dutch-disease": {
    "kind": "conceptual",
    "title": "Foreign-income inflow → Sectoral effects",
    "description": "Are non-booming tradable sectors losing competitiveness, and through which mechanism?",
    "cards": [
      {
        "title": "Foreign-income inflow",
        "body": "A boom increases available income and spending."
      },
      {
        "title": "Relative prices and resources",
        "body": "Domestic services become more valuable; inputs may move sectors."
      },
      {
        "title": "Sectoral effects",
        "body": "Examine other tradables alongside overall income and investment."
      }
    ],
    "note": "Real appreciation can occur through nominal exchange rates or domestic price changes; it is not inevitable after every boom. Institutions, saving behavior, investment, workforce mobility and productivity influence outcomes; diversification has costs and benefits."
  },
  "easterlin-paradox": {
    "kind": "conceptual",
    "title": "Within a population → Competing explanations",
    "description": "Am I comparing people at one time, or changes in average well-being over time?",
    "cards": [
      {
        "title": "Within a population",
        "body": "Compare income and survey responses at a given moment."
      },
      {
        "title": "Over time",
        "body": "Examine changes in income and average well-being."
      },
      {
        "title": "Competing explanations",
        "body": "Adaptation, relative position and measurement may alter the relationship."
      }
    ],
    "note": "Evidence varies by country, period, well-being measure and econometric method; it is contested, not a settled universal paradox. Aggregate patterns cannot tell whether extra income would improve a particular person's well-being."
  },
  "force-majeure": {
    "kind": "conceptual",
    "title": "Event and obligation → Consequences",
    "description": "Does the contract actually cover the event and the resulting inability to perform?",
    "cards": [
      {
        "title": "Event and obligation",
        "body": "Identify what happened and which performance is affected."
      },
      {
        "title": "Contractual condition",
        "body": "Read the clause, exclusions and notice provisions."
      },
      {
        "title": "Consequences",
        "body": "Suspension, termination or other effects depend on wording and law."
      }
    ],
    "note": "Coverage, mitigation, notice, remedies and interpretation differ across contracts and jurisdictions. This explanation is educational, not a conclusion about a particular agreement; obtain qualified local legal advice for disputes."
  },
  "giffen-good": {
    "kind": "conceptual",
    "title": "Price rises → Net effect",
    "description": "Is the income effect large enough to outweigh substitution, or has demand itself shifted?",
    "cards": [
      {
        "title": "Price rises",
        "body": "The changed good becomes relatively expensive, favoring substitution away."
      },
      {
        "title": "Purchasing power falls",
        "body": "Demand for an inferior good can increase as real resources decline."
      },
      {
        "title": "Net effect",
        "body": "Only if the income effect dominates does ordinary demand slope upward."
      }
    ],
    "note": "Giffen behavior needs particular preferences and budget conditions and is not typical of inferior goods. Price and quantity can rise together because demand shifts; that alone is not evidence of an upward-sloping demand curve."
  },
  "greshams-law": {
    "kind": "conceptual",
    "title": "Official parity → Composition changes",
    "description": "Are the two forms of money treated as equal in payment even though their market values differ?",
    "cards": [
      {
        "title": "Official parity",
        "body": "Both forms settle the same nominal payment."
      },
      {
        "title": "Different outside values",
        "body": "One form has more value outside ordinary circulation."
      },
      {
        "title": "Composition changes",
        "body": "People may retain the undervalued form under the assumed rules."
      }
    ],
    "note": "The mechanism depends on fixed or constrained exchange parity and alternative uses; freely varying prices can change the outcome. Legal restrictions, transaction costs and trust can prevent straightforward substitution; no general monetary prediction follows."
  },
  "hutbers-law": {
    "kind": "conceptual",
    "title": "Declared improvement → Outcome comparison",
    "description": "Which important metric or user experience was omitted from the claim of improvement?",
    "cards": [
      {
        "title": "Declared improvement",
        "body": "A chosen metric or visible feature gets better."
      },
      {
        "title": "Hidden trade-off",
        "body": "Check reliability, accessibility, effort or cost."
      },
      {
        "title": "Outcome comparison",
        "body": "Compare user-centered results against the baseline."
      }
    ],
    "note": "Some improvements genuinely improve many dimensions; the adage is not an empirical prediction. Users can value trade-offs differently, and one negative measure does not establish overall deterioration."
  },
  "mays-theorem": {
    "kind": "conceptual",
    "title": "Anonymity → Responsiveness",
    "description": "Are there exactly two options, and which axioms are being required?",
    "cards": [
      {
        "title": "Anonymity",
        "body": "Permuting voter identities does not change totals."
      },
      {
        "title": "Neutrality",
        "body": "Swapping alternative labels swaps the outcome."
      },
      {
        "title": "Responsiveness",
        "body": "A favorable vote shift resolves a tie or reinforces the preferred outcome."
      }
    ],
    "note": "The theorem concerns a binary choice and specific axioms; multi-option elections and preference intensity are outside its scope. Whether these axioms are the right normative requirements is a separate question, including minority protections and participation rules."
  },
  "moral-hazard": {
    "kind": "conceptual",
    "title": "Protection or delegation → Outcomes",
    "description": "Who receives the benefit and who bears the consequence of each action?",
    "cards": [
      {
        "title": "Protection or delegation",
        "body": "The distribution of costs and benefits changes."
      },
      {
        "title": "Hidden action",
        "body": "Effort or risk-taking is difficult to observe."
      },
      {
        "title": "Outcomes",
        "body": "Assess actual behavioral response and useful protection together."
      }
    ],
    "note": "Insurance and protection can improve welfare and enable useful risk-taking; changed behavior cannot be presumed. Adverse selection is a distinct pre-contract information problem; observed risk differences may reflect selection rather than behavior."
  },
  "rent-seeking": {
    "kind": "conceptual",
    "title": "Privileged access → Net effects",
    "description": "Would the expenditure create value if the exclusive advantage were absent?",
    "cards": [
      {
        "title": "Privileged access",
        "body": "A rule or scarcity creates extra returns."
      },
      {
        "title": "Competition for privilege",
        "body": "Resources go toward obtaining that return."
      },
      {
        "title": "Net effects",
        "body": "Compare productive benefit, transfer and opportunity cost."
      }
    ],
    "note": "Identifying rents and counterfactual productive outcomes is difficult; advocacy can also supply useful information. The concept is not proof of wrongdoing, and lawful distributional objectives can be justified independently."
  },
  "says-law": {
    "kind": "conceptual",
    "title": "Production and incomes → Market adjustment",
    "description": "What converts income into actual demand, and what happens if spending is delayed?",
    "cards": [
      {
        "title": "Production and incomes",
        "body": "Output generates payments to participants."
      },
      {
        "title": "Saving and expenditure",
        "body": "Income can be spent, saved or held in liquid form."
      },
      {
        "title": "Market adjustment",
        "body": "Actual demand, prices and production may not automatically align."
      }
    ],
    "note": "The historical doctrine has several interpretations, and a simple circular-flow identity does not prove full employment. Timing, distribution of income, investment, credit and expectations affect actual demand."
  },
  "self-fulfilling-prophecy": {
    "kind": "conceptual",
    "title": "Expectation → Feedback",
    "description": "What actions caused by the belief might have helped bring the outcome about?",
    "cards": [
      {
        "title": "Expectation",
        "body": "People form a judgment about a future outcome."
      },
      {
        "title": "Behavior changes",
        "body": "Treatment, effort or coordination shifts in response."
      },
      {
        "title": "Feedback",
        "body": "The new outcome can reinforce the expectation, even if it was initially unjustified."
      }
    ],
    "note": "Expectations can be accurate, inaccurate or self-defeating; outcomes also depend on resources and independent constraints. Evidence is needed to distinguish expectation-driven causal feedback from merely correct forecasting."
  },
  "the-arrow-debreu-model": {
    "kind": "conceptual",
    "title": "Choices at prices → Scope",
    "description": "Which existence assumptions fail or become uncertain in the market being studied?",
    "cards": [
      {
        "title": "Choices at prices",
        "body": "Households and firms optimize under prices and constraints."
      },
      {
        "title": "Market clearing",
        "body": "Total demand equals total available goods at equilibrium."
      },
      {
        "title": "Scope",
        "body": "Existence is distinct from uniqueness, stability and distributive desirability."
      }
    ],
    "note": "Existence requires careful assumptions such as continuity, convexity and adequate endowments; real markets can be incomplete. Existence does not imply uniqueness, convergence, fairness or empirical accuracy."
  },
  "the-bandwagon-effect": {
    "kind": "conceptual",
    "title": "Visible adoption → Reinforcement",
    "description": "Would demand change if popularity information were hidden while the product stayed identical?",
    "cards": [
      {
        "title": "Visible adoption",
        "body": "Choices by others become salient."
      },
      {
        "title": "Belief or preference shifts",
        "body": "Popularity may signal quality or conformity."
      },
      {
        "title": "Reinforcement",
        "body": "More adoption increases visibility; test against quality and network utility."
      }
    ],
    "note": "Popularity may reflect genuine quality or network utility, not necessarily imitation; identifying causality requires controls. Negative popularity effects, independent preferences and changing contexts can limit or reverse reinforcement."
  },
  "the-broken-window-fallacy": {
    "kind": "conceptual",
    "title": "Visible transaction → Unseen alternative",
    "description": "What could the same resources have produced if the damage had not occurred?",
    "cards": [
      {
        "title": "Visible transaction",
        "body": "Repair expenditure pays for labor and materials."
      },
      {
        "title": "Lost asset",
        "body": "Damage reduced the original stock of usable property."
      },
      {
        "title": "Unseen alternative",
        "body": "Compare with an intact asset plus whatever else those resources could have provided."
      }
    ],
    "note": "Spending multipliers may differ when resources are idle, but damage is not required to mobilize them. Replacement can improve quality; compare with the no-damage counterfactual rather than treating every rebuilding expense as pure loss."
  },
  "the-cantillon-effect": {
    "kind": "conceptual",
    "title": "Entry channel → Distribution",
    "description": "Which prices and incomes adjust first, and who holds the affected assets or obligations?",
    "cards": [
      {
        "title": "Entry channel",
        "body": "A monetary change reaches selected markets or recipients."
      },
      {
        "title": "Relative-price response",
        "body": "Spending and asset prices adjust unevenly."
      },
      {
        "title": "Distribution",
        "body": "Real effects depend on income, contracts, expectations and later adjustments."
      }
    ],
    "note": "There is no general rule that first recipients always benefit or last recipients always lose; expectations, asset positions and policy responses matter. Money, credit, fiscal transfers and asset purchases have distinct channels; measuring distributional effects requires evidence."
  },
  "the-centipede-game": {
    "kind": "conceptual",
    "title": "Last decision → Observed play",
    "description": "Does a proposed equilibrium still follow if preferences or beliefs differ from the textbook payoffs?",
    "cards": [
      {
        "title": "Last decision",
        "body": "Compare stopping now with the terminal continuation payoff."
      },
      {
        "title": "Backward induction",
        "body": "Work from the last node toward the first under the stated assumptions."
      },
      {
        "title": "Observed play",
        "body": "Continued passing can reflect different preferences, beliefs or horizons."
      }
    ],
    "note": "The predicted result depends on the exact payoff sequence, finite horizon and perfect information. Actual choices may reflect social preferences, confusion, repeated interactions or beliefs about others rather than a failure of reasoning."
  },
  "the-coase-theorem": {
    "kind": "conceptual",
    "title": "Rights and external effects → Bargaining conditions",
    "description": "Is bargaining feasible, and whose rights and welfare are being counted?",
    "cards": [
      {
        "title": "Rights and external effects",
        "body": "Specify who can act and who experiences the effect."
      },
      {
        "title": "Potential surplus",
        "body": "Compare benefits, harm and feasible alternatives."
      },
      {
        "title": "Bargaining conditions",
        "body": "An efficient agreement may exist; costs and distribution still matter."
      }
    ],
    "note": "Many affected parties, bargaining costs, uncertainty, wealth effects and unequal bargaining power can change outcomes. The theorem neither eliminates the need for institutions nor determines the fair assignment of legal rights."
  },
  "the-efficient-market-hypothesis": {
    "kind": "conceptual",
    "title": "Information set → Joint test",
    "description": "What information was available at the time, and what risk and cost benchmark defines excess returns?",
    "cards": [
      {
        "title": "Information set",
        "body": "Specify past prices, public information or a broader set."
      },
      {
        "title": "Price adjustment",
        "body": "Trading and expectations may incorporate new evidence."
      },
      {
        "title": "Joint test",
        "body": "Evaluate net predictability against an explicit risk model and costs."
      }
    ],
    "note": "Information is costly, trading is imperfect and limits to arbitrage can persist; different forms have different empirical support. Predictability and profitability are not identical, and a failure may reflect the risk model or data-mining rather than inefficiency alone."
  },
  "the-ellsberg-paradox": {
    "kind": "conceptual",
    "title": "Known chance → Paired choices",
    "description": "Is the outcome probability known, or am I uncertain about the probability itself?",
    "cards": [
      {
        "title": "Known chance",
        "body": "Red represents 30 of 90 balls."
      },
      {
        "title": "Ambiguous chance",
        "body": "Black and yellow total 60, but their split is unknown."
      },
      {
        "title": "Paired choices",
        "body": "A preference for known compositions can challenge a single additive belief model."
      }
    ],
    "note": "The pattern is not inevitable; preferences and elicitation methods vary. Real decisions can involve incentives, uncertainty about model validity and learning, not just missing probabilities."
  },
  "the-first-welfare-theorem": {
    "kind": "conceptual",
    "title": "Competitive optimization → Pareto criterion",
    "description": "Is there a feasible improvement, and does the model include every relevant effect?",
    "cards": [
      {
        "title": "Competitive optimization",
        "body": "Agents choose best feasible bundles at given prices."
      },
      {
        "title": "Market clearing",
        "body": "Feasible resources and demands balance."
      },
      {
        "title": "Pareto criterion",
        "body": "Efficiency means no feasible improvement without a loss to someone; not fairness."
      }
    ],
    "note": "Externalities, market power, asymmetric information and incomplete markets can undermine the result. Pareto efficiency says nothing about distributive justice or adequacy; very unequal outcomes may be Pareto efficient."
  },
  "the-folk-theorem": {
    "kind": "conceptual",
    "title": "One-shot incentives → Equilibrium conditions",
    "description": "How much do players value future interactions, and how reliably are actions observed?",
    "cards": [
      {
        "title": "One-shot incentives",
        "body": "An immediate action has a stage-game payoff."
      },
      {
        "title": "Future interactions",
        "body": "Continuation outcomes can depend on preceding play."
      },
      {
        "title": "Equilibrium conditions",
        "body": "Only feasible and individually rational outcomes meeting the relevant theorem assumptions qualify."
      }
    ],
    "note": "Feasible individually rational payoffs and equilibrium refinements depend on the exact theorem; not literally any outcome is sustainable. Finite horizons, imperfect monitoring, changing players and uncertainty can alter the conclusion."
  },
  "the-free-rider-problem": {
    "kind": "conceptual",
    "title": "Shared benefit → Collective provision",
    "description": "Are private costs borne by contributors while benefits extend to noncontributors?",
    "cards": [
      {
        "title": "Shared benefit",
        "body": "Everyone receives value from maintained documentation."
      },
      {
        "title": "Contribution choice",
        "body": "One person's effort is costly, and benefits are spread widely."
      },
      {
        "title": "Collective provision",
        "body": "Agreed responsibilities or other institutions can support the shared resource."
      }
    ],
    "note": "Many people contribute from norms, reciprocity or intrinsic preferences, and exclusion may be partly possible. Public provision, associations and institutions have different benefits and costs; underprovision is not inevitable."
  },
  "the-friedman-doctrine": {
    "kind": "conceptual",
    "title": "Delegated authority → Normative debate",
    "description": "Whose objectives and obligations are explicitly included in the decision?",
    "cards": [
      {
        "title": "Delegated authority",
        "body": "Managers use resources entrusted by owners."
      },
      {
        "title": "Objective and constraints",
        "body": "Profit, law, contracts and ethical responsibilities frame choices."
      },
      {
        "title": "Normative debate",
        "body": "Alternative corporate purposes emphasize stakeholder and external effects."
      }
    ],
    "note": "Friedman's claim is normative and historical; corporate law and governance vary by jurisdiction. Long-term value, delegated commitments, externalities and affected stakeholders cannot be resolved by a slogan."
  },
  "the-gibbard-satterthwaite-theorem": {
    "kind": "conceptual",
    "title": "Unrestricted rankings → Impossibility",
    "description": "Which assumptions about preference profiles and deterministic selection are required?",
    "cards": [
      {
        "title": "Unrestricted rankings",
        "body": "At least three alternatives may be ranked in any strict order."
      },
      {
        "title": "Incentive condition",
        "body": "Truthful reporting must never harm a voter under every profile."
      },
      {
        "title": "Impossibility",
        "body": "With onto deterministic selection, these assumptions force dictatorship if the rule is strategy-proof."
      }
    ],
    "note": "Randomized rules, restricted preference domains and alternative outcome structures are outside the standard theorem. The result does not specify practical manipulability, its frequency or the normative best voting rule."
  },
  "the-greater-fool-theory": {
    "kind": "conceptual",
    "title": "Underlying benefit → Fragility",
    "description": "Would the valuation make sense without anticipated resale to another buyer?",
    "cards": [
      {
        "title": "Underlying benefit",
        "body": "Use value or future cash flow can support a valuation."
      },
      {
        "title": "Resale expectation",
        "body": "Some valuations chiefly depend on future buyers."
      },
      {
        "title": "Fragility",
        "body": "A change in demand or liquidity can invalidate that premise."
      }
    ],
    "note": "A price increase does not itself prove a speculative bubble; beliefs about fundamentals may legitimately change. The concept is descriptive and contested in application, not investment or trading guidance."
  },
  "the-heckscher-ohlin-model": {
    "kind": "conceptual",
    "title": "Relative endowments → Relative costs and trade",
    "description": "Are factor abundance and factor intensity defined consistently across the compared economies?",
    "cards": [
      {
        "title": "Relative endowments",
        "body": "Countries differ in factor ratios."
      },
      {
        "title": "Factor intensity",
        "body": "Goods differ in input ratios under the model."
      },
      {
        "title": "Relative costs and trade",
        "body": "Endowments can influence comparative advantage, subject to assumptions."
      }
    ],
    "note": "Identical technology, preferences, competitive markets and absence of factor-intensity reversal are important standard assumptions. Transport costs, international factor mobility, supply chains, policy and productivity differences complicate empirical patterns."
  },
  "the-heckscher-ohlin-theorem": {
    "kind": "conceptual",
    "title": "Compare factor ratios → Conditional prediction",
    "description": "Is the country relatively abundant in the factor that the export uses relatively intensively?",
    "cards": [
      {
        "title": "Compare factor ratios",
        "body": "Identify relative abundance across countries."
      },
      {
        "title": "Compare sector input ratios",
        "body": "Identify the relatively intensive factor in each good."
      },
      {
        "title": "Conditional prediction",
        "body": "The abundant-factor-intensive good is exported under standard assumptions."
      }
    ],
    "note": "Factor-intensity ordering, identical technology, similar preferences and competitive markets are important restrictions. Actual trade data may not satisfy these conditions, and factor abundance is measured in multiple ways."
  },
  "the-ikea-effect": {
    "kind": "conceptual",
    "title": "Effort and completion → Comparison",
    "description": "Does the observed preference reflect self-production or a genuine difference in the finished item?",
    "cards": [
      {
        "title": "Effort and completion",
        "body": "The user contributes labor toward creating the object."
      },
      {
        "title": "Attachment",
        "body": "Successful work can create subjective value."
      },
      {
        "title": "Comparison",
        "body": "Control quality, ownership and time cost to assess the effect."
      }
    ],
    "note": "Unsuccessful assembly, frustration, quality differences and time costs may eliminate or reverse the effect. Individual and cultural variation is substantial, and subjective value is not an objective market price."
  },
  "the-impossible-trinity": {
    "kind": "conceptual",
    "title": "Fixed exchange rate + mobility → Peg + autonomy",
    "description": "Which policy objective is constrained by the other two, and how tightly?",
    "cards": [
      {
        "title": "Fixed exchange rate + mobility",
        "body": "Credible peg and free flows limit independent policy."
      },
      {
        "title": "Mobility + autonomy",
        "body": "Floating rates allow domestic policy more room."
      },
      {
        "title": "Peg + autonomy",
        "body": "Restrictions on flows may provide some policy space; intermediate regimes complicate boundaries."
      }
    ],
    "note": "Real regimes are not binary; capital controls, reserve buffers, risk premia, sterilization and credibility alter the degree of constraint. The framework does not specify the optimal regime or guarantee policy independence in a floating system."
  },
  "the-invisible-hand": {
    "kind": "conceptual",
    "title": "Individual choices → Conditions and omissions",
    "description": "Are all affected costs and benefits reflected in the signals guiding private choices?",
    "cards": [
      {
        "title": "Individual choices",
        "body": "People respond to local needs, prices and constraints."
      },
      {
        "title": "Coordination",
        "body": "Price and exchange signals can align production with demand."
      },
      {
        "title": "Conditions and omissions",
        "body": "Check market power, external effects and inequitable outcomes."
      }
    ],
    "note": "Social outcomes depend on competition, information, rights, public goods, external effects and distribution. The metaphor is not equivalent to the welfare theorems or proof that laissez-faire is optimal."
  },
  "the-iron-law-of-wages": {
    "kind": "conceptual",
    "title": "Historical wage rise → Modern qualifications",
    "description": "Which conditions of fixed resources and demographic behavior are assumed?",
    "cards": [
      {
        "title": "Historical wage rise",
        "body": "Higher real wages were assumed to increase population."
      },
      {
        "title": "Resource constraint",
        "body": "Fixed resources create pressure in the stylized model."
      },
      {
        "title": "Modern qualifications",
        "body": "Technology, fertility, bargaining and institutions can break the proposed feedback."
      }
    ],
    "note": "The doctrine is not a valid universal prediction of present-day wages and omits demographic transitions and institutions. Subsistence is context-dependent; historical correlation does not establish a necessary wage mechanism."
  },
  "the-kelly-criterion": {
    "kind": "conceptual",
    "title": "Fixed hypothetical outcomes → Model risk",
    "description": "How does uncertainty about the payoff distribution change the expected-log objective?",
    "cards": [
      {
        "title": "Fixed hypothetical outcomes",
        "body": "Specify probabilities and wealth multipliers in the abstract model."
      },
      {
        "title": "Log growth",
        "body": "Average the logarithms rather than arithmetic changes; large negative outcomes matter strongly."
      },
      {
        "title": "Model risk",
        "body": "Input uncertainty and constraints can invalidate the theoretical result."
      }
    ],
    "note": "Repeated independence, correctly known probabilities, payoff feasibility and the log-growth objective are restrictive assumptions. Large fluctuations, drawdowns, constraints and estimation error make the criterion unsuitable as standalone gambling or investment guidance."
  },
  "the-liquidity-trap": {
    "kind": "conceptual",
    "title": "Low short rates → Other channels",
    "description": "Which marginal transmission mechanism is weak, and what other channels remain?",
    "cards": [
      {
        "title": "Low short rates",
        "body": "Cash and short safe securities can be close substitutes."
      },
      {
        "title": "Weak conventional response",
        "body": "Changing liquidity composition may do little to spending."
      },
      {
        "title": "Other channels",
        "body": "Expectations, longer rates and fiscal conditions can still matter."
      }
    ],
    "note": "The exact effective lower bound varies, and negative nominal rates have occurred; zero is not a universal cutoff. Policy effects depend on expectations, financial intermediation, fiscal policy and institutions; monetary policy is not necessarily powerless."
  },
  "the-lucas-critique": {
    "kind": "conceptual",
    "title": "Old regime → New relationship",
    "description": "Why should an estimated historical coefficient remain valid after agents learn the new rule?",
    "cards": [
      {
        "title": "Old regime",
        "body": "Observed actions reflect past incentives and expectations."
      },
      {
        "title": "Rule change",
        "body": "A policy announcement changes those expectations or constraints."
      },
      {
        "title": "New relationship",
        "body": "Re-estimate response or justify why relevant structural mechanisms remain stable."
      }
    ],
    "note": "The critique does not make all empirical analysis impossible; stable mechanisms, experimental designs and structural models can aid inference. Structural parameters are also uncertain and may change with institutions or technology."
  },
  "the-lump-of-labour-fallacy": {
    "kind": "conceptual",
    "title": "Existing employment → New equilibrium",
    "description": "Am I assuming total work is fixed, or is there evidence that output and demand cannot change?",
    "cards": [
      {
        "title": "Existing employment",
        "body": "A labor market has a current number of jobs and hours."
      },
      {
        "title": "Change in participation or technology",
        "body": "Productivity, output and demand may respond."
      },
      {
        "title": "New equilibrium",
        "body": "Total work can change; local displacement and transition costs remain possible."
      }
    ],
    "note": "Short-run job openings and local capacity can be limited, with genuine displacement and distributional effects. Rejecting a fixed amount of work does not guarantee employment growth or justify ignoring transitional costs."
  },
  "the-malthusian-trap": {
    "kind": "conceptual",
    "title": "Productivity gain → Resource feedback or escape",
    "description": "Which resources are fixed, and how do fertility and productivity actually respond?",
    "cards": [
      {
        "title": "Productivity gain",
        "body": "Output per person initially rises."
      },
      {
        "title": "Demographic response",
        "body": "Population may increase under historical assumptions."
      },
      {
        "title": "Resource feedback or escape",
        "body": "Diminishing returns can offset gains; sustained technology and demographic change can alter the path."
      }
    ],
    "note": "The model omits modern productivity, trade, distribution, health and demographic changes; no inevitable subsistence prediction follows. Resource scarcity is shaped by institutions and access, not population alone; avoid treating human welfare as a simple mechanical outcome."
  },
  "the-permanent-income-hypothesis": {
    "kind": "conceptual",
    "title": "Current income → Consumption response",
    "description": "How persistent is the change expected to be, and can the household smooth consumption?",
    "cards": [
      {
        "title": "Current income",
        "body": "A payment may be transitory or sustained."
      },
      {
        "title": "Expected resources",
        "body": "Persistence changes the modeled lifetime budget."
      },
      {
        "title": "Consumption response",
        "body": "Smoothing depends on expectations, liquidity and preferences."
      }
    ],
    "note": "Liquidity constraints, uncertainty, behavioral factors and changing expectations can make transitory responses substantial. Estimating permanent income requires assumptions and expectations; the model is not personal financial guidance."
  },
  "the-principal-agent-problem": {
    "kind": "conceptual",
    "title": "Delegated objective → Governance",
    "description": "Does the performance measure reward the outcome that the principal actually values?",
    "cards": [
      {
        "title": "Delegated objective",
        "body": "A principal relies on an agent to make decisions."
      },
      {
        "title": "Information and incentives",
        "body": "Actions or quality may be difficult to verify."
      },
      {
        "title": "Governance",
        "body": "Combine appropriate discretion, monitoring, incentives and feedback."
      }
    ],
    "note": "Agents and principals can share objectives and possess useful professional discretion; monitoring itself can create burdens and distortions. Perfect alignment may be infeasible, and multiple principals or stakeholder goals complicate the model."
  },
  "the-resource-curse": {
    "kind": "conceptual",
    "title": "Resource opportunity → Institutions and outcomes",
    "description": "Does the evidence identify a resource effect or a correlated institutional and historical condition?",
    "cards": [
      {
        "title": "Resource opportunity",
        "body": "Natural resources generate potential revenue and productive value."
      },
      {
        "title": "Risk channels",
        "body": "Volatility, concentration or rent capture may alter incentives."
      },
      {
        "title": "Institutions and outcomes",
        "body": "Governance, investment and diversification shape whether benefits are sustained."
      }
    ],
    "note": "Resource abundance is not a destiny; selection, measurement, geography and institutional differences complicate causal research. Income, environmental costs, distribution and governance are distinct outcomes; no simple resource ranking follows."
  },
  "the-revelation-principle": {
    "kind": "conceptual",
    "title": "Indirect mechanism → Incentive condition",
    "description": "Can a direct report reproduce the original equilibrium outcome without creating a beneficial deviation?",
    "cards": [
      {
        "title": "Indirect mechanism",
        "body": "Private types induce equilibrium actions under stated rules."
      },
      {
        "title": "Direct mapping",
        "body": "The mechanism receives a type and simulates its equilibrium action."
      },
      {
        "title": "Incentive condition",
        "body": "Truthful reporting inherits the original no-profitable-deviation condition."
      }
    ],
    "note": "Dominant-strategy and Bayesian versions have different assumptions; equivalence is relative to the specified equilibrium and information structure. Direct mechanisms may require impractical information, computation, privacy safeguards or enforcement."
  },
  "the-second-welfare-theorem": {
    "kind": "conceptual",
    "title": "Choose an efficient allocation → Supporting prices",
    "description": "What redistribution and supporting prices would be required, and can they be implemented without changing incentives?",
    "cards": [
      {
        "title": "Choose an efficient allocation",
        "body": "Pareto efficiency alone does not settle equity."
      },
      {
        "title": "Redistribute initial resources",
        "body": "Lump-sum redistribution changes affordability in the ideal model."
      },
      {
        "title": "Supporting prices",
        "body": "Under convexity and regularity, competitive choices can reproduce the target."
      }
    ],
    "note": "The result requires stronger assumptions than the first theorem; technical cases may yield a price quasi-equilibrium needing further conditions. Information, political feasibility, nonconvexity, market power and externalities complicate actual redistribution and markets."
  },
  "the-tiebout-model": {
    "kind": "conceptual",
    "title": "Different bundles → Sorting and limits",
    "description": "Can households genuinely choose between jurisdictions without prohibitive constraints?",
    "cards": [
      {
        "title": "Different bundles",
        "body": "Communities offer varied services and tax arrangements."
      },
      {
        "title": "Residential choice",
        "body": "Mobility and information shape which choices are feasible."
      },
      {
        "title": "Sorting and limits",
        "body": "Compare revealed preferences with housing barriers, spillovers and equity."
      }
    ],
    "note": "Mobility and information are unequal; housing prices, exclusion, employment and spillovers complicate the mechanism. Sorting can produce segregation or inequality, so efficiency and fairness cannot be assumed."
  },
  "the-triffin-dilemma": {
    "kind": "conceptual",
    "title": "International liquidity demand → Tension and regime",
    "description": "Which historical or current commitment makes supplying international liquidity costly or constrained?",
    "cards": [
      {
        "title": "International liquidity demand",
        "body": "Other economies seek reserve assets and settlement capacity."
      },
      {
        "title": "Domestic commitments",
        "body": "Issuer policy and balance-sheet arrangements impose constraints."
      },
      {
        "title": "Tension and regime",
        "body": "Gold convertibility created a particular historical conflict; modern mechanisms differ."
      }
    ],
    "note": "The original dilemma was specific to historical institutional arrangements; modern fiat systems differ. International liquidity can be supplied through multiple channels, and deficits or crises are not mechanically inevitable."
  },
  "veblen-good": {
    "kind": "conceptual",
    "title": "Price change → Net response",
    "description": "Does price itself change perceived status holding product and availability constant?",
    "cards": [
      {
        "title": "Price change",
        "body": "The purchase requires giving up more monetary resources."
      },
      {
        "title": "Signal value",
        "body": "Price may be interpreted as prestige or exclusivity."
      },
      {
        "title": "Net response",
        "body": "Only a sufficiently strong signaling effect outweighs other demand effects."
      }
    ],
    "note": "Higher price and higher quantity can reflect demand shifts, supply changes or quality differences rather than a Veblen demand curve. Status preferences vary and budget constraints still matter; the effect is not the same as a Giffen good's income mechanism."
  }
};
export const ECONOMICS_VISUALS=Object.fromEntries(Object.entries({...ECONOMICS_MODELS,...diagrams}).map(([slug,model])=>["economics-"+slug,model]));
