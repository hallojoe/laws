import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {SOFTWARE_VISUALS} from "../web/software-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("software"));
const get=(slug,v)=>computeTechnologyVisualization("software-"+slug,v);
test("all 73 software concepts have individually drafted teaching material and a visual",()=>{
 assert.equal(entries.length,73);
 assert.equal(Object.keys(firstPassRegistry(SOFTWARE_VISUALS,entries)).length,71);
 assert.equal(Object.values(firstPassRegistry(SOFTWARE_VISUALS,entries)).filter(x=>x.kind==="interactive").length,14);
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  if(l.slug==="brooks-law")assert.equal(l.simulationId,"team-communication");
  else if(l.slug!=="amdahls-law"){
   assert.ok(getTechnologyVisualization(l.visualizationId),l.slug);
   assert.ok(technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
  }
 }
});
test("software models remain finite across defaults and control boundaries",()=>{
 for(const [id,cfg] of Object.entries(SOFTWARE_VISUALS)){
  if(cfg.kind==="conceptual"){assert.equal(cfg.cards.length,3,id);assert.ok(cfg.note,id);continue;}
  const extremes=[{},Object.fromEntries(cfg.controls.map(c=>[c.id,c.min])),Object.fromEntries(cfg.controls.map(c=>[c.id,c.max])),...cfg.controls.flatMap(c=>[{[c.id]:c.min},{[c.id]:c.max}])];
  for(const input of extremes){
   const r=computeTechnologyVisualization(id,input);
   assert.ok(r.metrics.length&&r.note,id);
   for(const m of r.metrics)assert.ok(m.value&&!/NaN|Infinity|undefined/.test(m.value),id);
   for(const b of r.bars??[])assert.ok(Number.isFinite(b.value)&&b.value>=0,id);
   if(r.plot){const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;assert.ok(xmin<xmax&&ymin<ymax,id);
    for(const s of r.plot.series)for(const [x,y] of s.points){
     assert.ok(Number.isFinite(x)&&Number.isFinite(y),id);
     assert.ok(x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8,id);
    }
   }
  }
 }
});
test("software teaching models calculate the specified mathematical examples",()=>{
 assert.equal(get("gustafsons-law",{processors:16,serial:10}).metrics[0].value,"14.5×");
 assert.equal(get("fitts-law",{distance:100,width:100}).metrics[0].value,"1 bits");
 assert.equal(get("hicks-law",{choices:7}).metrics[1].value,"650 ms");
 assert.equal(get("heaps-law",{tokens:1,exponent:.5}).metrics[0].value,"316");
 assert.ok(Number(get("heaps-law",{tokens:1,exponent:.65}).metrics[0].value.replace(/,/g,""))<=1000);
 assert.equal(get("the-euclidean-algorithm",{a:84,b:126}).metrics[0].value,"42");
 assert.equal(get("the-euclidean-algorithm",{a:1,b:1}).metrics[0].value,"1");
 assert.equal(get("the-traveling-salesman-problem",{cities:6}).metrics[0].value,"60");
 assert.equal(get("the-ski-rental-problem",{days:9}).metrics[0].value,"90");
 assert.equal(get("the-ski-rental-problem",{days:10}).metrics[2].value,"1.9×");
 assert.equal(get("byzantine-fault-tolerance",{faults:2}).metrics.map(x=>x.value).join("|"),"7|5|3");
 assert.equal(get("the-universal-scalability-law",{n:12,alpha:0,beta:0}).metrics[0].value,"12×");
 assert.equal(get("the-von-neumann-bottleneck",{compute:100,bandwidth:20,intensity:2}).metrics[0].value,"40 GOP/s");
 assert.equal(get("the-bus-factor",{owners:2,absent:2}).metrics[1].value,"Blocked");
 assert.equal(get("technical-debt",{changes:12,extra:3,refactor:24}).metrics[1].value,"8 changes");
});
