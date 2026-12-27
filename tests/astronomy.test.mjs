import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {ASTRONOMY_VISUALS} from "../web/astronomy-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify(), entries=firstPassRecords(data).filter(l=>l.domains.includes("astronomy"));
const compute=(slug,v={})=>computeTechnologyVisualization("astronomy-"+slug,v);
const value=(slug,v={},j=0)=>compute(slug,v).metrics[j].value;
const numerical=(slug,v={},j=0)=>parseFloat(value(slug,v,j).replaceAll(",",""));
const close=(a,b,tol=.005)=>assert.ok(Math.abs(a-b)<=tol,a+" != "+b);
test("all 36 Astronomy concepts are individually enriched and sourced",()=>{
 assert.equal(entries.length,36);
 assert.equal(Object.keys(firstPassRegistry(ASTRONOMY_VISUALS,entries)).length,36);
 assert.equal(Object.values(firstPassRegistry(ASTRONOMY_VISUALS,entries)).filter(m=>m.kind==="interactive").length,31);
 assert.equal(Object.values(firstPassRegistry(ASTRONOMY_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,5);
 assert.deepEqual(Object.keys(firstPassRegistry(ASTRONOMY_VISUALS,entries)).sort(),entries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=2,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.equal(l.visualizationId,"astronomy-"+l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId)&&technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
 }
 for(const slug of ["boltzmann-brain","fermi-paradox","the-fine-tuned-universe"])assert.equal(entries.find(x=>x.slug===slug).evidence.status,"mixed");
 for(const slug of ["panspermia","the-great-filter","the-rare-earth-hypothesis"])assert.equal(entries.find(x=>x.slug===slug).evidence.status,"unverified");
 assert.equal(entries.find(x=>x.slug==="titius-bode-law").type,"heuristic");
 assert.equal(entries.find(x=>x.slug==="titius-bode-law").evidence.status,"disputed");
 assert.ok(entries.find(x=>x.slug==="hubbles-law").aliases.includes("Hubble–Lemaître law"));
});
test("Astronomy models reproduce worked numerical examples and theoretical limits",()=>{
 close(numerical("drake-equation"),.1);
 close(numerical("drake-equation",{fl:0}),0);
 close(numerical("eratosthenes-measurement-of-the-earth"),40000);
 close(numerical("gravity-assist"),5);
 close(numerical("gravity-assist",{},1),Math.sqrt(13));
 close(numerical("hubbles-law"),3500);
 close(numerical("keplers-laws-of-planetary-motion"),.5);
 close(numerical("keplers-laws-of-planetary-motion",{},1),1.5);
 close(numerical("keplers-laws-of-planetary-motion",{},2),3);
 close(numerical("keplers-third-law",{},1),8);
 close(numerical("keplers-third-law",{mass:4},1),4);
 assert.equal(value("lagrange-points",{mu:.01,i:4},4),"Linearly stable");
 assert.equal(value("lagrange-points",{mu:.06,i:4},4),"Not linearly stable");
 close(numerical("lagrange-points",{mu:.01,i:4},2),.49);
 close(numerical("lagrange-points",{mu:.01,i:4},3),Math.sqrt(3)/2);
 close(numerical("olbers-paradox",{},1),10);
 close(numerical("orbital-resonance"),1);
 close(numerical("orbital-resonance",{},1),.5);
 close(numerical("orbital-resonance",{},2),.25);
 assert.ok(numerical("retrograde-motion",{t:0})<0);
 close(numerical("the-chandrasekhar-limit",{},1),5.83/4);
 close(numerical("the-copernican-principle",{observer:1,factor:2},1),2);
 close(numerical("the-eddington-eclipse-experiment"),.875);
 close(numerical("the-eddington-eclipse-experiment",{},1),.4375);
 close(numerical("the-eddington-limit",{},1),32652,.1);
 close(numerical("the-eddington-limit",{},2)/1e31,1.25);
 close(numerical("the-faber-jackson-relation",{},1),16);
 close(numerical("the-faint-young-sun-paradox",{},2),.75**.25);
 close(numerical("the-goldilocks-zone",{L:4,a:2},2),1);
 close(numerical("the-great-filter"),.4);
 close(numerical("the-hill-sphere",{q:Math.log10(3e-6),a:1}),.01,.00002);
 close(numerical("the-hohmann-transfer-orbit",{},3),.449);
 close(numerical("the-hohmann-transfer-orbit",{},4),12.418);
 close(numerical("the-hohmann-transfer-orbit",{r:1},3),0);
 close(numerical("the-jeans-instability"),.141);
 assert.equal(value("the-jeans-instability",{cs:1,logrho:-20,lambda:.1},3),"Oscillatory (stable)");
 assert.equal(value("the-jeans-instability",{cs:.2,logrho:-20,lambda:20},3),"Growing (unstable)");
 close(numerical("the-kardashev-scale",{},1),1.5);
 assert.match(value("the-karman-line",{},2),/Between 80 and 100/);
 close(numerical("the-oberth-effect",{},1),2.5);
 close(numerical("the-oberth-effect",{v:5,dv:1,theta:0},1),5.5);
 close(numerical("the-oberth-effect",{v:5,dv:1,theta:90},1),.5);
 close(numerical("the-oort-cloud",{},1),1e6);
 close(numerical("the-roche-limit",{ratio:8}),4.88);
 close(numerical("the-roche-limit",{ratio:8},1),2.52);
 close(numerical("the-roche-lobe",{q:1}),.379);
 close(numerical("the-roche-lobe",{q:.25}),.268);
 close(numerical("the-schwarzschild-radius",{},1),29.533);
 close(numerical("the-tully-fisher-relation",{},1),16);
 close(numerical("the-tully-fisher-relation",{},2),4);
 close(numerical("tidal-locking",{t:.25,spin:1},2),0);
 close(numerical("tidal-locking",{t:.25,spin:0},2),-90);
 close(numerical("titius-bode-law",{i:9},1),38.8);
 close(numerical("titius-bode-law",{i:9},2),30.05);
});
test("Astronomy visuals remain finite, bounded and responsive across defaults and control extremes",()=>{
 for(const [id,model] of Object.entries(ASTRONOMY_VISUALS)){
  assert.ok(model.title&&model.description,id);
  if(model.kind==="conceptual"){
   assert.ok(model.cards.length===3&&model.cards.every(c=>c.title&&c.body.length>=30),id);
   assert.ok(model.note.length>=50,id);continue;
  }
  const base=computeTechnologyVisualization(id),c=model.controls[0],change=c.value===c.min?c.max:c.min;
  assert.notDeepEqual(base.metrics,computeTechnologyVisualization(id,{[c.id]:change}).metrics,id+" first control");
  const points=model.controls.reduce((arr,c)=>arr.flatMap(o=>[c.min,c.value,c.max].map(v=>({...o,[c.id]:v}))),[{}]);
  for(const settings of points){
   const r=computeTechnologyVisualization(id,settings);assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)),id+" "+JSON.stringify(settings));
   assert.ok(r.note.length>=40,id);assert.ok(r.bars||r.plot||(r.scene&&model.supplement),id);
   if(r.scene)assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-astronomy-canvas"),id);
   if(r.bars)assert.ok(r.bars.every(b=>Number.isFinite(b.value)&&b.value>=0&&b.display),id);
   if(r.plot){const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;assert.ok(xmax>xmin&&ymax>ymin,id);
    const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8;
    assert.ok(r.plot.series.every(s=>s.points.every(valid)),id+" plot bounds "+JSON.stringify(settings));if(r.plot.selected)assert.ok(valid(r.plot.selected),id+" selected point");
   }
  }
 }
});
