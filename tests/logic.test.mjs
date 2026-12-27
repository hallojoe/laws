import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {LOGIC_VISUALS} from "../web/logic-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("logic"));
const compute=(slug,values)=>computeTechnologyVisualization("logic-"+slug,values);
const values=(slug,inputs={})=>compute(slug,inputs).metrics.map(m=>m.value);
test("all 41 Logic concepts have complete editorial material and relevant teaching visuals",()=>{
 assert.equal(entries.length,41);
 const newEntries=entries.filter(l=>l.visualizationId?.startsWith("logic-"));
 assert.equal(newEntries.length,41);
 assert.deepEqual(Object.keys(firstPassRegistry(LOGIC_VISUALS,entries)).sort(),newEntries.map(l=>l.visualizationId).sort());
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
 assert.equal(Object.values(firstPassRegistry(LOGIC_VISUALS,entries)).filter(m=>m.kind==="interactive").length,30);
 assert.equal(Object.values(firstPassRegistry(LOGIC_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,11);
});
test("Logic truth tables, conditional updates and worked models match their stipulated reasoning",()=>{
 const russell=compute("russells-paradox",{member:1});
 assert.deepEqual(russell.metrics.map(m=>m.value),["True","False","No"]);
 assert.deepEqual(values("russells-paradox",{member:0}),["False","True","No"]);
 assert.deepEqual(values("the-liar-paradox",{value:0}),["False","True","No"]);
 assert.deepEqual(values("the-liar-paradox",{value:1}),["True","False","No"]);
 for(const p of [0,1])assert.equal(values("the-law-of-noncontradiction",{p})[2],"True");
 for(let row=1;row<=4;row++){
  const r=compute("the-principle-of-explosion",{row});
  assert.equal(r.scene.selected,row-1);assert.equal(r.metrics[1].value,"No");assert.equal(r.metrics[2].value,"No");
 }
 assert.deepEqual(values("the-fallacy-fallacy",{row:3}),["True","False","Yes"]);
 assert.deepEqual(values("the-fallacy-fallacy",{row:4}),["True","True","No"]);
 assert.deepEqual(values("sagan-standard",{prior:1,ratio:100}),["1%","100×","50.25%"]);
 assert.equal(values("sagan-standard",{prior:10,ratio:1})[2],"10%");
 assert.equal(values("the-slippery-slope",{p:80,n:5})[2],"32.77%");
 assert.equal(values("the-slippery-slope",{p:0,n:1})[2],"0%");
 assert.equal(values("the-slippery-slope",{p:100,n:10})[2],"100%");
 assert.deepEqual(values("moving-the-goalposts",{target:1}),["1.8 s","Pass","Fail"]);
 assert.deepEqual(values("moving-the-goalposts",{target:2}),["1.8 s","Pass","Pass"]);
 assert.deepEqual(values("occams-razor",{penalty:0,error:5}),["8","5","Complex"]);
 assert.deepEqual(values("occams-razor",{penalty:1,error:5}),["10","11","Simple"]);
 assert.deepEqual(values("occams-razor",{penalty:.75,error:5}),["9.5","9.5","Tie"]);
 assert.equal(values("post-hoc-ergo-propter-hoc",{control:20})[2],"0 visits");
 assert.equal(values("post-hoc-ergo-propter-hoc",{control:30})[2],"-10 visits");
 assert.deepEqual(values("the-gish-gallop",{claims:12,response:45}),["120 s","4 of 12","8"]);
 assert.equal(values("the-nirvana-fallacy",{alternative:2})[2],"80%");
 assert.deepEqual(values("the-sorites-paradox",{n:49,cutoff:50}),["49","Not heap","Borderline"]);
 assert.deepEqual(values("the-sorites-paradox",{n:60,cutoff:50}),["60","Heap","Clear heap"]);
 assert.deepEqual(values("the-unexpected-hanging-paradox",{steps:5}),["5 of 5","0","None"]);
 assert.equal(values("godels-incompleteness-theorems",{case:3})[2],"Applies conditionally");
 assert.equal(values("godels-incompleteness-theorems",{case:4})[2],"Outside effective scope");
 for(const slug of ["godels-incompleteness-theorems","russells-paradox","the-law-of-noncontradiction","the-principle-of-explosion"]){
  const l=entries.find(x=>x.slug===slug);assert.equal(l.evidence.type,"mathematical-proof");assert.equal(l.evidence.status,"established");
 }
 assert.equal(entries.find(x=>x.slug==="godels-incompleteness-theorems").type,"theorem");
 assert.equal(entries.find(x=>x.slug==="danths-law").evidence.status,"unverified");
});
test("Logic models and conceptual diagrams remain finite, bounded and responsive at control boundaries",()=>{
 for(const [id,model] of Object.entries(LOGIC_VISUALS)){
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
    if(r.scene.cards)assert.ok(r.scene.cards.length===3&&r.scene.cards.every(c=>c.title&&c.body)&&model.supplement.markup().includes("data-logic-cards"),id);
    else assert.ok(r.scene.headers.length>=3&&r.scene.rows.every(row=>row.length===r.scene.headers.length)&&r.scene.selected>=0&&r.scene.selected<r.scene.rows.length&&model.supplement.markup().includes("data-logic-table"),id);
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
