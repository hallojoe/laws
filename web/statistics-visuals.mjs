// Teaching models use hypothetical data or explicitly identified mathematical
// examples. They are not empirical forecasts, clinical advice or estimates.
const fmt=(x,d=2)=>Number(x).toLocaleString("en",{maximumFractionDigits:d});
const pct=(x,d=2)=>fmt(100*x,d)+"%";
const step=(id,label,min,max,value,unit="",increment=1)=>({id,label,min,max,value,unit,step:increment});
const m=(label,value)=>({label,value:String(value)});
const b=(label,value,display=fmt(value),tone="green")=>({label,value,display,tone});
const graph=(xLabel,yLabel,xDomain,yDomain,series,selected)=>({xLabel,yLabel,xDomain,yDomain,series:series.map(([label,f])=>({label,points:Array.from({length:101},(_,k)=>{const x=xDomain[0]+(xDomain[1]-xDomain[0])*k/100;return [x,f(x)];})})),selected});
const discrete=(xLabel,yLabel,xDomain,yDomain,series,selected)=>({xLabel,yLabel,xDomain,yDomain,series:series.map(([label,points])=>({label,points,dots:true})),selected});
const i=(title,description,controls,compute)=>({kind:"interactive",title,description,controls,compute});
const c=(title,description,cards,note)=>({kind:"conceptual",title,description,cards:cards.map(([title,body])=>({title,body})),note});
const seq=(n,fn)=>Array.from({length:n},(_,k)=>fn(k));
const sum=a=>a.reduce((s,x)=>s+x,0);
const chance=(p,n)=>-Math.expm1(n*Math.log1p(-p)); // stable for small p, p in (0,1)
const safeChance=(p,n)=>p===0||n===0?0:p===1?1:chance(p,n);
const mean=a=>sum(a)/a.length;
const normal=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const harmonic=n=>sum(seq(n,k=>1/(k+1)));
const collision=(n,d)=>{
 if(n>d)return 1;
 return -Math.expm1(sum(seq(n,j=>Math.log1p(-j/d))));
};
const binomial=(n,p)=>{
 const a=[(1-p)**n];for(let k=1;k<=n;k++)a.push(a[k-1]*(n-k+1)*p/(k*(1-p)));return a;
};
const quartetX=[10,8,13,9,11,14,6,4,12,7,5];
const quartet=[
 [quartetX,[8.04,6.95,7.58,8.81,8.33,9.96,7.24,4.26,10.84,4.82,5.68],"Linear cloud"],
 [quartetX,[9.14,8.14,8.74,8.77,9.26,8.10,6.13,3.10,9.13,7.26,4.74],"Curved relation"],
 [quartetX,[7.46,6.77,12.74,7.11,7.81,8.84,6.08,5.39,8.15,6.42,5.73],"Influential observation"],
 [[8,8,8,8,8,8,8,19,8,8,8],[6.58,5.76,7.71,8.84,8.47,7.04,5.25,12.50,5.56,7.91,6.89],"High-leverage observation"]
];
const tDensity=(x,nu)=>{
 // For integer or half-integer gamma terms, use Γ(z+1)=zΓ(z).
 const gamma=z=>{let a=1;while(z>1.5){z--;a*=z;}return a*(Math.abs(z-1)<1e-8?1:Math.abs(z-1.5)<1e-8?Math.sqrt(Math.PI)/2:Math.sqrt(Math.PI));};
 return gamma((nu+1)/2)/(Math.sqrt(nu*Math.PI)*gamma(nu/2))*(1+x*x/nu)**(-(nu+1)/2);
};
const interactive={
 "anscombes-quartet":i("Same summaries, different shapes","Explore F. J. Anscombe's four published numerical datasets (1973). Each contains 11 observations. Compare the scatterplot and the least-squares line.",[step("set","Dataset number",1,4,1)],v=>{
  const [x,y,shape]=quartet[v.set-1],mx=mean(x),my=mean(y),xx=sum(x.map(a=>(a-mx)**2)),yy=sum(y.map(a=>(a-my)**2)),xy=sum(x.map((a,j)=>(a-mx)*(y[j]-my))),s=xy/xx,a=my-s*mx;
  return {metrics:[m("Dataset shape",shape),m("Mean x / y",fmt(mx)+" / "+fmt(my)),m("Correlation",fmt(xy/Math.sqrt(xx*yy),3)),m("Fit",fmt(a)+" + "+fmt(s)+"x")],plot:{xLabel:"x",yLabel:"y",xDomain:[0,20],yDomain:[0,15],series:[{label:"Observed points",points:x.map((a,j)=>[a,y[j]]),dots:true},{label:"Least-squares line",points:[[0,a],[20,a+20*s]]}]},note:"The numerical datasets were constructed to have nearly identical summaries to displayed precision. Look at the scatterplot before interpreting correlation or fit. The line is a statistical description, not a causal model."};
 }),
 "bayes-theorem":i("A positive signal and its base rate","A hypothetical inspection flags defective items with a given sensitivity and sound items with a false-positive probability. Adjust these probabilities and the defect rate.",[step("prior","Prior defect rate",1,50,1,"%",1),step("sens","True-positive probability",50,100,90,"%"),step("fp","False-positive probability",0,30,5,"%")],v=>{
  const tp=v.prior/100*v.sens/100,fp=(1-v.prior/100)*v.fp/100,post=tp/(tp+fp);
  return {metrics:[m("Defect probability given flag",pct(post)),m("Expected true flags per 10,000",fmt(tp*10000)),m("Expected false flags per 10,000",fmt(fp*10000))],bars:[b("True flags",tp*10000,fmt(tp*10000)),b("False flags",fp*10000,fmt(fp*10000),"warm")],note:"The denominator is all flags, not all inspected items. Counts are expected values, not observed measurements. The model's inputs are invented."};
 }),
 "benfords-law":i("A first-digit distribution","Choose a leading digit and compare its Benford probability with a uniform nine-digit baseline. The plot displays the full ideal distributions.",[step("digit","Leading significant digit",1,9,1)],v=>{
  const prob=d=>Math.log10(1+1/d);
  return {metrics:[m("Selected digit",v.digit),m("Benford probability",pct(prob(v.digit))),m("Uniform baseline",pct(1/9))],plot:discrete("Leading digit","Probability (%)",[1,9],[0,35],[["Benford",seq(9,j=>[j+1,100*prob(j+1)])],["Uniform",seq(9,j=>[j+1,100/9])]], [v.digit,100*prob(v.digit)]),note:"These are theoretical distributions, not measured data. An anomaly is not evidence of wrongdoing; applicability depends on the generating process."};
 }),
 "berksons-paradox":i("A sample selected on either attribute","Two independent binary traits A and B have user-selected prevalences. Only people with at least one trait enter a hypothetical sample.",[step("a","Population prevalence of A",10,90,50,"%"),step("b","Population prevalence of B",10,90,50,"%")],v=>{
  const a=v.a/100,p=v.b/100,s=a+p-a*p,ab=a*p/s;
  return {metrics:[m("Included population share",pct(s)),m("B among selected with A",pct(p)),m("B among selected without A","100%"),m("Both traits among selected",pct(ab))],bars:[b("B given A (selected)",100*p,pct(p)),b("B given no A (selected)",100,"100%","warm"),b("B in whole population",100*p,pct(p))],note:"The attributes are independent before selection. Requiring at least one attribute makes B certain among selected people without A, a dependency created by conditioning."};
 }),
 "bessels-correction":i("Why the denominator matters","Suppose the population variance is 16. Compare the expected sample variance using n and n−1 as denominators over repeated iid samples.",[step("n","Sample size",2,40,5)],v=>{
  const uncorrected=16*(v.n-1)/v.n;
  return {metrics:[m("Expected variance using n",fmt(uncorrected)),m("Expected variance using n−1","16"),m("Expected bias using n",fmt(uncorrected-16))],plot:graph("Sample size","Expected variance",[2,40],[0,18],[["Using n",n=>16*(n-1)/n],["Using n−1",()=>16]],[v.n,uncorrected]),note:"Curves interpolate sample sizes for comparison; only integer sizes are observations. Expectations are exact in the iid finite-variance model. Corrected variance is unbiased, not necessarily closer in every sample."};
 }),
 "central-limit-theorem":i("From a binary variable toward a normal shape","For iid Bernoulli trials with p=0.2, compare standardized binomial probability masses scaled by their lattice spacing with the standard normal density.",[step("n","Trials in each repeated sample",2,100,12)],v=>{
  const sd=Math.sqrt(v.n*.2*.8),mu=.2*v.n,pmf=binomial(v.n,.2),points=pmf.map((p,k)=>[(k-mu)/sd,p*sd]).filter(([z])=>z>=-4&&z<=4);
  return {metrics:[m("Trials",v.n),m("Mean count",fmt(mu)),m("Standard deviation of count",fmt(sd)),m("Lattice spacing (z)",fmt(1/sd,3))],plot:{xLabel:"Standardized count (z)",yLabel:"Mass / spacing or density",xDomain:[-4,4],yDomain:[0,.65],series:[{label:"Standardized binomial",points,dots:true},{label:"Standard normal density",points:seq(101,k=>{const z=-4+8*k/100;return [z,normal(z)]})}]},note:"Only points within ±4 standard deviations are displayed. Scaling mass by the lattice spacing makes its height comparable with a density. This exact binomial example illustrates convergence in distribution; it does not claim that raw Bernoulli observations become normal."};
 }),
 "chebyshevs-inequality":i("A guarantee without a bell curve","Choose distance from the mean in standard deviations. Compare the distribution-free upper bound with a normal-distribution example.",[step("k","Distance from mean",1,5,2," σ",0.25)],v=>{
  const bd=1/v.k**2,normalTail=k=>2*sum(seq(1000,j=>normal(k+(8-k)*(j+.5)/1000)))*(8-k)/1000;
  return {metrics:[m("Chebyshev maximum outside",pct(bd)),m("Normal example outside (approx.)",pct(normalTail(v.k),4)),m("Guaranteed share inside",pct(1-bd))],plot:graph("Distance in standard deviations","Probability (%)",[1,5],[0,100],[["Chebyshev bound",k=>100/k**2],["Normal example",k=>100*normalTail(k)]],[v.k,100*bd]),note:"The normal tail is an illustrative numerical integration, not the general bound. Chebyshev applies to any population with finite positive variance. A bound is not an estimated probability."};
 }),
 "cromwells-rule":i("A dogmatic prior cannot learn","The observation has a selected likelihood ratio in favor of a hypothesis. Compare a nonzero prior with the exact-zero prior.",[step("prior","Prior probability of alternative",0,20,1,"%",1),step("lr","Evidence likelihood ratio",1,100,25,"×",1)],v=>{
  const p=v.prior/100,post=p*v.lr/(1-p+p*v.lr);
  return {metrics:[m("Revised probability",pct(post)),m("Original prior",pct(p)),m("Posterior with zero prior","0%")],plot:graph("Likelihood ratio in favor","Posterior probability (%)",[1,100],[0,100],[["Selected prior",lr=>100*p*lr/(1-p+p*lr)],["Exact zero prior",()=>0]],[v.lr,100*post]),note:"Only defined updates with finite likelihood ratio are shown. Probability zero can be appropriate for impossibilities or individual continuous outcomes; the model concerns contingent hypotheses."};
 }),
 "infinite-monkey-theorem":i("Finite chances versus infinity","Use a binary alphabet and a target of length L. Count only independent nonoverlapping blocks, and vary their number.",[step("length","Target string length",1,20,5," symbols"),step("blocks","Independent blocks",1,1000,100)],v=>{
  const p=2**-v.length,q=safeChance(p,v.blocks);
  return {metrics:[m("Chance per block",pct(p,6)),m("At least one match",pct(q,5)),m("Expected matching blocks",fmt(p*v.blocks,5))],plot:graph("Independent blocks","Chance of match (%)",[0,1000],[0,100],[["At least one match",n=>100*safeChance(p,n)]],[v.blocks,100*q]),note:"The target is a fixed binary string. Overlapping windows are intentionally excluded; all blocks are independent. For fixed positive p the probability tends to one as block count grows without bound, not at any fixed finite count."};
 }),
 "law-of-large-numbers":i("Averages become more concentrated","For a fair independent Bernoulli process, inspect the standard error of the sample proportion and a conservative probability bound.",[step("n","Sample size",10,1000,100," trials",10)],v=>{
  const se=n=>.5/Math.sqrt(n),bound=n=>Math.min(1,.25/(n*.1**2));
  return {metrics:[m("Mean of sample proportion","50%"),m("Standard error",pct(se(v.n))),m("Chebyshev bound: deviation ≥10 pp",pct(bound(v.n)))],plot:graph("Sample size","Standard error (percentage points)",[10,1000],[0,16],[["Standard error",n=>100*se(n)]],[v.n,100*se(v.n)]),note:"Exact variance under iid fair Bernoulli sampling; the error probability is a conservative Chebyshev bound, not the actual binomial probability. A particular sample path can move away from 50%."};
 }),
 "lead-time-bias":i("Move the starting point, not the outcome","In this fictional illustration an outcome occurs at year 10 regardless of detection date. Change diagnosis timing to see measured post-diagnosis survival.",[step("diagnosis","Earlier diagnosis year",0,7,4," years")],v=>{
  const early=10-v.diagnosis;
  return {metrics:[m("Measured time after earlier diagnosis",fmt(early)+" years"),m("Measured time after later diagnosis","3 years"),m("Change in outcome date","0 years")],bars:[b("Earlier diagnosis → outcome",early,fmt(early)+" years"),b("Later diagnosis → outcome",3,"3 years","warm")],note:"This invented timeline holds the outcome date fixed to isolate lead time. It does not evaluate whether screening helps or harms, or recommend any medical action."};
 }),
 "lindy-effect":i("Prior survival under different lifetime models","Compare the median remaining life for an illustrative Pareto lifetime with shape 2 and minimum age 1, versus an exponential lifetime with median 1.",[step("age","Current age, conditional on survival",1,50,10," units")],v=>{
  const pareto=a=>a*(Math.sqrt(2)-1);
  return {metrics:[m("Pareto median remaining life",fmt(pareto(v.age))+" units"),m("Exponential median remaining life","1 unit"),m("Age already survived",fmt(v.age)+" units")],plot:graph("Current age","Median remaining lifetime",[1,50],[0,22],[["Pareto illustration",pareto],["Memoryless exponential",()=>1]],[v.age,pareto(v.age)]),note:"These are ideal distributional examples, not estimates of longevity for actual ideas or products. The exponential distribution is memoryless; the Pareto model's decreasing hazard makes remaining median increase with age."};
 }),
 "littlewoods-law":i("A million opportunities does not mean certainty","Assume one independently specified occurrence per million opportunities on average. Change the number of opportunities.",[step("n","Opportunity count",100000,5000000,1000000,"",100000)],v=>{
  const p=1e-6,f=n=>safeChance(p,n);
  return {metrics:[m("Expected count",fmt(v.n*p)),m("Chance of at least one",pct(f(v.n)))],plot:graph("Opportunities (millions)","Chance (%)",[0,5],[0,100],[["At least one",x=>100*f(x*1e6)]],[v.n/1e6,100*f(v.n)]),note:"The event probability and independent opportunity count are invented. The expected number can be one while the probability of at least one is about 63%; real coincidences can be dependent and selected retrospectively."};
 }),
 "markovs-inequality":i("A bound from the mean alone","A fictional nonnegative delay has mean μ minutes. Vary that mean and a positive threshold.",[step("mean","Population mean delay",1,20,4," min"),step("threshold","Threshold delay",1,50,20," min")],v=>{
  const f=a=>Math.min(1,v.mean/a),bd=f(v.threshold);
  return {metrics:[m("Upper bound at threshold",pct(bd)),m("Threshold / mean",fmt(v.threshold/v.mean)+"×")],plot:graph("Threshold (min)","Upper bound (%)",[1,50],[0,100],[["Markov bound",a=>100*f(a)]],[v.threshold,100*bd]),note:"The bound is capped at 100%; it can be loose or trivial. The actual probability is unspecified. The chosen mean is assumed known and delays nonnegative."};
 }),
 "number-needed-to-treat":i("Absolute and relative differences","Compare two invented groups with different unwanted-outcome rates over the same hypothetical follow-up. No values are clinical data.",[step("baseline","Comparator event risk",1,50,20,"%"),step("relative","Relative risk reduction",0,90,25,"%",5)],v=>{
  const base=v.baseline/100,alt=base*(1-v.relative/100),arr=base-alt,nnt=arr>0?1/arr:null;
  return {metrics:[m("Absolute risk reduction",fmt(arr*100)+" percentage points"),m("Intervention event risk",pct(alt)),m("Reciprocal risk difference",nnt===null?"No finite NNT":fmt(nnt)+" people")],bars:[b("Comparator event risk",100*base,pct(base),"warm"),b("Intervention event risk",100*alt,pct(alt))],note:"Unrounded reciprocal describes an expected additional event avoided; clinical reporting often rounds NNT appropriately and includes uncertainty. The fictional model assumes a relative effect and says nothing about harms, actual treatment choices or study quality."};
 }),
 "pareto-principle":i("Measure concentration rather than assume 80/20","Ten fictional categories have weights proportional to rank raised to a negative exponent. Adjust concentration and the number of categories considered.",[step("exponent","Concentration exponent",0,3,1.5,"",0.1),step("k","Top categories",1,10,2)],v=>{
  const weights=seq(10,j=>(j+1)**-v.exponent),total=sum(weights),cum=k=>sum(weights.slice(0,k))/total;
  return {metrics:[m("Top share of categories",pct(v.k/10)),m("Share of total impact",pct(cum(v.k))),m("Remaining impact",pct(1-cum(v.k)))],plot:discrete("Top categories","Cumulative impact (%)",[0,10],[0,100],[["Cumulative share",seq(11,k=>[k,100*cum(k)])]],[v.k,100*cum(v.k)]),note:"Hypothetical weights rather than real impact data. Even a high concentration does not demonstrate causation or justify ignoring the remaining categories."};
 })
};
Object.assign(interactive,{
 "power-law-distribution":i("The exponent controls the tail","An illustrative continuous power law starts at magnitude 1 and has no upper cutoff. Change the density exponent.",[step("alpha","Density exponent α",1.25,4,2.25,"",.25),step("x","Magnitude threshold",1,100,10)],v=>{
  const tail=x=>x**(1-v.alpha),mean=v.alpha>2?(v.alpha-1)/(v.alpha-2):null;
  return {metrics:[m("Tail probability at threshold",pct(tail(v.x))),m("Model mean",mean===null?"Infinite":fmt(mean)),m("Model variance",v.alpha>3?"Finite":"Infinite")],plot:graph("Magnitude threshold","P(X ≥ threshold) (%)",[1,100],[0,100],[["Tail probability",x=>100*tail(x)]],[v.x,100*tail(v.x)]),note:"Exact survival function for a continuous unbounded power law with lower cutoff 1. Infinite moments are properties of the ideal model, not claims about finite empirical datasets."};
 }),
 "regression-to-the-mean":i("An extreme first reading and its repeat","In an illustrative joint normal model, both readings are standardized and have correlation ρ. Select the first reading and correlation.",[step("z","Initial standardized score",-4,4,3," σ",.25),step("rho","Correlation between readings",0,1,.5,"",.05)],v=>{
  const expected=v.rho*v.z;
  return {metrics:[m("Expected repeat score",fmt(expected)+" σ"),m("Initial score",fmt(v.z)+" σ"),m("Expected change",fmt(expected-v.z)+" σ")],plot:graph("Initial z-score","Expected repeat z-score",[-4,4],[-4,4],[["Conditional expectation",z=>v.rho*z],["Same reading",z=>z]],[v.z,expected]),note:"The line is the conditional mean of a joint normal model. Individual repeats can be more extreme. A correlation of one yields no regression; a causal change in the population is not represented."};
 }),
 "simpsons-paradox":i("Higher rates within both groups, lower overall rate?","Set the shares of routine cases assigned to services A and B. A has a 90% routine and 40% complex rate; B has 80% and 30% respectively.",[step("a","Routine share for A",0,100,10,"%"),step("b","Routine share for B",0,100,90,"%")],v=>{
  const a=.4+.5*v.a/100,z=.3+.5*v.b/100;
  return {metrics:[m("Overall A rate",pct(a)),m("Overall B rate",pct(z)),m("Aggregate A − B",fmt((a-z)*100)+" pp"),m("Within both strata","A leads by 10 pp")],bars:[b("A pooled rate",100*a,pct(a)),b("B pooled rate",100*z,pct(z),"warm"),b("A routine rate",90,"90%"),b("B routine rate",80,"80%","warm"),b("A complex rate",40,"40%"),b("B complex rate",30,"30%","warm")],note:"Groups can have different compositions. The example uses fixed hypothetical stratum rates; at certain weights the pooled direction reverses. This does not identify a causal adjustment set."};
 }),
 "students-t-distribution":i("Estimated spread changes the tail shape","Compare the exact Student t density for integer degrees of freedom with the standard normal density.",[step("df","Degrees of freedom",1,40,4)],v=>{
  const density=x=>tDensity(x,v.df);
  return {metrics:[m("Degrees of freedom",v.df),m("Density at z=0",fmt(density(0),4)),m("Density at z=3",fmt(density(3),4))],plot:graph("Standardized statistic","Probability density",[-5,5],[0,.42],[["Student t",density],["Standard normal",normal]],[3,density(3)]),note:"The chart shows densities, not point probabilities. As degrees of freedom increase the t density approaches the standard normal; ν=1 is the Cauchy distribution."};
 }),
 "survivorship-bias":i("The missing denominator","Two fictional design groups each launch 100 products. Adjust how many remain active, and compare the true survival rates with the share of survivors of each design.",[step("a","Design A products surviving",1,100,60),step("b","Design B products surviving",1,100,30)],v=>{
  const share=v.a/(v.a+v.b);
  return {metrics:[m("A survival rate",fmt(v.a)+"%"),m("B survival rate",fmt(v.b)+"%"),m("A among survivors",pct(share)),m("Original products unobserved",fmt(200-v.a-v.b))],bars:[b("A original",100,"100 products"),b("A survivors",v.a,fmt(v.a)),b("B original",100,"100 products","warm"),b("B survivors",v.b,fmt(v.b),"warm")],note:"The original cohorts are deliberately known in this toy model. Survivor composition is not interchangeable with each design's survival rate; the data do not establish causal design effects."};
 }),
 "taylors-law":i("How variance scales with mean","Illustrative count variance equals mean raised to exponent b, with coefficient one. Compare with the Poisson mean-equals-variance reference.",[step("exponent","Variance exponent b",.5,2,1.5,"",.1),step("mean","Mean count",1,40,10)],v=>{
  const f=x=>x**v.exponent;
  return {metrics:[m("Model variance",fmt(f(v.mean))),m("Variance / mean",fmt(f(v.mean)/v.mean)),m("Poisson reference variance",fmt(v.mean))],plot:graph("Mean count","Variance (count²)",[1,40],[0,1600],[["Taylor model",f],["Poisson reference",x=>x]],[v.mean,f(v.mean)]),note:"The coefficient and exponent are hypothetical. The relationship is empirical, and the Poisson reference is not a fitted model of these data."};
 }),
 "the-bertrand-paradox":i("Uniform in what?","Choose one of three chord-generation procedures. The plot compares their cumulative distribution of midpoint distance, scaled to circle radius.",[step("method","Method: 1 endpoints, 2 radius, 3 area",1,3,1)],v=>{
  const fns=[r=>2*Math.asin(r)/Math.PI,r=>r,r=>r*r],names=["Uniform endpoints","Uniform midpoint radius","Uniform midpoint area"],f=fns[v.method-1];
  return {metrics:[m("Method",names[v.method-1]),m("Probability chord exceeds triangle side",pct(f(.5))),m("Qualifying midpoint radius","Below 0.5 R")],plot:graph("Midpoint distance / radius","Cumulative probability (%)",[0,1],[0,100],[[names[0],r=>100*fns[0](r)],[names[1],r=>100*r],[names[2],r=>100*r*r]],[.5,100*f(.5)]),note:"The selected marker is the probability that midpoint lies within half the radius. The distinct measures yield 1/3, 1/2 and 1/4. The geometry is the same; the random experiments are not."};
 }),
 "the-birthday-problem":i("Any pair versus a fixed label","Uniform independent draws from a label set. Adjust the number of people or items and the number of possible labels.",[step("n","Number of draws",2,100,23),step("d","Possible labels",30,730,365)],v=>{
  const q=collision(v.n,v.d),fixed=safeChance(1/v.d,v.n-1);
  return {metrics:[m("At least one matching pair",pct(q)),m("Match any other to first draw",pct(fixed)),m("Number of pairs",fmt(v.n*(v.n-1)/2))],plot:discrete("Draw count","Collision probability (%)",[1,100],[0,100],[["Any pair",seq(100,k=>[k+1,100*collision(k+1,v.d)])],["Match first draw",seq(100,k=>[k+1,100*safeChance(1/v.d,k)])]],[v.n,100*q]),note:"Independent uniform labels; actual birth dates need not be uniform. A match involving any pair is much more likely than a match to a predetermined first draw."};
 }),
 "the-bonferroni-correction":i("A family of independent null tests","Assume all hypotheses are null and tests independent for the exact illustrative probabilities. Bonferroni's union bound does not require independence.",[step("m","Tests in family",1,50,10),step("alpha","Family-wise error target",1,10,5,"%")],v=>{
  const a=v.alpha/100,threshold=a/v.m,raw=safeChance(a,v.m),adj=safeChance(threshold,v.m);
  return {metrics:[m("Per-test adjusted threshold",fmt(threshold,5)),m("Unadjusted family probability",pct(raw)),m("Adjusted family probability",pct(adj))],bars:[b("Unadjusted chance of any false rejection",100*raw,pct(raw),"warm"),b("Adjusted chance",100*adj,pct(adj)),b("Target upper bound",v.alpha,pct(a))],note:"The exact comparison assumes independent true-null tests with uniform p-values. The Bonferroni guarantee itself requires valid marginal tests, not independence; it may be conservative."};
 }),
 "the-boy-or-girl-paradox":i("The observation protocol changes the denominator","In the simplified model each ordered pair of binary labels is equally likely. Compare two different pieces of information.",[step("protocol","1 at least one B; 2 older child B",1,2,1)],v=>{
  const cases=v.protocol===1?3:2;
  return {metrics:[m("Eligible equally likely pairs",cases),m("Both B among eligible",1),m("Conditional probability",pct(1/cases))],bars:[b("Both B",1,"1 pair"),b("Other eligible ordered pairs",cases-1,fmt(cases-1)+" pairs","warm")],note:"Abstract independent equally probable labels, not a model of real sex or gender diversity. Conditioning on at least one B differs from observing a specified child B."};
 }),
 "the-coupon-collectors-problem":i("The last missing type takes longer","Assume n equally likely types drawn independently with replacement. Choose n and examine expected draws needed at each collection stage.",[step("n","Total types",2,30,10)],v=>{
  const n=v.n,expected=n*harmonic(n);
  return {metrics:[m("Expected total draws",fmt(expected)),m("Expected draws for last type",fmt(n)),m("Expected draws for first type","1")],plot:discrete("Types already collected","Expected draws until next new type",[0,n-1],[0,n+1],[["Waiting at stage",seq(n,k=>[k,n/(n-k)])]],[n-1,n]),note:"Exact expected waiting times, not deadlines. Draws are independent, with replacement and all types equally likely; unequal rarity changes the result."};
 }),
 "the-cramer-rao-bound":i("Information and precision in a regular model","Independent normally distributed observations have known noise standard deviation and unknown mean. Vary sample size and noise.",[step("n","Independent measurements",1,100,10),step("sigma","Known population noise SD",1,10,4," units")],v=>{
  const info=v.n/v.sigma**2,variance=1/info;
  return {metrics:[m("Fisher information",fmt(info,4)),m("Lower variance bound",fmt(variance,4)+" units²"),m("Lower standard deviation bound",fmt(Math.sqrt(variance),4)+" units")],plot:graph("Independent measurements","Variance lower bound (units²)",[1,100],[0,100],[["Cramér–Rao bound",n=>v.sigma**2/n]],[v.n,variance]),note:"For this regular normal location model the sample mean attains the bound. The general theorem requires regularity and unbiasedness; it need not apply to irregular support or biased estimators."};
 }),
 "the-german-tank-problem":i("Estimating a numbered archive's size","A fictional archive numbers items 1 through an unknown N. A uniform random sample without replacement has maximum serial number 100. Vary the number of distinct sample labels.",[step("k","Distinct sampled labels",1,50,5)],v=>{
  const estimate=100*(1+1/v.k)-1;
  return {metrics:[m("Observed maximum label","100"),m("Unbiased endpoint estimate",fmt(estimate)),m("Estimated gap above maximum",fmt(estimate-100))],plot:graph("Sample size","Estimated endpoint",[1,50],[100,200],[["Endpoint estimate",k=>100*(1+1/k)-1]],[v.k,estimate]),note:"This compares hypothetical samples with the same maximum, not successive observations from one archive. Unbiasedness holds across uniform samples of distinct consecutive labels; the estimate is not a certainty or interval."};
 }),
 "the-inspection-paradox":i("The typical interval versus the interval you encounter","There are equally many short five-minute intervals and longer intervals of your selected length. A random point in time selects an interval in proportion to its length.",[step("long","Longer interval length",5,40,15," min")],v=>{
  const avg=(5+v.long)/2,experienced=(25+v.long**2)/(5+v.long),p=v.long/(5+v.long);
  return {metrics:[m("Mean across intervals",fmt(avg)+" min"),m("Mean experienced interval",fmt(experienced)+" min"),m("Chance of encountering long interval",pct(p))],bars:[b("Uniformly sampled interval mean",avg,fmt(avg)+" min"),b("Time-weighted interval mean",experienced,fmt(experienced)+" min","warm")],note:"A random arrival is more likely to fall inside long intervals. This is the length of the encountered interval, not the time still remaining."};
 }),
 "the-law-of-total-probability":i("A weighted event probability","Two fictional suppliers have fixed event rates 2% and 5%. Adjust the share from supplier A.",[step("share","Supplier A share",0,100,70,"%")],v=>{
  const p=v.share/100,a=.02*p,z=.05*(1-p),total=a+z;
  return {metrics:[m("Overall event probability",pct(total)),m("Contribution from A",pct(a)),m("Contribution from B",pct(z))],plot:graph("Share from supplier A (%)","Overall event probability (%)",[0,100],[0,6],[["Weighted probability",x=>2*x/100+5*(1-x/100)]],[v.share,100*total]),note:"Groups are exhaustive and mutually exclusive, with fixed hypothetical conditional rates. Their contributions—not unweighted rates—sum to the marginal probability."};
 }),
 "the-law-of-truly-large-numbers":i("A rare event across many chances","Select the number of independent opportunities and the event rate per 100,000 opportunities.",[step("n","Number of opportunities",1000,200000,100000,"",1000),step("p","Expected events per 100,000 chances",1,10,1)],v=>{
  const p=v.p/100000,f=n=>safeChance(p,n);
  return {metrics:[m("Single-opportunity probability",pct(p,4)),m("Chance of at least one",pct(f(v.n))),m("Expected occurrences",fmt(p*v.n))],plot:graph("Opportunities (thousands)","At least one occurrence (%)",[0,200],[0,100],[["At least one",x=>100*f(x*1000)]],[v.n/1000,100*f(v.n)]),note:"The opportunities and event are specified in advance; exploratory searches may have more complicated dependence and many possible patterns."};
 }),
 "the-monty-hall-problem":i("What does the informed host reveal?","Choose the number of doors. A prize is placed uniformly; the informed host always reveals all but one unchosen losing door and always offers the switch.",[step("doors","Number of doors",3,20,3)],v=>{
  const stay=1/v.doors,change=1-stay;
  return {metrics:[m("Stay probability",pct(stay)),m("Switch probability",pct(change)),m("Losing doors revealed",v.doors-2)],bars:[b("Stay",100*stay,pct(stay),"warm"),b("Switch",100*change,pct(change))],note:"The switch succeeds exactly when the original choice was wrong under these rules. Different host protocols can change the result; only the stipulated puzzle is modeled."};
 }),
 "the-neyman-pearson-lemma":i("Error and power in a simple binomial test","For ten independent flips, compare a fair coin (p=0.5) with a specified coin (p=0.8). Reject the fair-coin model at or above the chosen heads threshold.",[step("threshold","Minimum heads for rejection",1,10,8)],v=>{
  const a=binomial(10,.5),z=binomial(10,.8),tail=(p,k)=>sum(p.slice(k)),size=tail(a,v.threshold),power=tail(z,v.threshold);
  return {metrics:[m("Type I error probability",pct(size)),m("Power against p=0.8",pct(power)),m("Type II error probability",pct(1-power))],plot:discrete("Minimum heads for rejection","Probability (%)",[1,10],[0,100],[["Type I error",seq(10,k=>[k+1,100*tail(a,k+1)])],["Power",seq(10,k=>[k+1,100*tail(z,k+1)])]],[v.threshold,100*power]),note:"Exact tail calculations for simple binomial hypotheses. At a desired size, a randomized boundary may be needed. The likelihood ratio is increasing in heads here, so an upper-tail rejection rule is appropriate; no general composite-hypothesis conclusion follows."};
 }),
 "the-pigeonhole-principle":i("A guaranteed minimum occupancy","Allocate a chosen number of objects across categories. The theorem constrains the most crowded category no matter how allocations are made.",[step("n","Objects",1,100,53),step("m","Categories",1,20,8)],v=>{
  const guaranteed=Math.ceil(v.n/v.m),small=Math.floor(v.n/v.m),remainder=v.n%v.m;
  return {metrics:[m("Guaranteed maximum occupancy ≥",guaranteed),m("Average occupancy",fmt(v.n/v.m)),m("Collision guaranteed?",v.n>v.m?"Yes":"No")],bars:seq(v.m,j=>b("Category "+(j+1)+" (balanced)",small+(j<remainder?1:0),fmt(small+(j<remainder?1:0)),j<remainder?"warm":"green")),note:"The bars show one most-balanced allocation, demonstrating the bound can be attained. Other allocations can have larger maximum occupancy; no random model is involved."};
 }),
 "the-poisson-distribution":i("The distribution of a count","Change the expected number of events per interval. Inspect exact Poisson masses for counts zero through 30.",[step("lambda","Expected count per interval",0,12,3,"",.5)],v=>{
  const l=v.lambda,pmf=[Math.exp(-l)];for(let k=1;k<=30;k++)pmf.push(pmf[k-1]*l/k);
  return {metrics:[m("Mean and variance",fmt(l)),m("Chance of no events",pct(pmf[0])),m("Most likely count",Number.isInteger(l)&&l>0?(l-1)+" or "+l:Math.floor(l))],plot:discrete("Count k","Probability (%)",[0,30],[0,100],[["Poisson mass",pmf.map((p,k)=>[k,100*p])]]),note:"The plot truncates after count 30; the full distribution extends indefinitely for λ>0. λ=0 is degenerate at zero. Independent homogeneous Poisson-process assumptions are idealized."};
 }),
 "the-rank-size-rule":i("How steep is a rank-size curve?","A fictional top city has one million inhabitants. Change the rank exponent and select a rank to inspect.",[step("q","Rank exponent",.5,2,1,"",.1),step("rank","City rank",1,20,4)],v=>{
  const f=r=>1/r**v.q;
  return {metrics:[m("Modeled population",fmt(1e6*f(v.rank),0)),m("Selected rank",v.rank),m("Share of largest city",pct(f(v.rank)))],plot:discrete("Rank","Population (millions)",[1,20],[0,1],[["Rank-size model",seq(20,j=>[j+1,f(j+1)])]],[v.rank,f(v.rank)]),note:"The largest size and exponent are invented; this plot does not model any actual city system. Geographic boundaries and the fitted rank range matter."};
 }),
 "the-secretary-problem":i("Choosing the unique highest-ranked print","In a toy optimal-stopping problem, 20 distinct prints appear in uniformly random order. Reject the first r and then select the first new record.",[step("r","Initial observations to skip",0,19,7)],v=>{
  const n=20,prob=r=>r===0?1/n:r/n*sum(seq(n-r,j=>1/(r+j))),choices=seq(n,r=>prob(r)),best=choices.indexOf(Math.max(...choices));
  return {metrics:[m("Selected cutoff success chance",pct(prob(v.r))),m("Optimal cutoff for 20 items",best),m("Optimal success probability",pct(prob(best)))],plot:discrete("Initial observations skipped","Success probability (%)",[0,19],[0,50],[["Select unique best",choices.map((p,r)=>[r,100*p])]] ,[v.r,100*prob(v.r)]),note:"Exact success probabilities for a known random permutation and irreversible selection by relative rank. The objective is only selecting the unique best print. Real decisions have different objectives and constraints."};
 }),
 "the-st-petersburg-paradox":i("A mean dominated by rare extreme rewards","In a hypothetical point-lottery thought experiment, first head at k pays 2^k points. Stop after K fair independent flips and pay zero if all are tails.",[step("cap","Maximum flips K",1,20,10)],v=>{
  return {metrics:[m("Expected reward",fmt(v.cap)+" points"),m("Maximum theoretical reward",fmt(2**v.cap)+" points"),m("Chance of maximum reward",pct(2**-v.cap,6))],plot:graph("Maximum flips K","Expected reward (points)",[1,20],[0,20],[["Truncated expectation",k=>k]],[v.cap,v.cap]),note:"Every potential first-head time contributes exactly one point to expectation. With no cap the expectation diverges. This is an abstract probability example, not a real wager or advice about betting."};
 }),
 "the-two-envelope-problem":i("Conditional on the amount revealed","A generator picks the point pair (10,20) or (20,40) equally often; an envelope is assigned at random. Inspect the possible observed values.",[step("which","Observed value: 1 = 10, 2 = 20, 3 = 40",1,3,2)],v=>{
  const x=[10,20,40][v.which-1],other=[20,25,20][v.which-1],prob=[1,.5,0][v.which-1];
  return {metrics:[m("Observed points",x),m("Expected other points",other),m("Chance observed is lower",pct(prob))],bars:[b("Observed envelope",x,fmt(x)+" points"),b("Conditional expected other",other,fmt(other)+" points","warm")],note:"Before observation the two envelopes have identical distributions and expected value 22.5. After observation, conditional probabilities depend on the pair generator. These are abstract points, not a financial decision."};
 }),
 "the-weibull-distribution":i("Shape changes the hazard over time","Compare the survival curve of a two-parameter Weibull model with scale 10 and an exponential reference at the same scale.",[step("shape","Shape β",.5,3,1.5,"",.1),step("time","Time",1,30,10," units")],v=>{
  const S=t=>Math.exp(-((t/10)**v.shape)),h=v.shape/10*(v.time/10)**(v.shape-1),trend=v.shape===1?"Constant":v.shape<1?"Decreasing":"Increasing";
  return {metrics:[m("Survival at selected time",pct(S(v.time))),m("Instantaneous hazard",fmt(h,4)+" / unit"),m("Hazard trend",trend)],plot:graph("Time","Survival probability (%)",[0,30],[0,100],[["Weibull",t=>100*S(t)],["Exponential reference",t=>100*Math.exp(-t/10)]],[v.time,100*S(v.time)]),note:"Survival, not hazard, is plotted. Hazard is conditional instantaneous rate, not a probability. Shape and scale are invented; fitting actual lifetimes requires appropriate censored-data methods."};
 }),
 "will-rogers-phenomenon":i("Both averages can rise while the overall mean stays fixed","A contains 1 and 3. B contains a movable value x and 8. Transfer x from B into A; adjust x from 3 to 7.",[step("x","Reclassified value x",3,7,4)],v=>{
  const beforeB=(v.x+8)/2,afterA=(4+v.x)/3,overall=(12+v.x)/4;
  return {metrics:[m("A mean before → after","2 → "+fmt(afterA)),m("B mean before → after",fmt(beforeB)+" → 8"),m("Overall mean unchanged",fmt(overall))],bars:[b("A before",2,"2","warm"),b("A after",afterA,fmt(afterA)),b("B before",beforeB,fmt(beforeB),"warm"),b("B after",8,"8")],note:"The total and number of observations are unchanged by reclassification for each setting. All selected values lie between the initial group means, so both means increase after the move."};
 }),
 "zipfs-law":i("A normalized rank-frequency distribution","A toy vocabulary contains 50 types with frequency weights proportional to rank raised to −s. Change s and inspect the normalized share.",[step("s","Rank exponent s",.5,2,1,"",.1),step("rank","Token rank",1,50,10)],v=>{
  const norm=sum(seq(50,j=>(j+1)**-v.s)),p=r=>r**-v.s/norm;
  return {metrics:[m("Selected token share",pct(p(v.rank),3)),m("Highest-ranked token share",pct(p(1))),m("Top ten share",pct(sum(seq(10,j=>p(j+1)))))],plot:discrete("Token rank","Normalized frequency (%)",[1,50],[0,70],[["Finite Zipf distribution",seq(50,j=>[j+1,100*p(j+1)])]],[v.rank,100*p(v.rank)]),note:"Finite 50-type vocabulary; probabilities sum to one. Real text does not necessarily follow this distribution. A pure inverse-rank law on infinitely many ranks cannot be normalized."};
 })
});
const conceptual={
 "kolmogorovs-zero-one-law":c("Finite prefixes cannot decide a tail event","Imagine an infinite independent sequence and a property that is unchanged by editing any finite initial segment.",[["Finite prefix","Any finite collection of outcomes can be changed without affecting the event. The first outcome itself is not a tail property."],["Tail event","A property such as infinitely many heads depends on the indefinitely remaining sequence, not a particular finite prefix."],["Zero or one","Independence gives independence from every finite prefix, hence from the full sequence and from itself. The probability equals its square."]],"The conclusion restricts the probability to zero or one; it does not identify which value applies without further reasoning."),
 "parrondos-paradox":c("Mixing dynamics changes state occupancy","A state-dependent Markov model, illustrated without real wagering.",[["Rule A","Transition rule A gives a long-run distribution of states and corresponding average drift."],["Rule B","Another transition rule induces a different stationary distribution and drift."],["Combined dynamics","The mixed transition process has its own stationary distribution. Recompute the weighted average of increments rather than averaging the two standalone drifts."]],"The paradox is not a general claim about combining losses. Fixed independent increments of negative mean cannot turn positive by merely mixing them."),
 "segals-law":c("Disagreement reveals measurement uncertainty","Two clocks or sensors can disagree even when each looks precise.",[["One reading","An isolated measurement can seem authoritative, but its offset and noise are unknown."],["Conflicting readings","Independent readings reveal inconsistency, not automatically which device is correct."],["Reference and uncertainty","Calibration and a justified error model can resolve disagreement or combine measurements with appropriate uncertainty."]],"Agreement does not prove accuracy if instruments share the same systematic bias. Redundancy can improve reliability when the errors and reference are understood."),
 "the-borel-cantelli-lemma":c("An infinite sequence of events","Sum the event probabilities before concluding whether infinitely many occurrences are possible almost surely.",[["Finite sum","For a sequence like 1/n², the tail sum vanishes. The chance of any occurrence beyond a sufficiently late index tends to zero."],["Divergent sum + independence","For independent events with probabilities 1/(n+1), the sum diverges and the probability of infinitely many occurrences is one."],["Divergent sum without independence","If all events are the same event of probability one half, their probability sum diverges, yet infinitely many occur only with probability one half."]],"The first lemma requires no independence; the second illustrated direction does. Neither determines a specific finite waiting time."),
 "the-texas-sharpshooter-fallacy":c("Exploration is not confirmation","Imagine a dashboard with many metrics, subgroups and time windows.",[["Search","Inspect numerous metrics and possible windows. Even random noise offers apparently interesting patterns."],["Select","A particularly striking window is chosen after seeing all the results."],["Confirm separately","Describe the search honestly and assess the selected pattern using independent observations or a method that accounts for selection."]],"Exploration can be valuable. The mistake is treating a selected pattern as if it were the sole prespecified hypothesis."),
 "twymans-law":c("Surprise is a reason to check","A large dashboard change can have many competing explanations.",[["Unusual result","The metric moves sharply relative to its usual variability."],["Check the measurement","Review data lineage, missing records, denominator changes, instrumentation and uncertainty."],["Independent evidence","Confirm or refute the change with an independent measurement or a prespecified comparison. Keep a real discovery if the evidence supports it."]],"The aphorism does not establish that surprising results are usually false in every setting. Validation is the point, not automatic dismissal.")
};
export const STATISTICS_VISUALS=Object.fromEntries(Object.entries({...interactive,...conceptual}).map(([slug,model])=>["statistics-"+slug,model]));
