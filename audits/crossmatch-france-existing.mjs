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
    const classified=candidates.map(c=>{
      const byId=existing.filter(e=>String(e.id||'').toUpperCase().includes(c.uai));
      const byName=existing.filter(e=>norm(e.city)===norm(c.city)&&norm(e.name)===norm(c.name));
      const byWebsite=existing.filter(e=>norm(e.city)===norm(c.city)&&site(e.web)&&site(e.web)===site(c.website));
      const matches=[...new Map([...byId,...byName,...byWebsite].map(x=>[x.id,x])).values()];
      return {uai:c.uai,name:c.name,city:c.city,address:c.address,website:c.website,
        evidence_source:c.source,existing_ids:matches.map(m=>m.id),
        comparison_status:matches.length?'possible_existing_match':'no_exact_match_found',
        review_note:matches.length?'Manual comparison required':'Exact keys did not match; fuzzy/location verification still required'};
    });
    return {map_records:data.length,france_map_records:existing.length,
      compared:classified.length,possible_existing:classified.filter(x=>x.existing_ids.length).length,
      no_exact_match:classified.filter(x=>!x.existing_ids.length).length,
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
