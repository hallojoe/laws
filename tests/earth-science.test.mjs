import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {EARTH_SCIENCE_VISUALS} from "../web/earth-science-visuals.mjs";
import {MAUNA_LOA_ANNUAL} from "../web/earth-science-models.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify(), entries=firstPassRecords(data).filter(l=>l.domains.includes("earth-science"));
const compute=(slug,v={})=>computeTechnologyVisualization("earth-science-"+slug,v);
const value=(slug,v={},j=0)=>compute(slug,v).metrics[j].value;
const numerical=(slug,v={},j=0)=>parseFloat(value(slug,v,j).replaceAll(",",""));
const close=(a,b,tol=.005)=>assert.ok(Math.abs(a-b)<=tol,a+" != "+b);
test("all 24 Earth Science concepts are individually enriched and sourced",()=>{
 assert.equal(entries.length,24);
 assert.equal(Object.keys(firstPassRegistry(EARTH_SCIENCE_VISUALS,entries)).length,24);
 assert.equal(Object.values(firstPassRegistry(EARTH_SCIENCE_VISUALS,entries)).filter(m=>m.kind==="interactive").length,19);
 assert.equal(Object.values(firstPassRegistry(EARTH_SCIENCE_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,5);
 assert.deepEqual(Object.keys(firstPassRegistry(EARTH_SCIENCE_VISUALS,entries)).sort(),entries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=2,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.equal(l.visualizationId,"earth-science-"+l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId)&&technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
 }
 for(const slug of ["snowball-earth","the-gaia-hypothesis"])assert.equal(entries.find(x=>x.slug===slug).evidence.status,"mixed");
 for(const slug of ["the-beaufort-scale","the-fujita-scale","the-koppen-climate-classification"])assert.equal(entries.find(x=>x.slug===slug).type,"framework");
 assert.match(entries.find(x=>x.slug==="the-keeling-curve").summary,/concentration/i);
 assert.match(entries.find(x=>x.slug==="the-fujita-scale").summary,/2007/);
 assert.match(entries.find(x=>x.slug==="walthers-law").limitations.join(" "),/hiatus/i);
});
test("Earth Science models reproduce the stated examples, reference categories and observed historical values",()=>{
 assert.equal(value("bowens-reaction-series",{i:1},1),"Olivine");
 assert.match(value("bowens-reaction-series",{i:5},1),/quartz/);
 close(numerical("isostasy",{h:2,rho:2700}),9);
 close(numerical("isostasy",{h:0,rho:2900}),0);
 close(numerical("milankovitch-cycles",{tilt:22.1,lat:65},1),47.1);
 close(numerical("milankovitch-cycles",{tilt:24.5,lat:65},1),49.5);
 close(numerical("omoris-law",{t:0,c:1,p:1},1),20);
 close(numerical("omoris-law",{t:3,c:1,p:1},1),5);
 assert.ok(numerical("omoris-law",{t:3,c:1,p:1.4},1)<numerical("omoris-law",{t:3,c:1,p:.8},1));
 assert.equal(value("plate-tectonics",{i:2}),"Convergent");
 close(numerical("snowball-earth",{A:.65},1),35);
 assert.equal(value("the-beaufort-scale",{force:6},2),"22–27 kt");
 assert.equal(value("the-beaufort-scale",{force:12},2),"64+ kt");
 assert.equal(value("the-el-nino-southern-oscillation",{p:-1}),"La Niña");
 assert.equal(value("the-el-nino-southern-oscillation",{p:1},2),"Flatter");
 close(numerical("the-gutenberg-richter-law",{M:2,beta:1}),1000);
 close(numerical("the-gutenberg-richter-law",{M:3,beta:1}),100);
 assert.ok(numerical("the-gutenberg-richter-law",{M:4,beta:.8})>numerical("the-gutenberg-richter-law",{M:4,beta:1.2}));
 assert.equal(value("the-hadley-cell",{shift:-8}),"8 ° S");
 assert.equal(MAUNA_LOA_ANNUAL.length,62);
 close(numerical("the-keeling-curve",{year:1959}),315.98);
 close(numerical("the-keeling-curve",{year:1990}),354.45);
 close(numerical("the-keeling-curve",{year:2020}),414.24);
 close(numerical("the-keeling-curve",{year:2020},1),98.26);
 assert.match(value("the-koppen-climate-classification",{i:2}),/BWh/);
 assert.match(value("the-koppen-climate-classification",{i:5}),/ET/);
 assert.equal(value("the-mohorovicic-discontinuity",{x:5,h:35},1),"No emerged head ray");
 close(numerical("the-mohorovicic-discontinuity",{x:230,h:35},3),185.2,.1);
 assert.equal(value("the-mohorovicic-discontinuity",{x:230,h:35},2),"Head wave");
 assert.match(value("the-principle-of-faunal-succession",{z:3},1),/Fossil A, Fossil B, Fossil C/);
 assert.equal(value("the-principle-of-superposition",{o:1},1),"Mudstone (oldest)");
 close(numerical("the-thermohaline-circulation",{T:-5,S:1},2),1.8);
 close(numerical("the-thermohaline-circulation",{T:4,S:1},2),0);
 close(numerical("the-wadati-benioff-zone",{x:200,dip:30}),115.5,.1);
 assert.equal(value("walthers-law",{mode:0,t:3},1),"Offshore mud");
 assert.equal(value("walthers-law",{mode:1,t:3},1),"Beach sand");
});
test("Earth Science visuals remain finite, bounded and responsive across defaults and control extremes",()=>{
 for(const [id,model] of Object.entries(EARTH_SCIENCE_VISUALS)){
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
   assert.ok(r.note.length>=40,id);assert.ok(r.bars||r.plot||(r.scene&&model.supplement),id);
   if(r.scene)assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-earth-science-canvas"),id);
   if(r.bars)assert.ok(r.bars.every(b=>Number.isFinite(b.value)&&b.value>=0&&b.display),id);
   if(r.plot){const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;assert.ok(xmax>xmin&&ymax>ymin,id);
    const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8;
    assert.ok(r.plot.series.every(s=>s.points.every(valid)),id+" plot bounds "+JSON.stringify(settings));if(r.plot.selected)assert.ok(valid(r.plot.selected),id+" selected point");
   }
  }
 }
});
