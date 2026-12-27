// Law teaching illustrations are descriptive and use fictional scenarios.
// They do not decide actual custody, liability, guilt, admissibility or precedent.
const card=(title,body)=>({title,body});
const diagram=(title,description,cards,note)=>({kind:"conceptual",title,description,cards,note});
const m=(label,value)=>({label,value:String(value)});
const choice=(id,label,min,max,value)=>({id,label,min,max,value,unit:"",step:1});
const interactive=(title,description,controls,compute,draw,caption)=>({
 kind:"interactive",title,description,controls,compute,
 supplement:{
  markup:()=>'<div class="tech-networks physics-diagram law-diagram"><figure><canvas data-law-canvas data-network-canvas role="img"></canvas><figcaption>'+caption+'</figcaption></figure></div>',
  mount(section){
   const c=section.querySelector("[data-law-canvas]");let result;
   const paint=()=>{if(!result||!c)return;const r=c.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(devicePixelRatio||1,2),w=r.width,h=r.height,z=Math.min(w/480,h/250);c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const ctx=c.getContext("2d");if(!ctx)return;ctx.scale(dpr,dpr);ctx.fillStyle="#f5f4ee";ctx.fillRect(0,0,w,h);ctx.translate((w-480*z)/2,(h-250*z)/2);ctx.scale(z,z);ctx.font="15px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";draw(ctx,result.scene);c.setAttribute("aria-label",result.scene.alt);};
   return {update(r){result=r;paint();},paint};
  }
 }
});
const ink="#28352e",green="#4b8969",blue="#6289b3",warm="#b98549",light="#e3e9e3",paper="#f5f4ee";
const rect=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
const text=(c,t,x,y,color=ink,size=16)=>{c.fillStyle=color;c.font=size+"px system-ui";c.fillText(String(t),x,y);};
const line=(c,x,y,a,b,color=ink,width=2,dash=false)=>{c.setLineDash(dash?[5,5]:[]);c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.setLineDash([]);};
const arrow=(c,x,y,a,b,color=ink,dash=false)=>{line(c,x,y,a,b,color,2,dash);const u=Math.atan2(b-y,a-x);line(c,a,b,a-9*Math.cos(u-.5),b-9*Math.sin(u-.5),color,2);line(c,a,b,a-9*Math.cos(u+.5),b-9*Math.sin(u+.5),color,2);};
const box=(c,x,y,w,h,labels,fill=light,fg=ink)=>{rect(c,x,y,w,h,fill);for(let n=0;n<labels.length;n++)text(c,labels[n],x+w/2,y+h/2+(n-(labels.length-1)/2)*20,fg,15);};
// Educational scenarios, not tests of legal elements in a real statute.
const mentalStates=[
 {name:"Purpose",focus:"Conscious objective",example:"Aims to produce the result",details:["Conscious aim","to produce a result"]},
 {name:"Knowledge",focus:"Awareness",example:"Awareness of a relevant fact",details:["Aware of","a relevant fact"]},
 {name:"Recklessness",focus:"Conscious disregard of a qualifying risk",example:"Aware of a modeled qualifying risk",details:["Recognizes a risk","and disregards it"]},
 {name:"Negligence",focus:"Failure to perceive a qualifying risk",example:"Fails to recognize a modeled qualifying risk",details:["Does not perceive","a qualifying risk"]}
];
const authorities=[
 {label:"Higher court A",description:"Same fictional hierarchy",rel:"Controlling under the stated assumptions"},
 {label:"External court C",description:"Separate fictional hierarchy",rel:"Potentially persuasive, not controlling"}
];
const provenance=[
 {label:"Dependent pathway",relationship:"Later item linked to earlier source",explanation:"Derivative-evidence issue"},
 {label:"Separate pathway",relationship:"Distinct stipulated source",explanation:"Independent-source issue"},
 {label:"Relationship unresolved",relationship:"Only sequence is known",explanation:"More facts needed"}
];
const models={
 "mens-rea":interactive("Compare four culpability concepts","Choose a label from a common U.S. criminal-law teaching framework. No actual offense or defendant is modeled.",[choice("i","Concept (1 purpose · 2 knowledge · 3 recklessness · 4 negligence)",1,4,2)],v=>{
  const k=Math.round(v.i)-1,o=mentalStates[k];return {metrics:[m("Selected concept",o.name),m("Distinction",o.focus),m("Fictional description",o.example),m("Legal outcome","Not assessed")],scene:{i:k,alt:"Four illustrative mental-state terms; "+o.name+" selected: "+o.focus+". The legal outcome is not assessed."},note:"Terminology and thresholds vary by statute and jurisdiction; the cards are separate concepts, not a measured scale or an offense-element test. Whether duties, prohibited conduct and other elements are met is not assessed."};
 },(c,o)=>{
  text(c,"Distinct mental-state concepts",240,23,ink,18);
  for(let i=0;i<4;i++){const x=14+(i%2)*232,y=49+Math.floor(i/2)*83,sel=i===o.i;
   box(c,x,y,220,72,[mentalStates[i].name,...mentalStates[i].details],sel?green:light,sel?"#ffffff":ink);
  }
  text(c,"No ranking of guilt · no outcome assessed",240,238,ink,14);
 },"Qualitative comparison of mental-state terms, not an ordered culpability score."),
 "stare-decisis":interactive("Compare the origin of precedent","Two fictional court hierarchies. Assume the decision is current, the holding applicable, and vertical precedent applies within the first hierarchy.",[choice("i","Earlier decision (1 higher court A · 2 external court C)",1,2,1)],v=>{
  const k=Math.round(v.i)-1,o=authorities[k];return {metrics:[m("Earlier decision",o.label),m("Relationship",o.description),m("Illustrative authority",o.rel),m("Actual case outcome","Not assessed")],scene:{i:k,alt:"Fictional court A is above trial court B; separate external court C is outside the hierarchy. Selected "+o.label+": "+o.rel+"."},note:"A deliberately assumed court structure; currentness, governing law, material facts, holding, exceptions and hierarchy must be evaluated in actual cases. It is not a legal research, citation or case-outcome tool."};
 },(c,o)=>{
  text(c,"First hierarchy",133,20,ink,16);text(c,"Separate hierarchy",349,20,ink,16);
  box(c,36,45,190,69,["Higher court A","Applicable holding"],o.i===0?green:light,o.i===0?"#fff":ink);
  box(c,254,45,190,69,["External court C","Similar issue"],o.i===1?blue:light,o.i===1?"#fff":ink);
  arrow(c,131,114,131,158,o.i===0?green:ink,false);
  arrow(c,349,114,221,158,o.i===1?blue:"#9caaa0",true);
  box(c,36,158,190,62,["Trial court B","Later question"]);
  text(c,"Solid: vertical",346,179,green,14);text(c,"Dashed: persuasive",346,200,blue,14);
  text(c,"Fictional structure · holding assumed relevant",240,239,ink,13);
 },"The highlighted source changes; the hypothetical hierarchy does not. No ruling is predicted."),
 "the-fruit-of-the-poisonous-tree":interactive("Trace a stipulated evidence relationship","Compare three invented relationships among an earlier unlawful event, a separate source and a later item. This is not an admissibility test.",[choice("i","Relationship (1 dependent · 2 separate · 3 unresolved)",1,3,1)],v=>{
  const k=Math.round(v.i)-1,o=provenance[k];return {metrics:[m("Selected relationship",o.label),m("Stipulated facts",o.relationship),m("Conceptual question",o.explanation),m("Admissibility","Not assessed")],scene:{i:k,alt:"An earlier unlawful event and separate source are shown above a later item. Selected "+o.label+". "+o.relationship+". Admissibility is not assessed."},note:"U.S. Fourth Amendment educational schematic with invented premises, no details of investigative techniques. Dependent, independent and uncertain connections raise different inquiries; applicable doctrine, exceptions, evidence and facts determine the actual legal question."};
 },(c,o)=>{
  text(c,"Possible source relationships",240,22,ink,17);
  box(c,24,46,202,66,["Earlier unlawful","event"],o.i===0?warm:light,o.i===0?"#fff":ink);
  box(c,254,46,202,66,["Separate stipulated","source"],o.i===1?green:light,o.i===1?"#fff":ink);
  if(o.i===0)arrow(c,125,112,210,157,warm);
  else if(o.i===1)arrow(c,355,112,270,157,green);
  else{line(c,125,112,210,157,"#89968d",2,true);line(c,355,112,270,157,"#89968d",2,true);text(c,"?",240,135,ink,20);}
  box(c,144,157,192,60,["Later item","of evidence"]);
  text(c,"Link shown only as stipulated",240,237,ink,14);
 },"Source relationships only. A link or lack of a link does not decide admissibility.")
};
const diagrams={
 "double-jeopardy":diagram("Separate earlier outcomes from successive proceedings","Three legal questions about a fictional prior proceeding.",[
 card("Earlier proceeding","Identify the legally relevant kind of earlier proceeding, whether jeopardy attached and whether it ended in a final decision or a different procedural event."),
 card("Same offense or conduct?","The governing system defines the scope of the comparison. U.S. offense and sovereign rules are distinct from the European Protocol No. 7 framework."),
 card("Applicable legal safeguard","Finality, exceptions and the procedural posture matter. A court evaluates the specific protection under the applicable law.")
 ],"Educational comparison of legal questions only; no retrial or prosecution eligibility determination, prediction or advice."),
 "habeas-corpus":diagram("Judicial review is distinct from the result","A fictional custody-review process.",[
 card("Custody and legal basis","A person is held under an asserted legal authority. Detention review concerns the lawfulness of that restraint."),
 card("Independent judicial review","A competent court examines the legal basis, applicable procedure and evidence under the governing legal system."),
 card("Possible remedy","Lawful custody may continue; if custody is unlawful, release or another appropriate remedy may follow under the governing law.")
 ],"Procedures and remedies differ. The diagram does not recommend a filing, give deadlines or determine the lawfulness of real custody."),
 "proximate-cause":diagram("Factual cause is not the whole legal inquiry","A fictional shop-floor event illustrates distinct questions.",[
 card("Factual connection","A fall follows a slippery-floor condition. Ask whether the condition actually caused the fall under the relevant factual-causation standard."),
 card("Scope of responsibility","Compare the type of consequence with the legally relevant risk or scope of duty; a chain of events alone is insufficient."),
 card("Remaining elements","Duty, breach, legally recognized harm and other required conditions must be independently considered.")
 ],"Not a verdict model, damages estimate or assertion that a particular chain of events establishes liability."),
 "res-ipsa-loquitur":diagram("Circumstances may support an inference","From an unusual occurrence to a qualified evidentiary question.",[
 card("Nature of occurrence","Consider a fictional secured object that unexpectedly falls. The kind of occurrence can provide circumstantial evidence."),
 card("Context and alternatives","Examine responsibility for the object and other possible explanations; the circumstances matter, not the unusual event alone."),
 card("Qualified inference","A factfinder may be permitted to infer negligence under an applicable doctrine, while considering other evidence and remaining elements.")
 ],"The doctrine varies by jurisdiction. The diagram does not decide whether negligence is established or shift burdens in a real case."),
 "the-eggshell-skull-rule":diagram("Distinguish added harm from independent baseline loss","Two different questions about the extent of causally connected harm.",[
 card("Applicable liability inquiry","First distinguish the ordinary elements and legally relevant causal connection of the alleged tort."),
 card("Unusual severity","If actual caused harm is greater because of unusual vulnerability, an average person's reaction does not itself set the upper extent."),
 card("Independent baseline","Loss that would have occurred anyway from an existing condition raises a separate question, rather than automatically qualifying as the added harm.")
 ],"A qualitative tort-law comparison, not a medical assessment, damages calculation or outcome prediction. Applicable recovery rules and evidence vary."),
 "the-exclusionary-rule":diagram("A constitutional right and its remedy are distinct","U.S. Fourth Amendment teaching example, not a ruling.",[
 card("Conduct","Consider whether an earlier government search or seizure raised a constitutional violation under the governing standard."),
 card("Evidence relationship","Distinguish material obtained directly from the challenged conduct from separate material and ordinary evidentiary questions."),
 card("Remedy and limitations","A court considers the applicable suppression doctrine and its limits, including whether the remedy is available in the type of proceeding.")
 ],"This is not a test of a particular search or admissibility; U.S. federal and state rules may differ and other jurisdictions may use different remedies."),
 "the-presumption-of-innocence":diagram("An allegation is not an adjudicated fact","A procedural distinction without numerical proof thresholds.",[
 card("Accusation","A criminal allegation identifies the charge to be addressed; it is not itself proof of guilt."),
 card("Burden of proof","The prosecution must establish the necessary elements under the applicable criminal standard. The factfinder evaluates the evidence."),
 card("Legal determination","Insufficient proof cannot support conviction under the relevant standard; a legal finding is distinct from certainty about historical events.")
 ],"No percentages, guilt scores, or prediction of a verdict, and no assessment of an actual accused person. Standards and procedures differ across jurisdictions."),
 "the-reasonable-person-standard":diagram("Context matters; hindsight is not the benchmark","Compare relevant circumstances without grading people.",[
 card("Information at the time","Distinguish an observable risk from one that could not reasonably have been recognized under the stated circumstances."),
 card("Relevant role and options","The relevant role, knowledge, risk and feasible precautions help frame the normative standard of care."),
 card("Separate liability inquiry","An applicable standard of care is only part of the legal analysis. Duty, breach, causation and legally recognized harm remain distinct.")
 ],"A qualitative comparison of legal concepts, not a reasonableness score, safety checklist or legal determination.")
};
export const LAW_VISUALS=Object.fromEntries(Object.entries({...models,...diagrams}).map(([slug,cfg])=>["law-"+slug,cfg]));
