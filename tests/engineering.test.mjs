import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {ENGINEERING_VISUALS,braessEquilibria} from "../web/engineering-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("engineering"));
const id="engineering-braess-paradox";
const close=(a,b,tol=1e-8)=>Math.abs(a-b)<tol;
test("all seven Engineering concepts retain complete teaching content, including the Braess model",()=>{
 assert.equal(entries.length,7);
 assert.deepEqual(Object.keys(firstPassRegistry(ENGINEERING_VISUALS,entries)),[id]);
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  if(l.slug==="brooks-law")assert.equal(l.simulationId,"team-communication");
  else if(l.slug==="amdahls-law")assert.equal(l.visualizationId,undefined);
  else assert.ok(getTechnologyVisualization(l.visualizationId),l.slug);
 }
 assert.equal(entries.find(l=>l.slug==="braess-paradox").visualizationId,id);
 assert.ok(technologyVisualizationMarkup(id).includes("data-tech-network"));
});
test("classic Braess example and counterexamples produce exact flow and travel-time results",()=>{
 const a=braessEquilibria(4000,0);
 assert.equal(a.before.mean,65);assert.equal(a.after.mean,80);
 assert.equal(a.after.shortcut,4000);assert.equal(a.after.direct,0);
 assert.equal(a.optimal.shortcut,500);assert.equal(a.optimal.direct,1750);
 assert.equal(a.optimal.mean,64.6875);
 assert.equal(braessEquilibria(2000,0).before.mean,55);
 assert.equal(braessEquilibria(2000,0).after.mean,40);
 assert.equal(braessEquilibria(5000,0).after.mean,90);
 assert.equal(braessEquilibria(9000,0).after.shortcut,0);
 assert.equal(braessEquilibria(10000,0).after.mean,95);
 assert.equal(braessEquilibria(4000,45).after.mean,65);
 assert.deepEqual(computeTechnologyVisualization(id,{}).metrics.map(x=>x.value),["65 min","80 min","+15 min","64.69 min"]);
});
test("each input combination satisfies conservation, Wardrop equilibrium and the system-optimal bound",()=>{
 for(let q=1000;q<=10000;q+=100)for(let s=0;s<=45;s+=5){
  const {before,after,optimal}=braessEquilibria(q,s);
  for(const a of [before,after,optimal]){
   assert.ok(close(a.routes.reduce((sum,r)=>sum+r.flow,0),q));
   assert.ok(a.links.every(e=>e.flow>=0&&e.flow<=q&&e.time>=0));
   for(const node of ["A","B"]){
    const inbound=a.links.filter(e=>e.to===node).reduce((sum,e)=>sum+e.flow,0),outbound=a.links.filter(e=>e.from===node).reduce((sum,e)=>sum+e.flow,0);
    assert.ok(close(inbound,outbound));
   }
   assert.ok(close(a.links.reduce((sum,e)=>sum+e.flow*e.time,0)/q,a.mean));
  }
  for(const a of [before,after]){
   const min=Math.min(...a.routes.map(r=>r.time));
   assert.ok(a.routes.every(r=>r.flow===0||close(r.time,min)),"Wardrop condition");
  }
  assert.ok(optimal.mean<=before.mean+1e-8);
  assert.ok(optimal.mean<=after.mean+1e-8);
  const x=optimal.shortcut;
  // Convex quadratic cost: the derivative is zero in the interior, nonnegative
  // at the lower bound and nonpositive at the upper bound.
  const deriv=(q+x)/100-45+s;
  assert.ok(x===0?deriv>=-1e-8:x===q?deriv<=1e-8:close(deriv,0));
 }
});
test("Braess plot and supplemental network stay finite and bounded at controls' extremes",()=>{
 for(const demand of [1000,4000,10000])for(const shortcut of [0,5,45]){
  const r=computeTechnologyVisualization(id,{demand,shortcut});
  assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)));
  assert.ok(r.bars.every(b=>Number.isFinite(b.value)&&b.value>=0));
  const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;
  assert.ok(r.plot.series.every(s=>s.points.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin&&x<=xmax&&y>=ymin&&y<=ymax)));
  assert.equal(r.network.before.links.length,4);assert.equal(r.network.after.links.length,5);
  assert.equal(r.plot.selected[0],demand);
  assert.equal(r.plot.selected[1],r.network.after.mean);
 }
});
