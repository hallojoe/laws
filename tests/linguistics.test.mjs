import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify,readLegacy} from "../scripts/catalog.mjs";
import {LINGUISTICS_VISUALS} from "../web/linguistics-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data,report}=await verify(),entries=firstPassRecords(data).filter(l=>l.domains.includes("linguistics"));
const compute=(slug,i)=>computeTechnologyVisualization("linguistics-"+slug,{i});
test("all six Linguistics entries have scoped historical explanations, examples, notation and visuals",()=>{
 assert.equal(entries.length,6);
 assert.equal(Object.keys(firstPassRegistry(LINGUISTICS_VISUALS,entries)).length,6);
 assert.deepEqual(Object.keys(firstPassRegistry(LINGUISTICS_VISUALS,entries)).sort(),entries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120&&l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=3&&l.formula.notation&&l.formula.description,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.equal(l.typeStatus,"editorial",l.slug);
  assert.equal(l.evidence.type,"empirical-research",l.slug);
  assert.equal(l.evidence.status,l.slug==="sieverss-law"?"mixed":l.slug==="bartholomaes-law"?"supported":"established",l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId),l.slug);
 }
});
test("historical comparisons show the correct categorical correspondences and limits",()=>{
 const pairs={
  "bartholomaes-law":[["dh + t","d + dh"],["bh + t","b + dh"]],
  "dahls-law":[["k","ɣ"],["k","k"]],
  "grassmanns-law":[["tʰ … tʰ","t … tʰ"],["bʰ … dʰ","b … dʰ"],["bʰ … dʰ","bʰ … t"]],
  "grimms-law":[["*t","*þ"],["*d","*t"],["*dʰ","*ð / *d"]],
  "sieverss-law":[["light + *j","glide (*j)"],["heavy + *j","vowel + glide (*ij)"]],
  "verners-law":[["*þ","*ð"],["*þ","*þ"]]
 };
 for(const [slug,expected] of Object.entries(pairs)){
  const model=LINGUISTICS_VISUALS["linguistics-"+slug],control=model.controls[0],id="linguistics-"+slug;
  assert.equal(model.kind,"interactive");
  assert.equal(control.max,expected.length);
  assert.ok(technologyVisualizationMarkup(id).includes("data-linguistics-canvas"),id);
  const base=compute(slug,1);
  assert.notDeepEqual(base.metrics,compute(slug,control.max).metrics,id);
  for(const [i,pair] of expected.entries()){
   const r=compute(slug,i+1);
   assert.deepEqual(r.metrics.slice(1,3).map(m=>m.value),pair,id+" "+i);
   assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)),id);
   assert.ok(r.scene.alt.length>=50&&r.note.length>=100,id);
   assert.ok(!r.plot&&!r.bars,id+" must remain categorical");
   assert.match(r.scene.alt,/\./);
  }
  assert.deepEqual(compute(slug,-3),base,id+" clamp min");
  assert.deepEqual(compute(slug,999),compute(slug,control.max),id+" clamp max");
  assert.ok(!/AudioContext|<audio|<video/.test(model.supplement.markup()),id);
 }
});
test("linguistic relationship refinements preserve original edge evidence",async()=>{
 const legacy=await readLegacy();
 const original=legacy.laws.flatMap(l=>l.related.map(r=>JSON.stringify([l.slug,r.slug,r.kind]))).sort();
 const retained=data.relationships.flatMap(e=>e.legacyEdges.map(r=>JSON.stringify([r.fromSlug,r.toSlug,r.kind]))).sort();
 assert.deepEqual(retained,original);
 const edge=data.relationships.find(e=>e.id==="rel-0efb5687b30ba26d");
 assert.equal(edge.type,"analogous_to");assert.equal(edge.legacyEdges[0].kind,"near-twin");
 for(const id of ["rel-0efb5687b30ba26d","rel-71a9335843650e0e","rel-f68042258c4fd69f"]){
  const r=data.relationships.find(e=>e.id===id);
  assert.ok(r.rationale&&r.sourceIds.length>=2,id);
  assert.ok(["draft","reviewed","verified"].includes(r.reviewStatus));
 }
});
test("enrichment coverage is complete across the existing 21 domains",()=>{
 assert.ok(report.counts.domains>=21);
 assert.equal(report.counts.enriched,report.counts.imported);
 assert.ok(data.laws.length>=1146);
 for(const l of data.laws){
  assert.notEqual(l.editorial.status,"imported",l.slug);
  for(const k of ["summary","mechanism","limitations","applications","questions","sourceIds"])assert.ok(l[k]?.length,l.slug+" missing "+k);
  assert.ok(l.examples?.length>=2,l.slug+" needs at least two examples");
  // Amdahl's original dedicated experiment is an explicit exception to the registry.
  assert.ok(getTechnologyVisualization(l.visualizationId)||l.simulationId==="team-communication"||l.slug==="amdahls-law",l.slug+" missing visual");
 }
});
