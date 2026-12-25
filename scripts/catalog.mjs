import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { join, dirname, basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { model } from "./model.mjs";
import { schemaErrors, schemaForPath } from "./schema.mjs";

export const ROOT = fileURLToPath(new URL("../", import.meta.url));
export async function readJson(path, root=ROOT) {
  return JSON.parse(await readFile(join(root,path),"utf8"));
}
async function jsonFiles(dir,root) {
  const entries = await readdir(join(root,dir),{withFileTypes:true});
  return entries.filter(e=>e.isFile()&&e.name.endsWith(".json")).map(e=>dir+"/"+e.name).sort();
}
export async function readCatalog(root=ROOT) {
  const paths = [
    "data/manifest.json","data/people.json","data/domains.json","data/themes.json","data/collections.json",
    ...await jsonFiles("data/laws",root),...await jsonFiles("data/sources",root),...await jsonFiles("data/relationships",root)
  ];
  const schemaCache=new Map(), schemaIssues=[], values=new Map();
  for(const path of paths){
    const value=await readJson(path,root), kind=schemaForPath(path);
    if(!schemaCache.has(kind))schemaCache.set(kind,await readJson("schemas/"+kind+".schema.json",root));
    schemaIssues.push(...schemaErrors(schemaCache.get(kind),value,path));
    if(kind==="law"&&basename(path)!==value.slug+".json")schemaIssues.push(path+": filename must match slug");
    if(["source","relationship"].includes(kind)&&Array.isArray(value)){
      const shard=basename(path,".json");
      for(const row of value)if(!row.id?.split("-").at(-1).startsWith(shard))schemaIssues.push(path+": ID is placed in the wrong shard: "+row.id);
    }
    values.set(path,value);
  }
  if(schemaIssues.length)throw Error(schemaIssues.join("\n"));
  const manifest=values.get("data/manifest.json");
  const grouped=(prefix)=>[...values.entries()].filter(([path])=>path.startsWith(prefix)).map(([,v])=>v);
  return {schemaVersion:manifest.schemaVersion,provenance:manifest.provenance,laws:grouped("data/laws/"),sources:grouped("data/sources/").flat(),relationships:grouped("data/relationships/").flat(),people:values.get("data/people.json"),domains:values.get("data/domains.json"),themes:values.get("data/themes.json"),collections:values.get("data/collections.json")};
}
export async function readLegacy(root=ROOT){
  const imported=await readFile(join(root,"imports/law-tome-original.json"));
  const compatibility=await readFile(join(root,"data/laws.json"));
  if(!imported.equals(compatibility))throw Error("Legacy compatibility snapshot differs from the original.");
  return JSON.parse(imported.toString("utf8"));
}
export function importedIdentityErrors(data,legacy){
  const records = new Map(data.laws.map(l=>[l.id,l]));
  const errors=[];
  for(const l of legacy.laws){
    const r=records.get("law-"+l.no);
    if(!r||r.provenance.kind!=="imported"||r.provenance.legacyNumber!==l.no)errors.push("Original identity absent: "+l.slug);
  }
  return errors;
}
export async function verify(root=ROOT){
  const data=await readCatalog(root);
  const legacy=await readLegacy(root);
  const report=model.validate(data);
  report.errors.push(...importedIdentityErrors(data,legacy));
  if(report.errors.length)throw Error(report.errors.join("\n"));
  return {data,report};
}
export async function buildCatalog(out=join(ROOT,"dist")){
  const {data,report}=await verify();
  await mkdir(out,{recursive:true});
  for(const [name,value] of Object.entries(model.build(data)))await writeFile(join(out,name),model.json(value));
  return report;
}
export async function migrateTo(out){
  const legacy=await readLegacy();
  const seed=await readJson("imports/editorial-seed.json");
  const data=model.migrate(legacy,seed);
  const report=model.validate(data,legacy);
  if(report.errors.length)throw Error(report.errors.join("\n"));
  const paths=model.canonicalFiles(data);
  // Never overwrite live canonical records: migration writes to a new directory only.
  const target=resolve(out);
  await mkdir(target,{recursive:false});
  for(const [path,content] of Object.entries(paths)){
    const full=join(target,path);
    await mkdir(dirname(full),{recursive:true});
    await writeFile(full,content,{flag:"wx"});
  }
  return report;
}
