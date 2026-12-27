import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {SOCIOLOGY_VISUALS} from "../web/sociology-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("sociology"));
const compute=(slug,values)=>computeTechnologyVisualization("sociology-"+slug,values);
const values=(slug,inputs={})=>compute(slug,inputs).metrics.map(m=>m.value);
test("all 50 Sociology concepts have complete editorial material and relevant teaching visuals",()=>{
 assert.equal(entries.length,50);
 const newEntries=entries.filter(l=>l.visualizationId?.startsWith("sociology-"));
 assert.equal(newEntries.length,33);
 assert.deepEqual(Object.keys(firstPassRegistry(SOCIOLOGY_VISUALS,entries)).sort(),newEntries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId),l.slug);
  assert.ok(technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
 }
 assert.equal(Object.values(firstPassRegistry(SOCIOLOGY_VISUALS,entries)).filter(m=>m.kind==="interactive").length,12);
 assert.equal(Object.values(firstPassRegistry(SOCIOLOGY_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,21);
});
test("Sociology teaching models verify voting counterexamples, network invariants and conditional arithmetic",()=>{
 // Each voter retains the A/B comparison but Borda reverses its social ranking.
 const arrow1=values("arrows-impossibility-theorem",{profile:1});
 const arrow2=values("arrows-impossibility-theorem",{profile:2});
 assert.equal(arrow1[3],arrow2[3]);
 assert.equal(arrow1[4],"A above B");
 assert.equal(arrow2[4],"B above A");
 assert.deepEqual(compute("arrows-impossibility-theorem",{profile:1}).bars.map(b=>b.value),[8,4,3]);
 assert.deepEqual(compute("arrows-impossibility-theorem",{profile:2}).bars.map(b=>b.value),[6,7,2]);
 assert.deepEqual(values("the-condorcet-paradox",{n:3}),["9","6–3","6–3","6–3","Yes","None"]);
 assert.equal(values("the-condorcet-paradox",{n:9})[5],"A");
 assert.equal(values("the-condorcet-paradox",{n:6})[4],"No");
 assert.equal(values("duvergers-law",{a:40})[1],"Tie (rule needed)");
 assert.equal(values("duvergers-law",{a:45})[1],"A");
 assert.deepEqual(values("diffusion-of-responsibility",{named:6}),["6 of 6","0","100%"]);
 assert.deepEqual(values("matthew-effect",{t:0}),["20 units","20 units","2×"]);
 assert.equal(values("matthew-effect",{t:4})[0],"48.83 units");
 assert.equal(values("the-demographic-transition",{stage:2})[2],"22");
 assert.equal(values("the-demographic-transition",{stage:5})[2],"-4");
 assert.equal(values("the-division-of-labor",{b:6})[0],"6 items/h");
 assert.equal(values("the-division-of-labor",{b:14})[0],"8 items/h");
 assert.deepEqual(values("the-friendship-paradox",{links:0}),["4","1.6","2.5","0.9"]);
 assert.deepEqual(values("the-friendship-paradox",{links:6}),["10","4","4","0"]);
 for(let links=0;links<=6;links++){
  const r=compute("the-friendship-paradox",{links}),d=r.scene.labels;
  assert.equal(d.reduce((a,x)=>a+x,0),2*r.scene.edges.length);
  assert.ok(Number(r.metrics[2].value)>=Number(r.metrics[1].value));
 }
 assert.deepEqual(values("the-inverse-care-law",{slots:400}),["2","2","1×"]);
 assert.deepEqual(values("the-prevention-paradox",{reduction:20}),["1 pp","6 pp","100","30"]);
 assert.deepEqual(values("the-prevention-paradox",{reduction:0}),["0 pp","0 pp","0","0"]);
 let distance=Infinity;
 for(let shortcuts=0;shortcuts<=6;shortcuts++){
  const r=compute("the-small-world-phenomenon",{shortcuts});
  assert.equal(r.scene.edges.length,24+shortcuts);
  assert.equal(r.metrics[3].value,"66 of 66");
  const x=parseFloat(r.metrics[1].value);
  assert.ok(x<=distance+1e-8);
  distance=x;
 }
 assert.deepEqual(values("the-strength-of-weak-ties",{links:0}),["0","0 of 16","No path"]);
 assert.deepEqual(values("the-strength-of-weak-ties",{links:1}),["1","16 of 16","2.5 edges"]);
 assert.equal(values("the-strength-of-weak-ties",{links:3})[2],"1.875 edges");
});
test("Sociology models and conceptual diagrams remain finite, bounded and responsive at control boundaries",()=>{
 for(const [id,model] of Object.entries(SOCIOLOGY_VISUALS)){
  assert.ok(model.title&&model.description,id);
  if(model.kind==="conceptual"){
   assert.ok(model.cards.length===3&&model.cards.every(c=>c.title&&c.body.length>=30),id);
   assert.ok(model.note.length>=40,id);continue;
  }
  const base=computeTechnologyVisualization(id),c=model.controls[0],change=c.value===c.min?c.max:c.min;
  assert.notDeepEqual(base.metrics,computeTechnologyVisualization(id,{[c.id]:change}).metrics,id);
  const corners=model.controls.reduce((arr,c)=>arr.flatMap(o=>[c.min,c.value,c.max].map(v=>({...o,[c.id]:v}))),[{}]);
  for(const settings of corners){
   const r=computeTechnologyVisualization(id,settings);
   assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)),id);
   assert.ok(r.note.length>=40,id);
   assert.ok(r.bars||r.plot||(r.scene&&model.supplement),id);
   if(r.scene)assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-soc-canvas"),id);
   if(r.bars)assert.ok(r.bars.every(b=>Number.isFinite(b.value)&&b.value>=0&&b.display),id);
   if(r.plot){
    const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;
    assert.ok(xmax>xmin&&ymax>ymin,id);
    const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8;
    assert.ok(r.plot.series.every(s=>s.points.every(valid)),id);
    if(r.plot.selected)assert.ok(valid(r.plot.selected),id);
   }
  }
 }
});
