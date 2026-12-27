// Historical correspondence diagrams, not audio, speech simulations, or predictions.
// An asterisk marks reconstructed/analytical forms, never an attested spelling.
const m=(label,value)=>({label,value:String(value)});
const scenario=(label,input,output,condition,example,detail,changed=true)=>({label,input,output,condition,example,detail,changed});
const families={
 "bartholomaes-law":{
  title:"Compare two Vedic stop clusters",
  description:"Choose a root-plus-suffix example. The diagram isolates the traditional correspondence in the cluster, not a reconstruction of a complete word or its sound.",
  labels:["Earlier cluster","Vedic reflex"],
  options:"Example (1 buddhá- · 2 dabdhá-)",
  scenarios:[
   scenario("Dental cluster","dh + t","d + dh","Voiced aspirate + voiceless stop","*budh-tá- → buddhá-","In this conventional analysis the cluster is voiced and aspiration is represented on the following stop."),
   scenario("Labial–dental cluster","bh + t","b + dh","Voiced aspirate + voiceless stop","*dabh-tá- → dabdhá-","The Vedic spelling exhibits the same correspondence with a different first stop.")
  ],
  note:"These are conventional analyses of historical Vedic correspondences, with other changes omitted. Digraphs such as dh denote aspirated stops; competing accounts of the historical mechanism exist. Later Iranian forms and s-clusters need additional treatment."
 },
 "dahls-law":{
  title:"Compare Kuria prefix alternation",
  description:"Select the attested class-12 prefix context: a following voiceless stem or a following voiced stem. The diagram isolates the relevant prefix consonant.",
  labels:["Prefix input","Prefix realization"],
  options:"Stem onset (1 voiceless s · 2 voiced m)",
  scenarios:[
   scenario("Voiceless trigger","k","ɣ","Following stem begins with voiceless s","a-ka-seese → aɣa-seese","The eligible prefix velar becomes voiced before a voiceless onset."),
   scenario("Voiced comparison","k","k","Following stem begins with voiced m","a-ka-meeri → aka-meeri","The k remains unchanged in this comparison; there is no voiceless trigger.",false)
  ],
  note:"Example forms are simplified from the Kuria descriptions in Mwita (2008); tone and detailed phonetic transcription are omitted. ɣ is a voiced velar fricative. Other morphological environments and other Bantu languages can differ."
 },
 "grassmanns-law":{
  title:"Trace aspiration in two forms",
  description:"Compare simplified ancient forms illustrating the location of aspiration. Superscript ʰ denotes an aspirated stop; the dots stand for intervening material.",
  labels:["Analytical pattern","Observed pattern"],
  options:"Example (1 Greek reduplication · 2 Sanskrit present · 3 Sanskrit future)",
  scenarios:[
   scenario("Greek: earlier aspiration lost","tʰ … tʰ","t … tʰ","Two aspirates in a reduplicated form","*thí-thēmi → tí-thēmi","The first stop loses aspiration while the root-initial aspirate remains."),
   scenario("Sanskrit: present form","bʰ … dʰ","b … dʰ","Two aspirates in the root analysis","/bhaudh/ → bodhati","The later aspirate is retained in the present form."),
   scenario("Sanskrit: future form","bʰ … dʰ","bʰ … t","Later aspiration absent in this form","/bhaudh/ → bhotsyati","Other sound rules neutralize the later aspiration; earlier aspiration is visible. This is not a single-rule derivation.")
  ],
  note:"These traditional analyses compare attested forms with analytical inputs; the exact ordering and domains of sound changes vary across the two languages. A doubled spelling is not meant to be a literal recording of speech."
 },
 "grimms-law":{
  title:"Explore the three correspondence sets",
  description:"Choose one conventional Proto-Indo-European stop series and see its characteristic Germanic reflex. Each case highlights a single place of articulation.",
  labels:["PIE reconstruction","Germanic reflex"],
  options:"Stop series (1 voiceless · 2 plain voiced · 3 voiced aspirated)",
  scenarios:[
   scenario("Voiceless stop to fricative","*t","*þ","Voiceless stop → voiceless fricative","Latin trēs · Gothic þreis","The dental correspondence occurs in the inherited word for three."),
   scenario("Plain voiced stop to voiceless stop","*d","*t","Plain voiced stop → voiceless stop","Latin duo · Gothic twai","The dental correspondence occurs in the inherited word for two."),
   scenario("Voiced aspirate to voiced obstruent","*dʰ","*ð / *d","Voiced aspirate → voiced obstruent","Greek thýra · Gothic daúr","The cognates meaning door illustrate the earlier voiced aspirate and Germanic voiced reflex.")
  ],
  note:"Simplified correspondences under the conventional reconstruction. The asterisk marks a reconstructed sound, þ represents a voiceless dental fricative, and ð its voiced counterpart. Clusters, Verner's Law and subsequent changes qualify the mapping."
 },
 "sieverss-law":{
  title:"Compare the light and heavy environments",
  description:"Choose the preceding structure within the simplified historical glide pattern. Both Gothic and Vedic examples are shown in the selected comparison.",
  labels:["Earlier glide pattern","Conventional pattern"],
  options:"Preceding structure (1 light · 2 heavy)",
  scenarios:[
   scenario("Light preceding structure","light + *j","glide (*j)","Shorter/light preceding structure","Gothic harjis · Vedic avya-","The attested examples are conventionally compared with the non-syllabic glide variant.",false),
   scenario("Heavy preceding structure","heavy + *j","vowel + glide (*ij)","Heavier preceding structure","Gothic hairdeis · Vedic martiya-","The conventional analysis posits an additional i-like syllabic element; the Gothic spelling has its own later development.")
  ],
  note:"This shows the frequently discussed j/ij contrast, not a universal rule that automatically generates ancient words. Exact conditioning, later reflexes, extension to w and inheritance from Proto-Indo-European are debated."
 },
 "verners-law":{
  title:"Compare reconstructed accent environments",
  description:"Select a classic historical comparison. The diagram isolates the eligible noninitial dental fricative under the traditional staged interpretation.",
  labels:["Expected fricative","Germanic reflex"],
  options:"Earlier accent (1 absent on preceding nucleus · 2 present)",
  scenarios:[
   scenario("Preceding nucleus unaccented","*þ","*ð","Earlier accent on the later vowel","*ph₂tér- · Gothic fadar","In the eligible noninitial environment the dental fricative is voiced."),
   scenario("Preceding nucleus accented","*þ","*þ","Earlier accent on the preceding nucleus","*bʰréh₂ter- · Gothic broþar","The dental fricative remains voiceless in this historical comparison.",false)
  ],
  note:"The accent is reconstructed for the earlier Indo-European forms, not modern English stress. Adjacent voiceless segments and word-initial position also constrain voicing. The exact relative chronology with Grimm's Law is debated."
 }
};
const ink="#28352e",green="#376b54",blue="#3b5573",pale="#e5ebe5",paper="#f5f4ee";
function text(ctx,s,x,y,size,maxWidth,color=ink,weight="500"){
 let fontSize=size;
 do{ctx.font=weight+" "+fontSize+"px system-ui";if(ctx.measureText(s).width<=maxWidth||fontSize<=11)break;fontSize--;}while(true);
 ctx.fillStyle=color;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(s,x,y,maxWidth);
}
function draw(ctx,scene){
 const {labels,o}=scene;
 text(ctx,o.label,240,21,19,450,ink,"650");
 text(ctx,o.condition,240,47,15,440);
 const frames=[{x:14,fill:pale,fg:ink,value:o.input,label:labels[0]},{x:266,fill:o.changed?green:pale,fg:o.changed?"#fff":ink,value:o.output,label:labels[1]}];
 for(const f of frames){
  text(ctx,f.label,f.x+100,81,14,192,ink,"600");
  ctx.fillStyle=f.fill;ctx.beginPath();ctx.roundRect(f.x,94,200,76,10);ctx.fill();
  text(ctx,f.value,f.x+100,132,30,188,f.fg,"650");
 }
 ctx.strokeStyle=o.changed?green:blue;ctx.lineWidth=2.5;
 ctx.beginPath();ctx.moveTo(222,132);ctx.lineTo(258,132);ctx.lineTo(251,125);ctx.moveTo(258,132);ctx.lineTo(251,139);ctx.stroke();
 text(ctx,o.changed?"Conditioned correspondence":"Contrast: unchanged",240,190,13,440,o.changed?green:blue,"600");
 text(ctx,o.example,240,218,19,452,ink,"600");
 text(ctx,"Historical examples · simplified notation",240,241,12,440,ink);
}
function visual(s){
 return {
  kind:"interactive",title:s.title,description:s.description,
  controls:[{id:"i",label:s.options,min:1,max:s.scenarios.length,step:1,value:1,unit:""}],
  compute(v){
   const o=s.scenarios[Math.round(v.i)-1];
   return {metrics:[m("Selected context",o.label),m(s.labels[0],o.input),m(s.labels[1],o.output),m("Example",o.example)],scene:{o,labels:s.labels,alt:o.label+". "+o.condition+". "+s.labels[0]+": "+o.input+". "+s.labels[1]+": "+o.output+". "+o.example+". "+o.detail},note:o.detail+" "+s.note};
  },
  supplement:{
   markup:()=>'<div class="tech-networks physics-diagram linguistics-diagram"><figure><canvas data-linguistics-canvas data-network-canvas role="img"></canvas><figcaption>Selected historical correspondence, with its conditioning context and example. Not an audio or word-generation model.</figcaption></figure></div>',
   mount(section){
    const c=section.querySelector("[data-linguistics-canvas]");let result;
    const paint=()=>{if(!result||!c)return;const r=c.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(devicePixelRatio||1,2),w=r.width,h=r.height,z=Math.min(w/480,h/250);c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const ctx=c.getContext("2d");if(!ctx)return;ctx.scale(dpr,dpr);ctx.fillStyle=paper;ctx.fillRect(0,0,w,h);ctx.translate((w-480*z)/2,(h-250*z)/2);ctx.scale(z,z);draw(ctx,result.scene);c.setAttribute("aria-label",result.scene.alt);};
    return {update(r){result=r;paint();},paint};
   }
  }
 };
}
export const LINGUISTICS_VISUALS=Object.fromEntries(Object.entries(families).map(([slug,cfg])=>["linguistics-"+slug,visual(cfg)]));
