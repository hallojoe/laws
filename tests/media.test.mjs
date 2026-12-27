import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {MEDIA_VISUALS} from "../web/media-visuals.mjs";
import {ADOPTER_SHARES} from "../web/media-models.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify(), entries=firstPassRecords(data).filter(l=>l.domains.includes("media"));
const compute=(slug,v={})=>computeTechnologyVisualization("media-"+slug,v);
const value=(slug,v={},j=0)=>compute(slug,v).metrics[j].value;
const numerical=(slug,v={},j=0)=>parseFloat(value(slug,v,j).replaceAll(",",""));
const close=(a,b,tol=.005)=>assert.ok(Math.abs(a-b)<=tol,a+" != "+b);
test("all 49 Media concepts are enriched; 47 newly enriched concepts have unique visuals",()=>{
 assert.equal(entries.length,49);
 assert.equal(Object.keys(firstPassRegistry(MEDIA_VISUALS,entries)).length,47);
 assert.equal(Object.values(firstPassRegistry(MEDIA_VISUALS,entries)).filter(m=>m.kind==="interactive").length,20);
 assert.equal(Object.values(firstPassRegistry(MEDIA_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,27);
 const crosslisted={"danths-law":"logic-danths-law","knolls-law-of-media-accuracy":"psychology-knolls-law-of-media-accuracy"};
 assert.deepEqual(Object.keys(firstPassRegistry(MEDIA_VISUALS,entries)).sort(),entries.filter(l=>!crosslisted[l.slug]).map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2,l.slug);
  if(!crosslisted[l.slug])assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length >= (crosslisted[l.slug]?1:2),l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.equal(l.visualizationId,crosslisted[l.slug]??"media-"+l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId)&&technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
 }
 for(const slug of ["cunninghams-law","muphrys-law","godwins-law","wiios-laws"])assert.equal(entries.find(x=>x.slug===slug).evidence.status,"unverified");
 for(const slug of ["the-filter-bubble","the-csi-effect","the-critical-period-hypothesis","universal-grammar"])assert.equal(entries.find(x=>x.slug===slug).evidence.status,"mixed");
 assert.equal(entries.find(x=>x.slug==="the-werther-effect").evidence.status,"supported");
 assert.equal(entries.find(x=>x.slug==="the-hypodermic-needle-model").evidence.status,"disputed");
});
test("Media models reproduce stated examples and conditional arithmetic",()=>{
 close(numerical("agenda-setting-theory"),60);
 close(numerical("agenda-setting-theory",{transport:0}),0);
 close(numerical("brandolinis-law"),18);
 close(numerical("brandolinis-law",{},1),9);
 close(numerical("brevity-law"),2.875);
 close(numerical("brevity-law",{a:10,b:10,c:10}),4);
 close(numerical("consonance-and-dissonance",{},1),300);
 close(numerical("consonance-and-dissonance",{},2),600);
 close(numerical("consonance-and-dissonance",{},3),2);
 close(ADOPTER_SHARES.reduce((a,b)=>a+b,0),1);
 close(numerical("diffusion-of-innovations",{},1),25);
 close(numerical("diffusion-of-innovations",{},2),135);
 close(numerical("diffusion-of-innovations",{},3),680);
 close(numerical("diffusion-of-innovations",{},4),160);
 close(numerical("equal-temperament"),440);
 close(numerical("equal-temperament",{n:1}),233.08,.01);
 close(numerical("equal-temperament",{n:7},1),700);
 close(numerical("godwins-law"),100*(1-.95**20),.05);
 close(numerical("godwins-law",{p:0}),0);
 close(numerical("just-intonation",{},1),300);
 close(numerical("just-intonation",{},2),302.38,.01);
 close(numerical("just-intonation",{i:5},3),1.96,.01);
 close(numerical("menzeraths-law",{},1),8);
 close(numerical("menzeraths-law",{},2),2);
 close(numerical("menzeraths-law",{n:4,units:16},2),4);
 close(numerical("sods-law",{buffer:0,delay:5},1),5);
 close(numerical("sods-law",{},1),0);
 close(numerical("streisand-effect"),160);
 assert.equal(value("the-circle-of-fifths",{i:1}),"G major");
 assert.equal(value("the-circle-of-fifths",{i:11}),"F major");
 assert.equal(value("the-circle-of-fifths",{i:11},1),"D minor");
 assert.equal(value("the-circle-of-fifths",{i:11},2),"1 flat");
 assert.equal(new Set(Array.from({length:12},(_,i)=>value("the-circle-of-fifths",{i},3))).size,12);
 close(numerical("the-filter-bubble"),80);
 close(numerical("the-hostile-media-effect"),5);
 close(numerical("the-knowledge-gap-hypothesis"),30);
 close(numerical("the-knowledge-gap-hypothesis",{a:25,b:10}),5);
 close(numerical("the-rule-of-thirds",{x:50},2),16.7,.1);
 assert.equal(value("the-sonority-hierarchy",{},1),"1 – 3 – 5 – 2 – 1");
 assert.equal(value("the-sonority-hierarchy",{i:2},1),"1 – 1 – 5 – 1");
 close(numerical("the-spiral-of-silence"),80);
 close(numerical("the-spiral-of-silence",{a:50,b:50}),50);
 assert.match(value("the-spiral-of-silence",{a:0,b:0}),/no speakers/);
 close(numerical("the-third-person-effect"),4);
 close(numerical("the-third-person-effect",{self:6,others:2}),-4);
 close(numerical("the-two-step-flow"),6);
 close(numerical("the-two-step-flow",{overlap:1}),5);
 close(numerical("the-two-step-flow",{overlap:3}),3);
});
test("Media visuals remain finite, bounded and responsive across defaults and control extremes",()=>{
 for(const [id,model] of Object.entries(MEDIA_VISUALS)){
  assert.ok(model.title&&model.description,id);
  if(model.kind==="conceptual"){
   assert.ok(model.cards.length===3&&model.cards.every(c=>c.title&&c.body.length>=30),id);
   assert.ok(model.note.length>=50,id);continue;
  }
  const base=computeTechnologyVisualization(id),c=model.controls[0],change=c.value===c.min?c.max:c.min;
  assert.notDeepEqual(base.metrics,computeTechnologyVisualization(id,{[c.id]:change}).metrics,id+" first control");
  const points=model.controls.reduce((arr,c)=>arr.flatMap(o=>[c.min,c.value,c.max].map(v=>({...o,[c.id]:v}))),[{}]);
  for(const settings of points){
   const r=computeTechnologyVisualization(id,settings);assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)),id+" "+JSON.stringify(settings));
   assert.ok(r.note.length>=40,id);assert.ok(!/AudioContext|<audio|<video/.test(model.supplement?.markup()??""),id+" no playback");assert.ok(r.bars||r.plot||(r.scene&&model.supplement),id);
   if(r.scene)assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-media-canvas"),id);
   if(r.bars)assert.ok(r.bars.every(b=>Number.isFinite(b.value)&&b.value>=0&&b.display),id);
   if(r.plot){const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;assert.ok(xmax>xmin&&ymax>ymin,id);
    const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8;
    assert.ok(r.plot.series.every(s=>s.points.every(valid)),id+" plot bounds "+JSON.stringify(settings));if(r.plot.selected)assert.ok(valid(r.plot.selected),id+" selected point");
   }
  }
 }
});
