// Audit proposed Czech/Slovak schools against the ACTUAL browser-loaded map inventory.
// Source: audits/effective-inventory.json, generated immediately beforehand.
// Nothing here changes the map or imports a school.
import fs from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const audit=JSON.parse(await fs.readFile(new URL('audits/effective-inventory.json',root)));
const input=JSON.parse(await fs.readFile(new URL('audits/cz-sk-candidates-20261205.json',root)));
const records=audit.publicRecords||[];
if(records.length!==audit.mapRecords||records.length<9000)throw Error('Missing complete live-map inventory');
if(!Array.isArray(input.candidates)||!input.candidates.length)throw Error('Missing candidate list');
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const cleanName=v=>norm(v).replace(/\b(prispevkova organizace|praha [0-9]+|prof|gymnazium|spojena skola|sv)\b/g,'').replace(/\s+/g,' ').trim();
const city=v=>{const s=norm(v);return s==='praha'||s==='praga'?'prague':s};
const country=v=>{const s=norm(v);return ['czechia','czech republic','chequia','republica checa'].includes(s)?'CZ':(['slovakia','slovak republic','eslovaquia'].includes(s)?'SK':s)};
const host=v=>{try{return new URL(String(v||'')).hostname.toLowerCase().replace(/^www\./,'')}catch{return ''}};
const km=(a,b)=>{if(![a.lat,a.lng,b.lat,b.lng].every(n=>Number.isFinite(Number(n))))return Infinity;
const rad=Math.PI/180,dl=(Number(a.lat)-Number(b.lat))*rad,do_=(Number(a.lng)-Number(b.lng))*rad;
const h=Math.sin(dl/2)**2+Math.cos(Number(a.lat)*rad)*Math.cos(Number(b.lat)*rad)*Math.sin(do_/2)**2;
return 12742*Math.atan2(Math.sqrt(h),Math.sqrt(1-h))};
const results=[];
for(const c of input.candidates){
 if(!c.id||!c.name||!c.sourceURL||!Number.isFinite(c.lat)||!Number.isFinite(c.lng)||Math.abs(c.lat)<1||Math.abs(c.lng)<1)throw Error('Invalid candidate '+c.id);
 const sameCountry=records.filter(r=>country(r.country)===country(c.country));
 const sameId=records.filter(r=>String(r.id||'').toUpperCase()===c.id.toUpperCase());
 const sameHost=sameCountry.filter(r=>host(r.web)&&host(r.web)===host(c.web));
 const sameName=sameCountry.filter(r=>cleanName(r.name)===cleanName(c.name));
 const sameAddress=sameCountry.filter(r=>city(r.city)===city(c.city)&&norm(String(r.address).split(',')[0])===norm(String(c.address).split(',')[0])&&r.address);
 const near=sameCountry.map(r=>({r,d:km(c,r)})).filter(x=>x.d<=0.3).sort((a,b)=>a.d-b.d).slice(0,8);
 const all=new Map([...sameId,...sameHost,...sameName,...sameAddress,...near.map(x=>x.r)].map(r=>[r.id,r]));
 const matchList=[...all.values()].map(r=>({id:r.id,name:r.name,city:r.city,web:r.web,address:r.address,distanceMeters:Math.round(km(c,r)*1000),sameId:!!sameId.find(x=>x.id===r.id),sameHost:!!sameHost.find(x=>x.id===r.id),sameName:!!sameName.find(x=>x.id===r.id),sameAddress:!!sameAddress.find(x=>x.id===r.id)}));
 const expected=c.action==='enrich_existing';
 const exactStaged=records.some(r=>r.id===c.id&&['name','type','city','country','lat','lng','web','address','precision'].every(k=>r[k]===c[k]));
 const status=expected?(all.has(c.targetId)?'enrichment_candidate':'target_missing'):(exactStaged?'staged_exact':(matchList.length?'review_existing_or_nearby':'no_known_overlap'));
 results.push({id:c.id,name:c.name,country:c.country,city:c.city,action:c.action,status,matchCount:matchList.length,matches:matchList});
 console.log('CANDIDATE',c.id,status,'matches='+matchList.length,matchList.map(m=>m.id+'('+m.distanceMeters+'m)').join(','));
}
const summary={baseRecords:records.length,candidates:results.length,uniqueProposalIDs:new Set(results.map(r=>r.id)).size,noKnownOverlap:results.filter(x=>x.status==='no_known_overlap').length,stagedExactly:results.filter(x=>x.status==='staged_exact').length,needsReview:results.filter(x=>x.status==='review_existing_or_nearby').length,enrichmentCandidates:results.filter(x=>x.status==='enrichment_candidate').length,missingTargets:results.filter(x=>x.status==='target_missing').length,published:0};
console.log('CZ SK SCREENING',JSON.stringify(summary));
await fs.writeFile(new URL('audits/cz-sk-candidate-screening.json',root),JSON.stringify({summary,results},null,2)+'\n');
if(summary.missingTargets||summary.uniqueProposalIDs!==results.length)process.exitCode=1;
