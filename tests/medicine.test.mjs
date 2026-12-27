import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {MEDICINE_VISUALS} from "../web/medicine-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify(), entries=firstPassRecords(data).filter(l=>l.domains.includes("medicine"));
const compute=(slug,v={})=>computeTechnologyVisualization("medicine-"+slug,v);
const value=(slug,v={},j=1)=>compute(slug,v).metrics[j].value;
const numerical=(slug,v={},j=1)=>parseFloat(value(slug,v,j).replaceAll(",",""));
const close=(a,b,tol=.005)=>assert.ok(Math.abs(a-b)<=tol, a+" != "+b);
test("all 29 Medicine concepts are individually enriched with teaching visuals and source links",()=>{
 assert.equal(entries.length,29);
 assert.equal(Object.keys(firstPassRegistry(MEDICINE_VISUALS,entries)).length,29);
 assert.equal(Object.values(firstPassRegistry(MEDICINE_VISUALS,entries)).filter(m=>m.kind==="interactive").length,19);
 assert.equal(Object.values(firstPassRegistry(MEDICINE_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,10);
 assert.deepEqual(Object.keys(firstPassRegistry(MEDICINE_VISUALS,entries)).sort(),entries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  assert.equal(l.visualizationId,"medicine-"+l.slug);
  assert.ok(getTechnologyVisualization(l.visualizationId)&&technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
 }
 for(const slug of ["farrs-law","the-french-paradox","the-hygiene-hypothesis"])assert.equal(entries.find(x=>x.slug===slug).evidence.status,"mixed");
 assert.equal(entries.find(x=>x.slug==="courvoisiers-law").type,"heuristic");
 assert.equal(entries.find(x=>x.slug==="the-bradford-hill-criteria").type,"framework");
 assert.match(entries.find(x=>x.slug==="starlings-principle").mechanism.join(" "),/glycocalyx/i);
});
test("Medicine teaching models reproduce stipulated educational examples and historical model values",()=>{
 assert.equal(value("color-blindness",{mode:1},0),"Colour + shape + text");
 close(numerical("farrs-law",{t:4,w:4}),100*Math.exp(-.5),.001);
 close(numerical("farrs-law",{t:-4,w:4}),numerical("farrs-law",{t:4,w:4}),.001);
 close(numerical("hebbs-rule",{x:1,y:1},0),.06,.001);
 close(numerical("hebbs-rule",{x:1,y:0},2),.2,.001);
 close(numerical("herd-immunity",{R:2,p:.6}),.8,.001);
 close(numerical("herd-immunity",{R:2,p:.6},2),50);
 close(numerical("knudsons-two-hit-hypothesis",{n:0},1),2);
 close(numerical("long-term-potentiation",{a:1.4},2),40);
 close(numerical("starlings-principle",{H:25,O:20,sigma:.8}),9);
 close(numerical("starlings-principle",{H:0,O:20,sigma:1}),-20);
 close(numerical("the-all-or-none-law",{x:.8}),0);
 close(numerical("the-all-or-none-law",{x:1.2}),1);
 close(numerical("the-baroreceptor-reflex",{e:.4,g:.75}),-.3,.001);
 close(numerical("the-baroreceptor-reflex",{e:.4,g:.75},2),.1,.001);
 close(numerical("the-basic-reproduction-number",{R:2,g:3}),8);
 close(numerical("the-bohr-effect",{p:1,P50:1.25},0),50);
 close(numerical("the-bohr-effect",{p:1,P50:1.25}),100/(1+1.25**2.7),.001);
 close(numerical("the-fick-principle",{Q:5,Cout:15}),25);
 close(numerical("the-frank-starling-law",{x:1,a:1}),.5);
 close(numerical("the-frank-starling-law",{x:2,a:1}),2/3,.001);
 close(numerical("the-hodgkin-huxley-model",{V:-65},0),.053,.001);
 close(numerical("the-hodgkin-huxley-model",{V:-65},1),.596,.001);
 close(numerical("the-hodgkin-huxley-model",{V:-65},2),.318,.001);
 for(const V of [-55,-40])assert.ok(compute("the-hodgkin-huxley-model",{V}).metrics.every(m=>Number.isFinite(Number(m.value))));
 close(numerical("the-monro-kellie-doctrine",{x:4}),6);
 close(numerical("the-oxygen-hemoglobin-dissociation-curve",{p:1,n:2.7}),50);
 close(numerical("the-oxygen-hemoglobin-dissociation-curve",{p:3,n:2.7}),100*3**2.7/(1+3**2.7),.001);
 close(numerical("the-sodium-potassium-pump",{n:4},0),12);
 close(numerical("the-sodium-potassium-pump",{n:4},1),8);
 close(numerical("the-sodium-potassium-pump",{n:4},2),4);
 close(numerical("the-sodium-potassium-pump",{n:4},3),4);
 close(numerical("the-therapeutic-index",{T:20,E:4},0),5);
 const regions=[1,2,3,4,5,6].map(i=>numerical("wallaces-rule-of-nines",{i}));assert.deepEqual(regions,[9,9,18,18,18,1]);
 assert.equal(regions[0]+2*regions[1]+regions[2]+regions[3]+2*regions[4]+regions[5],100);
});
test("interactive medicine visuals remain finite, bounded and responsive across defaults and control extremes",()=>{
 for(const [id,model] of Object.entries(MEDICINE_VISUALS)){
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
   if(r.scene)assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-medicine-canvas"),id);
   if(r.bars)assert.ok(r.bars.every(b=>Number.isFinite(b.value)&&b.value>=0&&b.display),id);
   if(r.plot){const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;assert.ok(xmax>xmin&&ymax>ymin,id);
    const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8;
    assert.ok(r.plot.series.every(s=>s.points.every(valid)),id+" out of plot bounds "+JSON.stringify(settings));if(r.plot.selected)assert.ok(valid(r.plot.selected),id+" selected point");
   }
  }
 }
});
