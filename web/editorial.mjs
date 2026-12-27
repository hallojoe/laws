const human=s=>String(s??"").replace(/[_-]/g," ").replace(/\b\w/g,c=>c.toUpperCase());
// Imported reliability labels describe the legacy dataset, not current
// evidence. Editorial review status is a separate axis from evidence status.
export const evidenceLabel=r=>"Evidence: "+human(r?.evidence?.status||"unreviewed");
export const editorialLabel=r=>"Editorial: "+human((typeof r?.editorial==="string"?r.editorial:r?.editorial?.status)||"imported");
