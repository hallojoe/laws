function modelFactory() {
  const SYMMETRIC = new Set(["related_to","tension_with","near_equivalent_to","opposes","analogous_to","complements","contradicts"]);
  const LEGACY_REL = {kindred:"related_to",tension:"tension_with","near-twin":"near_equivalent_to",opposed:"opposes",cause:"legacy_cause",consequence:"legacy_consequence"};
  const TYPES = ["law","principle","paradox","effect","heuristic","razor","theorem","hypothesis","fallacy","bias","mental-model","corollary","adage","framework","concept"];
  const REL_TYPES = [...new Set([...Object.values(LEGACY_REL),"explains","contradicts","complements","derived_from","generalizes","special_case_of","causes","mitigates","analogous_to","conditioned_by","historically_influenced_by"])];
  const EVIDENCE_TYPES = ["unknown","mathematical-proof","definition","theoretical-model","empirical-research","professional-observation","legal-authority","philosophical-argument","folklore"];
  const EVIDENCE_STATUS = ["unreviewed","established","supported","mixed","disputed","unverified"];
  const ATTR_STATUS = ["unknown","reported","probable","verified","disputed"];
  const ROLES = ["legacy-attribution","formulated-by","studied-by","popularized-by","coined-by","named-after","associated-with","attributed-to"];
  const REVIEW = ["imported","draft","reviewed","verified"];
  const uniq = a=>[...new Set(a)];
  const json = (v)=>JSON.stringify(v,null,2)+"\n";
  const hash = s=>{let a=2166136261,b=3335557771; for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619); b=Math.imul(b^s.charCodeAt(i),2246822519);}return (a>>>0).toString(16).padStart(8,"0")+(b>>>0).toString(16).padStart(8,"0");};
  const normalize = s=>s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
  const sortBy = (a,k="id")=>[...a].sort((x,y)=>x[k]<y[k]?-1:x[k]>y[k]?1:0);
  const datasetId="law-tome-2026-08-06";
  function inferType(name){
    for(const [re,t] of [[/\btheorem\b/i,"theorem"],[/\bparadox\b/i,"paradox"],[/\bhypothesis\b/i,"hypothesis"],[/\bfallacy\b/i,"fallacy"],[/\bbias\b/i,"bias"],[/\brazor\b/i,"razor"],[/\bcorollary\b/i,"corollary"],[/\beffect\b/i,"effect"],[/\blaw(s)?\b/i,"law"],[/\bprinciple\b/i,"principle"],[/\bheuristic\b/i,"heuristic"],[/\bmodel\b/i,"mental-model"]]) if(re.test(name))return t;
    return "concept";
  }
  function migrate(legacy, editorial) {
    const sourceMap=new Map(), peopleMap=new Map(), edgeMap=new Map(), laws=[], slugs=new Map();
    function put(map,key,v){if(map.has(key)&&JSON.stringify(map.get(key))!==JSON.stringify(v))throw Error("Hash collision or conflicting ID: "+key);map.set(key,v);return key;}
    function source(s, status="imported"){
      const citation=s.text??s.citation??s[0], url=s.url===undefined?(s[1]??null):s.url, type=s.type??s[2];
      const id="src-"+hash(JSON.stringify([citation,url,type]));
      if(sourceMap.has(id)){const old=sourceMap.get(id);if(old.citation!==citation||old.url!==url||old.type!==type)throw Error("Source hash collision");return id;}
      return put(sourceMap,id,{id,citation,url,type,reviewStatus:status});
    }
    function person(label, status="imported"){
      const id="person-"+hash(label);
      if(peopleMap.has(id)){if(peopleMap.get(id).name!==label)throw Error("Person hash collision");return id;}
      return put(peopleMap,id,{id,name:label,kind:"attribution-label",reviewStatus:status});
    }
    function editorialSources(keys){return (keys??[]).map(k=>{if(!editorial.sources[k])throw Error("Unknown editorial source: "+k);return source(editorial.sources[k],"draft");});}
    for(const l of legacy.laws){
      const id="law-"+l.no;
      if(slugs.has(l.slug))throw Error("Duplicate legacy slug "+l.slug);
      slugs.set(l.slug,id);
      const contributors=l.namedAfter?[{personId:person(l.namedAfter),role:"legacy-attribution"}]:[];
      const sourceIds=l.sources.map(s=>source(s));
      laws.push({id,slug:l.slug,name:l.name,aliases:[...l.aliases],type:inferType(l.name),typeStatus:"inferred",domains:[l.category],themes:[],statement:l.statement,origin:{year:l.coinedYear,yearPrecision:l.coinedYear===null?"unknown":"reported",attributionStatus:l.namedAfter?"reported":"unknown",contributors},evidence:{type:"unknown",status:"unreviewed",legacyClassification:l.reliability},sourceIds,externalLinks:l.sameAs?[{url:l.sameAs,kind:"reference"}]:[],provenance:{kind:"imported",datasetId,legacyNumber:l.no,legacyCategory:l.category,legacyReliability:l.reliability,legacyNamedAfter:l.namedAfter,legacySameAs:l.sameAs,legacyUrl:l.url,originalPermalink:"https://www.conyso.com/"+l.url},editorial:{status:"imported",language:"en"}});
    }
    for(const add of editorial.additions){
      if(slugs.has(add.slug))throw Error("Addition already exists: "+add.slug);
      const id="law-ext-"+add.slug; slugs.set(add.slug,id);
      const o=add.origin??{};
      laws.push({id,slug:add.slug,name:add.name,aliases:add.aliases??[],type:add.type,typeStatus:"editorial",domains:add.domains,themes:add.themes,statement:add.statement,summary:add.summary,limitations:add.limitations??[],origin:{year:o.year??null,yearPrecision:o.yearPrecision??"unknown",attributionStatus:o.attributionStatus??"unknown",contributors:(o.contributors??[]).map(c=>({personId:person(c.name,"draft"),role:c.role}))},evidence:{type:add.evidenceType,status:add.evidenceStatus},sourceIds:uniq(editorialSources(add.sourceKeys)),externalLinks:[],provenance:{kind:"original-expansion"},editorial:{status:"draft",language:"en"}});
    }
    const bySlug=new Map(laws.map(l=>[l.slug,l]));
    for(const [slug,patch] of Object.entries(editorial.enrichments)){
      const l=bySlug.get(slug); if(!l)throw Error("Unknown enrichment target: "+slug);
      for(const field of ["summary","mechanism","limitations","examples","formula","simulationId"])if(patch[field]!==undefined)l[field]=patch[field];
      for(const field of ["aliases","domains","themes"])if(patch[field])l[field]=uniq([...l[field],...patch[field]]);
      if(patch.sourceKeys)l.sourceIds=uniq([...l.sourceIds,...editorialSources(patch.sourceKeys)]);
      if(patch.originNotes)l.origin.notes=patch.originNotes;
      if(patch.contributorRole)l.origin.contributors=l.origin.contributors.map(c=>({...c,role:patch.contributorRole}));
      l.editorial.status="draft";
    }
    function relationship(fromSlug,toSlug,type,old,rationale,sourceIds=[]){
      if(!slugs.has(fromSlug)||!slugs.has(toSlug))throw Error("Broken edge "+fromSlug+" -> "+toSlug);
      let from=slugs.get(fromSlug),to=slugs.get(toSlug);
      if(from===to)throw Error("Self edge: "+from);
      if(SYMMETRIC.has(type)&&from>to)[from,to]=[to,from];
      const key=JSON.stringify([from,to,type]),id="rel-"+hash(key);
      if(edgeMap.has(id)){const e=edgeMap.get(id);if(e.from!==from||e.to!==to||e.type!==type)throw Error("Relationship ID collision");
        if(old)e.legacyEdges.push(old);
        if(rationale){e.rationale=rationale;e.reviewStatus="draft";e.sourceIds=uniq([...e.sourceIds,...sourceIds]);}
        return;}
      edgeMap.set(id,{id,from,to,type,reviewStatus:old?"imported":"draft",legacyEdges:old?[old]:[],sourceIds:uniq(sourceIds),...(rationale?{rationale}:{})});
    }
    for(const l of legacy.laws)for(const e of l.related){if(!LEGACY_REL[e.kind])throw Error("Unmapped legacy relationship kind "+e.kind);relationship(l.slug,e.slug,LEGACY_REL[e.kind],{fromSlug:l.slug,toSlug:e.slug,kind:e.kind});}
    for(const l of editorial.additions)for(const e of l.related??[])relationship(l.slug,e[0],e[1],null,e[2],editorialSources(l.sourceKeys));
    for(const [slug,p] of Object.entries(editorial.enrichments))for(const e of p.related??[])relationship(slug,e[0],e[1],null,e[2],editorialSources(p.sourceKeys));
    const label=s=>s.split("-").map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(" ");
    const domains=uniq(laws.flatMap(l=>l.domains)).sort().map(id=>({id,name:label(id)}));
    const themes=uniq(laws.flatMap(l=>l.themes)).sort().map(id=>({id,name:label(id)}));
    const collections=editorial.collections.map(c=>({id:c.id,name:c.name,description:c.description,conceptIds:c.slugs.map(s=>{if(!slugs.has(s))throw Error("Bad collection member "+s);return slugs.get(s);})}));
    return {schemaVersion:"2.0.0",provenance:{datasetId,name:legacy.meta.name,license:legacy.meta.license,licenseUrl:legacy.meta.licenseUrl,attribution:legacy.meta.attribution,generated:legacy.meta.generated,upstream:"https://www.conyso.com/lawtome/",snapshot:"imports/law-tome-original.json",legacyCompatibilityPath:"data/laws.json",legacyCount:legacy.laws.length},laws:sortBy(laws,"slug"),people:sortBy([...peopleMap.values()]),sources:sortBy([...sourceMap.values()]),relationships:sortBy([...edgeMap.values()]),domains,themes,collections:sortBy(collections)};
  }
  function validate(data,legacy){
    const errors=[], warnings=[];const check=(condition,message)=>{if(!condition)errors.push(message);};
    const setOf=(rows,k,label)=>{const a=new Set();for(const r of rows){check(typeof r[k]==="string"&&r[k].length>0,label+" missing "+k);check(!a.has(r[k]),"Duplicate "+label+" "+k+": "+r[k]);a.add(r[k]);}return a;};
    const ids=setOf(data.laws,"id","law"),slugs=setOf(data.laws,"slug","law"),sources=setOf(data.sources,"id","source"),people=setOf(data.people,"id","person"),domains=setOf(data.domains,"id","domain"),themes=setOf(data.themes,"id","theme");
    setOf(data.relationships,"id","relationship");setOf(data.collections,"id","collection");
    const names=new Map();
    for(const l of data.laws){
      check(/^law-(?:[0-9]+|ext-[a-z0-9-]+)$/.test(l.id),"Invalid law ID "+l.id);
      check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(l.slug),"Invalid slug "+l.slug);
      check(typeof l.name==="string"&&l.name.trim()&&typeof l.statement==="string"&&l.statement.trim(),"Empty name/statement "+l.id);
      check(TYPES.includes(l.type)&&["inferred","editorial"].includes(l.typeStatus),"Invalid type "+l.id);
      check(REVIEW.includes(l.editorial.status),"Invalid editorial status "+l.id);
      check(ATTR_STATUS.includes(l.origin.attributionStatus)&&["unknown","reported","exact","approximate"].includes(l.origin.yearPrecision),"Invalid origin "+l.id);
      check(l.origin.year===null||Number.isInteger(l.origin.year),"Invalid origin year "+l.id);
      check(EVIDENCE_TYPES.includes(l.evidence.type)&&EVIDENCE_STATUS.includes(l.evidence.status),"Invalid evidence "+l.id);
      check(l.domains.length>0&&l.domains.every(d=>domains.has(d)),"Bad domain "+l.id);
      check(l.themes.every(t=>themes.has(t)),"Bad theme "+l.id);
      check(l.sourceIds.length>0&&l.sourceIds.every(s=>sources.has(s)),"Missing/bad sources "+l.id);
      check(l.origin.contributors.every(c=>people.has(c.personId)&&ROLES.includes(c.role)),"Bad contributor "+l.id);
      for(const name of [l.name,...l.aliases]){const n=normalize(name);if(!names.has(n))names.set(n,new Set());names.get(n).add(l.id);}
      if(l.provenance.kind==="original-expansion"){
        check(l.editorial.status!=="imported","New entry marked imported "+l.id);
        check(typeof l.summary==="string"&&l.summary.trim()&&l.limitations.length>0,"New entry lacks explanation/limitations "+l.id);
      }
    }
    for(const [n,set] of names)if(set.size>1)warnings.push("Name/alias collision "+n+": "+[...set].join(", "));
    for(const s of data.sources){check(/^src-[0-9a-f]{16}$/.test(s.id)&&["primary","secondary"].includes(s.type)&&REVIEW.includes(s.reviewStatus)&&typeof s.citation==="string"&&s.citation.trim(),"Invalid source "+s.id);check(s.url===null||typeof s.url==="string"&&/^https?:\/\//i.test(s.url),"Invalid source URL "+s.id);}
    for(const p of data.people)check(/^person-[0-9a-f]{16}$/.test(p.id)&&typeof p.name==="string"&&p.name.trim()&&["attribution-label","person","group"].includes(p.kind)&&REVIEW.includes(p.reviewStatus),"Invalid contributor record "+p.id);
    const edgeKeys=new Set();
    for(const e of data.relationships){
      check(/^rel-[0-9a-f]{16}$/.test(e.id)&&REL_TYPES.includes(e.type)&&REVIEW.includes(e.reviewStatus),"Invalid edge "+e.id);
      check(ids.has(e.from)&&ids.has(e.to)&&e.from!==e.to,"Broken or self edge "+e.id);
      check(!SYMMETRIC.has(e.type)||e.from<e.to,"Noncanonical symmetric edge "+e.id);
      const key=JSON.stringify([e.from,e.to,e.type]);check(!edgeKeys.has(key),"Duplicate edge "+key);edgeKeys.add(key);
      check(e.sourceIds.every(s=>sources.has(s)),"Missing edge source "+e.id);
      check(e.legacyEdges.length>0||typeof e.rationale==="string"&&e.rationale.trim(),"New edge lacks rationale "+e.id);
      if(e.legacyEdges.length===0)check(e.sourceIds.length>0,"New edge lacks sources "+e.id);
    }
    for(const c of data.collections)check(c.conceptIds.length>0&&c.conceptIds.every(id=>ids.has(id))&&uniq(c.conceptIds).length===c.conceptIds.length,"Invalid collection "+c.id);
    if(legacy){
      const bySlug=new Map(data.laws.map(l=>[l.slug,l])), bySource=new Map(data.sources.map(s=>[s.id,s]));
      const edgeEvidence=data.relationships.flatMap(e=>e.legacyEdges).map(e=>JSON.stringify([e.fromSlug,e.toSlug,e.kind])).sort();
      const originalEdges=legacy.laws.flatMap(l=>l.related.map(r=>JSON.stringify([l.slug,r.slug,r.kind]))).sort();
      check(JSON.stringify(edgeEvidence)===JSON.stringify(originalEdges),"Original edges not fully preserved");
      for(const old of legacy.laws){
        const l=bySlug.get(old.slug);check(!!l,"Missing original law "+old.slug);if(!l)continue;
        check(l.id==="law-"+old.no&&l.name===old.name&&l.statement===old.statement&&l.provenance.legacyNumber===old.no&&l.provenance.legacyCategory===old.category&&l.provenance.legacyReliability===old.reliability&&l.provenance.legacyNamedAfter===old.namedAfter&&l.provenance.legacySameAs===old.sameAs&&l.provenance.legacyUrl===old.url&&l.origin.year===old.coinedYear,"Original record changed or lost "+old.slug);
        check(old.aliases.every(a=>l.aliases.includes(a)),"Original alias lost "+old.slug);
        for(const s of old.sources)check(l.sourceIds.some(id=>{const x=bySource.get(id);return x&&x.citation===s.text&&x.url===s.url&&x.type===s.type;}),"Original source lost "+old.slug);
      }
      check(data.laws.filter(l=>l.provenance.kind==="imported").length===legacy.laws.length,"Imported record count differs");
    }
    return {errors,warnings,counts:{laws:data.laws.length,imported:data.laws.filter(l=>l.provenance.kind==="imported").length,added:data.laws.filter(l=>l.provenance.kind==="original-expansion").length,enriched:data.laws.filter(l=>l.provenance.kind==="imported"&&l.editorial.status!=="imported").length,sources:data.sources.length,people:data.people.length,relationships:data.relationships.length,legacyDirectedEdges:data.relationships.reduce((n,e)=>n+e.legacyEdges.length,0),domains:data.domains.length,themes:data.themes.length,collections:data.collections.length}};
  }
  function shard(rows){const out={};for(const row of rows){const key=row.id.split("-").at(-1)[0];(out[key]??=[]).push(row);}return out;}
  function canonicalFiles(data){
    const out={"data/manifest.json":json({schemaVersion:data.schemaVersion,provenance:data.provenance,paths:{laws:"data/laws/*.json",sources:"data/sources/*.json",relationships:"data/relationships/*.json",people:"data/people.json",domains:"data/domains.json",themes:"data/themes.json",collections:"data/collections.json"}}),"data/people.json":json(data.people),"data/domains.json":json(data.domains),"data/themes.json":json(data.themes),"data/collections.json":json(data.collections)};
    for(const l of data.laws)out["data/laws/"+l.slug+".json"]=json(l);
    for(const [k,v] of Object.entries(shard(data.sources)))out["data/sources/"+k+".json"]=json(v);
    for(const [k,v] of Object.entries(shard(data.relationships)))out["data/relationships/"+k+".json"]=json(v);
    return out;
  }
  function build(data){
    const byId=new Map(data.laws.map(l=>[l.id,l]));const p=new Map(data.people.map(x=>[x.id,x.name]));
    const graphNodes=data.laws.map(l=>({id:l.id,slug:l.slug,name:l.name,type:l.type,domains:l.domains,themes:l.themes}));
    const links=data.relationships.map(e=>({id:e.id,source:e.from,target:e.to,type:e.type,directed:!SYMMETRIC.has(e.type),reviewStatus:e.reviewStatus,...(e.rationale?{rationale:e.rationale}:{})}));
    const adjacency=Object.fromEntries(graphNodes.map(n=>[n.id,[]]));
    for(const e of links){adjacency[e.source].push({edgeId:e.id,neighbor:e.target,direction:e.directed?"out":"symmetric"});adjacency[e.target].push({edgeId:e.id,neighbor:e.source,direction:e.directed?"in":"symmetric"});}
    const search=data.laws.map(l=>({id:l.id,slug:l.slug,name:l.name,aliases:l.aliases,type:l.type,domains:l.domains,themes:l.themes,statement:l.statement,summary:l.summary??"",text:[l.name,...l.aliases,l.statement,l.summary??"",...(l.mechanism??[]),...l.domains,...l.themes,...l.origin.contributors.map(c=>p.get(c.personId))].join(" ")}));
    return {"laws.json":{schemaVersion:data.schemaVersion,provenance:data.provenance,laws:data.laws,people:data.people,sources:data.sources,domains:data.domains,themes:data.themes,collections:data.collections,relationships:data.relationships},"graph.json":{schemaVersion:data.schemaVersion,nodes:graphNodes,links,adjacency},"search-index.json":{schemaVersion:data.schemaVersion,records:search},"stats.json":validate(data).counts};
  }
  return {migrate,validate,canonicalFiles,build,constants:{SYMMETRIC,LEGACY_REL,TYPES,REL_TYPES,EVIDENCE_TYPES,EVIDENCE_STATUS,ATTR_STATUS,ROLES,REVIEW},json};
}

export const model = modelFactory();
