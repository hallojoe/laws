import {readLegacy,readJson} from "../scripts/catalog.mjs";
// The discipline-specific regression suites describe the completed first
// enrichment pass, not the maximum possible size of a growing library.
// All later additions are still covered by full-catalog quality checks.
const [legacy,seed]=await Promise.all([readLegacy(),readJson("imports/editorial-seed.json")]);
const ids=new Set([...legacy.laws.map(l=>"law-"+l.no),...seed.additions.map(l=>"law-ext-"+l.slug)]);
export const firstPassRecords=data=>data.laws.filter(l=>ids.has(l.id));
export function firstPassRegistry(registry,entries){
 const visualIds=new Set(entries.map(l=>l.visualizationId).filter(Boolean));
 return Object.fromEntries(Object.entries(registry).filter(([id])=>visualIds.has(id)));
}
