import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {PLANNING_VISUALS} from "../web/planning-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("planning"));
const compute=(slug,values)=>computeTechnologyVisualization("planning-"+slug,values);
test("all 28 Planning concepts have complete editorial content and accessible teaching visuals",()=>{
 assert.equal(entries.length,28);
 const fresh=entries.filter(l=>l.visualizationId?.startsWith("planning-"));
 assert.equal(fresh.length,19);
 assert.deepEqual(Object.keys(firstPassRegistry(PLANNING_VISUALS,entries)).sort(),fresh.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId),l.slug);
  assert.ok(technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"));
 }
 assert.equal(Object.values(firstPassRegistry(PLANNING_VISUALS,entries)).filter(m=>m.kind==="interactive").length,6);
 assert.equal(Object.values(firstPassRegistry(PLANNING_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,13);
});
test("Planning model arithmetic preserves units and handles limiting cases",()=>{
 const values=r=>r.metrics.map(m=>m.value);
 assert.deepEqual(values(compute("cheops-law",{})),["115 units","+15%","0 units"]);
 assert.deepEqual(values(compute("cheops-law",{extra:0,reserve:30})),["70 units","-30%","30 units"]);
 assert.equal(values(compute("falklands-law",{day:6}))[1],"Available");
 assert.equal(values(compute("falklands-law",{day:5}))[1],"Not yet available");
 assert.equal(values(compute("falklands-law",{day:10}))[0],"0");
 assert.equal(values(compute("littles-law",{}))[0],"16 items");
 assert.equal(values(compute("littles-law",{rate:1,time:0.25}))[0],"0.25 items");
 assert.equal(values(compute("littles-law",{rate:20,time:10}))[0],"200 items");
 assert.deepEqual(values(compute("murphys-law",{steps:50,probability:0})),["0%","100%"]);
 assert.deepEqual(values(compute("murphys-law",{steps:1,probability:20})),["20%","80%"]);
 assert.equal(values(compute("murphys-law",{steps:2,probability:20}))[0],"36%");
 assert.deepEqual(values(compute("the-democratic-peace-theory",{a:4,b:4})),["4 per 1,000","8 per 1,000","4 per 1,000"]);
 assert.deepEqual(values(compute("the-game-of-chicken",{delay:4})),["8 total points","3 total points","2 total points"]);
});
test("all Planning diagrams and model extremes are finite, bounded and responsive to controls",()=>{
 for(const [id,model] of Object.entries(PLANNING_VISUALS)){
  assert.ok(model.title&&model.description);
  if(model.kind==="conceptual"){
   assert.ok(model.cards.length>=3&&model.cards.every(c=>c.title&&c.body.length>=30),id);
   assert.ok(model.note.length>=40,id);
   continue;
  }
  const base=computeTechnologyVisualization(id),c=model.controls[0],change=c.value===c.min?c.max:c.min;
  assert.notDeepEqual(base.metrics,computeTechnologyVisualization(id,{[c.id]:change}).metrics,id);
  const corners=model.controls.reduce((arr,c)=>arr.flatMap(o=>[c.min,c.value,c.max].map(v=>({...o,[c.id]:v}))),[{}]);
  for(const settings of corners){
   const r=computeTechnologyVisualization(id,settings);
   assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)),id);
   assert.ok(r.note.length>=40,id);
   assert.ok(r.bars||r.plot,id);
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
