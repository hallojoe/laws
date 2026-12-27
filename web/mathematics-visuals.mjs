// Individually drafted mathematical explanations and teaching models.
import {MATHEMATICS_MODELS} from "./mathematics-models.mjs";
const diagrams={
  "banach-tarski-paradox": {
    "kind": "conceptual",
    "title": "Explore the mathematical structure",
    "description": "Which assumption about assigning volume to arbitrary subsets fails in the paradox?",
    "cards": [
      {
        "title": "Original ball",
        "body": "A geometric ball is viewed as an uncountably infinite set of points, not a physical substance."
      },
      {
        "title": "Nonmeasurable partition",
        "body": "The mathematical pieces exploit choices across rotational orbits and do not all possess ordinary volume."
      },
      {
        "title": "Rigid reassembly",
        "body": "Two congruent balls result in the mathematical construction; no volume accounting contradiction applies to nonmeasurable pieces."
      }
    ],
    "note": "No finite physical cutting or material replication is implied; the pieces are highly nonconstructive sets of points. The theorem depends on the specified dimension, permitted transformations and set-theoretic assumptions. Ordinary measurable pieces preserve volume."
  },
  "hilberts-problems": {
    "kind": "conceptual",
    "title": "Explore the mathematical structure",
    "description": "How does a negative solution or an independence result answer a research problem differently from constructing an object?",
    "cards": [
      {
        "title": "1900 research agenda",
        "body": "Twenty-three published problems spanned distinct mathematical disciplines; not all were presented orally."
      },
      {
        "title": "Different types of resolution",
        "body": "Some yield proofs, some impossibility results or independence, and others inspire new formulations."
      },
      {
        "title": "Long-term impact",
        "body": "Examples include computability from problem 10 and modern set theory from problem 1."
      }
    ],
    "note": "The list is historical, not a complete catalogue of modern mathematics, and the status of some broadly formulated problems is nuanced. Do not confuse it with the seven Millennium Prize Problems selected a century later."
  },
  "the-berry-paradox": {
    "kind": "conceptual",
    "title": "Explore the mathematical structure",
    "description": "Is the expression identifying the least unnamed integer itself an allowed short description in the stipulated system?",
    "cards": [
      {
        "title": "Bounded description language",
        "body": "There are finitely many strings shorter than the chosen length in a fixed finite alphabet."
      },
      {
        "title": "Least missing number",
        "body": "If each admissible expression names at most one integer, some integer lacks an admissible short name."
      },
      {
        "title": "Self-reference issue",
        "body": "The phrase describing that missing integer appears to name it; clarify whether the phrase belongs to the counted language."
      }
    ],
    "note": "Natural-language descriptions may be ambiguous and depend on context and background knowledge. The paradox does not show that integers or syntax are inconsistent; it reveals problems with an unrestricted notion of definability and the required expressive assumptions."
  },
  "the-classification-of-finite-simple-groups": {
    "kind": "conceptual",
    "title": "Explore the mathematical structure",
    "description": "Why is having the same composition factors not enough to determine the entire structure of a group?",
    "cards": [
      {
        "title": "Simple groups",
        "body": "No proper nontrivial normal subgroup; these are possible simple factors in a composition series."
      },
      {
        "title": "Infinite families",
        "body": "Prime-order cyclic, alternating groups in degree at least five, and finite simple groups of Lie type."
      },
      {
        "title": "Exceptional list",
        "body": "Twenty-six sporadic isomorphism types complete the standard list, subject to conventions for exceptional small cases."
      }
    ],
    "note": "Groups can share composition factors without being isomorphic, since extensions matter. Some small-degree and small-field descriptions overlap or have exceptions; the full precise classification uses conventions about simple quotients. The theorem relies on a large body of proofs rather than one elementary calculation."
  },
  "the-continuum-hypothesis": {
    "kind": "conceptual",
    "title": "Explore the mathematical structure",
    "description": "Which assumption about infinite sets would be needed to decide CH beyond the standard ZFC axioms?",
    "cards": [
      {
        "title": "Countable size",
        "body": "The integers have cardinality ℵ₀; finite and countable differences do not introduce a new uncountable size."
      },
      {
        "title": "Continuum",
        "body": "The reals have cardinality two raised to ℵ₀, strictly above ℵ₀ by Cantor’s theorem."
      },
      {
        "title": "Alternative models",
        "body": "Assuming ZFC is consistent, both CH and not-CH are consistent with ZFC in the relative-consistency sense."
      }
    ],
    "note": "The independence result is relative to the consistency of ZFC; it is not evidence that the hypothesis is meaningless or that both sides hold in the same model. Additional axioms may settle CH and raise separate questions about their justification."
  },
  "the-hodge-conjecture": {
    "kind": "conceptual",
    "title": "Explore the mathematical structure",
    "description": "Which condition identifies a rational Hodge class, and why is possessing that condition not already a construction of an algebraic cycle?",
    "cards": [
      {
        "title": "Algebraic geometry",
        "body": "Subvarieties cut out by polynomial relations define algebraic cycles of the specified codimension."
      },
      {
        "title": "Cohomology and type",
        "body": "Cycle classes land in the rational part of the corresponding Hodge component."
      },
      {
        "title": "Conjectural reverse direction",
        "body": "Every rational class of that type should be a rational combination of algebraic cycle classes."
      }
    ],
    "note": "The conjecture concerns rational classes and smooth complex projective varieties; arbitrary integral versions fail and arbitrary complex manifolds are outside the statement. Examples in low codimension or special varieties do not prove all cases. Clay's current prize list classifies it as unsolved."
  },
  "the-langlands-program": {
    "kind": "conceptual",
    "title": "Explore the mathematical structure",
    "description": "What invariant or structural information is supposed to correspond on the two sides of a particular Langlands statement?",
    "cards": [
      {
        "title": "Arithmetic side",
        "body": "Number fields and their Galois representations encode information about arithmetic symmetries."
      },
      {
        "title": "Automorphic side",
        "body": "Representations and forms on algebraic groups encode harmonic-analytic information."
      },
      {
        "title": "Correspondence",
        "body": "Matching compatible structures is the aim of many precisely formulated conjectures and established special cases."
      }
    ],
    "note": "One correspondence cannot be used to claim all parts of the program are proved. The arithmetic, geometric, local and global formulations have different objects and assumptions; the analogies are not literal identities of all structures."
  },
  "the-poincare-conjecture": {
    "kind": "conceptual",
    "title": "Explore the mathematical structure",
    "description": "Why is the three-sphere a three-dimensional manifold even though its usual coordinate representation is in four dimensions?",
    "cards": [
      {
        "title": "Intrinsic topology",
        "body": "The hypotheses concern a compact three-dimensional manifold without boundary and contractibility of every loop."
      },
      {
        "title": "Geometric analysis",
        "body": "Ricci flow and control of singularities connect metric evolution to topology in the proof."
      },
      {
        "title": "Classification result",
        "body": "All spaces satisfying the stated conditions are homeomorphic to S³, not to the ordinary two-dimensional sphere."
      }
    ],
    "note": "Closed means compact without boundary, and simple connectivity is essential; other closed three-manifolds need not be three-spheres. The two-dimensional sphere-versus-torus analogy is only a conceptual aid. The result does not say all hole-free solid objects in Euclidean space have the same topology."
  }
};
export const MATHEMATICS_VISUALS=Object.fromEntries(Object.entries({...diagrams,...MATHEMATICS_MODELS}).map(([slug,model])=>["mathematics-"+slug,model]));
