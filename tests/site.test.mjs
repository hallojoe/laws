import test from "node:test";
import assert from "node:assert/strict";
import { verify } from "../scripts/catalog.mjs";
import { createSiteData, htmlPage } from "../scripts/site-build.mjs";
import { searchRecords, dailyRecord, neighborhood, normalize } from "../web/search.mjs";
const {data}=await verify(), {index,details}=createSiteData(data);
test("site projection retains every canonical concept, source and relationship",()=>{
  assert.equal(index.records.length,data.laws.length);
  assert.equal(index.edges.length,data.relationships.length);
  assert.equal(index.collections.length,data.collections.length);
  assert.equal(Object.keys(details).length,data.laws.length);
  for(const l of data.laws){
    assert.deepEqual(details[l.slug].law,l);
    assert.deepEqual(details[l.slug].sources.map(s=>s.id),l.sourceIds);
  }
  for(const e of index.edges){assert.ok(index.records.some(r=>r.id===e.from));assert.ok(index.records.some(r=>r.id===e.to));}
});
test("search supports proper names, aliases, plain-language problems and filters",()=>{
  assert.equal(normalize("Brooks’s Law"),"brookss law");
  assert.equal(searchRecords(index.records,"Brooks' Law")[0].slug,"brooks-law");
  assert.equal(searchRecords(index.records,"Brooks law")[0].slug,"brooks-law");
  assert.ok(searchRecords(index.records,"Brooks law").length<20);
  assert.equal(searchRecords(index.records,"mythical man-month")[0].slug,"brooks-law");
  assert.equal(searchRecords(index.records,"Kidlin's Law")[0].slug,"kidlins-law");
  assert.ok(searchRecords(index.records,"adding resources to a delayed project").slice(0,20).some(r=>r.slug==="brooks-law"));
  const filtered=searchRecords(index.records,"",{domain:"management",type:"law"});
  assert.ok(filtered.length>0&&filtered.every(r=>r.type==="law"&&r.domains.includes("management")));
  assert.ok(searchRecords(index.records,"",{evidence:"status:unverified"}).every(r=>r.evidence.status==="unverified"));
  assert.equal(searchRecords(index.records,"zzzzzxyxyxy").length,0);
});
test("daily selection is stable and independent of record order",()=>{
  const today=dailyRecord(index.records,"2026-12-25");
  assert.equal(today.id,dailyRecord([...index.records].reverse(),"2026-12-25").id);
  assert.ok(index.records.some(r=>r.id===today.id));assert.equal(dailyRecord([]),null);
});
test("relationship explorer is rooted, bounded and retains typed edge direction",()=>{
  const b=index.records.find(r=>r.slug==="brooks-law");
  const direct=neighborhood(index,b.id);
  assert.equal(direct.nodes[0].record.id,b.id);assert.equal(direct.nodes[0].distance,0);
  assert.ok(direct.nodes.length>2);
  assert.ok(direct.nodes.every(n=>n.distance<=1));
  assert.ok(direct.edges.every(e=>index.edges.some(x=>x.id===e.id&&x.directed===e.directed)));
  const two=neighborhood(index,b.id,2,"",5);
  assert.ok(two.nodes.length<=5);assert.ok(two.nodes.every(n=>n.distance<=2));
  assert.deepEqual(neighborhood(index,"missing"),{nodes:[],edges:[],omitted:0});
});
test("static HTML uses relative routes and escapes imported titles and descriptions",()=>{
  const html=htmlPage({title:'<script>alert(1)</script>',description:'" unsafe &',root:"../../"});
  assert.ok(!html.includes("<title><script>"));assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(html.includes("&quot; unsafe &amp;"));assert.ok(html.includes('src="../../assets/app.mjs"'));
});
