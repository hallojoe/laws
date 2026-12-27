import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {verify} from "../scripts/catalog.mjs";
import {LAW_VISUALS} from "../web/law-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify(), entries=firstPassRecords(data).filter(l=>l.domains.includes("law"));
const compute=(slug,i)=>computeTechnologyVisualization("law-"+slug,{i});
test("all eleven Law concepts are enriched and distinguish legal authority from empirical evidence",()=>{
 assert.equal(entries.length,11);
 assert.equal(Object.keys(firstPassRegistry(LAW_VISUALS,entries)).length,11);
 assert.equal(Object.values(firstPassRegistry(LAW_VISUALS,entries)).filter(m=>m.kind==="interactive").length,3);
 assert.equal(Object.values(firstPassRegistry(LAW_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,8);
 assert.deepEqual(Object.keys(firstPassRegistry(LAW_VISUALS,entries)).sort(),entries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120&&l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=2,l.slug);
  assert.equal(l.evidence.type,"legal-authority",l.slug);
  assert.equal(l.evidence.status,"established",l.slug);
  assert.equal(l.typeStatus,"editorial",l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.ok(!l.formula,l.slug+" must not suggest a numerical legal test");
  assert.ok(getTechnologyVisualization(l.visualizationId),l.slug);
 }
 assert.match(readFileSync(new URL("../schemas/law.schema.json",import.meta.url),"utf8"),/"legal-authority"/);
});
test("categorical Law illustrations distinguish concepts, not actual legal outcomes",()=>{
 for(const [i,name] of ["Purpose","Knowledge","Recklessness","Negligence"].entries()){
  const r=compute("mens-rea",i+1);
  assert.equal(r.metrics[0].value,name);
  assert.equal(r.metrics[3].value,"Not assessed");
 }
 assert.equal(compute("stare-decisis",1).metrics[2].value,"Controlling under the stated assumptions");
 assert.equal(compute("stare-decisis",2).metrics[2].value,"Potentially persuasive, not controlling");
 for(const [i,name] of ["Dependent pathway","Separate pathway","Relationship unresolved"].entries()){
  const r=compute("the-fruit-of-the-poisonous-tree",i+1);
  assert.equal(r.metrics[0].value,name);assert.equal(r.metrics[3].value,"Not assessed");
 }
});
test("Law visuals respond to every scenario and remain accessible qualitative diagrams",()=>{
 for(const [id,m] of Object.entries(LAW_VISUALS)){
  assert.ok(m.title&&m.description,id);
  if(m.kind==="conceptual"){
   assert.equal(m.cards.length,3,id);
   assert.ok(m.cards.every(c=>c.title&&c.body.length>=30)&&m.note.length>=50,id);
   continue;
  }
  assert.ok(m.supplement.markup().includes('data-law-canvas'),id);
  const c=m.controls[0],base=computeTechnologyVisualization(id);
  assert.notDeepEqual(base.metrics,computeTechnologyVisualization(id,{[c.id]:c.value===c.min?c.max:c.min}).metrics,id);
  for(let i=c.min;i<=c.max;i++){
   const r=computeTechnologyVisualization(id,{[c.id]:i});
   assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)),id);
   assert.equal(r.metrics.at(-1).value,"Not assessed",id);
   assert.ok(r.scene.alt.length>=30&&r.note.length>=50,id);
   assert.ok(!r.bars&&!r.plot,id+" must remain categorical");
  }
 }
});
