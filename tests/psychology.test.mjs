import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {PSYCHOLOGY_VISUALS} from "../web/psychology-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("psychology"));
const compute=(slug,values)=>computeTechnologyVisualization("psychology-"+slug,values);
const values=(slug,inputs={})=>compute(slug,inputs).metrics.map(m=>m.value);
test("all 151 Psychology concepts have complete editorial material and relevant teaching visuals",()=>{
 assert.equal(entries.length,151);
 const newEntries=entries.filter(l=>l.visualizationId?.startsWith("psychology-"));
 assert.equal(newEntries.length,144);
 assert.deepEqual(Object.keys(firstPassRegistry(PSYCHOLOGY_VISUALS,entries)).sort(),newEntries.map(l=>l.visualizationId).sort());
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
 assert.equal(Object.values(firstPassRegistry(PSYCHOLOGY_VISUALS,entries)).filter(m=>m.kind==="interactive").length,46);
 assert.equal(Object.values(firstPassRegistry(PSYCHOLOGY_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,98);
});
test("Psychology teaching models give exact conditional arithmetic and keep geometry fixed",()=>{
 assert.equal(values("the-base-rate-fallacy",{base:5})[2],"32.14%");
 assert.deepEqual(values("the-framing-effect",{completed:85}),["85% completed","15% remaining","100 cases"]);
 assert.equal(values("the-gamblers-fallacy",{streak:12})[1],"50%");
 assert.equal(values("the-gamblers-fallacy",{streak:0})[1],"50%");
 assert.equal(values("the-illusion-of-control",{choice:1})[1],"30%");
 assert.equal(values("illusory-correlation",{errors:10})[2],"0 pp");
 assert.equal(values("illusory-correlation",{errors:30})[2],"20 pp");
 assert.equal(values("loss-aversion",{lambda:2,x:10})[1],"-20");
 assert.equal(values("millers-law",{size:5})[1],"3");
 assert.equal(values("stevens-power-law",{n:2,intensity:5})[0],"25");
 assert.equal(values("the-precedence-effect",{path:3.43})[0],"10 ms");
 assert.equal(values("the-peak-end-rule",{end:3})[0],"5.6");
 assert.equal(values("the-peak-end-rule",{end:3})[1],"6");
 assert.equal(values("the-missing-fundamental",{fundamental:100,present:0})[1],"200 Hz");
 assert.equal(compute("the-missing-fundamental",{fundamental:100,present:0}).plot.series[0].points.length,5);
 assert.equal(values("the-ventriloquist-effect",{weight:50})[0],"50");
 assert.equal(values("the-spacing-effect",{gap:7})[0],"60 min");
 assert.equal(values("the-testing-effect",{cycles:10})[2],"30 min");
 assert.equal(values("weber-fechner-law",{intensity:10,k:.1})[0],"1");
 assert.equal(values("the-ponzo-illusion",{convergence:0})[1],"110 units");
 assert.equal(values("the-ponzo-illusion",{convergence:100})[1],"110 units");
 assert.equal(values("the-mueller-lyer-illusion",{fin:0})[1],"200 units");
 assert.equal(values("the-mueller-lyer-illusion",{fin:44})[1],"200 units");
 assert.equal(values("simultaneous-contrast",{contrast:0})[1],"RGB 128, 128, 128");
 assert.equal(values("simultaneous-contrast",{contrast:100})[1],"RGB 128, 128, 128");
 assert.equal(values("the-cafe-wall-illusion",{offset:50})[1],"0°");
 assert.equal(values("the-tritone-paradox",{start:11})[1],"5");
});
test("Psychology models and conceptual diagrams remain finite, bounded and responsive at control boundaries",()=>{
 for(const [id,model] of Object.entries(PSYCHOLOGY_VISUALS)){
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
   if(r.scene)assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-psych-canvas"),id);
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

test("Psychology evidence pass preserves historical labels and complete draft scope",()=>{
 const sources=new Map(data.sources.map(s=>[s.id,s]));
 for(const l of entries){
  assert.equal(l.editorial.status,"draft",l.slug);
  assert.equal(l.typeStatus,"editorial",l.slug);
  assert.notEqual(l.evidence.type,"unknown",l.slug);
  assert.ok(l.evidence.notes?.length>=90,l.slug);
  assert.ok(l.themes.length,l.slug);
  assert.ok(l.sourceIds.some(id=>!(/wikipedia\.org/.test(sources.get(id).url??""))),l.slug);
  assert.ok(["draft","reviewed","verified"].includes(sources.get(l.sourceIds[0]).reviewStatus),l.slug);
 }
 const bySlug=new Map(entries.map(l=>[l.slug,l]));
 for(const slug of ["dunbars-number","gardners-multiple-intelligences","the-actor-observer-bias","the-backfire-effect","the-kubler-ross-model","the-rosenhan-experiment","the-stanford-prison-experiment"])assert.equal(bySlug.get(slug).evidence.status,"disputed",slug);
 for(const slug of ["decision-fatigue","dunning-kruger-effect","the-google-effect","the-paradox-of-choice","the-marshmallow-test","zeigarnik-effect"])assert.equal(bySlug.get(slug).evidence.status,"mixed",slug);
 for(const slug of ["color-constancy","trichromacy","the-spacing-effect","the-testing-effect","the-stroop-effect"])assert.equal(bySlug.get(slug).evidence.status,"established",slug);
 assert.equal(bySlug.get("the-semmelweis-reflex").evidence.status,"unverified");
 assert.equal(bySlug.get("blooms-taxonomy").evidence.type,"definition");
 assert.equal(bySlug.get("cognitive-load-theory").evidence.type,"theoretical-model");
 assert.equal(bySlug.get("the-gamblers-fallacy").evidence.type,"mathematical-proof");
 assert.match(bySlug.get("the-picture-superiority-effect").evidence.notes,/disappear or reverse/);
 assert.equal(bySlug.get("the-picture-superiority-effect").origin.year,null);
});
test("Psychology legacy causal relationships have been replaced with scoped draft rationales",()=>{
 const ids=new Set(entries.map(l=>l.id));
 const touching=data.relationships.filter(e=>ids.has(e.from)||ids.has(e.to));
 assert.ok(!touching.some(e=>["legacy_cause","legacy_consequence"].includes(e.type)));
 const causalLegacy=touching.filter(e=>e.legacyEdges.some(l=>["cause","consequence"].includes(l.kind)));
 assert.equal(causalLegacy.length,24); // 22 Psychology this pass + 2 already normalized in Economics
 for(const e of causalLegacy){
  assert.equal(e.reviewStatus,"draft",e.id);
  assert.ok(e.rationale?.length>=70,e.id);
  assert.ok(e.sourceIds.length,e.id);
 }
});
