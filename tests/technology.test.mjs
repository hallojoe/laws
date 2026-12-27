import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { verify } from "../scripts/catalog.mjs";
import { TECHNOLOGY_VISUALS, computeTechnologyVisualization, getTechnologyVisualization, technologyVisualizationMarkup } from "../web/technology-visuals.mjs";

const {data}=await verify();
const entries=firstPassRecords(data).filter(l=>l.domains.includes("technology")&&l.visualizationId?.startsWith("technology-"));
const id=slug=>"technology-"+slug;
const get=(slug,params)=>computeTechnologyVisualization(id(slug),params);

test("each of the 24 curated technology entries has substantive, drafted teaching material and a distinct visual",()=>{
  assert.equal(entries.length,24);
  assert.equal(Object.keys(firstPassRegistry(TECHNOLOGY_VISUALS,entries)).length,entries.length);
  assert.equal(new Set(entries.map(l=>l.visualizationId)).size,entries.length);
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
  assert.equal(technologyVisualizationMarkup("constructor"),"");
});
test("visual registry uses valid finite values and plot coordinates at defaults and slider boundaries",()=>{
  for(const [id,cfg] of Object.entries(TECHNOLOGY_VISUALS)){
    if(cfg.kind==="conceptual"){assert.ok(cfg.cards.length>=2&&cfg.note,id);continue;}
    const extremes=[{},Object.fromEntries(cfg.controls.map(c=>[c.id,c.min])),Object.fromEntries(cfg.controls.map(c=>[c.id,c.max]))];
    for(const input of extremes){
      const r=computeTechnologyVisualization(id,input);
      assert.ok(r.metrics.length&&r.note,id);
      for(const m of r.metrics)assert.ok(m.value&&!/NaN|Infinity|undefined/.test(m.value),id);
      for(const b of r.bars??[])assert.ok(Number.isFinite(b.value)&&b.value>=0,id);
      if(r.plot){
        assert.ok(r.plot.xDomain[0]<r.plot.xDomain[1]&&r.plot.yDomain[0]<r.plot.yDomain[1],id);
        const [xmin,xmax]=r.plot.xDomain,[ymin,ymax]=r.plot.yDomain;
        for(const s of r.plot.series)for(const [x,y] of s.points){
          assert.ok(Number.isFinite(x)&&Number.isFinite(y),id);
          assert.ok(x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8,id);
        }
      }
    }
  }
});
test("network models use exact pair/subset counts and degree-proportional probabilities",()=>{
  assert.equal(get("metcalfes-law",{members:10}).metrics[0].value,"45");
  assert.equal(get("reeds-law",{members:6}).metrics[0].value,"57");
  assert.equal(get("sarnoffs-law",{audience:1000}).metrics[1].value,"10×");
  assert.equal(get("preferential-attachment",{a:8,b:2}).metrics[0].value,"80%");
  assert.equal(get("beckstroms-law",{transactions:100,benefit:12,cost:4}).metrics[0].value,"$800");
  assert.equal(get("beckstroms-law",{transactions:100,benefit:4,cost:12}).metrics[0].value,"−$800");
});
test("physics and historical growth models match worked illustrations",()=>{
  assert.equal(get("betzs-law",{a:1/3}).metrics[0].value,"59.26%");
  assert.equal(get("dennard-scaling",{s:2}).metrics.map(x=>x.value).join("|"),"4×|1×|2×");
  assert.equal(get("moores-law",{years:8}).metrics[0].value,"16×");
  assert.equal(get("koomeys-law",{years:6}).metrics[0].value,"16×");
  assert.equal(get("kryders-law",{growth:20,years:5}).metrics[0].value,"2.49×");
  assert.equal(get("groschs-law",{cost:2}).metrics[0].value,"4×");
  assert.equal(get("swansons-law",{d:3}).metrics[0].value,"51.2");
  assert.equal(get("the-ideal-rocket-equation",{mass:2}).metrics[0].value,"0.693");
});
test("information, aliasing and system-control demonstrations calculate their stated results",()=>{
  assert.equal(get("shannons-source-coding-theorem",{p:90}).metrics[0].value,"0.469 bit/symbol");
  assert.equal(get("shannons-source-coding-theorem",{p:0}).metrics[0].value,"0 bit/symbol");
  const sampled=get("the-nyquist-shannon-sampling-theorem",{sample:4});
  assert.equal(sampled.metrics[2].value,"1 Hz");
  assert.equal(sampled.plot.series.length,3);
  assert.equal(get("the-nyquist-shannon-sampling-theorem",{sample:6}).metrics[1].value,"At boundary");
  assert.equal(get("the-nyquist-shannon-sampling-theorem",{sample:8}).metrics[1].value,"Above rate");
  assert.equal(get("the-shannon-hartley-theorem",{bandwidth:1,db:10*Math.log10(15)}).metrics[0].value,"4 Mbit/s");
  assert.equal(get("cascading-failure",{lost:1,capacity:45}).metrics[1].value,"Overload");
  assert.equal(get("cascading-failure",{lost:1,capacity:60}).metrics[1].value,"Survives");
  assert.equal(get("the-law-of-requisite-variety",{disturbances:8,responses:4}).metrics[1].value,"4");
  assert.equal(get("teslers-law",{system:7}).metrics[0].value,"3");
});
