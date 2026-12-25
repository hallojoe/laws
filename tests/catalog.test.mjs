import test from "node:test";
import assert from "node:assert/strict";
import { model } from "../scripts/model.mjs";
import { readJson, readLegacy, verify } from "../scripts/catalog.mjs";
import { schemaErrors } from "../scripts/schema.mjs";

test("canonical catalog passes schemas and referential integrity checks",async()=>{
  const {data,report}=await verify();
  assert.equal(report.errors.length,0);
  assert.ok(report.counts.laws>=1116);
  assert.ok(data.laws.some(l=>l.slug==="brooks-law"));
});

test("migration is deterministic and preserves the entire legacy dataset",async()=>{
  const legacy=await readLegacy(),seed=await readJson("imports/editorial-seed.json");
  const a=model.migrate(legacy,seed),b=model.migrate(legacy,seed);
  assert.deepEqual(model.canonicalFiles(a),model.canonicalFiles(b));
  const result=model.validate(a,legacy);
  assert.deepEqual(result.errors,[]);
  assert.equal(result.counts.imported,legacy.laws.length);
  assert.equal(result.counts.legacyDirectedEdges,legacy.laws.reduce((n,l)=>n+l.related.length,0));
  assert.equal(result.counts.added,seed.additions.length);
  assert.equal(result.counts.enriched,Object.keys(seed.enrichments).length);
});

test("symmetric graph edges are navigable in both directions while causal edges retain direction",async()=>{
  const {data}=await verify();
  const graph=model.build(data)["graph.json"];
  assert.equal(graph.nodes.length,data.laws.length);
  assert.equal(graph.links.length,data.relationships.length);
  for(const e of graph.links){
    assert.ok(graph.adjacency[e.source].some(x=>x.edgeId===e.id&&x.neighbor===e.target&&x.direction===(e.directed?"out":"symmetric")));
    assert.ok(graph.adjacency[e.target].some(x=>x.edgeId===e.id&&x.neighbor===e.source&&x.direction===(e.directed?"in":"symmetric")));
  }
});

test("schema rejects unknown fields, invalid IDs and missing required keys",async()=>{
  const schema=await readJson("schemas/law.schema.json");
  const {data}=await verify();
  const law=structuredClone(data.laws[0]);
  assert.deepEqual(schemaErrors(schema,law),[]);
  law.id="garbage";law.unexpected=true;delete law.statement;
  const errors=schemaErrors(schema,law);
  assert.ok(errors.some(e=>e.includes("pattern mismatch")));
  assert.ok(errors.some(e=>e.includes("unknown property")));
  assert.ok(errors.some(e=>e.includes("required")));
});

test("semantic validator rejects duplicate IDs and missing references",async()=>{
  const {data}=await verify();
  const copy=structuredClone(data);
  copy.laws.push(copy.laws[0]);copy.relationships[0].to="law-ext-missing";copy.laws[0].sourceIds=["src-0000000000000000"];
  const {errors}=model.validate(copy);
  assert.ok(errors.some(e=>e.includes("Duplicate law id")));
  assert.ok(errors.some(e=>e.includes("Broken or self edge")));
  assert.ok(errors.some(e=>e.includes("Missing/bad sources")));
});

test("popular sayings are not presented as verified empirical laws",async()=>{
  const {data}=await verify();
  for(const slug of ["kidlins-law","gilberts-law","falklands-law","wilsons-law-knowledge"]){
    const l=data.laws.find(l=>l.slug===slug);
    assert.ok(l);
    assert.equal(l.origin.attributionStatus,"unknown");
    assert.equal(l.type,"adage");
    assert.equal(l.evidence.status,"unverified");
  }
});
