import {CHEMISTRY_MODELS} from "./chemistry-models.mjs";
const card=(title,body)=>({title,body});
const diagram=(title,description,cards,note)=>({kind:"conceptual",title,description,cards,note});
const diagrams={
 "baldwins-rules":diagram("Ring closure geometry matters","Compare ring size, closure topology and attacked center before predicting favorability.",[
 card("5-exo-trig","A tether can often approach a trigonal center with favorable orbital alignment to make a five-membered ring by exo closure."),
 card("5-endo-trig","In the ordinary classification, the endo approach to a trigonal center is generally disfavored for a five-membered ring."),
 card("6-endo-trig","Changing ring size can allow a different approach geometry and make the corresponding six-membered endo closure favorable.")],"These are conventional stereoelectronic guidelines, not guaranteed rates or yields. Substrate structure and mechanism can create exceptions."),
 "bredts-rule":diagram("Bridgehead constraint versus alkene geometry","Contrast an ordinary planar π bond with a geometrically strained bridgehead alkene.",[
 card("Ordinary alkene","Near-planar neighboring p orbitals overlap efficiently and stabilize the π bond."),
 card("Small bridged framework","Rigid connections can twist and pyramidize the double bond at a bridgehead, increasing distortion energy."),
 card("Transient counterexample","A strained anti-Bredt olefin can exist transiently and be captured, as demonstrated in 2024; stable isolation is a different question.")],"This is a structural stability heuristic, not a universal prohibition or a practical synthesis procedure."),
 "caramelization":diagram("Sugar changes without an amino reactant","Follow the chemical classes of changes associated with caramelization.",[
 card("Sugar-rich starting material","Sugars undergo thermal transformation, independently of an amino reactant."),
 card("Decomposition and rearrangement","Multiple dehydration, fragmentation and rearrangement pathways generate many flavor-active compounds."),
 card("Color and aroma","Further reactions produce colored compounds and a complex aroma profile; composition depends on the system.")],"Caramelization is not one elementary reaction and is distinct from Maillard chemistry. This schematic supplies neither heating instructions nor safety thresholds."),
 "curing":diagram("Curing changes a food matrix through multiple mechanisms","Separate effects rather than assume that visible changes establish preservation.",[
 card("Water activity","Dissolved solutes can alter the chemical potential of water, affecting microbial and chemical processes."),
 card("Color and flavor chemistry","Some curing systems change pigment chemistry and introduce characteristic sensory qualities."),
 card("Safety is a separate question","Microbial hazards require validated process controls; color, flavor and saltiness alone cannot demonstrate safety.")],"Conceptual food chemistry only. No ingredient amounts, timing, process conditions or preservation recommendations; use validated official guidance."),
 "enzymatic-browning":diagram("Tissue disruption enables enzymatic browning","Track a familiar color change in fruit.",[
 card("Compartmentalized tissue","Enzymes and phenolic substrates may be separated in intact plant cells."),
 card("Exposure and oxidation","Cell damage can bring enzyme, substrate and oxygen together; polyphenol oxidase can form reactive quinones."),
 card("Further reactions","Quinones can react with other molecules and form complex colored products.")],"Rates and products depend on tissue, enzymes, oxygen and environment. Brown color alone is not a measure of food safety."),
 "fajans-rules":diagram("Polarization increases shared-electron character","Consider how cation and anion characteristics affect an idealized ionic pair.",[
 card("Small, highly charged cation","A concentrated electric field can pull and distort a neighboring anion's electron distribution."),
 card("Large, polarizable anion","A diffuse electron cloud is more easily distorted; electron density becomes less ideally localized."),
 card("Mixed bonding character","Real bonds lie on a continuum; the extent of polarization helps explain deviations from a simple ionic picture.")],"Qualitative heuristic, not a numerical covalency scale or determination of all properties of a crystal or molecule."),
 "gelatinization":diagram("Starch granules change as water and energy enter","Compare ordered granules with a swollen, partially disorganized starch system.",[
 card("Native starch","Granules contain partially ordered regions formed by amylose and amylopectin."),
 card("Hydration and swelling","Water and thermal energy disrupt some ordered structures, permitting swelling and chain mobility."),
 card("Changed material behavior","Dispersed chains and swollen granules alter viscosity; subsequent cooling and aging can produce further structural changes.")],"Gelatinization depends on starch source, moisture and heating history. Viscosity is not direct evidence of a universal gelatinization point."),
 "hammonds-postulate":diagram("Energy proximity and transition-state resemblance","Compare elementary reaction steps rather than whole reaction sequences.",[
 card("Strongly exergonic step","The transition state is often relatively reactant-like along the relevant reaction coordinate."),
 card("Nearly thermoneutral step","The energy difference alone offers less guidance about which structure dominates the transition state."),
 card("Strongly endergonic step","The transition state is often more product-like in the relevant structural features.")],"Hammond's postulate concerns resemblance between nearby-energy structures, not an exact transition-state geometry, barrier, reaction rate or proof of mechanism."),
 "hofmanns-rule":diagram("Competing elimination products","Contrast statistical product possibilities with steric and mechanistic preferences.",[
 card("Available β sites","An elimination can have different β hydrogen positions, leading to different alkene connectivities."),
 card("Less substituted pathway","Some elimination regimes favor the less substituted alkene because the relevant approach or mechanism favors that site."),
 card("Competing factors","Leaving group, stereoelectronic accessibility and substrate structure can reverse the preference.")],"A regiochemical tendency, not a universal product prediction; no conditions, recipe or quantitative yield are supplied."),
 "markovnikovs-rule":diagram("Two orientations of addition","A schematic unsymmetrical alkene and competing orientations.",[
 card("Unsymmetrical starting structure","The two alkene carbons have distinct substitution patterns."),
 card("Conventional polar pathway","For many polar additions, the pathway favors development of positive charge at the better-stabilized position."),
 card("Mechanism changes selectivity","Radical or concerted pathways can yield a different orientation; regiochemistry must follow the actual mechanism.")],"A guideline for specific addition mechanisms, not a prediction for every reagent or substrate, and not an experimental procedure."),
 "the-gluten-network":diagram("From proteins to a viscoelastic network","Distinguish different contributions to the properties of wheat dough.",[
 card("Hydrated proteins","Glutenin and gliadin fractions participate in interactions as hydrated proteins become more mobile."),
 card("Network formation","Intermolecular interactions and disulfide-linked glutenin structures contribute to connectivity and elasticity."),
 card("Viscoelastic behavior","The network can stretch and resist deformation; composition and mechanical history change its response.")],"Simplified materials-science sketch; neither all cereal proteins nor all baked products form an equivalent network."),
 "the-hsab-principle":diagram("Compare hard and soft interaction tendencies","Separate charge density from polarizability when comparing Lewis acid–base partners.",[
 card("Hard partners","Relatively small, weakly polarizable species often favor primarily electrostatic hard–hard interactions."),
 card("Soft partners","More polarizable partners often favor interactions with greater shared-electron character."),
 card("Competition and context","Solvation, geometry, ligand fields, entropy and other effects can outweigh the HSAB matching tendency.")],"HSAB is a qualitative preference framework, not a universal ordering of binding strength, rates or equilibrium constants."),
 "the-maillard-reaction":diagram("Reducing sugar plus amino compound","Follow the broad reaction network associated with nonenzymatic browning.",[
 card("Initial carbonyl–amino chemistry","A reducing sugar's reactive carbonyl form can interact with an amino group."),
 card("Rearrangements and breakdown","Subsequent transformations generate multiple intermediate carbonyls and other flavor precursors."),
 card("Aroma and color","Later reactions can generate diverse volatile and colored compounds, not a single uniform product.")],"Maillard chemistry depends on composition, water activity and thermal history. Brownness is neither a universal reaction measure nor a food safety indicator."),
 "the-octet-rule":diagram("Compare Lewis electron counts","Three examples show why the octet rule is a guideline rather than an absolute universal law.",[
 card("Carbon in methane","Four shared electron pairs count as eight valence-shell electrons around carbon; hydrogen follows a duet."),
 card("Oxygen in water","Two bonds and two lone pairs give eight electrons around the oxygen in its ordinary Lewis representation."),
 card("Boron in BF₃","The neutral Lewis depiction can place only six electrons around boron; electron-deficient, radical and hypervalent cases require additional models.")],"Lewis counts are a representation rather than literal spatial electron ownership. Resonance and molecular orbital descriptions refine bonding."),
 "the-smoke-point":diagram("Heating and visible smoke are different from a safety limit","Separate physical observations from a single universal chemical threshold.",[
 card("Oil composition","Free fatty acids and other components vary among oils and with prior history."),
 card("Thermal changes","Volatile products and aerosols may form as physical and chemical changes progress."),
 card("Observed smoke","The test endpoint depends on method and sample; oxidative deterioration can occur before visible smoke.")],"Smoke point is an operational observation, not a guarantee of safety, nutritional quality or a universal cooking-temperature recommendation."),
 "the-woodward-hoffmann-rules":diagram("Orbital symmetry changes allowed pathways","Compare idealized electrocyclic symmetry correlations.",[
 card("Thermal 4π system","For an ordinary concerted electrocyclic correlation using four π electrons, the thermal allowed mode is conrotatory."),
 card("Thermal 6π system","For six π electrons under corresponding assumptions, the allowed thermal mode is disrotatory."),
 card("Photochemical excitation","The conventional selection reverses for the corresponding simple excited-state electrocyclic case; other reaction classes use different correlations.")],"Selection rules classify symmetry allowance in a specified electronic state and mechanism, not guaranteed reactivity, rates or products."),
 "wohlers-urea-synthesis":diagram("A chemical transformation changes a scientific idea","Place Wöhler's result in the longer history of organic chemistry.",[
 card("Earlier distinction","Many nineteenth-century chemists understood substances associated with living organisms through concepts of vital forces."),
 card("Laboratory transformation","Wöhler reported urea obtained from a substance then understood as inorganic, challenging a simple categorical boundary."),
 card("Gradual conceptual change","The result became an influential episode in the growth of organic synthesis; vitalism did not disappear instantly.")],"Historical conceptual diagram, not a reconstruction of laboratory operations or the claim that one experiment alone ended vitalism."),
 "zaitsevs-rule":diagram("Substitution and elimination regioselectivity","Compare competing β positions without assuming universal predominance.",[
 card("Alternative alkene products","Different available β positions can give different double-bond substitution patterns."),
 card("More substituted tendency","In many ordinary elimination regimes, the more substituted alkene is favored because of relative product or pathway energetics."),
 card("Alternative preference","Steric factors, leaving group effects and antiperiplanar geometry can instead favor a less substituted or otherwise different product.")],"This empirical regiochemical rule does not replace a stereochemical mechanism or experimentally measured selectivity.")
};
const all={...CHEMISTRY_MODELS,...diagrams};
export const CHEMISTRY_VISUALS=Object.fromEntries(Object.entries(all).map(([slug,cfg])=>["chemistry-"+slug,cfg]));
