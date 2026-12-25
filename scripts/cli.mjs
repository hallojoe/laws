import { join } from "node:path";
import { ROOT, verify, buildCatalog, migrateTo } from "./catalog.mjs";
const [command,...args]=process.argv.slice(2);
try{
  let report;
  if(command==="validate")({report}=await verify());
  else if(command==="build")report=await buildCatalog();
  else if(command==="migrate"){
    const out=args[0]==="--out"&&args.length===2?args[1]:args.length===0?join(ROOT,"migration-preview"):null;
    if(!out)throw Error("Use: npm run migrate -- --out <new-directory>");
    report=await migrateTo(out);
  }else throw Error("Expected validate, build, or migrate");
  console.log(JSON.stringify(report,null,2));
}catch(error){console.error(error.message);process.exitCode=1;}
