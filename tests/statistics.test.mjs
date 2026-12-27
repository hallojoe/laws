import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {STATISTICS_VISUALS} from "../web/statistics-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("statistics"));
const compute=(slug,values)=>computeTechnologyVisualization("statistics-"+slug,values);
const values=(slug,inputs={})=>compute(slug,inputs).metrics.map(m=>m.value);
test("all 49 Statistics concepts have complete editorial material and teaching visuals",()=>{
 assert.equal(entries.length,49);
 assert.deepEqual(Object.keys(firstPassRegistry(STATISTICS_VISUALS,entries)).sort(),entries.map(l=>l.visualizationId).sort());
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
 assert.equal(Object.values(firstPassRegistry(STATISTICS_VISUALS,entries)).filter(m=>m.kind==="interactive").length,43);
 assert.equal(Object.values(firstPassRegistry(STATISTICS_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,6);
});
test("Statistics core teaching models produce known probabilities, weighted rates and limiting values",()=>{
 assert.deepEqual(values("bayes-theorem"),["15.38%","90","495"]);
 assert.equal(values("bayes-theorem",{fp:0})[0],"100%");
 assert.equal(values("benfords-law",{digit:1})[1],"30.1%");
 assert.equal(values("benfords-law",{digit:9})[1],"4.58%");
 assert.equal(values("berksons-paradox")[0],"75%");
 assert.equal(values("berksons-paradox")[1],"50%");
 assert.equal(values("berksons-paradox")[2],"100%");
 assert.deepEqual(values("bessels-correction",{n:2}),["8","16","-8"]);
 assert.equal(values("chebyshevs-inequality",{k:2})[0],"25%");
 assert.equal(values("cromwells-rule",{prior:0,lr:100})[0],"0%");
 assert.equal(values("infinite-monkey-theorem",{length:3,blocks:10})[1],"73.69244%");
 assert.equal(values("law-of-large-numbers",{n:100})[1],"5%");
 assert.equal(values("lead-time-bias",{diagnosis:4})[0],"6 years");
 assert.equal(values("lead-time-bias",{diagnosis:4})[2],"0 years");
 assert.equal(values("markovs-inequality",{mean:4,threshold:20})[0],"20%");
 assert.equal(values("markovs-inequality",{mean:20,threshold:1})[0],"100%");
 assert.equal(values("number-needed-to-treat",{baseline:20,relative:25})[2],"20 people");
 assert.equal(values("number-needed-to-treat",{relative:0})[2],"No finite NNT");
 assert.equal(values("pareto-principle",{exponent:0,k:2})[1],"20%");
 assert.deepEqual(values("regression-to-the-mean",{z:3,rho:.5}),["1.5 σ","3 σ","-1.5 σ"]);
 assert.deepEqual(values("simpsons-paradox",{a:10,b:90}).slice(0,2),["45%","75%"]);
 assert.equal(values("students-t-distribution",{df:1})[1],"0.3183");
 assert.equal(values("the-bertrand-paradox",{method:1})[1],"33.33%");
 assert.equal(values("the-bertrand-paradox",{method:2})[1],"50%");
 assert.equal(values("the-bertrand-paradox",{method:3})[1],"25%");
 assert.equal(values("the-birthday-problem",{n:23,d:365})[0],"50.73%");
 assert.equal(values("the-birthday-problem",{n:31,d:30})[0],"100%");
 assert.equal(values("the-bonferroni-correction",{m:10,alpha:5})[0],"0.005");
 assert.equal(values("the-boy-or-girl-paradox",{protocol:1})[2],"33.33%");
 assert.equal(values("the-boy-or-girl-paradox",{protocol:2})[2],"50%");
 assert.equal(values("the-coupon-collectors-problem",{n:6})[0],"14.7");
 assert.equal(values("the-cramer-rao-bound",{n:10,sigma:4})[1],"1.6 units²");
 assert.equal(values("the-german-tank-problem",{k:5})[1],"119");
 assert.equal(values("the-inspection-paradox",{long:15})[1],"12.5 min");
 assert.equal(values("the-law-of-total-probability",{share:70})[0],"2.9%");
 assert.equal(values("the-monty-hall-problem",{doors:3})[1],"66.67%");
 assert.equal(values("the-monty-hall-problem",{doors:10})[1],"90%");
 assert.equal(values("the-pigeonhole-principle",{n:53,m:8})[0],"7");
 assert.equal(values("the-poisson-distribution",{lambda:0})[1],"100%");
 assert.equal(values("the-secretary-problem")[1],"7");
 assert.equal(values("the-st-petersburg-paradox",{cap:10})[0],"10 points");
 assert.deepEqual(values("the-two-envelope-problem",{which:2}),["20","25","50%"]);
 assert.equal(values("the-weibull-distribution",{shape:1,time:10})[0],"36.79%");
 assert.equal(values("will-rogers-phenomenon",{x:4})[2],"4");
});
test("Statistical plots, distributions and model controls stay finite and bounded",()=>{
 for(const [id,model] of Object.entries(STATISTICS_VISUALS)){
  assert.ok(model.title&&model.description,id);
  if(model.kind==="conceptual"){
   assert.ok(model.cards.length>=3&&model.cards.every(c=>c.title&&c.body.length>=30),id);
   assert.ok(model.note.length>=40,id);continue;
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
 // Benford and Zipf weights are normalized; Poisson plotted mass is a valid partial sum.
 const p=compute("benfords-law",{}).plot.series[0].points.reduce((s,[x,y])=>s+y,0);
 assert.ok(Math.abs(p-100)<1e-8);
 for(const s of [.5,1,2]){
  const mass=compute("zipfs-law",{s}).plot.series[0].points.reduce((s,[x,y])=>s+y,0);
  assert.ok(Math.abs(mass-100)<1e-8);
 }
 for(const lambda of [0,3,12]){
  const mass=compute("the-poisson-distribution",{lambda}).plot.series[0].points.reduce((s,[x,y])=>s+y,0);
  assert.ok(mass>99.99&&mass<=100+1e-8);
 }
});
