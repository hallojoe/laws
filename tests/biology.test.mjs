import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {BIOLOGY_VISUALS} from "../web/biology-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify(), entries=firstPassRecords(data).filter(l=>l.domains.includes("biology"));
const compute=(slug,v={})=>computeTechnologyVisualization("biology-"+slug,v);
const value=(slug,v={},j=1)=>compute(slug,v).metrics[j].value;
const numerical=(slug,v={},j=1)=>parseFloat(value(slug,v,j).replaceAll(",",""));
const close=(a,b,tol=.005)=>assert.ok(Math.abs(a-b)<=tol, a+" != "+b);
test("all 79 Biology concepts are individually enriched with teaching visuals and source links",()=>{
 assert.equal(entries.length,79);
 assert.equal(Object.keys(firstPassRegistry(BIOLOGY_VISUALS,entries)).length,79);
 assert.equal(Object.values(firstPassRegistry(BIOLOGY_VISUALS,entries)).filter(m=>m.kind==="interactive").length,39);
 assert.equal(Object.values(firstPassRegistry(BIOLOGY_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,40);
 assert.deepEqual(Object.keys(firstPassRegistry(BIOLOGY_VISUALS,entries)).sort(),entries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.equal(l.visualizationId,"biology-"+l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId)&&technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
 }
 for(const slug of ["the-biogenetic-law","the-handicap-principle","the-medea-hypothesis"])assert.equal(entries.find(x=>x.slug===slug).evidence.status,"disputed");
 for(const slug of ["fishers-fundamental-theorem","hardy-weinberg-principle","the-price-equation"])assert.equal(entries.find(x=>x.slug===slug).evidence.type,"mathematical-proof");
});
test("Biology teaching models reproduce stipulated genetics, selection and ecological relationships",()=>{
 close(numerical("allens-rule",{L:8,r:1}),16*Math.PI,.01);
 close(numerical("batemans-principle",{a:3,b:.5},2),2.5);
 close(numerical("batesian-mimicry",{m:20,M:80}),80);
 close(numerical("bergmanns-rule",{L:2}),3);
 close(numerical("chargaffs-rules",{GC:40},0),30);
 close(numerical("chargaffs-rules",{GC:40},1),20);
 close(numerical("fishers-fundamental-theorem",{p:.5,w:2},1),5/3,.001);
 close(numerical("fishers-fundamental-theorem",{p:.5,w:2},2),1/6,.001);
 close(numerical("fishers-principle",{c:2},1),100/3,.001);
 close(numerical("genetic-drift",{N:20,p:.5}),Math.sqrt(.25/40),.001);
 close(numerical("genetic-drift",{N:200,p:.5}),.025,.001);
 close(numerical("hamiltons-rule",{r:.5,B:4}),1);
 assert.equal(value("hamiltons-rule",{r:.5,B:1},2),"Opposes helping");
 close(numerical("hardy-weinberg-principle",{p:.7},2),42);
 close(numerical("island-biogeography",{I:10,E:5},0),100*10/15,.001);
 close(numerical("kin-selection",{B:3,C:1},0),.5);
 close(numerical("kin-selection",{B:3,C:1},1),-.7);
 close(numerical("kleibers-law",{M:16,exp:.75}),8);
 close(numerical("kleibers-law",{M:16,exp:.75},2),.5);
 close(numerical("levinthals-paradox",{n:30,k:3}),30*Math.log10(3),.001);
 close(numerical("liebigs-law-of-the-minimum",{N:90,P:80,W:100},0),80);
 assert.equal(value("liebigs-law-of-the-minimum",{N:90,P:80,W:100}),"P");
 close(numerical("lotka-volterra-equations",{x:20,y:5},0),10);
 close(numerical("lotka-volterra-equations",{x:20,y:5},1),2.5);
 const eq=compute("lotka-volterra-equations",{x:10,y:10});assert.ok(eq.plot.series.every(s=>s.points.every(p=>Math.abs(p[1]-10)<1e-8)));
 for(const x of [2,10,20])for(const y of [2,10,20])assert.ok(compute("lotka-volterra-equations",{x,y}).plot.series.every(s=>s.points.every(p=>p[1]>0)));
 for(const p of [0,.5,1])for(const q of [0,.5,1]){const r=compute("mendelian-inheritance",{p,q});close(r.metrics.reduce((n,m)=>n+parseFloat(m.value),0),100);}
 close(numerical("mendelian-inheritance",{p:.5,q:.5},1),50);
 close(numerical("mendels-pea-experiments",{n:400},0),300);
 close(numerical("michaelis-menten-kinetics",{S:2,Km:2}),50);
 close(numerical("michaelis-menten-kinetics",{S:8,Km:2}),80);
 close(numerical("optimal-foraging-theory",{t:0}),5);
 close(numerical("r-k-selection-theory",{N:100,r:.5}),0);
 close(numerical("rapoports-rule",{L:25,mid:40},0),27.5);
 close(numerical("renschs-rule",{F:4,exp:1.2}),4**1.2,.001);
 close(numerical("sexual-selection",{R:1.5,S:.8}),1.2);
 close(numerical("stigmergy",{t:2,d:.2,a:2}),3.6,.001);
 assert.equal(value("the-adjacent-possible",{i:1}),"B, C");
 assert.equal(value("the-adjacent-possible",{i:5}),"None");
 close(numerical("the-allee-effect",{N:20,A:20}),0);
 assert.ok(numerical("the-allee-effect",{N:10,A:20})<0);
 close(numerical("the-founder-effect",{n:5,p:.1}),100*.9**10,.001);
 close(numerical("the-handicap-principle",{B:3},0),-2);
 close(numerical("the-hayflick-limit",{ratio:8}),3);
 close(numerical("the-hill-equation",{L:4,n:2},0),.8);
 close(numerical("the-luria-delbruck-experiment",{k:20}),64);
 close(numerical("the-luria-delbruck-experiment",{k:4}),0);
 close(numerical("the-marginal-value-theorem",{T:4,t:4},1),5);
 close(numerical("the-marginal-value-theorem",{T:4,t:4},2),5);
 close(numerical("the-meselson-stahl-experiment",{g:2}),50);
 close(numerical("the-meselson-stahl-experiment",{g:5}),6.25);
 close(numerical("the-metabolic-theory-of-ecology",{T:300,M:1}),2.38,.001);
 close(numerical("the-neutral-theory-of-molecular-evolution",{N:50}),1);
 close(numerical("the-price-equation",{z:.75},2),0);
 close(numerical("the-price-equation",{z:1},2),1/6,.001);
 close(numerical("the-species-area-relationship",{A:16,z:.25}),20);
});
test("interactive biology visuals remain finite, bounded and responsive across defaults and control extremes",()=>{
 for(const [id,model] of Object.entries(BIOLOGY_VISUALS)){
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
   if(r.scene)assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-biology-canvas"),id);
   if(r.bars)assert.ok(r.bars.every(b=>Number.isFinite(b.value)&&b.value>=0&&b.display),id);
   if(r.plot){const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;assert.ok(xmax>xmin&&ymax>ymin,id);
    const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8;
    assert.ok(r.plot.series.every(s=>s.points.every(valid)),id+" out of plot bounds "+JSON.stringify(settings));if(r.plot.selected)assert.ok(valid(r.plot.selected),id+" selected point");
   }
  }
 }
});
