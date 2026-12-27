import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {PHILOSOPHY_VISUALS} from "../web/philosophy-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("philosophy"));
const compute=(slug,values)=>computeTechnologyVisualization("philosophy-"+slug,values);
const values=(slug,inputs={})=>compute(slug,inputs).metrics.map(m=>m.value);
test("all 152 Philosophy concepts have complete editorial material and relevant teaching visuals",()=>{
 assert.equal(entries.length,152);
 const newEntries=entries.filter(l=>l.visualizationId?.startsWith("philosophy-"));
 assert.equal(newEntries.length,150);
 assert.deepEqual(Object.keys(firstPassRegistry(PHILOSOPHY_VISUALS,entries)).sort(),newEntries.map(l=>l.visualizationId).sort());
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
 assert.equal(Object.values(firstPassRegistry(PHILOSOPHY_VISUALS,entries)).filter(m=>m.kind==="interactive").length,57);
 assert.equal(Object.values(firstPassRegistry(PHILOSOPHY_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,93);
});
test("Philosophy models reproduce the stated examples and distinguish different sampling or reasoning rules",()=>{
 assert.deepEqual(values("compositionality"),["2 × (3 + 4)","14"]);
 assert.deepEqual(values("compositionality",{group:2}),["(2 × 3) + 4","10"]);
 assert.deepEqual(values("functionalism",{a:1,b:1}),["1, 1","1","1"]);
 assert.deepEqual(values("justified-true-belief",{t:0,belief:1,j:1}),["No","Yes","Yes","No"]);
 assert.deepEqual(values("possible-worlds",{n:0}),["0 of 3","No","No"]);
 assert.deepEqual(values("possible-worlds",{n:3}),["3 of 3","Yes","Yes"]);
 assert.deepEqual(values("mereology",{start:3}),["1","5","Yes"]);
 assert.deepEqual(values("mereology",{start:4}),["0","6","No"]);
 assert.equal(values("determinism",{start:3})[1],"7");
 assert.equal(values("determinism",{start:16})[1],"16");
 assert.deepEqual(values("newcombs-paradox",{accuracy:90}),["900 points","110 points","10 points"]);
 assert.deepEqual(values("newcombs-paradox",{accuracy:50}),["500 points","510 points","10 points"]);
 assert.equal(values("pascals-mugging",{exponent:7})[1],"10 points");
 assert.equal(values("the-doomsday-argument",{prior:50})[2],"90.91%");
 assert.equal(values("the-lottery-paradox",{n:100})[0],"99%");
 assert.deepEqual(values("the-sleeping-beauty-problem",{unit:1}),["Coin outcome","50%","50%"]);
 assert.deepEqual(values("the-sleeping-beauty-problem",{unit:2}),["Awakening instance","33.33%","66.67%"]);
 assert.deepEqual(values("the-difference-principle",{scheme:2}),["2","25 points","120 points"]);
 assert.equal(values("the-repugnant-conclusion",{n:200})[2],"Equal totals");
 assert.deepEqual(values("the-ship-of-theseus",{n:10}),["0","10","10"]);
 assert.equal(values("the-utility-monster",{b:20})[0],"100 points");
 assert.deepEqual(values("the-theory-of-descriptions",{n:0,open:1}),["No","No","No"]);
 assert.equal(values("the-problem-of-induction",{k:.05})[2],"12");
 assert.equal(values("underdetermination",{k:.25})[2],"6");
 assert.deepEqual(values("zenos-paradoxes",{n:4}),["0.9375","0.0625","1"]);
});
test("Philosophy models and conceptual diagrams remain finite, bounded and responsive at control boundaries",()=>{
 for(const [id,model] of Object.entries(PHILOSOPHY_VISUALS)){
  assert.ok(model.title&&model.description,id);
  if(model.kind==="conceptual"){
   assert.ok(model.cards.length===3&&model.cards.every(c=>c.title&&c.body.length>=30),id);
   assert.ok(model.note.length>=40,id);continue;
  }
  const base=computeTechnologyVisualization(id),c=model.controls[0],change=c.value===c.min?c.max:c.min;
  assert.notDeepEqual(base.metrics,computeTechnologyVisualization(id,{[c.id]:change}).metrics,id);
  const corners=model.controls.reduce((arr,c)=>arr.flatMap(o=>(c.step===1&&c.max-c.min<=10?Array.from({length:c.max-c.min+1},(_,j)=>c.min+j):[c.min,c.value,c.max]).map(v=>({...o,[c.id]:v}))),[{}]);
  for(const settings of corners){
   const r=computeTechnologyVisualization(id,settings);
   assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)),id);
   assert.ok(r.note.length>=40,id);
   assert.ok(r.bars||r.plot||(r.scene&&model.supplement),id);
   if(r.scene){
    if(r.scene.cards)assert.ok(r.scene.cards.length===3&&r.scene.cards.every(c=>c.title&&c.body)&&model.supplement.markup().includes("data-phil-cards"),id);
    else assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-phil-canvas"),id);
   }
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
