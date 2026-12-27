import {EARTH_SCIENCE_MODELS} from "./earth-science-models.mjs";
const card=(title,body)=>({title,body});
const diagram=(title,description,cards,note)=>({kind:"conceptual",title,description,cards,note});
const diagrams={
 "continental-drift":diagram("How separate evidence converged on plate motion","Three complementary kinds of historical evidence.",[
 card("Continental clues","Fossils, dated rocks and paleoclimate indicators match across separated continents when restored to appropriate positions."),
 card("Ocean-floor evidence","The distribution of ocean-floor ages and paired magnetic stripes around spreading ridges records repeated creation of new oceanic crust."),
 card("Modern plate framework","Spreading, subduction and measured relative plate motions explain continental movement within a wider system of oceanic and continental lithosphere.")
 ],"A historical evidence sequence, not a reconstruction of actual coastlines. Modern reconstructions use many constraints and contain uncertainties."),
 "the-fujita-scale":diagram("From damage to an inferred intensity","Three steps distinguish a professional survey from a direct wind measurement.",[
 card("Identify the indicator","Construction type, condition and exposure matter; comparable damage may occur under different winds."),
 card("Assess degree of damage","Surveyed effects are considered using standardized indicators and ranges. Some paths have few usable indicators."),
 card("Report an estimated rating","The original F scale and updated EF scale differ. An assigned category is not a measurement of peak winds at every point.")
 ],"Qualitative survey logic, not a rating calculator, structural assessment, wind forecast or immediate safety guidance."),
 "the-gaia-hypothesis":diagram("Biological coupling is not automatically planetary regulation","Separate observed exchanges from hypotheses about feedback.",[
 card("Life changes environment","Photosynthesis, respiration, weathering and ecosystem activity influence atmospheric gases and chemical cycles."),
 card("Environment changes life","Temperature, nutrients, water and chemical conditions affect organisms and alter biological processes in turn."),
 card("Test the loop","Feedback may oppose a disturbance, amplify it or change sign. Neither coupling nor biological activity alone proves globally favorable regulation.")
 ],"Earth-system coupling is well documented; universal homeostasis and purposeful optimization are not established. Any proposed feedback must be tested."),
 "the-great-oxidation-event":diagram("A change in sources, sinks and the geological record","Conceptual history rather than a numerical oxygen reconstruction.",[
 card("Oxygen produced","Early oxygenic photosynthesis likely generated oxygen before it accumulated globally; reactions with reduced substances consumed much of it."),
 card("Net accumulation","As the balance of production and consumption changed, atmospheric oxygen rose over a prolonged interval, with fluctuations."),
 card("Geochemical traces","Sulfur isotope patterns and redox-sensitive mineral assemblages record altered surface chemistry and help constrain the transition.")
 ],"Around 2.4 billion years ago marks an approximate transition, not an instantaneous jump to modern oxygen levels. No quantitative atmospheric history is implied."),
 "the-uniformitarian-principle":diagram("Infer past processes from present evidence","A method for connecting observable mechanisms and ancient traces.",[
 card("Observe the process","Water currents, erosion, sedimentation, volcanism and impacts produce characteristic physical effects under known conditions."),
 card("Compare the ancient trace","Structures and deposits can indicate analogous mechanisms, while differences in environment, rate or magnitude are investigated."),
 card("Test competing explanations","Dates, stratigraphic context and independent physical evidence can distinguish similar-looking deposits from different processes.")
 ],"Same physical laws do not mandate identical rates or modern conditions. Rapid catastrophic events are fully compatible with modern geological inference.")
};
const all={...EARTH_SCIENCE_MODELS,...diagrams};
export const EARTH_SCIENCE_VISUALS=Object.fromEntries(Object.entries(all).map(([slug,cfg])=>["earth-science-"+slug,cfg]));
