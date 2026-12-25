const STOP = new Set("a an and are as at be by can do does for from has have how i in into is it its my of on or our should so that the their them then there these they this to was were what when where which who why will with would you your".split(" "));
const SYNONYMS = [
 ["delay","delayed","late","lateness","overrun","behind","deadline"],
 ["project","projects","delivery","schedule","scheduling","planning"],
 ["resource","resources","people","manpower","staff","staffing","developers","team"],
 ["measure","measurement","metric","metrics","target","targets","indicator","kpi","kpis"],
 ["effort","productivity","efficient","efficiency","work","performance"],
 ["decision","decisions","choices","choice","judgment","judgement"],
 ["bias","biased","biases","cognitive"],
 ["problem","problems","solution","solutions","troubleshooting"],
 ["complex","complexity","system","systems"],
 ["money","finance","financial","wealth","income","economics"],
 ["learn","learning","memory","remember","forgetting","education"],
 ["group","groups","team","teams","collective"]
];
const groups=new Map();
for(const g of SYNONYMS)for(const w of g){if(!groups.has(w))groups.set(w,new Set());g.forEach(x=>groups.get(w).add(x));}
export const normalize = s => String(s??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/['’‘]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const tokens = s => normalize(s).split(/\s+/).filter(Boolean);
const strip = s => s.length>4?s.replace(/(?:ing|ed|s)$/,""):s;
function matchToken(t,text){
  if(text.includes(t))return 1;
  if(t.length>3&&text.includes(strip(t)))return .8;
  const synonyms=groups.get(t);
  if(synonyms&&[...synonyms].some(x=>text.includes(x)))return .52;
  return 0;
}
export function searchRecords(records,query="",filters={}){
  const q=normalize(query), terms=tokens(query).filter(t=>!STOP.has(t));
  let ranked=[];
  for(const r of records){
    if(filters.domain&&!r.domains.includes(filters.domain))continue;
    if(filters.theme&&!r.themes.includes(filters.theme))continue;
    if(filters.type&&r.type!==filters.type)continue;
    const evidence=r.evidence??{};
    if(filters.evidence&&!(("legacy:"+evidence.legacyClassification===filters.evidence)||("status:"+evidence.status===filters.evidence)))continue;
    const title=normalize(r.name),aliases=normalize((r.aliases??[]).join(" ")),body=normalize([r.statement,r.summary,...(r.domains??[]),...(r.themes??[]),...(r.people??[])].join(" "));
    let score=0, matched=0;
    if(q){
      if(title===q)score+=160;
      else if(title.startsWith(q))score+=80;
      else if(title.includes(q))score+=50;
      if(aliases.includes(q))score+=45;
      if(body.includes(q))score+=20;
      for(const token of terms.length?terms:[q]){
        const best=Math.max(9*matchToken(token,title),8*matchToken(token,aliases),4*matchToken(token,body));
        if(best>0)matched++;
        score+=best;
      }
      if(!score||(!title.includes(q)&&!aliases.includes(q)&&terms.length>1&&matched<Math.ceil(terms.length*.55)))continue;
      score+=matched*3;
    }
    ranked.push({r,score});
  }
  if(filters.sort==="name"||(!q&&(!filters.sort||filters.sort==="relevance")))ranked.sort((a,b)=>a.r.name.localeCompare(b.r.name));
  else if(filters.sort==="oldest")ranked.sort((a,b)=>(a.r.year??Infinity)-(b.r.year??Infinity)||a.r.name.localeCompare(b.r.name));
  else if(filters.sort==="newest")ranked.sort((a,b)=>(b.r.year??-Infinity)-(a.r.year??-Infinity)||a.r.name.localeCompare(b.r.name));
  else ranked.sort((a,b)=>b.score-a.score||a.r.name.localeCompare(b.r.name));
  return ranked.map(x=>x.r);
}
export function dayKey(date=new Date()){return [date.getFullYear(),date.getMonth()+1,date.getDate()].join("-");}
export function dailyRecord(records,key=dayKey()){
  if(!records.length)return null;
  const sorted=[...records].sort((a,b)=>a.id.localeCompare(b.id));
  const rich=sorted.filter(r=>r.summary&&r.statement&&r.statement.length<450);
  const pool=rich.length?rich:sorted;
  let h=2166136261;for(const c of key)h=Math.imul(h^c.charCodeAt(0),16777619);
  return pool[(h>>>0)%pool.length];
}
export function neighborhood(index,focusId,depth=1,kind="",limit=17){
  const byId=new Map(index.records.map(r=>[r.id,r]));
  if(!byId.has(focusId))return {nodes:[],edges:[],omitted:0};
  const all=index.edges.filter(e=>!kind||e.type===kind);
  const adjacent=new Map();
  for(const e of all){for(const [a,b] of [[e.from,e.to],[e.to,e.from]]){if(!adjacent.has(a))adjacent.set(a,[]);adjacent.get(a).push({neighbor:b,edge:e});}}
  const seen=new Map([[focusId,0]]),queue=[focusId];let omitted=0;
  while(queue.length){const id=queue.shift(),d=seen.get(id);if(d>=depth)continue;
    for(const n of adjacent.get(id)??[]){if(seen.has(n.neighbor)||!byId.has(n.neighbor))continue;if(seen.size>=limit){omitted++;continue;}seen.set(n.neighbor,d+1);queue.push(n.neighbor);}
  }
  return {nodes:[...seen].map(([id,distance])=>({record:byId.get(id),distance})),edges:all.filter(e=>seen.has(e.from)&&seen.has(e.to)),omitted};
}
