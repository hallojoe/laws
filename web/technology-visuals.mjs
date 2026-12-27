// Teaching models for the technology collection. Numerical inputs and curves
// are illustrative, not historical measurements, except exact model results.
import { SOFTWARE_VISUALS } from "./software-visuals.mjs";
import { MANAGEMENT_VISUALS } from "./management-visuals.mjs";
import { ENGINEERING_VISUALS } from "./engineering-visuals.mjs";
import { PLANNING_VISUALS } from "./planning-visuals.mjs";
import { STATISTICS_VISUALS } from "./statistics-visuals.mjs";
import { ECONOMICS_VISUALS } from "./economics-visuals.mjs";
import { PSYCHOLOGY_VISUALS } from "./psychology-visuals.mjs";
import { SOCIOLOGY_VISUALS } from "./sociology-visuals.mjs";
import { PHILOSOPHY_VISUALS } from "./philosophy-visuals.mjs";
import { LOGIC_VISUALS } from "./logic-visuals.mjs";
import { MATHEMATICS_VISUALS } from "./mathematics-visuals.mjs";
import { PHYSICS_VISUALS } from "./physics-visuals.mjs";
import { CHEMISTRY_VISUALS } from "./chemistry-visuals.mjs";
import { BIOLOGY_VISUALS } from "./biology-visuals.mjs";
import { MEDICINE_VISUALS } from "./medicine-visuals.mjs";
import { EARTH_SCIENCE_VISUALS } from "./earth-science-visuals.mjs";
import { ASTRONOMY_VISUALS } from "./astronomy-visuals.mjs";
import { MEDIA_VISUALS } from "./media-visuals.mjs";
import { LAW_VISUALS } from "./law-visuals.mjs";
import { LINGUISTICS_VISUALS } from "./linguistics-visuals.mjs";
const fmt=(n,d=2)=>Number(n).toLocaleString("en",{maximumFractionDigits:d});
const pct=(n,d=1)=>fmt(n*100,d)+"%";
const ratio=n=>fmt(n)+"×";
const step=(id,label,min,max,value,unit="",increment=1)=>({id,label,min,max,value,unit,step:increment});
const metric=(label,value)=>({label,value:String(value)});
const bar=(label,value,display=fmt(value),tone="green")=>({label,value,display,tone});
const curve=(x0,x1,f,n=80)=>Array.from({length:n+1},(_,i)=>{const x=x0+(x1-x0)*i/n;return [x,f(x)];});
const linePlot=(xLabel,yLabel,xDomain,yDomain,f,selected,seriesLabel="Model curve")=>({xLabel,yLabel,xDomain,yDomain,series:[{label:seriesLabel,points:curve(...xDomain,f)}],selected});
const example=(title,body)=>({title,body});
const conceptual=(title,description,cards,note)=>({title,description,cards,note,kind:"conceptual"});
const interactive=(title,description,controls,compute)=>({title,description,controls,compute,kind:"interactive"});
const binaryEntropy=p=>p===0||p===1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
const betz=a=>4*a*(1-a)**2;
const capacity=(b,db)=>b*Math.log2(1+10**(db/10));

export const TECHNOLOGY_VISUALS={
 "technology-amaras-law":conceptual("From expectation to adoption","A qualitative timeline of a technology's possible development, not a measured or inevitable hype curve.",[
  example("Near term: expectations","A new capability attracts attention. Early prototypes reveal promise but not production readiness."),
  example("Integration period","Infrastructure, costs, skills and institutions develop. Early expectations may need revision."),
  example("Long term: new uses","Complementary systems can unlock applications not visible initially; some technologies instead stagnate.")
 ],"Time horizons differ by technology. The sequence illustrates a forecasting pitfall, not a guaranteed trajectory."),
 "technology-beckstroms-law":interactive("What is the network actually worth?","Change the hypothetical benefit, cost and activity for a single period. All amounts are incremental and expressed per transaction.",[
  step("transactions","Transactions",10,200,100),step("benefit","Benefit per transaction",0,30,12," $"),step("cost","Cost per transaction",0,30,4," $")
 ],v=>{const b=v.transactions*v.benefit,c=v.transactions*v.cost,net=b-c;return {metrics:[metric("Net modeled value",(net<0?"−":"")+"$"+fmt(Math.abs(net),0)),metric("Net per transaction",(v.benefit<v.cost?"−":"")+"$"+fmt(Math.abs(v.benefit-v.cost),0))],bars:[bar("Total benefit",b,"$"+fmt(b,0)),bar("Total cost",c,"$"+fmt(c,0),"warm"),bar("Net value (magnitude)",Math.abs(net),(net<0?"−":"")+"$"+fmt(Math.abs(net),0),net<0?"negative":"green")],note:"Toy model with equal transactions, no discounting and no double-counted transfers. Actual valuation depends on the counterfactual and measured effects."};}),
 "technology-betzs-law":interactive("Find the ideal extraction maximum","Adjust axial induction a: the modeled fractional reduction of wind speed at the rotor.",[
  step("a","Axial induction a",0,.5,.333,"",.001)
 ],v=>{const cp=betz(v.a);return {metrics:[metric("Ideal power coefficient",pct(cp,2)),metric("Theoretical maximum",pct(16/27,2))],plot:linePlot("Axial induction a","Power coefficient", [0,.5],[0,.65],betz,[v.a,cp],"Ideal actuator-disk model"),note:"At a = 1/3, the ideal Cₚ peaks at 16/27. Actual aerodynamic and electrical performance depends on real flow, losses and the reference area."};}),
 "technology-cascading-failure":interactive("Will the remaining servers overload?","Five identical servers share a fixed 200 requests/s. Remove servers and change each surviving server's capacity.",[
  step("lost","Initial servers lost",0,4,1),step("capacity","Capacity per server",40,100,45," req/s")
 ],v=>{const n=5-v.lost,load=200/n,ok=load<=v.capacity;return {metrics:[metric("Load per surviving server",fmt(load,1)+" req/s"),metric("Toy model outcome",ok?"Survives":"Overload")],bars:[bar("Load per remaining server",load,fmt(load,1)+" req/s",ok?"green":"negative"),bar("Each server's limit",v.capacity,fmt(v.capacity)+" req/s","warm")],note:ok?"Surviving nodes can absorb the shared load under the equal-redistribution assumption.":"The remaining load exceeds every surviving node's capacity in this simplified model. Real cascades depend on topology, retries, load shedding and recovery."};}),
 "technology-clarkes-three-laws":conceptual("Three ways to challenge a prediction","Clarke's three guidelines, expressed in original paraphrase.",[
  example("1. Expert judgment","Expert agreement about what is possible is informative; confident impossibility judgments can be too narrow."),
  example("2. Explore the boundary","Testing beyond familiar limits can reveal what is actually achievable."),
  example("3. Explain the unfamiliar","An advanced capability can seem inexplicable to someone who lacks its underlying model.")
 ],"These are prompts for curiosity and critical inquiry, not reasons to dismiss physical constraints or proof."),
 "technology-dennard-scaling":interactive("Scale down without raising power density","The ideal constant-field model uses a common scaling factor s for geometry and voltage.",[
  step("s","Scaling factor s",1,4,2,"×",.1)
 ],v=>{const s=v.s;return {metrics:[metric("Ideal device density",ratio(s*s)),metric("Ideal power density",ratio(1)),metric("Ideal switching rate",ratio(s))],bars:[bar("Linear dimensions",1/s,ratio(1/s)),bar("Voltage",1/s,ratio(1/s)),bar("Power per device",1/(s*s),ratio(1/(s*s)),"warm"),bar("Device density",s*s,ratio(s*s)),bar("Power per chip area",1,"1× (unchanged)","warm")],note:"All quantities are relative to the starting device. The ideal relationships break down when voltage, leakage, interconnects and other real constraints do not scale as assumed."};}),
 "technology-form-follows-function":conceptual("Design from the user's job","An illustrative design exercise for a shared incident dashboard.",[
  example("Function","A responder must quickly identify the most urgent outage and the next action."),
  example("Form","Group active incidents by severity; show useful status, ownership and clear controls before decorative metrics."),
  example("Test","Ask responders to find an urgent problem on an unfamiliar screen and measure their time and errors.")
 ],"Aesthetic form can itself serve orientation, trust and accessibility. Different designs may solve the same functional problem."),
 "technology-groschs-law":interactive("The historical square-law hypothesis","Compare modeled processing capability with a normalized purchase cost.",[
  step("cost","Relative hardware cost",1,5,2,"×",.1)
 ],v=>{const f=x=>x*x;return {metrics:[metric("Modeled capability",ratio(f(v.cost))),metric("Capability per cost",ratio(v.cost))],plot:linePlot("Cost (× baseline)","Capability (× baseline)",[1,5],[0,25],f,[v.cost,f(v.cost)]),note:"Hypothetical historical relationship only. Real workloads and total costs can make the economics very different."};}),
 "technology-koomeys-law":interactive("More computation per unit energy","Explore a constant 1.5-year doubling model inspired by the historical study.",[
  step("years","Elapsed years",0,12,6," yr",.5)
 ],v=>{const f=x=>2**(x/1.5),gain=f(v.years);return {metrics:[metric("Modeled efficiency gain",ratio(gain)),metric("Energy for same work",pct(1/gain,2))],plot:linePlot("Years","Computations/joule (×)",[0,12],[0,f(12)],f,[v.years,gain]),note:"Illustrative historical-rate extrapolation, not a fitted series or future prediction. The energy comparison assumes an identical workload and measurement boundary."};}),
 "technology-kranzbergs-first-law":conceptual("Same capability, different consequences","Technology's effects depend on purpose, design and governance. Consider location data.",[
  example("Emergency context","A person chooses to share their location with emergency responders during a rescue."),
  example("Unaccountable context","A service persistently collects location histories without clear consent, exposing routines."),
  example("Design choices","Retention, consent, access controls and accountability affect who benefits and who bears risk.")
 ],"This is not a quantified risk assessment or a claim that the two contexts are morally equivalent."),
 "technology-kryders-law":interactive("How areal density can compound","Choose an illustrative annual growth rate. The starting density is normalized to 1.",[
  step("growth","Assumed annual growth",0,50,20,"%"),step("years","Elapsed years",0,10,5," yr")
 ],v=>{const f=x=>(1+v.growth/100)**x;return {metrics:[metric("Modeled density",ratio(f(v.years)))],plot:linePlot("Years","Areal density (× baseline)",[0,10],[0,Math.max(1.05,f(10))],f,[v.years,f(v.years)]),note:"Hypothetical compounding rather than observed disk data. The historical pace varied; areal density is not the price of an entire storage system."};}),
 "technology-metcalfes-law":interactive("How many possible connections?","Count the distinct unordered pairs if every member could communicate with every other member.",[
  step("members","Network members",2,30,10)
 ],v=>{const f=n=>n*(n-1)/2;return {metrics:[metric("Potential pairs",fmt(f(v.members),0)),metric("New pairs from one more member",fmt(v.members,0))],plot:linePlot("Members","Potential unordered pairs",[2,30],[0,f(30)],f,[v.members,f(v.members)],"Complete-network pair count"),note:"Pair counts are exact for the complete network; the proportion that actually interacts and the value of those interactions must be measured."};}),
 "technology-moores-law":interactive("Illustrate a two-year doubling trend","A normalized historical-rate model for integrated-circuit component counts.",[
  step("years","Elapsed years",0,16,8," yr")
 ],v=>{const f=x=>2**(x/2);return {metrics:[metric("Modeled component count",ratio(f(v.years))),metric("Modeled doublings",fmt(v.years/2,1))],plot:linePlot("Years","Component count (× baseline)",[0,16],[0,f(16)],f,[v.years,f(v.years)]),note:"This curve is not measured chip data or a roadmap forecast. Component counts, performance and energy efficiency are distinct metrics."};}),
 "technology-moravecs-paradox":conceptual("Human intuition versus engineering difficulty","Contrast two task specifications; these are qualitative examples rather than benchmark rankings.",[
  example("Structured task","A rule-based game has explicit legal moves, a defined state and an objective score."),
  example("Physical task","Picking an unfamiliar cup requires recognizing the object, estimating its pose, grasping and recovering from mistakes."),
  example("Hidden complexity","A task humans perform unconsciously may still demand many interacting perception and control capabilities from a robot.")
 ],"Machine capabilities change over time. Difficulty depends on the task, representation, environment and available training."),
 "technology-preferential-attachment":interactive("Who receives the next link?","In this two-node toy model, attachment probability is proportional to current degree.",[
  step("a","Node A's degree",1,20,8),step("b","Node B's degree",1,20,2)
 ],v=>{const sum=v.a+v.b,a=v.a/sum,b=v.b/sum;return {metrics:[metric("Chance of A",pct(a,1)),metric("Chance of B",pct(b,1))],bars:[bar("Node A",a,pct(a,1)),bar("Node B",b,pct(b,1),"warm")],note:"The probabilities describe the next link only, not a deterministic outcome or proof of a scale-free pattern."};}),
 "technology-reeds-law":interactive("Count possible groups","Every subset with at least two members is a possible distinct group.",[
  step("members","Network members",2,16,6)
 ],v=>{const f=n=>2**n-n-1;return {metrics:[metric("Possible groups",fmt(f(v.members),0)),metric("Potential pairs",fmt(v.members*(v.members-1)/2,0))],plot:linePlot("Members","Possible groups (≥2)",[2,16],[0,f(16)],f,[v.members,f(v.members)],"Subset count"),note:"This is a combinatorial count, not actual groups, engagement or monetary value. Realized groups face severe attention and coordination constraints."};}),
 "technology-sarnoffs-law":interactive("Broadcast reach grows linearly","Assume each additional recipient contributes the same modeled value as the baseline recipient.",[
  step("audience","Audience size",100,2000,1000,"",100)
 ],v=>{const f=x=>x/100;return {metrics:[metric("Reach",fmt(v.audience,0)+" people"),metric("Modeled relative value",ratio(f(v.audience)))],plot:linePlot("Audience","Relative value (100 = 1×)",[0,2000],[0,20],f,[v.audience,f(v.audience)]),note:"A linear model with equal marginal value. Audience attention, demographics, network costs and interaction complicate real valuation."};}),
 "technology-shannons-source-coding-theorem":interactive("How predictable is a binary source?","Set the probability of symbol 1 in an independent binary source. The curve shows entropy in bits per symbol.",[
  step("p","Probability of symbol 1",0,100,90,"%")
 ],v=>{const p=v.p/100,h=binaryEntropy(p);return {metrics:[metric("Entropy",fmt(h,3)+" bit/symbol"),metric("Maximum binary entropy","1 bit/symbol")],plot:linePlot("Probability of symbol 1 (%)","Entropy (bits/symbol)",[0,100],[0,1.05],x=>binaryEntropy(x/100),[v.p,h],"Binary entropy"),note:"Entropy is the asymptotic average lossless coding bound for this source model. Finite blocks and code overhead need additional bits."};}),
 "technology-swansons-law":interactive("Price versus cumulative experience","Assume a 20% learning rate per doubling of cumulative volume. Begin with a price index of 100.",[
  step("d","Cumulative-volume doublings",0,10,3)
 ],v=>{const f=x=>100*.8**x;return {metrics:[metric("Modeled price index",fmt(f(v.d),1)),metric("Cumulative volume",ratio(2**v.d))],plot:linePlot("Volume doublings","Price index (start = 100)",[0,10],[0,100],f,[v.d,f(v.d)]),note:"Illustrative constant learning curve. It is not a calendar forecast or measured price series; price changes may also reflect input prices and policy."};}),
 "technology-teslers-law":interactive("Where is the task complexity handled?","Imagine ten unavoidable processing steps. Shift routine steps from a user to the software.",[
  step("system","Steps handled by software",0,10,7)
 ],v=>{const user=10-v.system;return {metrics:[metric("User-handled steps",fmt(user,0)),metric("System-handled steps",fmt(v.system,0))],bars:[bar("User",user,fmt(user,0)+" steps","warm"),bar("System",v.system,fmt(v.system,0)+" steps")],note:"Ten steps is an arbitrary illustrative budget, not a measurement of complexity. Good design can eliminate redundant work altogether, and automation can create new maintenance costs."};}),
 "technology-the-ideal-rocket-equation":interactive("A logarithmic mass-ratio relationship","Compare ideal velocity increment normalized by constant effective exhaust velocity.",[
  step("mass","Initial-to-final mass ratio",1,8,2,"×",.1)
 ],v=>{const f=x=>Math.log(x);return {metrics:[metric("Ideal Δv / exhaust speed",fmt(f(v.mass),3)),metric("Natural log of mass ratio",fmt(f(v.mass),3))],plot:linePlot("Mass ratio","Normalized ideal Δv",[1,8],[0,Math.log(8)],f,[v.mass,f(v.mass)],"Ideal equation"),note:"Dimensionless teaching model for the rocket equation. This is not a trajectory or vehicle performance calculation, and excludes all external losses."};}),
 "technology-the-law-of-requisite-variety":interactive("Can the controller cover the disturbances?","In this toy model every disturbance class requires its own effective response.",[
  step("disturbances","Distinct disturbance classes",1,12,8),step("responses","Distinct available responses",1,12,4)
 ],v=>{const covered=Math.min(v.disturbances,v.responses),gap=v.disturbances-covered;return {metrics:[metric("Covered classes",fmt(covered,0)+" of "+fmt(v.disturbances,0)),metric("Uncovered classes",fmt(gap,0))],bars:[bar("Required distinct responses",v.disturbances,fmt(v.disturbances,0),"warm"),bar("Available responses",v.responses,fmt(v.responses,0)),bar("Covered classes",covered,fmt(covered,0),gap?"negative":"green")],note:"One-to-one toy case only. In practice one response may handle several disturbances, and correct sensing, timing and effectiveness also matter."};}),
 "technology-the-nyquist-shannon-sampling-theorem":interactive("See sampling and aliasing","Sample a pure 3 Hz sinusoid. Compare the original wave with a lower-frequency alias when sampling below the Nyquist rate.",[
  step("sample","Sampling rate",3,16,4," samples/s")
 ],v=>{const fs=v.sample,f=3,alias=f-fs*Math.round(f/fs),original=t=>Math.sin(2*Math.PI*f*t),alternate=t=>Math.sin(2*Math.PI*alias*t),dots=Array.from({length:2*fs+1},(_,i)=>[i/fs,original(i/fs)]),low=fs<2*f,boundary=fs===2*f;return {metrics:[metric("Nyquist rate","6 samples/s"),metric("Sampling condition",low?"Below rate":boundary?"At boundary":"Above rate"),metric("Aliased frequency",low?fmt(Math.abs(alias))+" Hz":boundary?"Phase-dependent":"Not aliased")],plot:{xLabel:"Time (s)",yLabel:"Amplitude",xDomain:[0,2],yDomain:[-1.2,1.2],series:[{label:"Original 3 Hz wave",points:curve(0,2,original,240) },...(low?[{label:"Indistinguishable alias",points:curve(0,2,alternate,240),dash:true}]:[]),{label:"Samples",points:dots,dots:true}]},note:low?"The displayed samples also lie on the alias waveform. For a general undersampled signal the original frequencies cannot be recovered uniquely.":boundary?"At exactly twice the frequency the sampled sine can vanish or depend on phase; use a strict sampling margin.":"For this bandlimited example the samples retain the necessary information above the Nyquist rate, assuming ideal reconstruction."};}),
 "technology-the-shannon-hartley-theorem":interactive("Explore the ideal Gaussian channel capacity","Change channel bandwidth and SNR. The model converts SNR in decibels to a linear power ratio.",[
  step("bandwidth","Bandwidth",1,20,1," MHz"),step("db","Signal-to-noise ratio",0,30,10," dB")
 ],v=>{const f=x=>capacity(v.bandwidth,x),c=f(v.db);return {metrics:[metric("Ideal capacity",fmt(c,2)+" Mbit/s"),metric("Spectral efficiency",fmt(c/v.bandwidth,2)+" bit/s/Hz")],plot:linePlot("SNR (dB)","Capacity (Mbit/s)",[0,30],[0,Math.max(1,f(30))],f,[v.db,c]),note:"An asymptotic AWGN capacity bound, not achieved throughput. The bandwidth slider holds SNR constant as a controlled comparison."};})
};

const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const esc=escape;
export function getTechnologyVisualization(id){return Object.hasOwn(TECHNOLOGY_VISUALS,id)?TECHNOLOGY_VISUALS[id]:Object.hasOwn(SOFTWARE_VISUALS,id)?SOFTWARE_VISUALS[id]:Object.hasOwn(MANAGEMENT_VISUALS,id)?MANAGEMENT_VISUALS[id]:Object.hasOwn(ENGINEERING_VISUALS,id)?ENGINEERING_VISUALS[id]:Object.hasOwn(PLANNING_VISUALS,id)?PLANNING_VISUALS[id]:Object.hasOwn(STATISTICS_VISUALS,id)?STATISTICS_VISUALS[id]:Object.hasOwn(ECONOMICS_VISUALS,id)?ECONOMICS_VISUALS[id]:Object.hasOwn(PSYCHOLOGY_VISUALS,id)?PSYCHOLOGY_VISUALS[id]:Object.hasOwn(SOCIOLOGY_VISUALS,id)?SOCIOLOGY_VISUALS[id]:Object.hasOwn(PHILOSOPHY_VISUALS,id)?PHILOSOPHY_VISUALS[id]:Object.hasOwn(LOGIC_VISUALS,id)?LOGIC_VISUALS[id]:Object.hasOwn(MATHEMATICS_VISUALS,id)?MATHEMATICS_VISUALS[id]:Object.hasOwn(PHYSICS_VISUALS,id)?PHYSICS_VISUALS[id]:Object.hasOwn(CHEMISTRY_VISUALS,id)?CHEMISTRY_VISUALS[id]:Object.hasOwn(BIOLOGY_VISUALS,id)?BIOLOGY_VISUALS[id]:Object.hasOwn(MEDICINE_VISUALS,id)?MEDICINE_VISUALS[id]:Object.hasOwn(EARTH_SCIENCE_VISUALS,id)?EARTH_SCIENCE_VISUALS[id]:Object.hasOwn(ASTRONOMY_VISUALS,id)?ASTRONOMY_VISUALS[id]:Object.hasOwn(MEDIA_VISUALS,id)?MEDIA_VISUALS[id]:Object.hasOwn(LAW_VISUALS,id)?LAW_VISUALS[id]:Object.hasOwn(LINGUISTICS_VISUALS,id)?LINGUISTICS_VISUALS[id]:null;}
export function computeTechnologyVisualization(id,values={}){
 const cfg=getTechnologyVisualization(id);if(!cfg||cfg.kind!=="interactive")return null;
 const chosen={};for(const c of cfg.controls){const raw=Number(values[c.id]??c.value);chosen[c.id]=Number.isFinite(raw)?Math.min(c.max,Math.max(c.min,raw)):c.value;}
 return cfg.compute(chosen);
}
export function technologyVisualizationMarkup(id){
 const cfg=getTechnologyVisualization(id);if(!cfg)return "";
 const header='<p class="eyebrow">'+(cfg.kind==="interactive"?"Interactive teaching model":"Conceptual illustration")+'</p><h2>'+esc(cfg.title)+'</h2><p class="small">'+esc(cfg.description)+'</p>';
 if(cfg.kind==="conceptual")return '<section class="tech-visual detail-panel" data-technology-visual="'+esc(id)+'">'+header+'<div class="tech-diagram">'+cfg.cards.map(c=>'<div class="tech-diagram-card"><h3>'+esc(c.title)+'</h3><p>'+esc(c.body)+'</p></div>').join("")+'</div><p class="small tech-visual-note">'+esc(cfg.note)+'</p></section>';
 return '<section class="tech-visual detail-panel" data-technology-visual="'+esc(id)+'">'+header+'<div class="tech-controls">'+cfg.controls.map(c=>'<div class="tech-control"><div class="control-row"><label for="tech-'+esc(c.id)+'">'+esc(c.label)+'</label><output class="value" for="tech-'+esc(c.id)+'"></output></div><input id="tech-'+esc(c.id)+'" type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+c.value+'" data-tech-control="'+esc(c.id)+'"></div>').join("")+'</div><div class="tech-metrics" aria-live="polite"></div>'+(cfg.supplement?.markup()??"")+'<div class="tech-chart" hidden><canvas role="img"></canvas><div class="tech-legend"></div></div><div class="tech-bars"></div><p class="small tech-visual-note"></p></section>';
}
const palette=["#4b8969","#b98549","#b37a48","#688bb6"];
function drawPlot(canvas,plot,description){
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const dpr=Math.min(devicePixelRatio||1,2),w=rect.width,h=rect.height;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 const ctx=canvas.getContext("2d");if(!ctx)return;ctx.scale(dpr,dpr);
 const cs=getComputedStyle(document.documentElement),ink=cs.getPropertyValue("--muted").trim()||"#66746d",grid=cs.getPropertyValue("--line").trim()||"#deded3";
 const pad={left:w<390?49:61,right:18,top:26,bottom:45},pw=Math.max(1,w-pad.left-pad.right),ph=Math.max(1,h-pad.top-pad.bottom);
 const [xmin,xmax]=plot.xDomain,[ymin,ymax]=plot.yDomain;
 const px=x=>pad.left+pw*(x-xmin)/(xmax-xmin),py=y=>pad.top+ph*(1-(y-ymin)/(ymax-ymin));
 const tick=n=>Math.abs(n)>=10000?fmt(n/1000,1)+"k":fmt(n,2);
 ctx.font="11px system-ui";ctx.fillStyle=ink;ctx.strokeStyle=grid;ctx.lineWidth=1;
 ctx.textAlign="right";ctx.textBaseline="middle";
 for(let i=0;i<=4;i++){const value=ymin+(ymax-ymin)*i/4,y=py(value);ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(w-pad.right,y);ctx.stroke();ctx.fillText(tick(value),pad.left-7,y);}
 ctx.textAlign="center";ctx.textBaseline="top";
 for(let i=0;i<=4;i++){const value=xmin+(xmax-xmin)*i/4,x=px(value);ctx.fillText(tick(value),x,h-pad.bottom+9);}
 ctx.font="11px system-ui";ctx.textAlign="left";ctx.fillText(plot.yLabel,pad.left,5);
 ctx.textAlign="center";ctx.fillText(plot.xLabel,pad.left+pw/2,h-15);
 ctx.save();ctx.beginPath();ctx.rect(pad.left,pad.top,pw,ph);ctx.clip();
 for(let i=0;i<plot.series.length;i++){
  const s=plot.series[i];ctx.strokeStyle=palette[i%palette.length];ctx.fillStyle=palette[i%palette.length];ctx.setLineDash(s.dash?[5,4]:[]);ctx.lineWidth=2.6;
  if(s.dots){ctx.setLineDash([]);for(const [x,y] of s.points){ctx.beginPath();ctx.arc(px(x),py(y),3.7,0,Math.PI*2);ctx.fill();}}
  else{ctx.beginPath();s.points.forEach(([x,y],j)=>j?ctx.lineTo(px(x),py(y)):ctx.moveTo(px(x),py(y)));ctx.stroke();}
 }
 ctx.setLineDash([]);
 if(plot.selected){const [x,y]=plot.selected,xp=px(x),yp=py(y);ctx.strokeStyle="#b98549";ctx.lineWidth=1.2;ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(xp,py(ymin));ctx.lineTo(xp,yp);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(xp,yp,5,0,Math.PI*2);ctx.fillStyle="#b98549";ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=1.2;ctx.stroke();}
 ctx.restore();
 canvas.setAttribute("aria-label",description+". "+plot.yLabel+" versus "+plot.xLabel+".");
}
export function mountTechnologyVisualization(root,id){
 const cfg=getTechnologyVisualization(id),section=root.querySelector("[data-technology-visual]");if(!section||!cfg||cfg.kind!=="interactive")return ()=>{};
 const controls=Array.from(section.querySelectorAll("[data-tech-control]")),metrics=section.querySelector(".tech-metrics"),chart=section.querySelector(".tech-chart"),canvas=chart.querySelector("canvas"),legend=chart.querySelector(".tech-legend"),bars=section.querySelector(".tech-bars"),note=section.querySelector(".tech-visual-note");
 let current=null,frame=0;
 const supplement=cfg.supplement?.mount(section);
 const paint=()=>{if(current?.plot&&!chart.hidden)drawPlot(canvas,current.plot,current.metrics.map(m=>m.label+": "+m.value).join(". "));supplement?.paint();};
 const draw=()=>{
  const values={};for(const el of controls){const c=cfg.controls.find(x=>x.id===el.dataset.techControl);values[c.id]=Number(el.value);el.parentElement.querySelector("output").textContent=fmt(values[c.id],3)+c.unit;}
  current=computeTechnologyVisualization(id,values);
  metrics.innerHTML=current.metrics.map(m=>'<div class="tech-metric"><span class="stat-label">'+esc(m.label)+'</span><strong>'+esc(m.value)+'</strong></div>').join("");
  supplement?.update(current);
  chart.hidden=!current.plot;
  if(current.plot){legend.innerHTML=current.plot.series.map((s,i)=>'<span><i style="--legend-color:'+palette[i%palette.length]+'"></i>'+esc(s.label)+'</span>').join("");cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);}
  const v=current.bars??[],max=Math.max(1,...v.map(b=>Math.abs(b.value)));
  bars.hidden=!v.length;bars.innerHTML=v.map(b=>'<div class="tech-bar"><div><span>'+esc(b.label)+'</span><strong>'+esc(b.display)+'</strong></div><div class="tech-bar-track"><span class="'+esc(b.tone)+'" style="--bar-width:'+Math.min(100,Math.max(0,Math.abs(b.value)/max*100))+'%"></span></div></div>').join("");
  note.textContent=current.note||"";
 };
 controls.forEach(el=>el.addEventListener("input",draw));draw();
 const observer=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);});
 if(canvas)observer.observe(canvas);
 section.querySelectorAll("[data-network-canvas]").forEach(c=>observer.observe(c));
 const media=matchMedia("(prefers-color-scheme: dark)");media.addEventListener("change",paint);
 const themeObserver=new MutationObserver(paint);themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
 return ()=>{observer.disconnect();themeObserver.disconnect();supplement?.destroy?.();media.removeEventListener("change",paint);cancelAnimationFrame(frame);controls.forEach(el=>el.removeEventListener("input",draw));};
}
