import { mkdir, writeFile, readFile, copyFile, rm } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { verify, ROOT } from "./catalog.mjs";
import { model } from "./model.mjs";

export const SITE_NAME = "The Laws of Things";
export const TAGLINE = "Understanding why things work the way they do.";
const escape = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const write = async (path,content) => { await mkdir(dirname(path),{recursive:true}); await writeFile(path,content); };
const compact = x => JSON.stringify(x);
export function createSiteData(data) {
  const people = new Map(data.people.map(p=>[p.id,p]));
  const sources = new Map(data.sources.map(s=>[s.id,s]));
  const records = data.laws.map(l=>({
    id:l.id,slug:l.slug,name:l.name,aliases:l.aliases,type:l.type,typeStatus:l.typeStatus,
    domains:l.domains,themes:l.themes,statement:l.statement,summary:l.summary ?? "",
    year:l.origin.year,people:l.origin.contributors.map(c=>people.get(c.personId)?.name).filter(Boolean),
    evidence:l.evidence,editorial:l.editorial.status,simulationId:l.simulationId??null,visualizationId:l.visualizationId??null
  }));
  const edges=data.relationships.map(e=>({id:e.id,from:e.from,to:e.to,type:e.type,directed:!model.constants.SYMMETRIC.has(e.type),reviewStatus:e.reviewStatus,rationale:e.rationale??null,sourceCount:e.sourceIds.length}));
  const index={schemaVersion:data.schemaVersion,records,edges,domains:data.domains,themes:data.themes,collections:data.collections,provenance:data.provenance,counts:model.validate(data).counts};
  const details=Object.fromEntries(data.laws.map(l=>[l.slug,{
    law:l,sources:l.sourceIds.map(id=>sources.get(id)),contributors:l.origin.contributors.map(c=>({...c,person:people.get(c.personId)}))
  }]));
  return {index,details};
}
export function htmlPage({title=SITE_NAME,description=TAGLINE,root="./",fallback=""}={}) {
  const fullTitle=title===SITE_NAME?title:title+" · "+SITE_NAME;
  return `<!doctype html>
<html lang="en" data-root="${escape(root)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="description" content="${escape(description.slice(0,320))}">
  <meta property="og:title" content="${escape(fullTitle)}">
  <meta property="og:description" content="${escape(description.slice(0,320))}">
  <title>${escape(fullTitle)}</title>
  <link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}assets/styles.css">
  <script>try{var t=localStorage.getItem('lot-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}</script>
  <script type="module" src="${root}assets/app.mjs"></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header id="site-header" class="site-header"><div class="shell header-inner"><a class="brand" href="${root}"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span class="brand-name">The Laws<span class="brand-of"> of </span>Things</span></a><span class="muted">Loading library…</span></div></header>
  <main id="main" class="main-content" tabindex="-1">${fallback||'<section class="shell loading"><div class="loader"></div><h1>Discover the laws of things</h1><p>Opening the collection…</p></section>'}</main>
  <footer id="site-footer"></footer>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <noscript><div class="shell notice">Enable JavaScript to search, explore relationships, and save laws.</div></noscript>
</body>
</html>`;
}
export async function buildWebsite(out=join(ROOT,"site-dist")) {
  const root=resolve(out);
  if(root!==resolve(ROOT,"site-dist"))throw Error("Website output must be site-dist inside the repository");
  const {data,report}=await verify(); const {index,details}=createSiteData(data);
  await rm(root,{recursive:true,force:true}); await mkdir(join(root,"assets","data","concepts"),{recursive:true});
  for(const name of ["styles.css","app.mjs","search.mjs","editorial.mjs","contribute.mjs","technology-visuals.mjs","software-visuals.mjs","management-visuals.mjs","engineering-visuals.mjs","planning-visuals.mjs","statistics-visuals.mjs","economics-visuals.mjs","economics-models.mjs","psychology-visuals.mjs","psychology-models.mjs","sociology-visuals.mjs","sociology-models.mjs","philosophy-visuals.mjs","philosophy-models.mjs","logic-visuals.mjs","logic-models.mjs","mathematics-visuals.mjs","mathematics-models.mjs","physics-visuals.mjs","physics-models.mjs","chemistry-visuals.mjs","chemistry-models.mjs","biology-visuals.mjs","biology-models.mjs","medicine-visuals.mjs","medicine-models.mjs","earth-science-models.mjs","earth-science-visuals.mjs","astronomy-models.mjs","astronomy-visuals.mjs","media-models.mjs","media-visuals.mjs","law-visuals.mjs","linguistics-visuals.mjs","favicon.svg"])await copyFile(join(ROOT,"web",name),join(root,"assets",name));
  await write(join(root,".nojekyll"),"");
  await write(join(root,"assets","data","index.json"),compact(index));
  await write(join(root,"assets","data","catalog.json"),compact({...data}));
  const routes=[["","The Laws of Things",TAGLINE],["library","Library","Explore and search every named concept."],["connections","Connections","Follow the links between laws and principles."],["collections","Collections","Curated paths through the world of ideas."],["discover","Discover","Find something surprising among the laws."],["saved","Saved laws","Your personal collection of ideas."],["about","About",TAGLINE],["contribute","Contribute","Propose new ideas and improvements for editorial review."]];
  for(const [path,title,description] of routes){
    await write(join(root,path,"index.html"),htmlPage({title,description,root:path?"../":"./"}));
  }
  for(const l of data.laws){
    const fallback=`<article class="shell loading"><p class="eyebrow">${escape(l.type)}</p><h1>${escape(l.name)}</h1><p class="statement-fallback">${escape(l.statement)}</p><p>Opening related concepts and sources…</p></article>`;
    await write(join(root,"laws",l.slug,"index.html"),htmlPage({title:l.name,description:l.summary||l.statement,root:"../../",fallback}));
    await write(join(root,"assets","data","concepts",l.slug+".json"),compact(details[l.slug]));
  }
  for(const c of data.collections)await write(join(root,"collections",c.id,"index.html"),htmlPage({title:c.name,description:c.description,root:"../../"}));
  await write(join(root,"404.html"),htmlPage({title:"Page not found",root:"./",fallback:'<section class="shell loading"><h1>Page not found</h1><p>Return to the <a href="./">home page</a> to explore the library.</p></section>'}));
  console.log(`Built ${data.laws.length} concept pages, ${data.collections.length} collections, and 8 main routes into site-dist.`);
  return report;
}
if(import.meta.url===new URL("file://"+process.argv[1]).href)await buildWebsite();
