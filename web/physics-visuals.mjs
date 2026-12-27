import {PHYSICS_MODELS} from "./physics-models.mjs";
const card=(title,body)=>({title,body});
const diagram=(title,description,cards,note)=>({kind:"conceptual",title,description,cards,note});
const diagrams={
 "metamerism":diagram("One match, different spectra","Compare why two colored samples can match under one illuminant but diverge under another.",[
  card("Different reflectances","The two materials reflect different fractions of light across wavelengths. An RGB swatch alone does not capture those curves."),
  card("Equal tristimulus response","Under a selected light and standard observer, weighted integrals of the reflected spectra can give equal tristimulus values."),
  card("Change the illuminant","A new illumination spectrum reweights the reflectances. The integrated responses can now differ and the visual match can break.")],
  "Qualitative colorimetric illustration. A measured prediction needs spectral data, standard color matching functions, illuminant and viewing conditions; fabricated RGB patches would not establish a true metameric match."),
 "noethers-theorem":diagram("Symmetry and the associated conserved quantity","Three familiar continuous symmetries and the charges they imply for suitable variational systems.",[
  card("Time translation → energy","Shifting when the entire experiment occurs leaves an autonomous action unchanged; the corresponding energy-like quantity is conserved."),
  card("Space translation → momentum","Translating the whole isolated system without changing its action gives a conserved component of total momentum."),
  card("Rotation → angular momentum","Rotating the whole system continuously leaves a rotationally invariant action unchanged; the associated angular momentum is conserved.")],
  "Noether's first theorem is a mathematical statement about differentiable symmetries of an action, possibly up to a boundary term. External driving, boundary conditions and local gauge symmetries need careful treatment."),
 "schrodingers-cat":diagram("From microscopic alternative to macroscopic record","A two-state pointer, coherence and decoherence, without treating conscious observation as a physical mechanism.",[
  card("Coherent alternatives","Prepare a two-state quantum system with complex amplitudes for alternatives 0 and 1; individual outcome probabilities follow the Born rule."),
  card("Correlated pointer","Unitary interaction correlates alternative 0 with record A and alternative 1 with B. The combined description can remain entangled."),
  card("Environment and records","Environmental states become correlated with the pointer records. Their near-orthogonality suppresses interference in the reduced pointer state.")],
  "This is a conceptual measurement illustration, not a physical animal experiment. Decoherence explains suppression of local interference; interpretations of definite single outcomes differ."),
 "the-brazil-nut-effect":diagram("How shaking can separate a granular mixture","Track a possible percolation-driven mechanism rather than assume that big particles always rise.",[
  card("Agitation opens gaps","Repeated rearrangements create voids between grains and allow particles to shift under gravity."),
  card("Size-dependent percolation","Smaller grains can settle into narrow openings that larger grains cannot enter, sometimes progressively raising larger grains relative to the bed."),
  card("Possible reverse segregation","Density, convection, packing and the vibration regime can reverse or suppress the effect; the outcome is not set by size alone.")],
  "Mechanism sketch only. A predictive simulation would require contact properties, density, particle shapes, vessel geometry and vibration conditions."),
 "the-coanda-effect":diagram("From nearby jet to surface attachment","Follow an idealized jet's interaction with a nearby surface.",[
  card("Entrainment","A jet exchanges momentum with surrounding fluid and draws additional fluid toward itself. A nearby wall restricts entrainment on one side."),
  card("Curved flow","The resulting pressure field can produce normal acceleration and bend the jet along a curved surface."),
  card("Possible separation","Strong adverse pressure gradients, tight curvature or different flow conditions can cause separation and prevent sustained attachment.")],
  "Conceptual flow sequence, not a calculation of attachment angle or force. A quantitative prediction requires flow fields, geometry, conditions and validated physics."),
 "the-leidenfrost-effect":diagram("Three boiling regimes","Compare direct liquid contact, transitional vapor patches and a film-boiling state qualitatively.",[
  card("Nucleate boiling","Liquid contacts the surface and vapor bubbles nucleate locally; heat transfer can be effective."),
  card("Transition boiling","Intermittent vapor regions interrupt liquid contact. Heat flux may decrease as surface temperature increases across this unstable regime."),
  card("Film boiling","A sustained vapor layer can separate the liquid from the surface, reducing direct contact and changing evaporation and motion.")],
  "Ordering is schematic and no universal temperatures or safe handling thresholds are implied. Liquid properties, surface condition, pressure, impact and geometry determine the actual boiling curve.")
};
const all={...PHYSICS_MODELS,...diagrams};
export const PHYSICS_VISUALS=Object.fromEntries(Object.entries(all).map(([slug,cfg])=>["physics-"+slug,cfg]));
