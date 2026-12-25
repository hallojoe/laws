import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { join, resolve, extname, sep } from "node:path";
import { ROOT } from "./catalog.mjs";
const root=resolve(ROOT,"site-dist"),port=Number(process.env.PORT||4173);
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml"};
try{await stat(join(root,"index.html"));}catch{console.error("Run npm run build:site first.");process.exit(1);}
createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,"http://localhost");
    let file=resolve(root,"."+decodeURIComponent(url.pathname));
    if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return;}
    if((await stat(file)).isDirectory()){
      if(!url.pathname.endsWith("/")){res.writeHead(301,{Location:url.pathname+"/"+url.search}).end();return;}
      file=join(file,"index.html");
    }
    const info=await stat(file);if(!info.isFile())throw Error("Not a file");
    res.writeHead(200,{"Content-Type":types[extname(file)]||"application/octet-stream","Content-Length":info.size});
    if(req.method==="HEAD")res.end();else createReadStream(file).pipe(res);
  }catch{res.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"}).end("Not found");}
}).listen(port,"127.0.0.1",()=>console.log("The Laws of Things: http://localhost:"+port));
