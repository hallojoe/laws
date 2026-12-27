import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {MATHEMATICS_VISUALS} from "../web/mathematics-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("mathematics"));
const compute=(slug,values)=>computeTechnologyVisualization("mathematics-"+slug,values);
const values=(slug,inputs={})=>compute(slug,inputs).metrics.map(m=>m.value);
test("all 53 Mathematics concepts have complete editorial material and relevant teaching visuals",()=>{
 assert.equal(entries.length,53);
 const newEntries=entries.filter(l=>l.visualizationId?.startsWith("mathematics-"));
 assert.equal(newEntries.length,51);
 assert.deepEqual(Object.keys(firstPassRegistry(MATHEMATICS_VISUALS,entries)).sort(),newEntries.map(l=>l.visualizationId).sort());
 for(const l of entries){
  assert.ok(l.summary.length>=120,l.slug);
  assert.ok(l.mechanism.length>=2,l.slug);
  assert.ok(l.examples.length>=2&&l.examples.every(e=>e.description.length>=60),l.slug);
  assert.ok(l.limitations.length>=2&&l.applications.length&&l.questions.length,l.slug);
  assert.ok(l.sourceIds.length>=1,l.slug);
  assert.ok(["draft","reviewed","verified"].includes(l.editorial.status),l.slug);
  if(l.slug==="amdahls-law"){assert.equal(l.visualizationId,undefined);continue;}
  assert.ok(getTechnologyVisualization(l.visualizationId),l.slug);
  assert.ok(technologyVisualizationMarkup(l.visualizationId).includes("data-technology-visual"),l.slug);
 }
 assert.equal(Object.values(firstPassRegistry(MATHEMATICS_VISUALS,entries)).filter(m=>m.kind==="interactive").length,43);
 assert.equal(Object.values(firstPassRegistry(MATHEMATICS_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,8);
});
test("Mathematics worked examples, proof invariants and finite enumeration are correct",()=>{
 for(let n=2;n<=7;n++){
  const r=compute("cantors-diagonal-argument",{n});
  assert.equal(r.scene.d.length,n);
  assert.ok(r.scene.rows.every((row,j)=>row[j]!==r.scene.d[j]));
  assert.equal(r.metrics[3].value,"No");
 }
 assert.deepEqual(values("cantors-theorem",{n:3}),["3","8","5"]);
 assert.deepEqual(values("euclids-theorem",{k:6}),["2, 3, 5, 7, 11, 13","30,031","59 × 509"]);
 assert.equal(values("eulers-identity",{angle:180})[2],"(0, 0)");
 for(let c=1;c<=6;c++)assert.equal(values("eulers-polyhedron-formula",{case:c})[1],c===6?"0":"2");
 assert.deepEqual(values("fermats-last-theorem",{n:2,a:3,b:4}),["25","25","Yes"]);
 assert.deepEqual(values("fermats-little-theorem",{index:4,a:3}),["7","3","3","1"]);
 for(let index=1;index<=8;index++)for(let a=0;a<=30;a++){const v=values("fermats-little-theorem",{index,a});assert.equal(v[1],v[2]);}
 assert.deepEqual(values("goldbachs-conjecture",{n:100}),["100","6","Yes"]);
 assert.deepEqual(values("hilberts-hotel",{mode:3}),["Countably many","2","12"]);
 assert.deepEqual(values("jensens-inequality",{b:6,w:50}),["4","16","20","4"]);
 assert.equal(values("ramseys-theorem",{n:5,mask:0})[1],"0");
 for(let mask=0;mask<=31;mask++)assert.ok(Number(values("ramseys-theorem",{n:6,mask})[1])>=1);
 for(let n=0;n<=8;n++)for(const x of [-1.5,-.5,0,.5,1.5]){
  const r=values("taylors-theorem",{n,x});assert.ok(Number(r[2])<=Number(r[3])+1e-8);
 }
 assert.deepEqual(values("the-abc-conjecture",{a:1,b:8}),["1 + 8 = 9","6","1.2263","1"]);
 assert.deepEqual(values("the-binomial-theorem",{a:2,b:1,n:3}),["4","27","27"]);
 assert.deepEqual(values("the-birch-and-swinnerton-dyer-conjecture",{index:1}),["5","7","8","-2"]);
 assert.equal(values("the-brouwer-fixed-point-theorem",{b:.2})[1],"0.4");
 assert.equal(values("the-cauchy-schwarz-inequality",{angle:90})[0],"0");
 assert.equal(values("the-cauchy-schwarz-inequality",{angle:180})[3],"Yes");
 for(let a=-4;a<=6;a++)assert.equal(values("the-cayley-hamilton-theorem",{a})[2],"0, 0, 0, 0");
 for(let a=0;a<3;a++)for(let b=0;b<5;b++)for(let c=0;c<7;c++){
  const r=values("the-chinese-remainder-theorem",{a,b,c}),x=Number(r[0]);assert.ok(x>=0&&x<105);assert.equal(x%3,a);assert.equal(x%5,b);assert.equal(x%7,c);
 }
 assert.deepEqual(values("the-chinese-remainder-theorem",{a:2,b:3,c:2}),["23","105","2, 3, 2"]);
 assert.equal(values("the-coastline-paradox",{n:3})[0],"64");
 assert.deepEqual(values("the-collatz-conjecture",{n:27}),["27","111","9,232","Yes"]);
 assert.deepEqual(values("the-four-color-theorem",{k:2}),["2","2","No"]);
 assert.deepEqual(values("the-four-color-theorem",{k:3}),["3","1","No"]);
 assert.deepEqual(values("the-four-color-theorem",{k:4}),["4","0","Yes"]);
 assert.deepEqual(values("the-fundamental-theorem-of-algebra",{n:5}),["5","5","72°"]);
 assert.equal(values("the-fundamental-theorem-of-arithmetic",{n:72})[2],"12");
 assert.deepEqual(values("the-fundamental-theorem-of-calculus",{end:3}),["8","8","6"]);
 assert.deepEqual(values("the-fundamental-theorem-of-galois-theory",{case:5}),["Full group","4","1"]);
 assert.equal(values("the-hairy-ball-theorem",{latitude:90})[1],"0");
 for(let start=1;start<=8;start++){const r=compute("the-inclusion-exclusion-principle",{start});assert.equal(Number(r.metrics[3].value),r.scene.union.length);}
 assert.deepEqual(values("the-inclusion-exclusion-principle",{start:4}),["17","9","2","10"]);
 assert.equal(values("the-intermediate-value-theorem",{target:2})[1],"1.414214");
 assert.equal(values("the-jordan-curve-theorem",{x:5,y:3})[2],"Inside");
 assert.equal(values("the-jordan-curve-theorem",{x:5,y:6})[2],"Outside");
 assert.equal(values("the-jordan-curve-theorem",{x:3,y:6})[2],"Boundary");
 assert.deepEqual(values("the-mean-value-theorem",{end:3}),["4","2","4"]);
 assert.deepEqual(values("the-millennium-prize-problems",{case:5}),["5","Poincaré","Solved"]);
 assert.equal(values("the-millennium-prize-problems",{case:6})[2],"Active");
 assert.deepEqual(values("the-navier-stokes-existence-and-smoothness",{t:0,nu:.5}),["1","0.5","0"]);
 assert.deepEqual(values("the-potato-paradox",{water:98}),["1 kg","50 kg","50 kg"]);
 assert.equal(values("the-prime-number-theorem",{x:1000})[0],"168");
 assert.equal(values("the-prime-number-theorem",{x:100000})[0],"9,592");
 assert.deepEqual(values("the-pythagorean-theorem",{a:3,b:4}),["9","16","5","25"]);
 assert.equal(values("the-riemann-hypothesis",{n:1})[2],"14.134725");
 assert.deepEqual(values("the-triangle-inequality",{angle:90}),["7","5","2","No"]);
 assert.deepEqual(values("the-triangle-inequality",{angle:0}),["7","7","0","Yes"]);
 assert.equal(values("the-twin-prime-conjecture",{n:100})[1],"8");
 assert.equal(values("the-yang-mills-mass-gap",{delta:0})[2],"No");
 assert.deepEqual(values("wilsons-theorem",{n:7}),["7","6","6","Yes"]);
 assert.deepEqual(values("wilsons-theorem",{n:8}),["8","0","7","No"]);
 assert.deepEqual(values("zorns-lemma",{k:2}),["7","3","No"]);
 assert.deepEqual(values("zorns-lemma",{k:3}),["8","1","Yes"]);
 for(const slug of ["the-poincare-conjecture","fermats-last-theorem","the-prime-number-theorem","the-classification-of-finite-simple-groups"]){
  const l=entries.find(x=>x.slug===slug);assert.equal(l.type,"theorem");assert.equal(l.evidence.type,"mathematical-proof");assert.equal(l.evidence.status,"established");
 }
 for(const slug of ["the-riemann-hypothesis","the-birch-and-swinnerton-dyer-conjecture","the-navier-stokes-existence-and-smoothness","goldbachs-conjecture","the-yang-mills-mass-gap","the-abc-conjecture","the-continuum-hypothesis"]){
  assert.notEqual(entries.find(x=>x.slug===slug).evidence.status,"established",slug);
 }
});
test("Mathematics models and conceptual diagrams remain finite, bounded and responsive at control boundaries",()=>{
 for(const [id,model] of Object.entries(MATHEMATICS_VISUALS)){
  assert.ok(model.title&&model.description,id);
  if(model.kind==="conceptual"){
   assert.ok(model.cards.length===3&&model.cards.every(c=>c.title&&c.body.length>=30),id);
   assert.ok(model.note.length>=40,id);continue;
  }
  const base=computeTechnologyVisualization(id),c=model.controls[0],change=c.value===c.min?c.max:c.min;
  assert.notDeepEqual(base.metrics,computeTechnologyVisualization(id,{[c.id]:change}).metrics,id);
  const corners=model.controls.reduce((arr,c)=>arr.flatMap(o=>(c.step===1&&c.max-c.min<=10?Array.from({length:c.max-c.min+1},(_,j)=>c.min+j):[c.min,c.value,c.max]).map(v=>({...o,[c.id]:v}))),[{}]);
  for(const settings of corners){
   const r=computeTechnologyVisualization(id,settings);
   assert.ok(r.metrics.every(m=>m.value&&!/NaN|Infinity|undefined/.test(m.value)),id);
   assert.ok(r.note.length>=40,id);
   assert.ok(r.bars||r.plot||(r.scene&&model.supplement),id);
   if(r.scene){
    if(r.scene.cards)assert.ok(r.scene.cards.length===3&&r.scene.cards.every(c=>c.title&&c.body)&&model.supplement.markup().includes("data-math-cards"),id);
    else assert.ok(r.scene.alt.length>=30&&model.supplement.markup().includes("data-math-canvas"),id);
   }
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
