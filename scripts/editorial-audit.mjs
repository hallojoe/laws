import {verify} from "./catalog.mjs";
import {getTechnologyVisualization} from "../web/technology-visuals.mjs";
import {fileURLToPath} from "node:url";
import {resolve} from "node:path";

// A deterministic triage report from canonical metadata, not a fact check, URL
// availability check, quality score, or automatic decision about evidence.
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const pending=s=>s==="imported"||s==="draft";
const isWikipedia=url=>{
 try{const h=new URL(url).hostname.toLowerCase();return h==="wikipedia.org"||h.endsWith(".wikipedia.org");}catch{return false;}
};
const validLink=url=>{
 try{const u=new URL(url);return ["http:","https:"].includes(u.protocol)&&!!u.hostname;}catch{return false;}
};
const hasText=s=>typeof s==="string"&&s.trim().length>0;
const textList=a=>Array.isArray(a)&&a.length>0&&a.every(hasText);
const contentComplete=l=>hasText(l.summary)&&["mechanism","limitations","applications","questions"].every(k=>textList(l[k]))&&
 Array.isArray(l.examples)&&l.examples.length>=2&&l.examples.every(e=>hasText(e.title)&&hasText(e.description));
const visualKind=l=>getTechnologyVisualization(l.visualizationId)?.kind??
 ((l.simulationId==="team-communication"||l.slug==="amdahls-law")?"experiment":"missing");
const counts=(rows,key)=>Object.fromEntries([...new Set(rows.map(r=>r[key]))].sort(cmp).map(k=>[k,rows.filter(r=>r[key]===k).length]));
const ISSUE_ORDER=["incomplete-content","missing-visual","no-linked-source","wikipedia-only","higher-stakes-review","evidence-unreviewed","evidence-type-unknown","imported-sources-only","editorial-review-pending","inferred-type","untagged-themes"];
const DESCRIPTIONS={
 "incomplete-content":"Missing required teaching material or fewer than two nonempty examples.",
 "missing-visual":"No recognized teaching visual or dedicated experiment.",
 "no-linked-source":"No syntactically valid HTTP(S) source URL. Print references may still be useful.",
 "wikipedia-only":"All linked source records are Wikipedia pages and there are no unlinked references; seek independent sources.",
 "higher-stakes-review":"Medicine or law concept with unresolved evidence metadata or only inherited references; prioritize professional review.",
 "evidence-unreviewed":"Evidence status remains unreviewed.",
 "evidence-type-unknown":"Evidence type remains unknown. Preserve uncertainty if justified.",
 "imported-sources-only":"All referenced source records retain imported status; check citation relevance and accuracy.",
 "editorial-review-pending":"Editorial status is imported or draft; independent review remains pending.",
 "inferred-type":"The concept type is an import-time inference, not an editorial classification.",
 "untagged-themes":"No theme tags; assess whether existing controlled themes apply."
};
function conceptRow(l,sourceMap){
 const sources=l.sourceIds.map(id=>sourceMap.get(id)).filter(Boolean);
 const linked=sources.filter(s=>validLink(s.url));
 const importedOnly=sources.length>0&&sources.every(s=>s.reviewStatus==="imported");
 const wikiOnly=sources.length>0&&sources.every(s=>validLink(s.url)&&isWikipedia(s.url));
 const evidenceUnreviewed=l.evidence.status==="unreviewed";
 const evidenceTypeUnknown=l.evidence.type==="unknown";
 const higherStakes=l.domains.some(d=>d==="medicine"||d==="law")&&(evidenceUnreviewed||evidenceTypeUnknown||importedOnly||wikiOnly);
 const visual=visualKind(l);
 const tests={
  "incomplete-content":!contentComplete(l),"missing-visual":visual==="missing","no-linked-source":linked.length===0,
  "wikipedia-only":wikiOnly,"higher-stakes-review":higherStakes,"evidence-unreviewed":evidenceUnreviewed,"evidence-type-unknown":evidenceTypeUnknown,
  "imported-sources-only":importedOnly,"editorial-review-pending":pending(l.editorial.status),"inferred-type":l.typeStatus==="inferred","untagged-themes":l.themes.length===0
 };
 const flags=ISSUE_ORDER.filter(k=>tests[k]);
 const priority=flags.some(k=>ISSUE_ORDER.slice(0,5).includes(k))?"P1":
 flags.some(k=>ISSUE_ORDER.slice(5,8).includes(k))?"P2":flags.length?"P3":null;
 return {id:l.id,slug:l.slug,name:l.name,domains:l.domains,type:l.type,typeStatus:l.typeStatus,
  editorialStatus:l.editorial.status,evidenceType:l.evidence.type,evidenceStatus:l.evidence.status,attributionStatus:l.origin.attributionStatus,
  sourceCount:sources.length,linkedSourceCount:linked.length,primarySourceCount:sources.filter(s=>s.type==="primary").length,
  visual,exampleCount:l.examples?.length??0,priority,flags};
}
function summarize(rows){
 return {concepts:rows.length,examples:rows.reduce((n,r)=>n+r.exampleCount,0),
  editorialStatus:counts(rows,"editorialStatus"),evidenceStatus:counts(rows,"evidenceStatus"),evidenceType:counts(rows,"evidenceType"),
  visualizationKinds:counts(rows,"visual"),
  flags:Object.fromEntries(ISSUE_ORDER.map(k=>[k,rows.filter(r=>r.flags.includes(k)).length])),
  priorities:Object.fromEntries(["P1","P2","P3"].map(k=>[k,rows.filter(r=>r.priority===k).length])),
  noPrimarySource:rows.filter(r=>r.primarySourceCount===0).length,
  noPendingFlags:rows.filter(r=>!r.priority).length};
}
export function auditCatalog(data,{domain}={}){
 if(domain&&!data.domains.some(d=>d.id===domain))throw Error("Unknown discipline: "+domain);
 const sourceMap=new Map(data.sources.map(s=>[s.id,s])),lawMap=new Map(data.laws.map(l=>[l.id,l]));
 const allRows=data.laws.map(l=>conceptRow(l,sourceMap));
 const rows=domain?allRows.filter(r=>r.domains.includes(domain)):allRows;
 const sorted=rows.filter(r=>r.priority).sort((a,b)=>cmp(a.priority,b.priority)||Number(b.flags.includes("higher-stakes-review"))-Number(a.flags.includes("higher-stakes-review"))||b.flags.length-a.flags.length||cmp(a.slug,b.slug));
 const scopedIds=new Set(rows.map(r=>r.id));
 const edges=data.relationships.filter(e=>scopedIds.has(e.from)||scopedIds.has(e.to));
 const related=edges.map(e=>{
  const flags=[];
  if(e.type==="legacy_cause"||e.type==="legacy_consequence")flags.push("legacy-causal-semantics");
  if(e.type==="near_equivalent_to"&&pending(e.reviewStatus))flags.push("near-equivalence-review");
  if(!hasText(e.rationale))flags.push("missing-rationale");
  if(!e.sourceIds.length)flags.push("no-source-ids");
  if(pending(e.reviewStatus))flags.push("relationship-review-pending");
  const priority=flags.includes("legacy-causal-semantics")?"P1":flags.includes("near-equivalence-review")?"P2":flags.length?"P3":null;
  return {id:e.id,from:{id:e.from,slug:lawMap.get(e.from)?.slug},to:{id:e.to,slug:lawMap.get(e.to)?.slug},type:e.type,reviewStatus:e.reviewStatus,sourceCount:e.sourceIds.length,legacyEdgeCount:e.legacyEdges.length,priority,flags};
 });
 const edgeQueue=related.filter(r=>r.priority).sort((a,b)=>cmp(a.priority,b.priority)||cmp(a.id,b.id));
 const ids=new Set([...data.laws.filter(l=>scopedIds.has(l.id)).flatMap(l=>l.sourceIds),...edges.flatMap(e=>e.sourceIds)]);
 // Include every registered source in global scope, even if a future unused source exists.
 const sources=domain?data.sources.filter(s=>ids.has(s.id)):data.sources;
 const byUrl=new Map();
 for(const s of sources)if(s.url){const list=byUrl.get(s.url)??[];list.push(s);byUrl.set(s.url,list);}
 const sharedUrls=[...byUrl].filter(([,xs])=>xs.length>1).sort(([a],[b])=>cmp(a,b)).map(([url,xs])=>({url,records:xs.map(s=>({id:s.id,citation:s.citation,type:s.type,reviewStatus:s.reviewStatus})).sort((a,b)=>cmp(a.id,b.id)),mixedReferenceTypes:new Set(xs.map(s=>s.type)).size>1}));
 const domainSummaries=data.domains.filter(d=>!domain||d.id===domain).sort((a,b)=>cmp(a.id,b.id)).map(d=>({id:d.id,name:d.name,...summarize(allRows.filter(r=>r.domains.includes(d.id)))}));
 return {reportVersion:1,scope:domain??"all",interpretation:"Metadata-based editorial triage only. Flags are not factual errors or reliability scores. Source URLs are not fetched. Shared URLs may intentionally cite different claims. An absent primary source, theme, or attribution does not itself establish a defect. Discipline totals overlap when concepts have multiple domains.",
  priorities:{P1:"Coverage gaps, Wikipedia-only/no linked source, or higher-stakes evidence/source review.",P2:"Unresolved evidence classification or imported-only citations.",P3:"Remaining editorial, type or theme work."},
  flagDefinitions:DESCRIPTIONS,summary:summarize(rows),domains:domainSummaries,
  sources:{records:sources.length,reviewStatus:counts(sources,"reviewStatus"),withoutUrl:sources.filter(s=>!s.url).length,malformedUrls:sources.filter(s=>s.url&&!validLink(s.url)).map(s=>s.id).sort(cmp),sharedUrlGroups:sharedUrls.length,sharedUrls},
  relationships:{total:edges.length,reviewStatus:counts(related,"reviewStatus"),legacyCausal:related.filter(r=>r.flags.includes("legacy-causal-semantics")).length,pending:related.filter(r=>pending(r.reviewStatus)).length,queue:edgeQueue},
  queue:sorted};
}
export function formatAudit(report,limit=20){
 const s=report.summary,f=s.flags;
 const lines=["Editorial audit — "+report.scope,"Metadata review queue; not a fact check or live source check.","",
  `${s.concepts} concepts · ${s.examples} examples · ${report.sources.records} source records · ${report.relationships.total} relationships`,
  `Pending editorial review: ${f["editorial-review-pending"]}; evidence unreviewed: ${f["evidence-unreviewed"]}; evidence type unknown: ${f["evidence-type-unknown"]}`,
  `Wikipedia-only: ${f["wikipedia-only"]}; imported-only sources: ${f["imported-sources-only"]}; inferred type: ${f["inferred-type"]}; no theme tags: ${f["untagged-themes"]}`,
  `Coverage gaps: ${f["incomplete-content"]} content, ${f["missing-visual"]} visual; shared URL groups: ${report.sources.sharedUrlGroups}; inherited causal edges: ${report.relationships.legacyCausal}`,
  `Priority queue: P1 ${s.priorities.P1} · P2 ${s.priorities.P2} · P3 ${s.priorities.P3}`,
  "", "By discipline (overlapping memberships):","Discipline | Concepts | P1 | P2 | P3 | Unreviewed evidence | Wiki-only"];
 for(const d of report.domains)lines.push(`${d.name} | ${d.concepts} | ${d.priorities.P1} | ${d.priorities.P2} | ${d.priorities.P3} | ${d.flags["evidence-unreviewed"]} | ${d.flags["wikipedia-only"]}`);
 lines.push("",`Next ${Math.min(limit,report.queue.length)} concepts:`);
 for(const r of report.queue.slice(0,limit))lines.push(`${r.priority} ${r.slug} — ${r.flags.join(", ")}`);
 lines.push("", "Use --domain <id> to focus, --limit <n> for more rows, or --json for the complete machine-readable report (all queues).");
 return lines.join("\n");
}
export function parseAuditArgs(args){
 let domain,limit=20,json=false;
 for(let i=0;i<args.length;i++){
  const arg=args[i];
  if(arg==="--domain"&&args[i+1]&&!args[i+1].startsWith("--"))domain=args[++i];
  else if(arg==="--limit"&&/^[1-9]\d*$/.test(args[i+1]??"")){limit=Number(args[++i]);if(!Number.isSafeInteger(limit))throw Error("Invalid limit");}
  else if(arg==="--json")json=true;
  else throw Error("Use: npm run audit -- [--domain <id>] [--limit <positive integer>] [--json]");
 }
 return {domain,limit,json};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{const opts=parseAuditArgs(process.argv.slice(2)),{data}=await verify();const report=auditCatalog(data,opts);console.log(opts.json?JSON.stringify(report,null,2):formatAudit(report,opts.limit));}
 catch(e){console.error(e.message);process.exitCode=1;}
}
