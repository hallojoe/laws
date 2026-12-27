import test from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,mkdir,writeFile,rm} from "node:fs/promises";
import {join} from "node:path";
import {ROOT,verify,readLegacy,importedIdentityErrors} from "../scripts/catalog.mjs";
import {model} from "../scripts/model.mjs";
import {auditCatalog,formatAudit,parseAuditArgs} from "../scripts/editorial-audit.mjs";
import {firstPassRecords,firstPassRegistry} from "./enrichment-cohort.mjs";
import {evidenceLabel,editorialLabel} from "../web/editorial.mjs";
const {data,report}=await verify(),legacy=await readLegacy();
test("audit is deterministic, complete and read-only; discipline summaries overlap explicitly",()=>{
 const a=auditCatalog(data);
 assert.equal(a.summary.concepts,data.laws.length);
 assert.equal(a.summary.examples,data.laws.reduce((n,r)=>n+r.examples.length,0));
 assert.equal(a.summary.flags["incomplete-content"],0);
 assert.equal(a.summary.flags["missing-visual"],0);
 assert.equal(a.summary.flags["evidence-unreviewed"],data.laws.filter(l=>l.evidence.status==="unreviewed").length);
 assert.equal(a.queue.length,new Set(a.queue.map(r=>r.id)).size);
 assert.equal(a.queue.length+a.summary.noPendingFlags,data.laws.length);
 assert.equal(a.sources.records,data.sources.length);
 assert.equal(a.relationships.total,data.relationships.length);
 assert.equal(a.relationships.legacyCausal,data.relationships.filter(e=>e.type.startsWith("legacy_")).length);
 assert.equal(a.domains.length,data.domains.length);
 const reversed={...data,laws:[...data.laws].reverse(),sources:[...data.sources].reverse(),relationships:[...data.relationships].reverse(),domains:[...data.domains].reverse()};
 assert.deepEqual(auditCatalog(reversed),a);
 for(const d of data.domains){
  const scoped=auditCatalog(data,{domain:d.id});
  assert.equal(scoped.summary.concepts,data.laws.filter(l=>l.domains.includes(d.id)).length);
  assert.ok(scoped.queue.every(r=>r.domains.includes(d.id)));
  assert.equal(scoped.domains.length,1);
 }
 assert.throws(()=>auditCatalog(data,{domain:"not-a-domain"}),/Unknown discipline/);
 assert.match(formatAudit(a,1),/Next 1 concepts/);
 assert.deepEqual(parseAuditArgs(["--domain","medicine","--limit","3","--json"]),{domain:"medicine",limit:3,json:true});
 for(const args of [["--domain"],["--limit","0"],["--unknown"]])assert.throws(()=>parseAuditArgs(args),/Use:/);
});
test("audit flags distinguish source coverage from evidence and prioritize higher-stakes metadata gaps",()=>{
 const sample=structuredClone(data);
 const original=sample.laws.find(l=>l.slug==="the-monro-kellie-doctrine");
 const cite={id:"src-aaaaaaaaaaaaaaaa",citation:"Synthetic test citation",url:"https://en.wikipedia.org/wiki/Test",type:"secondary",reviewStatus:"imported"};
 assert.ok(!sample.sources.some(s=>s.id===cite.id));
 sample.sources.push(cite);
 original.sourceIds=[cite.id];original.evidence={type:"unknown",status:"unreviewed"};original.editorial.status="draft";
 const a=auditCatalog(sample,{domain:"medicine"});
 const row=a.queue.find(r=>r.id===original.id);
 assert.equal(row.priority,"P1");
 for(const flag of ["wikipedia-only","higher-stakes-review","evidence-unreviewed","evidence-type-unknown","imported-sources-only","editorial-review-pending"])assert.ok(row.flags.includes(flag));
 assert.equal(a.queue[0].id,original.id);
 // A shared URL is not deduplication permission or independent corroboration.
 sample.sources.push({...cite,id:"src-bbbbbbbbbbbbbbbb",citation:"Different synthetic citation",type:"primary"});
 original.sourceIds.push("src-bbbbbbbbbbbbbbbb");
 const group=auditCatalog(sample,{domain:"medicine"}).sources.sharedUrls.find(x=>x.url===cite.url);
 assert.equal(group.records.length,2);assert.equal(group.mixedReferenceTypes,true);
});
test("reviewed and verified imports remain counted as enriched, without changing evidence classification",()=>{
 const copy=structuredClone(data),l=copy.laws.find(l=>l.provenance.kind==="imported");
 const prior=structuredClone(l.evidence);
 l.editorial.status="reviewed";assert.equal(model.validate(copy).counts.enriched,report.counts.enriched);
 assert.deepEqual(l.evidence,prior);
 l.editorial.status="verified";assert.equal(model.validate(copy).counts.enriched,report.counts.enriched);
 const row=auditCatalog(copy).queue.find(r=>r.id===l.id);
 assert.ok(!row?.flags.includes("editorial-review-pending"));
});
test("first-pass regression cohorts stay stable when a future concept and visual are added",()=>{
 const base=firstPassRecords(data),fresh={...base[0],id:"law-ext-future-test",slug:"future-test",visualizationId:"future-test"};
 assert.equal(firstPassRecords({...data,laws:[...data.laws,fresh]}).length,base.length);
 const first=base.find(l=>l.visualizationId);
 const registry={[first.visualizationId]:{kind:"conceptual"},"future-test":{kind:"interactive"}};
 assert.deepEqual(Object.keys(firstPassRegistry(registry,base)),[first.visualizationId]);
});
test("canonical provenance protects original sources, imported fields and relationship endpoints but permits editorial correction",()=>{
 assert.deepEqual(importedIdentityErrors(data,legacy),[]);
 const copy=structuredClone(data),l=copy.laws.find(l=>l.provenance.kind==="imported");
 l.statement="Revised editorial wording.";l.name="Corrected title";l.slug="corrected-slug";l.origin.year=2000;l.editorial.status="reviewed";
 assert.deepEqual(importedIdentityErrors(copy,legacy),[]);
 const category=l.provenance.legacyCategory;
 l.provenance.legacyCategory="changed";
 assert.ok(importedIdentityErrors(copy,legacy).some(s=>s.includes("Original provenance changed")));
 l.provenance.legacyCategory=category;
 const label=l.evidence.legacyClassification;l.evidence.legacyClassification="changed";
 assert.ok(importedIdentityErrors(copy,legacy).some(s=>s.includes("Original reliability label changed")));l.evidence.legacyClassification=label;
 const existing=l.sourceIds;l.sourceIds=[];
 assert.ok(importedIdentityErrors(copy,legacy).some(s=>s.includes("Original source evidence lost")));l.sourceIds=existing;
 const edge=copy.relationships.find(e=>e.legacyEdges.length>0),originalTo=edge.to;
 edge.to=copy.laws.find(r=>r.id!==edge.from&&r.id!==edge.to).id;
 assert.ok(importedIdentityErrors(copy,legacy).some(s=>s.includes("different endpoints")));edge.to=originalTo;
 edge.legacyEdges.pop();
 assert.ok(importedIdentityErrors(copy,legacy).some(s=>s.includes("Original directed relationship evidence changed or lost")));
});
test("both original import copies cannot be silently edited together",async()=>{
 const root=await mkdtemp(join(ROOT,".audit-check-"));
 try{
  await mkdir(join(root,"imports"));await mkdir(join(root,"data"));
  await writeFile(join(root,"imports/law-tome-original.json"),"{}");
  await writeFile(join(root,"data/laws.json"),"{}");
  await assert.rejects(readLegacy(root),/snapshot checksum differs/);
  await writeFile(join(root,"data/laws.json"),"[]");
  await assert.rejects(readLegacy(root),/differs from the original/);
 }finally{await rm(root,{recursive:true,force:true});}
});
test("evidence labels never substitute imported classifications or imply editorial verification",()=>{
 const r={evidence:{status:"mixed",legacyClassification:"Empirical"},editorial:"draft"};
 assert.equal(evidenceLabel(r),"Evidence: Mixed");
 assert.equal(editorialLabel(r),"Editorial: Draft");
 assert.equal(editorialLabel({...r,editorial:{status:"reviewed"}}),"Editorial: Reviewed");
 assert.equal(evidenceLabel({evidence:{legacyClassification:"Empirical"}}),"Evidence: Unreviewed");
 assert.equal(editorialLabel({}),"Editorial: Imported");
});
