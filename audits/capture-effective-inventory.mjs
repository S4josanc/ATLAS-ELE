// Run from the repository root with: node audits/capture-effective-inventory.mjs
// Captures actual browser-visible map records, not the larger unlinked master DB.
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { chromium } from 'playwright';
import { checkInstitutionAliases } from './check-institution-aliases.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
// Read reviewed batches independently of index.html so a missing script tag fails the audit.
const reviewedContext={window:{}};
for(const filename of ['central-europe-spanish-20261205.js','central-europe-spanish-20261205-wave2.js']){
 runInNewContext(await readFile(path.join(root,'data',filename),'utf8'),reviewedContext);
}
const reviewedCentralEurope=reviewedContext.window.ATLAS_CENTRAL_EUROPE_SPANISH_20261205;
runInNewContext(await readFile(path.join(root,'data','cz-sk-spanish-20261205.js'),'utf8'),reviewedContext);
const czSk=reviewedContext.window.ATLAS_CZ_SK_SPANISH_20261205;
if(czSk?.additions?.length!==4||czSk?.enrichments?.length!==3)throw Error('CZ/SK reviewed batch has unexpected size');
const testedCzSk=[...czSk.additions,...czSk.enrichments.map(x=>({...x,id:x.targetId}))];
if(new Set(testedCzSk.map(x=>x.id)).size!==testedCzSk.length)throw Error('CZ/SK staged IDs are duplicated');

runInNewContext(await readFile(path.join(root,'data','poland-czech-spanish-20261205.js'),'utf8'),reviewedContext);
const polandCzech=reviewedContext.window.ATLAS_POLAND_CZECH_SPANISH_20261205;
if(!Array.isArray(polandCzech)||polandCzech.length!==8)throw Error('Poland/Czech reviewed batch must contain exactly 8 schools');
if(new Set(polandCzech.map(x=>String(x.id||'').toUpperCase())).size!==polandCzech.length)throw Error('Poland/Czech reviewed schools duplicate IDs');
runInNewContext(await readFile(path.join(root,'data','poland-schools-20261206.js'),'utf8'),reviewedContext);
const poland2026=reviewedContext.window.ATLAS_POLAND_SPANISH_20261206;
if(!Array.isArray(poland2026)||poland2026.length!==13)throw Error('Poland December 6 batch must contain exactly 13 schools');
if(new Set(poland2026.map(x=>String(x.id||'').toUpperCase())).size!==poland2026.length)throw Error('Poland December 6 batch duplicates IDs');
runInNewContext(await readFile(path.join(root,'data','reviewed-consolidations-20261206.js'),'utf8'),reviewedContext);
const consolidations=reviewedContext.window.ATLAS_REVIEWED_CONSOLIDATIONS_20261206;
if(!Array.isArray(consolidations)||consolidations.length!==3)throw Error('Expected three explicitly reviewed institution consolidations');
const reviewedIds=reviewedCentralEurope.map(x=>String(x.id||'').trim().toUpperCase());
if(reviewedIds.some(id=>!id)||new Set(reviewedIds).size!==reviewedIds.length)throw Error('Reviewed source batches contain a missing or duplicate school ID.');
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const server=http.createServer(async(req,res)=>{
 try{
  const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const target=path.resolve(root,'.'+name);
  if(!target.startsWith(root+path.sep)&&target!==root){res.writeHead(403);res.end();return}
  const file=target===root?path.join(root,'index.html'):target;
  const bytes=await readFile(file);
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});
  res.end(bytes);
 }catch(err){res.writeHead(404);res.end('Not found')}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
 browser=await chromium.launch({headless:true,channel:'chrome',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const jsErrors=[],failedRequests=[];
 page.on('pageerror',error=>jsErrors.push(String(error)));
 page.on('requestfailed',request=>{if(!request.url().includes('tile.openstreetmap.org'))failedRequests.push(request.url()+': '+request.failure()?.errorText)});
 await page.route(/tile\.openstreetmap\.org/,route=>route.abort());
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForFunction(()=>{
  const el=document.querySelector('[data-live-stat="institutions"] strong');
  return el&&/^\d/.test(el.textContent.trim());
 },null,{timeout:90000});
 const metrics=await page.evaluate(()=>{
  const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const records=data.map(x=>({id:x.id,name:x.name,city:x.city,country:x.country,address:x.address,web:x.web,precision:x.precision,lat:x.lat,lng:x.lng,type:x.type}));
  const groups=new Map();
  for(const x of records){
   const key=[norm(x.name),norm(x.city),norm(x.country)].join('|');
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(x.id);
  }
  const duplicatedNames=[...groups].filter(([_,ids])=>ids.length>1).map(([key,ids])=>({key,ids}));
  const ids=records.map(x=>x.id);
  const byPrecision={};
  for(const x of records)byPrecision[x.precision||'unknown']=(byPrecision[x.precision||'unknown']||0)+1;
  const verified=window.ATLAS_VERIFIED_SPAIN_20261027||[];
  const schoolName=v=>norm(v).replace(/^(colegio|centro educativo|escuela|ceip)\s+/,'');
  const domain=v=>{try{const u=new URL(v),h=u.hostname.toLowerCase().replace(/^www\./,'');if(['portal.edu.gva.es','agora.xtec.cat','xtec.cat','educa.madrid.org','centros.educa.jcyl.es','sites.google.com'].includes(h)){const p=u.pathname.replace(/\/+$/,'').toLowerCase();return p.length>1?h+p:''}return h}catch{return ''}};
  const checked=verified.map(a=>{
   const x=records.filter(y=>norm(y.city)===norm(a[3])&&norm(y.country)===norm(a[4])&&(
    schoolName(y.name)===schoolName(a[1])||(domain(y.web)&&domain(y.web)===domain(a[7]))||(y.address&&norm(y.address)===norm(a[9]))
   ));
   const siteMatched=x.filter(y=>norm(y.address)===norm(a[9])&&Math.abs(y.lat-a[5])<0.000001&&Math.abs(y.lng-a[6])<0.000001&&domain(y.web)===domain(a[7]));
   return {id:a[0],name:a[1],matched:x.length,correctCoordinatesAndAddress:siteMatched.length===1&&x.length===1,finalIds:siteMatched.map(y=>y.id)};
  });
  const mapMarkers=typeof markers==='undefined'?null:markers.length;
  const statText=document.querySelector('[data-live-stat="institutions"] strong')?.textContent||'';
  return {
   capturedAt:new Date().toISOString(),mapRecords:records.length,mapMarkers,
   // Whitelisted public map fields only; no email, phone or internal contact data.
   publicRecords:records,
   displayedCount:Number(statText.replace(/[^0-9]/g,'')),uniqueIDs:new Set(ids).size,
   uniqueNameCityCountryKeys:groups.size,potentialDuplicateNameGroups:duplicatedNames.length,
   duplicateNamesSample:duplicatedNames.slice(0,30),
   spanishSchools:records.filter(x=>x.country==='Spain'&&x.type==='school').length,
   countryCount:new Set(records.map(x=>x.country)).size,precision:byPrecision,
   recordsWithAddress:records.filter(x=>!!x.address).length,
   recordsWithWebsite:records.filter(x=>/^https?:\/\//i.test(String(x.web||''))).length,
   recordsWithAddressWebsiteAndCoordinates:records.filter(x=>!!x.address&&/^https?:\/\//i.test(String(x.web||''))&&Number.isFinite(Number(x.lat))&&Number.isFinite(Number(x.lng))&&Math.abs(Number(x.lat))>0.001&&Math.abs(Number(x.lng))>0.001).length,
   countryBreakdown:Object.entries(records.reduce((acc,x)=>{const key=x.country||'Unknown';acc[key]=(acc[key]||0)+1;return acc;},{})).sort((a,b)=>b[1]-a[1]).map(([country,count])=>({country,count})),
   packedMasterFragments:(window.ATLAS_PACKED_PARTS||[]).map(v=>typeof v==='string'?v.length:0),
   verifiedBatch:window.ATLAS_VERIFIED_SPAIN_STATS||null,
   verifiedCoordinatesAndAddresses:checked
  };
 });
 metrics.jsErrors=jsErrors;
 metrics.failedRequests=failedRequests;
 const reviewedFields=['name','type','city','country','lat','lng','web','address','precision'];
 metrics.reviewedCentralEurope=reviewedCentralEurope.map(school=>{
  const matches=metrics.publicRecords.filter(x=>x.id===school.id);
  return {id:school.id,matched:matches.length,correct:matches.length===1&&reviewedFields.every(key=>matches[0][key]===school[key])};
 });
 metrics.reviewedCzSk=testedCzSk.map(school=>{
  const matches=metrics.publicRecords.filter(x=>x.id===school.id);
  return {id:school.id,matched:matches.length,correct:matches.length===1&&['name','type','city','country','lat','lng','web','address','precision'].every(key=>matches[0][key]===school[key])};
 });
 metrics.reviewedPolandCzech=polandCzech.map(school=>{
  const matches=metrics.publicRecords.filter(x=>x.id===school.id);
  return {id:school.id,matched:matches.length,correct:matches.length===1&&['name','type','city','country','lat','lng','web','address','precision'].every(key=>matches[0][key]===school[key])};
 });
 metrics.reviewedPoland2026=await page.evaluate(expected=>expected.map(school=>{
  const matches=data.filter(x=>x.id===school.id);
  // Include program and provenance, which are not part of the public inventory snapshot.
  const mismatchedFields=Object.keys(school).filter(key=>matches.length!==1||matches[0][key]!==school[key]);
  return {id:school.id,matched:matches.length,correct:mismatchedFields.length===0,mismatchedFields};
 }),poland2026);
 metrics.reviewedConsolidations=await checkInstitutionAliases({page,baseURL:'http://127.0.0.1:'+server.address().port+'/',merges:consolidations});
 await mkdir(path.join(root,'audits'),{recursive:true});
 await writeFile(path.join(root,'audits','effective-inventory.json'),JSON.stringify(metrics,null,2)+'\n');
 console.log('EFFECTIVE INVENTORY',JSON.stringify({
  capturedAt:metrics.capturedAt,mapRecords:metrics.mapRecords,mapMarkers:metrics.mapMarkers,
  displayedCount:metrics.displayedCount,uniqueIDs:metrics.uniqueIDs,
  uniqueNameCityCountryKeys:metrics.uniqueNameCityCountryKeys,
  potentialDuplicateNameGroups:metrics.potentialDuplicateNameGroups,
  spanishSchools:metrics.spanishSchools,recordsWithAddress:metrics.recordsWithAddress,recordsWithWebsite:metrics.recordsWithWebsite,recordsWithAddressWebsiteAndCoordinates:metrics.recordsWithAddressWebsiteAndCoordinates,
   verifiedBatch:metrics.verifiedBatch,
   reviewedCentralEurope:{expected:reviewedCentralEurope.length,correct:metrics.reviewedCentralEurope.filter(x=>x.correct).length},
   reviewedCzSk:{expected:testedCzSk.length,correct:metrics.reviewedCzSk.filter(x=>x.correct).length},
   reviewedPolandCzech:{expected:polandCzech.length,correct:metrics.reviewedPolandCzech.filter(x=>x.correct).length},
   reviewedPoland2026:{expected:poland2026.length,correct:metrics.reviewedPoland2026.filter(x=>x.correct).length},
   reviewedConsolidations:metrics.reviewedConsolidations,
  packedMasterFragments:metrics.packedMasterFragments,
  jsErrors:jsErrors.slice(0,6),failedRequests:failedRequests.slice(0,6)
 }));
 if(metrics.mapRecords!==metrics.mapMarkers||metrics.mapRecords!==metrics.displayedCount)throw Error('Map marker count does not match the rendered count.');
 if(metrics.mapRecords!==metrics.uniqueIDs)throw Error('Effective map contains duplicate institution IDs.');
 if(jsErrors.length)throw Error('JavaScript errors occurred while auditing map and institution aliases.');
 if(!reviewedCentralEurope.length||metrics.reviewedCentralEurope.some(x=>!x.correct))throw Error('A reviewed Central European school is missing, duplicated or changed in the effective map.');
 if(metrics.reviewedCzSk.some(x=>!x.correct))throw Error('A Czech or Slovak reviewed school was missing, duplicated or not updated as proposed.');
 if(metrics.reviewedPolandCzech.some(x=>!x.correct))throw Error('A reviewed Poland/Czech school was missing, duplicated or changed in the effective map.');
 if(metrics.reviewedPoland2026.some(x=>!x.correct))throw Error('A reviewed December 6 Polish school or its Spanish evidence changed in the effective map.');
 const expectedVerified=metrics.verifiedCoordinatesAndAddresses.length;
 if(expectedVerified<12||metrics.verifiedBatch?.sourceRows!==expectedVerified||metrics.verifiedBatch.skipped!==0||metrics.verifiedBatch.added+metrics.verifiedBatch.enriched!==expectedVerified)throw Error('Verified school records were missing or ambiguous.');
 if(metrics.verifiedCoordinatesAndAddresses.some(x=>!x.correctCoordinatesAndAddress))throw Error('A verified school is missing or not at its government-supplied coordinates.');
}finally{
 if(browser)await browser.close();
 await new Promise(resolve=>server.close(resolve));
}
