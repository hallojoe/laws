import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {verify} from "../scripts/catalog.mjs";
import {ECONOMICS_VISUALS} from "../web/economics-visuals.mjs";
import {computeTechnologyVisualization,getTechnologyVisualization,technologyVisualizationMarkup} from "../web/technology-visuals.mjs";
const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("economics"));
const compute=(slug,values)=>computeTechnologyVisualization("economics-"+slug,values);
const values=(slug,inputs={})=>compute(slug,inputs).metrics.map(m=>m.value);
test("all 116 Economics concepts have complete editorial material and relevant teaching visuals",()=>{
 assert.equal(entries.length,116);
 const newEntries=entries.filter(l=>l.visualizationId?.startsWith("economics-"));
 assert.equal(newEntries.length,110);
 assert.deepEqual(Object.keys(firstPassRegistry(ECONOMICS_VISUALS,entries)).sort(),newEntries.map(l=>l.visualizationId).sort());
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
 assert.equal(Object.values(firstPassRegistry(ECONOMICS_VISUALS,entries)).filter(m=>m.kind==="interactive").length,62);
 assert.equal(Object.values(firstPassRegistry(ECONOMICS_VISUALS,entries)).filter(m=>m.kind==="conceptual").length,48);
});
test("Economics model arithmetic matches accounting identities, exact examples and limiting results",()=>{
 assert.deepEqual(values("baumols-cost-disease"),["30","15","2×"]);
 assert.deepEqual(values("comparative-advantage"),["0.5","1","A"]);
 assert.equal(values("condorcets-jury-theorem",{p:60,n:5})[0],"68.26%");
 assert.equal(values("condorcets-jury-theorem",{p:50,n:51})[0],"50%");
 assert.equal(values("gibrats-law")[0],"11");
 assert.equal(values("hotellings-law",{a:20})[0],"50");
 assert.equal(values("jevons-paradox",{saving:50,growth:200})[0],"150 units");
 assert.equal(values("modern-portfolio-theory",{rho:0})[0],"7.07%");
 assert.equal(values("modern-portfolio-theory",{rho:-1})[0],"0%");
 assert.equal(values("okuns-law")[0],"-2%");
 assert.equal(values("purchasing-power-parity",{price:200,market:2})[0],"2");
 assert.deepEqual(values("reillys-law-of-retail-gravitation"),["20 km","10 km"]);
 assert.equal(values("ricardian-equivalence",{offset:100})[1],"0 units");
 const allais=values("the-allais-paradox");
 assert.equal(allais[0],allais[1]);
 assert.equal(values("the-balassa-samuelson-effect")[1],"2×");
 assert.equal(values("the-black-scholes-model",{vol:20})[0],"8.92 units");
 assert.equal(values("the-capital-asset-pricing-model",{beta:1.5})[0],"8%");
 assert.equal(values("the-fisher-effect",{pi:3})[0],"5.06%");
 assert.equal(values("the-fisher-equation",{nominal:5,inflation:3})[0],"1.94%");
 assert.equal(values("the-gini-coefficient",{x:0})[0],"0.5");
 assert.equal(values("the-gini-coefficient",{x:10})[0],"0");
 assert.equal(values("the-harrod-domar-model")[0],"5%");
 assert.deepEqual(values("the-herfindahl-hirschman-index"),["2,600","3,800","1,200 points"]);
 assert.equal(values("the-laffer-curve",{e:1,tax:50})[0],"25 units");
 assert.equal(values("the-law-of-one-price",{price:108,cost:10})[2],"-2 units");
 assert.equal(values("the-life-cycle-hypothesis")[1],"60 units per period");
 assert.equal(values("the-market-for-lemons",{q:50})[0],"70 units");
 assert.equal(values("the-minimax-theorem",{p:50})[2],"0");
 assert.equal(values("the-minsky-moment",{loss:10})[2],"10 units");
 assert.equal(values("the-modigliani-miller-theorem",{debt:80})[2],"100");
 assert.equal(values("the-money-illusion")[2],"-1.89%");
 assert.equal(values("the-nash-equilibrium",{profile:1})[4],"Yes");
 assert.equal(values("the-nash-equilibrium",{profile:2})[4],"No");
 assert.equal(values("the-network-effect",{n:20})[0],"190");
 assert.equal(values("the-paradox-of-thrift",{c:80})[0],"100");
 assert.equal(values("the-paradox-of-thrift",{c:60})[0],"50");
 assert.equal(values("the-phillips-curve")[0],"1%");
 assert.equal(values("the-prisoners-dilemma",{profile:4})[2],"-1");
 assert.equal(values("the-quantity-theory-of-money",{money:110,velocity:2,output:100})[0],"2.2");
 assert.equal(values("the-random-walk-hypothesis")[1],"10 units");
 assert.equal(values("the-rule-of-72",{rate:6})[1],"11.9 years");
 assert.equal(values("the-rybczynski-theorem",{labor:30})[0],"10");
 assert.equal(values("the-rybczynski-theorem",{labor:45})[1],"5");
 assert.deepEqual(values("the-shapley-value"),["35","45","80"]);
 assert.equal(values("the-solow-swan-model")[1],"4");
 assert.equal(values("the-stag-hunt",{p:40})[0],"2");
 assert.equal(values("the-stolper-samuelson-theorem",{price:14})[0],"6");
 assert.equal(values("the-sunk-cost-fallacy",{sunk:150})[0],"+10 units");
 assert.equal(values("the-taylor-rule",{inflation:4,gap:0})[0],"7%");
 assert.equal(values("the-tragedy-of-the-commons",{use:12})[2],"-10 units");
 assert.equal(values("the-von-thunen-model",{d:10})[2],"Equal");
 assert.equal(values("the-winners-curse",{n:1})[0],"100 points");
 assert.equal(values("the-winners-curse",{n:1})[1],"100");
 assert.equal(values("tit-for-tat",{error:0})[0],"8");
 assert.equal(values("tobins-q")[0],"1.2");
 assert.equal(values("verdoorns-law")[0],"3%");
 assert.equal(values("wrights-law",{retain:80,doublings:2})[0],"64 units");
 assert.equal(values("zero-sum-game",{transfer:-10})[2],"0");
});
test("Economics models and conceptual diagrams remain finite, bounded and responsive at control boundaries",()=>{
 for(const [id,model] of Object.entries(ECONOMICS_VISUALS)){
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

test("economics evidence review distinguishes conditional models, definitions, examples and empirical evidence",()=>{
 const sources=new Map(data.sources.map(s=>[s.id,s]));
 for(const l of entries){
  assert.equal(l.typeStatus,"editorial",l.slug);
  assert.ok(l.themes.length>0,l.slug);
  assert.notEqual(l.evidence.type,"unknown",l.slug);
  assert.ok(l.evidence.notes?.length>=45,l.slug);
  assert.ok(l.sourceIds.some(i=>{const s=sources.get(i);return s.reviewStatus!=="imported"&&s.url&&!new URL(s.url).hostname.endsWith("wikipedia.org")}),l.slug);
 }
 const bySlug=new Map(entries.map(l=>[l.slug,l]));
 for(const slug of ["condorcets-jury-theorem","the-black-scholes-model","the-heckscher-ohlin-theorem","the-rybczynski-theorem","the-stolper-samuelson-theorem"]){
  const l=bySlug.get(slug);assert.equal(l.evidence.type,"mathematical-proof",slug);assert.equal(l.evidence.status,"established",slug);
 }
 for(const slug of ["the-gini-coefficient","the-herfindahl-hirschman-index","the-nash-equilibrium","zero-sum-game"]){
  const l=bySlug.get(slug);assert.equal(l.evidence.type,"definition",slug);assert.equal(l.evidence.status,"established",slug);
 }
 for(const slug of ["the-capital-asset-pricing-model","the-fisher-effect","the-life-cycle-hypothesis","easterlin-paradox"]){
  const l=bySlug.get(slug);assert.equal(l.evidence.type,"empirical-research",slug);assert.equal(l.evidence.status,"mixed",slug);
 }
 assert.equal(bySlug.get("hutbers-law").type,"adage");assert.equal(bySlug.get("hutbers-law").evidence.status,"unverified");
 assert.equal(bySlug.get("wilsons-law-knowledge").evidence.type,"folklore");
 assert.equal(bySlug.get("the-cantillon-effect").origin.year,1755);
 assert.equal(bySlug.get("hutbers-law").origin.year,null);
 assert.match(bySlug.get("the-gini-coefficient").statement,/twice the area/);
 assert.match(bySlug.get("condorcets-jury-theorem").statement,/odd number/);
});
test("economics causal-edge review retains legacy direction evidence without introducing causal claims",()=>{
 const ids=new Map(entries.map(l=>[l.slug,l.id])),cohort=new Set(ids.values());
 assert.ok(data.relationships.filter(e=>cohort.has(e.from)||cohort.has(e.to)).every(e=>!e.type.startsWith("legacy_")));
 const capm=data.relationships.find(e=>e.from===ids.get("the-capital-asset-pricing-model")&&e.to===ids.get("modern-portfolio-theory")&&e.type==="derived_from");
 assert.ok(capm);assert.equal(capm.legacyEdges.length,2);assert.ok(capm.rationale&&capm.sourceIds.length);
 const resource=data.relationships.find(e=>e.type==="related_to"&&new Set([e.from,e.to]).has(ids.get("dutch-disease"))&&new Set([e.from,e.to]).has(ids.get("the-resource-curse")));
 assert.ok(resource);assert.equal(resource.legacyEdges.length,2);assert.ok(resource.rationale&&resource.sourceIds.length);
});
