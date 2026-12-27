import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {CHEMISTRY_VISUALS} from "../web/chemistry-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify(), entries=firstPassRecords(data).filter(l=>l.domains.includes("chemistry"));
const compute=(slug,v={})=>computeTechnologyVisualization("chemistry-"+slug,v);
const value=(slug,v={},j=1)=>compute(slug,v).metrics[j].value;
const numerical=(slug,v={},j=1)=>parseFloat(value(slug,v,j).replaceAll(",",""));
const close=(a,b,tol=.005)=>assert.ok(Math.abs(a-b)<=tol, a+" != "+b);
test("all 55 Chemistry concepts are individually enriched with teaching visuals and source links",()=>{
 assert.equal(entries.length,55);
 assert.equal(Object.keys(firstPassRegistry(CHEMISTRY_VISUALS,entries)).length,55);
 assert.equal(Object.values(firstPassRegistry(CHEMISTRY_VISUALS,entries)).filter(m=>m.kind==="interactive").length,37);
 assert.equal(Object.values(firstPassRegistry(CHEMISTRY_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,18);
 assert.deepEqual(Object.keys(firstPassRegistry(CHEMISTRY_VISUALS,entries)).sort(),entries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.equal(l.visualizationId,"chemistry-"+l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId)&&technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
 }
 const bredt=entries.find(x=>x.slug==="bredts-rule");assert.equal(bredt.type,"heuristic");assert.equal(bredt.evidence.status,"supported");assert.ok(bredt.examples.some(e=>e.description.includes("2024")));
});
test("Chemistry quantitative models reproduce selected constants, equilibrium and structural results",()=>{
 close(numerical("avogadros-law"),24.789,.01);
 close(numerical("boyles-law",{V:1}),200);
 close(numerical("charles-law",{T:450}),3);
 close(numerical("daltons-law",{x:.21,P:100},0),21);
 close(numerical("emulsion",{r:10}),.3);
 close(numerical("faradays-laws-of-electrolysis",{Q:1000,eff:100}),.3293,.001);
 close(numerical("gay-lussacs-law",{T:450}),150);
 close(numerical("grahams-law-of-effusion",{M:4}),Math.sqrt(7),.001);
 close(numerical("henrys-law",{p:2}),.02,.0001);
 close(numerical("hesss-law",{bc:-20},0),-60);
 close(numerical("hesss-law",{bc:-20},2),-60);
 assert.equal(value("hunds-rule",{n:3},1),"3");
 assert.equal(value("hunds-rule",{n:5},1),"1");
 assert.match(value("huckels-rule",{n:6,planar:1}),/4n \+ 2/);
 assert.equal(value("huckels-rule",{n:6,planar:0}),"Rule not applicable");
 close(numerical("lavoisier-and-combustion",{o:5},2),15);
 assert.equal(value("le-chateliers-principle",{x:.25}),"Toward B");
 assert.equal(value("le-chateliers-principle",{x:.9}),"Toward A");
 close(numerical("marcus-theory",{d:.4,lam:.8}),.05,.001);
 close(numerical("marcus-theory",{d:.8,lam:.8}),0,.0001);
 assert.equal(value("mendeleev-periodic-table",{Z:17},2),"17");
 close(numerical("paulings-rules",{n:4}),1);
 close(numerical("raoults-law",{x:.3}),19);
 close(numerical("arrhenius-equation",{T:300}),1);
 assert.match(value("the-aufbau-principle",{Z:24}),/4s 1 3d 5/);
 assert.match(value("the-aufbau-principle",{Z:29}),/4s 1 3d 10/);
 close(numerical("beer-lambert-law",{c:2,l:1}),.4,.001);
 close(numerical("beer-lambert-law",{c:2,l:1},2),39.811,.01);
 close(numerical("the-eyring-equation",{G:75,T:300},2),.546,.01);
 close(numerical("the-freundlich-adsorption-isotherm",{C:4,a:.5}),4);
 close(numerical("the-gibbs-phase-rule",{P:3,C:1},2),0);
 close(numerical("the-henderson-hasselbalch-equation",{r:0}),4.76,.001);
 close(numerical("the-ideal-gas-law",{n:1,T:300,P:100}),24.943,.01);
 close(numerical("the-jahn-teller-effect",{Q:1,g:1},2),-.5,.001);
 close(numerical("the-langmuir-adsorption-isotherm",{p:2}),.5,.001);
 close(numerical("the-law-of-definite-proportions",{M:18.015},0),2.016,.005);
 close(numerical("the-law-of-mass-action",{x:2/3}),0,.001);
 close(numerical("the-law-of-multiple-proportions",{n:1},2),32);
 close(numerical("nernst-equation",{q:1,z:2}),1.0704,.001);
 close(numerical("the-nernst-heat-theorem",{T:0}),0,.0001);
 close(numerical("the-scoville-scale",{c:100}),1600);
 close(numerical("the-van-t-hoff-equation",{T:330,H:40}),4.30,.02);
 close(numerical("vegards-law",{x:.25}),4.05,.001);
 assert.equal(value("vsepr-theory",{case:4}),"Trigonal pyramidal");
});
test("interactive chemistry visuals remain finite, bounded and responsive across defaults and control extremes",()=>{
 for(const [id,model] of Object.entries(CHEMISTRY_VISUALS)){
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
   if(r.scene)assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-chemistry-canvas"),id);
   if(r.bars)assert.ok(r.bars.every(b=>Number.isFinite(b.value)&&b.value>=0&&b.display),id);
   if(r.plot){const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;assert.ok(xmax>xmin&&ymax>ymin,id);
    const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8;
    assert.ok(r.plot.series.every(s=>s.points.every(valid)),id+" out of plot bounds "+JSON.stringify(settings));if(r.plot.selected)assert.ok(valid(r.plot.selected),id+" selected point");
   }
  }
 }
});
