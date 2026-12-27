import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {MANAGEMENT_VISUALS} from "../web/management-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("management"));
const get=(slug,v)=>computeTechnologyVisualization("management-"+slug,v);
test("all 41 Management concepts have complete editorial draft teaching content and a visual",()=>{
 assert.equal(entries.length,41);
 assert.equal(Object.keys(firstPassRegistry(MANAGEMENT_VISUALS,entries)).length,35);
 assert.equal(Object.values(firstPassRegistry(MANAGEMENT_VISUALS,entries)).filter(v=>v.kind==="interactive").length,14);
 assert.equal(entries.filter(l=>l.visualizationId?.startsWith("management-")).length,35);
 assert.equal(entries.filter(l=>l.slug.startsWith("senge-law-")).length,11);
 assert.deepEqual(entries.filter(l=>!l.visualizationId?.startsWith("management-")).map(l=>l.slug).sort(),["brooks-law","conways-law","hofstadters-law","larmans-laws","technical-debt","weinbergs-second-law-of-consulting"]);
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  if(l.slug==="brooks-law")assert.equal(l.simulationId,"team-communication");
  else{
   assert.ok(getTechnologyVisualization(l.visualizationId),l.slug);
   assert.ok(technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
  }
 }
});
test("Management models remain finite and valid over slider defaults and boundary combinations",()=>{
 for(const [id,cfg] of Object.entries(MANAGEMENT_VISUALS)){
  if(cfg.kind==="conceptual"){assert.equal(cfg.cards.length,3,id);assert.ok(cfg.note,id);continue;}
  // Every corner in the input domain, plus default values.
  const corners=cfg.controls.reduce((arr,c)=>arr.flatMap(v=>[{...v,[c.id]:c.min},{...v,[c.id]:c.max}]),[{}]);
  for(const input of [{},...corners]){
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
test("management teaching models calculate the specified scenarios",()=>{
 assert.deepEqual(get("campbells-law",{premature:20,resolved:60}).metrics.map(x=>x.value),["80%","60%","20 percentage points"]);
 assert.equal(get("carlsons-law",{interruptions:6,restart:5}).metrics[0].value,"150 min");
 assert.equal(get("cobra-effect",{extra:25,reward:5}).metrics[0].value,"375");
 assert.deepEqual(get("goodharts-law",{simple:8}).metrics.map(x=>x.value),["8 tickets","8 points"]);
 assert.deepEqual(get("goodharts-law",{simple:0}).metrics.map(x=>x.value),["4 tickets","16 points"]);
 assert.equal(get("parkinsons-law-of-triviality",{trivial:40}).metrics[0].value,"20 min");
 assert.equal(get("ringelmann-effect",{n:4,loss:15}).metrics[1].value,"8.5 units");
 assert.equal(get("ringelmann-effect",{n:1,loss:50}).metrics[0].value,"10 units");
 assert.equal(get("senge-law-2-system-resistance",{benefit:100,offset:60}).metrics[0].value,"40 units");
 assert.equal(get("senge-law-3-short-term-improvement",{delay:4,rework:5}).metrics[2].value,"10");
 assert.equal(get("senge-law-6-speed-and-delay",{arrivals:30,capacity:20}).metrics[1].value,"100");
 assert.equal(get("senge-law-6-speed-and-delay",{arrivals:5,capacity:20}).metrics[1].value,"0");
 assert.equal(get("social-loafing",{effort:80}).metrics[1].value,"48 units");
 assert.equal(get("student-syndrome",{delay:5,extra:0}).metrics[2].value,"1 day");
 assert.deepEqual(get("the-bullwhip-effect",{change:10,factor:1}).metrics.map(x=>x.value),["110","120","140","4×"]);
 assert.equal(get("the-bullwhip-effect",{change:0,factor:2}).metrics[3].value,"—");
 assert.equal(get("the-experience-curve",{volume:4,retained:80}).metrics[0].value,"64");
 assert.equal(get("theory-of-constraints",{a:12,b:8,c:10}).metrics[0].value,"8 units/h");
 assert.equal(get("theory-of-constraints",{a:20,b:8,c:10}).metrics[0].value,"8 units/h");
 assert.equal(get("theory-of-constraints",{a:12,b:12,c:12}).metrics[1].value,"A, B, C");
});
