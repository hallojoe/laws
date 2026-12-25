function schemaErrors(schema,value,path="$"){
 const errors=[];
 function visit(s,v,p){
  if(s.anyOf){if(!s.anyOf.some(x=>schemaErrors(x,v,p).length===0))errors.push(p+": does not match anyOf");return;}
  if("const" in s&&s.const!==v)errors.push(p+": unexpected constant");
  if(s.enum&&!s.enum.includes(v))errors.push(p+": invalid enum value");
  if(s.type){const types=Array.isArray(s.type)?s.type:[s.type];const pass=types.some(t=>t==="null"?v===null:t==="array"?Array.isArray(v):t==="object"?v!==null&&typeof v==="object"&&!Array.isArray(v):t==="integer"?Number.isInteger(v):typeof v===t);if(!pass){errors.push(p+": invalid type");return;}}
  if(typeof v==="string"){if(s.minLength!==undefined&&v.length<s.minLength)errors.push(p+": too short");if(s.pattern&&!new RegExp(s.pattern).test(v))errors.push(p+": pattern mismatch");}
  if(Array.isArray(v)){if(s.minItems!==undefined&&v.length<s.minItems)errors.push(p+": too few items");if(s.items)v.forEach((item,i)=>visit(s.items,item,p+"["+i+"]"));}
  if(v!==null&&typeof v==="object"&&!Array.isArray(v)){for(const k of s.required??[])if(!Object.hasOwn(v,k))errors.push(p+"."+k+": required");for(const [k,x] of Object.entries(v)){if(s.properties&&Object.hasOwn(s.properties,k))visit(s.properties[k],x,p+"."+k);else if(s.additionalProperties===false)errors.push(p+"."+k+": unknown property");}}
 }
 visit(schema,value,path);return errors;
}

function schemaForPath(path){if(path==="data/manifest.json")return "manifest";if(path==="data/people.json")return "person";if(path==="data/domains.json"||path==="data/themes.json")return "vocabulary";if(path==="data/collections.json")return "collection";if(path.startsWith("data/laws/"))return "law";if(path.startsWith("data/sources/"))return "source";if(path.startsWith("data/relationships/"))return "relationship";return null;}

export { schemaErrors, schemaForPath };
