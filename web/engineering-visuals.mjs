// Braess's four-node example: exact static Wardrop equilibria in an illustrative
// network, not predictions of traffic in a real city. Units are vehicles/hour and minutes.
const fmt=(n,d=2)=>Number(n).toLocaleString("en",{maximumFractionDigits:d});
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const metric=(label,value)=>({label,value:String(value)});
const bar=(label,value,tone="green")=>({label,value,display:fmt(value)+" min",tone});
const F=45,K=100;

function allocation(q,s,z,hasShortcut=true){
 const direct=(q-z)/2,congested=direct+z;
 const directTime=F+congested/K,shortcutTime=2*congested/K+s;
 const links=[
  {from:"S",to:"A",flow:congested,time:congested/K,rule:"flow / 100"},
  {from:"A",to:"T",flow:direct,time:F,rule:"45 min"},
  {from:"S",to:"B",flow:direct,time:F,rule:"45 min"},
  {from:"B",to:"T",flow:congested,time:congested/K,rule:"flow / 100"},
 ];
 if(hasShortcut)links.push({from:"A",to:"B",flow:z,time:s,rule:"fixed shortcut time"});
 return {
  total:q,direct,shortcut:z,hasShortcut,links,
  routes:[
   {path:"S–A–T",flow:direct,time:directTime},
   {path:"S–B–T",flow:direct,time:directTime},
   ...(hasShortcut?[{path:"S–A–B–T",flow:z,time:shortcutTime}]:[])
  ],
  mean:(2*direct*directTime+z*shortcutTime)/q
 };
}
export function braessEquilibria(q,s){
 // Symmetry fixes equal flows on the two direct paths. With shortcut flow z,
 // both congestible links carry (q + z)/2. At Wardrop equilibrium, used
 // alternatives share their minimum cost, with clipping for unused routes.
 // The system optimum minimizes total vehicle-minutes; its stationary
 // shortcut volume follows from the quadratic total-cost function.
 const threshold=K*(F-s);
 return {
  before:allocation(q,s,0,false),
  after:allocation(q,s,clamp(2*threshold-q,0,q)),
  optimal:allocation(q,s,clamp(threshold-q,0,q))
 };
}
const points=(f)=>Array.from({length:91},(_,j)=>{const q=1000+j*100;return [q,f(q)];});
const model={
 kind:"interactive",
 title:"When a shortcut makes traffic slower",
 description:"All traffic travels from S to T. Two links take a fixed 45 minutes; two links take their flow divided by 100 minutes. Add the one-way shortcut A → B, then compare self-chosen routes with a system-optimal allocation.",
 controls:[
  {id:"demand",label:"Travel demand",min:1000,max:10000,value:4000,step:100,unit:" veh/h"},
  {id:"shortcut",label:"Shortcut travel time",min:0,max:45,value:0,step:5,unit:" min"}
 ],
 supplement:{
  markup:()=>'<div class="tech-networks" data-tech-network><figure><figcaption><strong>Before shortcut</strong><span data-network-cost="before"></span></figcaption><canvas data-network-canvas="before" role="img"></canvas><p class="tech-network-routes" data-network-routes="before"></p></figure><figure><figcaption><strong>With shortcut</strong><span data-network-cost="after"></span></figcaption><canvas data-network-canvas="after" role="img"></canvas><p class="tech-network-routes" data-network-routes="after"></p></figure><p class="small tech-network-key">Arrows show direction. Thick links carry more vehicles per hour; dashed links are unused. Each link label shows current travel time and flow.</p></div>',
  mount:mountBraessNetworks
 },
 compute:({demand:q,shortcut:s})=>{
  const {before,after,optimal}=braessEquilibria(q,s),delta=after.mean-before.mean;
  const verdict=delta>1e-8?"Slower":delta< -1e-8?"Faster":"Unchanged";
  return {
   metrics:[
    metric("Before shortcut",fmt(before.mean)+" min"),
    metric("After shortcut",fmt(after.mean)+" min"),
    metric("Change",(delta>1e-8?"+":"")+fmt(Math.abs(delta)<1e-8?0:delta)+" min"),
    metric("Coordinated optimum",fmt(optimal.mean)+" min")
   ],
   network:{before,after},
   plot:{
    xLabel:"Demand (vehicles/hour)",yLabel:"Mean travel time (min)",
    xDomain:[1000,10000],yDomain:[0,100],
    series:[
     {label:"Before shortcut",points:points(n=>braessEquilibria(n,s).before.mean)},
     {label:"Self-chosen routes after",points:points(n=>braessEquilibria(n,s).after.mean)},
     {label:"Coordinated optimum after",points:points(n=>braessEquilibria(n,s).optimal.mean),dash:true}
    ],
    selected:[q,after.mean]
   },
   bars:[bar("Before shortcut",before.mean),bar("After shortcut",after.mean,delta>0?"warm":"green"),bar("Coordinated optimum",optimal.mean)],
   note:verdict+". This models static, identical, infinitesimal travelers minimizing their own travel time (Wardrop equilibrium), not individual commuting recommendations. The system optimum instead minimizes total travel time; it may require some travelers to accept slower personal routes. The graph varies demand while holding your selected shortcut time fixed."
  };
 }
};
export const ENGINEERING_VISUALS={"engineering-braess-paradox":model};

function mountBraessNetworks(section){
 const host=section.querySelector("[data-tech-network]");
 if(!host)return null;
 const panels=["before","after"].map(key=>({
  key,canvas:host.querySelector('[data-network-canvas="'+key+'"]'),
  cost:host.querySelector('[data-network-cost="'+key+'"]'),
  routes:host.querySelector('[data-network-routes="'+key+'"]')
 }));
 let current=null;
 return {
  update(result){
   current=result.network;
   for(const p of panels){
    const data=current[p.key];
    p.cost.textContent=fmt(data.mean)+" min / traveler";
    p.routes.textContent=data.routes.map(r=>r.path+": "+fmt(r.flow,0)+"/h").join("  ·  ");
    p.canvas.setAttribute("aria-label",p.key==="before"?"Network without the shortcut. ":"Network with the shortcut. ");
    p.canvas.setAttribute("aria-label",p.canvas.getAttribute("aria-label")+data.links.map(f=>f.from+" to "+f.to+": "+fmt(f.time)+" minutes, "+fmt(f.flow,0)+" vehicles per hour; travel-time rule "+f.rule).join(". ")+". Mean travel time "+fmt(data.mean)+" minutes.");
   }
   this.paint();
  },
  paint(){if(current)for(const p of panels)drawNetwork(p.canvas,current[p.key]);}
 };
}
function drawNetwork(canvas,data){
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const dpr=Math.min(devicePixelRatio||1,2),w=rect.width,h=rect.height;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 const ctx=canvas.getContext("2d");if(!ctx)return;ctx.scale(dpr,dpr);
 const cs=getComputedStyle(document.documentElement);
 const ink=cs.getPropertyValue("--ink").trim()||"#24332b";
 const muted=cs.getPropertyValue("--muted").trim()||"#66746d";
 const fill=cs.getPropertyValue("--bg").trim()||"#faf9f4";
 const line=cs.getPropertyValue("--line").trim()||"#deded3";
 const p={S:[22,h/2],A:[w/2,30],B:[w/2,h-30],T:[w-22,h/2]},radius=13;
 const labels=[];
 for(const f of data.links){
  const [x0,y0]=p[f.from],[x1,y1]=p[f.to],dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
  const ax=x0+ux*(radius+3),ay=y0+uy*(radius+3),bx=x1-ux*(radius+4),by=y1-uy*(radius+4);
  const shortcut=f.from==="A"&&f.to==="B",color=f.flow===0?muted:shortcut?"#b98549":"#4b8969";
  ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.6+4.4*f.flow/data.total;ctx.lineCap="round";
  ctx.setLineDash(f.flow===0?[5,4]:[]);ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.setLineDash([]);
  const tip=8,wing=4.5;
  ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx-tip*ux+wing*uy,by-tip*uy-wing*ux);ctx.lineTo(bx-tip*ux-wing*uy,by-tip*uy+wing*ux);ctx.closePath();ctx.fill();
  const top=f.from==="A"||f.to==="A";
  labels.push({f,x:shortcut?w/2+12:(x0+x1)/2,y:shortcut?h/2-9:(y0+y1)/2+(top?-26:12),align:shortcut?"left":"center"});
 }
 for(const l of labels){
  ctx.textAlign=l.align;ctx.textBaseline="top";
  const values=[fmt(l.f.time)+" min",fmt(l.f.flow,0)+"/h"];
  for(let j=0;j<2;j++){
   ctx.font=j===0?"600 12px system-ui":"11px system-ui";
   const width=ctx.measureText(values[j]).width, x=l.align==="center"?l.x-width/2:l.x;
   ctx.fillStyle=fill;ctx.fillRect(x-2,l.y+j*14-1,width+4,15);
   ctx.fillStyle=j===0?ink:muted;ctx.fillText(values[j],l.x,l.y+j*14);
  }
 }
 for(const [name,[x,y]] of Object.entries(p)){
  ctx.fillStyle=fill;ctx.strokeStyle=line;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle=ink;ctx.font="600 12px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(name,x,y);
 }
}
