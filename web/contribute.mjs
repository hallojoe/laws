import { normalize } from "./search.mjs";

export const ISSUE_URL="https://github.com/hallojoe/laws/issues/new";
export const ISSUE_LIST="https://github.com/hallojoe/laws/issues";
export const MAX_ISSUE_URL=7000; // conservative threshold; offer a manual handoff for larger payloads
export const CONTRIBUTION_TYPES={
  new:{label:"Suggest a new law",tag:"New concept",description:"A named law, principle, effect, paradox or mental model missing from the catalog.",prompt:"State the law in your own words. Explain what it means and why it belongs in the collection.",nameLabel:"Proposed concept name"},
  correction:{label:"Correct an existing law",tag:"Correction",description:"Fix a statement, name, attribution, date, classification or other factual error.",prompt:"Describe the current error, what should replace it, and why."},
  explanation:{label:"Improve an explanation",tag:"Explanation",description:"Make a concept clearer without overstating its applicability.",prompt:"Provide your proposed explanation, mechanism or practical guidance."},
  example:{label:"Add an example",tag:"Example",description:"Show how a law applies in a real or clearly hypothetical situation.",prompt:"Describe the example and how it illustrates the concept. Note whether it is hypothetical or documented."},
  relationship:{label:"Suggest a relationship",tag:"Relationship",description:"Connect two existing concepts and explain the relationship.",prompt:"Explain why the selected concepts are connected. If directional, describe how the first relates to the second."},
  source:{label:"Add a source",tag:"Source",description:"Provide a publication, article, book or other relevant reference.",prompt:"Explain which specific claim the source supports or challenges. Include author, title, year and page if available."},
  counterexample:{label:"Add a limitation or counterexample",tag:"Limitation",description:"Describe a meaningful exception, boundary condition or misuse.",prompt:"Explain where the law fails, becomes less useful, or needs qualification."},
  experiment:{label:"Suggest an interactive experiment",tag:"Experiment",description:"Propose a demonstration that helps visitors understand a concept.",prompt:"Describe what visitors would manipulate and observe. Note assumptions and limits."},
  collection:{label:"Suggest a collection",tag:"Collection",description:"Propose a curated learning journey through existing concepts.",prompt:"Explain the theme and intended audience, and list the suggested concepts in learning order.",nameLabel:"Proposed collection name"}
};
export const RELATION_TYPES={
  related_to:"Related to",analogous_to:"Analogous to",complements:"Complements",near_equivalent_to:"Near equivalent",tension_with:"In tension with",contradicts:"Contradicts",explains:"Explains",derived_from:"Derived from",generalizes:"Generalizes",special_case_of:"Special case of",causes:"Causes",mitigates:"Mitigates",conditioned_by:"Conditioned by",historically_influenced_by:"Historically influenced by",unsure:"Not sure — editor to classify"
};
const clean=x=>String(x??"").trim();
const own=(o,k)=>Object.hasOwn(o,k);
const limit=(v,n)=>[...v].length<=n;
export function resolveConcept(records,value){
  const v=clean(value);if(!v)return null;
  const exact=records.find(r=>r.id===v||r.slug===v);if(exact)return exact;
  const matches=records.filter(r=>normalize(r.name)===normalize(v));return matches.length===1?matches[0]:null;
}
export function conceptInputValue(records,r){
  return records.filter(x=>normalize(x.name)===normalize(r.name)).length===1?r.name:r.slug;
}
export function initialContribution(records,params){
  const contextual=records.find(r=>r.slug===params.get("law"));
  const type=own(CONTRIBUTION_TYPES,params.get("type"))?params.get("type"):contextual?"correction":"new";
  return {type,concept:contextual?conceptInputValue(records,contextual):"",name:"",target:"",relation:"related_to",proposal:"",source:""};
}
export function prepareContribution(raw,records){
  const type=clean(raw.type),spec=own(CONTRIBUTION_TYPES,type)?CONTRIBUTION_TYPES[type]:null;
  if(!spec)return {errors:{type:"Choose a contribution type."}};
  const proposal=clean(raw.proposal),source=clean(raw.source),name=clean(raw.name);
  const existing=!spec.nameLabel,concept=existing?resolveConcept(records,raw.concept):null;
  const target=type==="relationship"?resolveConcept(records,raw.target):null,relation=clean(raw.relation);
  const errors={};
  if(existing&&!concept)errors.concept="Choose an existing concept by its name or stable ID from the catalog.";
  if(!existing&&(!name||!limit(name,120)||/[\r\n]/.test(name)))errors.name="Enter a name of up to 120 characters.";
  if(!proposal||!limit(proposal,2400))errors.proposal="Enter your proposal (up to 2,400 characters).";
  if(type==="source"&&!source)errors.source="Provide the source or a bibliographic citation.";
  if(!limit(source,1000))errors.source="Keep the source information within 1,000 characters.";
  if(type==="relationship"){
    if(!target)errors.target="Choose the second existing concept.";
    else if(concept&&target.id===concept.id)errors.target="Choose a different concept.";
    if(!own(RELATION_TYPES,relation))errors.relation="Choose the relationship type.";
  }
  if(Object.keys(errors).length)return {errors};
  const subject=existing?concept.name:name;
  const title="[Contribution: "+spec.tag+"] "+subject+(target?" → "+target.name:"");
  const boundedTitle=[...title].length>240?[...title].slice(0,239).join("")+"…":title;
  const recordLine=r=>r.name+" ("+r.id+"; slug: "+r.slug+")";
  const body=[
    "## Contribution type",spec.label,
    "## "+(existing?"Existing concept":spec.nameLabel),existing?recordLine(concept):name,
    ...(target?["## Related concept",recordLine(target),"## Proposed relationship",RELATION_TYPES[relation]+" (`"+relation+"`)"]:[]),
    "## Proposal",proposal,
    "## Sources / references",source||"Not supplied — editorial verification needed.",
    "## Review status","Proposed for editorial review; not a verified or approved catalog change.",
    "---","Submitted via The Laws of Things contribution workflow (website v1.1)."
  ].join("\n\n");
  const url=new URL(ISSUE_URL);url.searchParams.set("title",boundedTitle);url.searchParams.set("body",body);
  const manual=url.href.length>MAX_ISSUE_URL;
  const fallback=new URL(ISSUE_URL);fallback.searchParams.set("title",boundedTitle);
  return {errors:{},title:boundedTitle,body,url:manual?fallback.href:url.href,manual};
}

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const selectOptions=(dict,value,label=x=>x)=>Object.entries(dict).map(([v,x])=>'<option value="'+esc(v)+'"'+(v===value?' selected':'')+'>'+esc(label(x))+'</option>').join("");
const inputField=(key,label,value,attrs="",hint="")=>'<div class="field"><label for="contribute-'+key+'">'+esc(label)+'</label><input id="contribute-'+key+'" name="'+key+'" value="'+esc(value)+'" '+attrs+' aria-describedby="hint-'+key+' error-'+key+'"><small id="hint-'+key+'" class="small">'+esc(hint)+'</small><small id="error-'+key+'" class="contribution-error" hidden></small></div>';
const textField=(key,label,value,max,required,hint)=>'<div class="field"><label for="contribute-'+key+'">'+esc(label)+'</label><textarea id="contribute-'+key+'" name="'+key+'" rows="'+(key==="proposal"?6:3)+'" maxlength="'+max+'" '+(required?"required":"")+' aria-describedby="hint-'+key+' error-'+key+'">'+esc(value)+'</textarea><small id="hint-'+key+'" class="small">'+esc(hint)+'</small><small id="error-'+key+'" class="contribution-error" hidden></small></div>';
export function mountContribution(root,records,params,notify=()=>{}){
  const state=initialContribution(records,params);
  const form=root.querySelector("#contribution-form"),fields=root.querySelector("#contribution-fields"),preview=root.querySelector("#contribution-preview"),typeControl=form.elements.type;
  // Browser-native datalist allows typing the exact name or stable ID; ambiguous names use slugs.
  const nameCounts=new Map();for(const r of records){const n=normalize(r.name);nameCounts.set(n,(nameCounts.get(n)||0)+1);}
  root.querySelector("#contribution-concepts").innerHTML=records.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(r=>'<option value="'+esc(nameCounts.get(normalize(r.name))===1?r.name:r.slug)+'" label="'+esc(r.name+" · "+r.id)+'"></option>').join("");
  typeControl.innerHTML=selectOptions(CONTRIBUTION_TYPES,state.type,x=>x.label);
  let prepared=null;
  const saveFields=()=>{for(const [k,v] of new FormData(form)){if(k!=="type")state[k]=String(v);}};
  const clearPreview=()=>{prepared=null;preview.hidden=true;preview.innerHTML="";};
  const drawFields=()=>{
    const spec=CONTRIBUTION_TYPES[state.type];root.querySelector("#contribution-type-help").textContent=spec.description;
    fields.innerHTML=(spec.nameLabel?inputField("name",spec.nameLabel,state.name,'maxlength="120" required placeholder="Enter a name"',"Use the established name if known."):inputField("concept","Existing concept",state.concept,'list="contribution-concepts" required autocomplete="off" placeholder="Type a law name"',"Choose a catalog entry by name or enter its stable ID."))+
    (state.type==="relationship"?inputField("target","Related concept",state.target,'list="contribution-concepts" required autocomplete="off" placeholder="Type another law name"',"Select a different existing law.")+'<div class="field"><label for="contribute-relation">Relationship type</label><select name="relation" id="contribute-relation">'+selectOptions(RELATION_TYPES,state.relation)+'</select><small class="small">Read the relationship from the first concept to the second.</small><small class="contribution-error" id="error-relation" hidden></small></div>':"")+
    textField("proposal","Your proposal",state.proposal,2400,true,spec.prompt)+textField("source",state.type==="source"?"Source or citation":"Sources or references (optional)",state.source,1000,state.type==="source","A URL, book or paper citation is useful. If uncertain, say so explicitly.");
  };
  const displayErrors=errors=>{
    for(const [key,msg] of Object.entries(errors)){const f=form.elements[key],err=root.querySelector("#error-"+key);if(f)f.setAttribute("aria-invalid","true");if(err){err.textContent=msg;err.hidden=false;}}
    const first=form.elements[Object.keys(errors)[0]];first?.focus();
  };
  const clearErrors=()=>{form.querySelectorAll("[aria-invalid]").forEach(el=>el.removeAttribute("aria-invalid"));form.querySelectorAll(".contribution-error").forEach(el=>{el.hidden=true;el.textContent="";});};
  drawFields();
  typeControl.addEventListener("change",()=>{saveFields();state.type=typeControl.value;clearPreview();drawFields();});
  form.addEventListener("input",()=>{clearPreview();clearErrors();});
  form.addEventListener("submit",e=>{
    e.preventDefault();saveFields();clearErrors();clearPreview();
    const result=prepareContribution(state,records);
    if(Object.keys(result.errors).length){displayErrors(result.errors);return;}
    prepared=result;
    preview.innerHTML='<h2 id="contribution-review-title" tabindex="-1">Review your contribution</h2><p class="small">This is an editable GitHub issue draft. Nothing has been submitted yet.</p><div class="issue-preview"><h3></h3><pre></pre></div>'+
      (result.manual?'<p class="notice">This contribution is too long to safely prefill the issue body. Copy the body below, open GitHub, and paste it into the issue description.</p>':'')+
      '<div class="actions"><a class="button" id="contribution-github" target="_blank" rel="noopener noreferrer">Open draft on GitHub ↗</a><button type="button" class="button secondary" id="contribution-copy">Copy issue body</button></div><p class="small contribution-public">A GitHub account is required to submit. Issues are public; do not include personal or confidential information.</p>';
    preview.querySelector(".issue-preview h3").textContent=result.title;
    preview.querySelector("pre").textContent=result.body;
    preview.querySelector("#contribution-github").href=result.url;
    preview.querySelector("#contribution-copy").addEventListener("click",async()=>{
      try{await navigator.clipboard.writeText(prepared.body);notify("Issue body copied");}
      catch{const selection=window.getSelection(),range=document.createRange();range.selectNodeContents(preview.querySelector("pre"));selection.removeAllRanges();selection.addRange(range);notify("Issue body selected. Use your device’s copy command.");}
    });
    preview.hidden=false;preview.querySelector("h2").focus();
  });
}

export function contributionMarkup(){
  return '<div class="shell contribution-layout"><div><section class="contribution-card"><h2>Tell us what you found</h2><p class="small">Choose a contribution type and provide enough context for an editor to evaluate it.</p><form id="contribution-form"><div class="field"><label for="contribute-type">Contribution type</label><select name="type" id="contribute-type"></select><small id="contribution-type-help" class="small"></small></div><div id="contribution-fields"></div><datalist id="contribution-concepts"></datalist><div class="contribution-submit"><button type="submit" class="button">Prepare contribution →</button><small>Review your draft before opening GitHub.</small></div></form></section><section id="contribution-preview" class="contribution-card contribution-preview" hidden aria-labelledby="contribution-review-title"></section></div><aside class="contribution-aside"><section class="side-card"><h2>What happens next?</h2><ol class="contribution-steps"><li><strong>Propose</strong><p>Review and submit your draft as a public GitHub issue.</p></li><li><strong>Review</strong><p>Editors check the claim, sources, attribution and existing concepts. They may request more information.</p></li><li><strong>Publish</strong><p>Accepted changes are added to the canonical dataset through a pull request, validated, and included in a future site build.</p></li></ol><a class="text-link" href="'+ISSUE_LIST+'" target="_blank" rel="noopener noreferrer">Browse existing proposals ↗</a></section><section class="side-card"><h2>Before you contribute</h2><ul class="contribution-guidelines"><li>Search the library for the same idea or an alias.</li><li>Use your own words and cite references.</li><li>Distinguish evidence from anecdotes and opinions.</li><li>Describe limitations, not just supporting examples.</li></ul><a class="text-link" href="https://github.com/hallojoe/laws/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer">Contribution guidelines ↗</a></section></aside></div>';
}
