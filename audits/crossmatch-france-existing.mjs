// Compare French candidates to the real, browser-loaded ATLAS map. Audit only.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'audits/france-spanish-uai-crossmatch.json');
const report = JSON.parse(await fs.readFile(source, 'utf8'));
if (!Array.isArray(report.candidates)) throw new Error('French candidate report missing');
const mime = { '.html':'text/html', '.js':'application/javascript', '.json':'application/json', '.css':'text/css', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg' };
const server = http.createServer(async (req,res) => {
  try {
    const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const target=path.resolve(root,'.'+name);
    if (!target.startsWith(root+path.sep) && target!==root) {res.writeHead(403);res.end();return}
    const file=target===root?path.join(root,'index.html'):target;
    const bytes=await fs.readFile(file);
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});
    res.end(bytes);
  } catch {res.writeHead(404);res.end('Not found')}
});
await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser = await chromium.launch({headless:true,channel:'chrome',args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:1280,height:800}});
  await page.route(/tile\.openstreetmap\.org/, route=>route.abort());
  await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForFunction(()=>typeof data!=='undefined' && data.length>1000,null,{timeout:90000});
  const comparison=await page.evaluate(candidates=>{
    const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
    const site=v=>{try {const u=new URL(String(v||''));return u.hostname.replace(/^www\./,'').toLowerCase()+u.pathname.replace(/\/$/,'').toLowerCase()}catch{return ''}};
    const existing=data.filter(x=>['france','francia'].includes(norm(x.country)));
    const hostname=v=>{try{return new URL(String(v||'')).hostname.replace(/^www\./,'').toLowerCase()}catch{return ''}};
    const distanceMeters=(a,b)=>{
      const lat1=Number(a.latitude??a.lat),lon1=Number(a.longitude??a.lng);
      const lat2=Number(b.latitude??b.lat),lon2=Number(b.longitude??b.lng);
      if(![lat1,lon1,lat2,lon2].every(Number.isFinite)||(!lat1&&!lon1)||(!lat2&&!lon2))return Infinity;
      const rad=Math.PI/180,deltaLat=(lat2-lat1)*rad,deltaLon=(lon2-lon1)*rad;
      const h=Math.sin(deltaLat/2)**2+Math.cos(lat1*rad)*Math.cos(lat2*rad)*Math.sin(deltaLon/2)**2;
      return 6371000*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));
    };
    const classified=candidates.map(c=>{
      const byId=existing.filter(e=>String(e.id||'').toUpperCase().includes(c.uai));
      const byName=existing.filter(e=>norm(e.city)===norm(c.city)&&norm(e.name)===norm(c.name));
      const byWebsite=existing.filter(e=>norm(e.city)===norm(c.city)&&site(e.web)&&site(e.web)===site(c.website));
      const matches=[...new Map([...byId,...byName,...byWebsite].map(x=>[x.id,x])).values()];
      // This is a conservative warning, not proof: coordinates may be centroids or imprecise.
      const nearby=existing.map(e=>({e,meters:distanceMeters(c,e)}))
        .filter(x=>x.meters<=250).sort((a,b)=>a.meters-b.meters).slice(0,8);
      const sharedDomain=existing.filter(e=>norm(e.city)===norm(c.city)
        &&hostname(e.web)&&hostname(e.web)===hostname(c.website)).slice(0,8);
      const sameSourceCampus=candidates.filter(other=>other.uai!==c.uai
        &&distanceMeters(c,other)<50).map(other=>other.uai);
      const possibleCampus=nearby.length>0||sharedDomain.length>0||sameSourceCampus.length>0;
      const status=matches.length?'possible_existing_match':
        possibleCampus?'possible_shared_campus_or_nearby':'no_match_after_spatial_screen';
      return {uai:c.uai,name:c.name,city:c.city,address:c.address,website:c.website,
        evidence_source:c.source,existing_ids:matches.map(m=>m.id),
        nearby_existing:nearby.map(x=>({id:x.e.id,name:x.e.name,city:x.e.city,distance_m:Math.round(x.meters)})),
        shared_domain_existing:sharedDomain.map(e=>({id:e.id,name:e.name})),
        same_source_campus_uai:sameSourceCampus,
        comparison_status:status,
        review_note:'All statuses require manual inspection; no automatic addition or deletion'};
    });
    return {map_records:data.length,france_map_records:existing.length,
      compared:classified.length,possible_existing:classified.filter(x=>x.existing_ids.length).length,
      possible_shared_campus:classified.filter(x=>x.comparison_status==='possible_shared_campus_or_nearby').length,
      no_match_after_spatial_screen:classified.filter(x=>x.comparison_status==='no_match_after_spatial_screen').length,
      candidates:classified};
  },report.candidates);
  comparison.source_school_year=report.school_year;
  comparison.original_official_rows=report.official_spanish_rows;
  comparison.original_unique_uai=report.unique_current_uai;
  comparison.pending_source_review=report.requires_review;
  comparison.published=0;
  await fs.writeFile(path.join(root,'audits/france-2026-vs-atlas.json'),JSON.stringify(comparison,null,2)+'\n');
  console.log('FRANCE VS ATLAS SUMMARY',JSON.stringify(Object.fromEntries(
    Object.entries(comparison).filter(([k])=>k!=='candidates'))));
} finally {
  if(browser) await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
