import assert from 'node:assert/strict';

// Called by capture-effective-inventory.mjs after capturing the map snapshot.
// Reuses its browser, local server and page-error/request-failure listeners.
export async function checkInstitutionAliases({page,baseURL,merges}){
 assert.ok(Array.isArray(merges)&&merges.length>0,'Missing independently loaded institution consolidations');
 const originalURL=page.url();
 const originalSaved=await page.evaluate(()=>localStorage.getItem('atlasSaved'));
 const checks=[];
 try{
  const validation=await page.evaluate(merges=>{
   const before=JSON.stringify(data),activeAliases=JSON.stringify([...institutionAliases]);
   const fixture=merges.flatMap(({fromId,toId})=>[{id:fromId,name:'old'}, {...data.find(x=>x.id===toId)}]);
   const fixtureBefore=JSON.stringify(fixture);
   const invalidCases={
    missingSource:[{fromId:'MISSING-ALIAS-SOURCE',toId:merges[0].toId}],
    missingTarget:[{fromId:merges[0].fromId,toId:'MISSING-ALIAS-TARGET'}],
    repeatedSource:[merges[0],merges[0]],
    repeatedTarget:[merges[0],{fromId:merges[1].fromId,toId:merges[0].toId}],
    selfReference:[{fromId:merges[0].fromId,toId:merges[0].fromId}],
    chain:[merges[0],{fromId:merges[0].toId,toId:merges[1].toId}]
   };
   const rejected=Object.fromEntries(Object.entries(invalidCases).map(([name,value])=>{
    try{consolidateReviewedInstitutions(fixture,value);return [name,false]}catch{return [name,true]}
   }));
   const duplicatedRecords=[...fixture,{...fixture[0]}];
   try{consolidateReviewedInstitutions(duplicatedRecords,merges);rejected.duplicateRecordId=false}catch{rejected.duplicateRecordId=true}
   const consolidated=consolidateReviewedInstitutions(fixture,merges);
   return {
    rejected,
    atomic:JSON.stringify(fixture)===fixtureBefore&&JSON.stringify(data)===before&&JSON.stringify([...institutionAliases])===activeAliases,
    canonicalObjectsPreserved:consolidated.records.length===merges.length&&consolidated.records.every(x=>fixture.find(y=>y.id===x.id)===x),
    unrelatedId:data.find(x=>!merges.some(m=>m.fromId===x.id||m.toId===x.id))?.id,
    rows:merges.map(m=>({fromId:m.fromId,toId:m.toId,sourceCount:data.filter(x=>x.id===m.fromId).length,targetCount:data.filter(x=>x.id===m.toId).length,resolved:canonicalInstitutionId(m.fromId)}))
   };
  },merges);
  assert.ok(Object.values(validation.rejected).every(Boolean),'An invalid consolidation was accepted');
  assert.ok(validation.atomic&&validation.canonicalObjectsPreserved,'Consolidation mutated its inputs or application state');
  assert.ok(validation.unrelatedId,'Need an unrelated institution for the favorites regression');
  for(const row of validation.rows){
   assert.equal(row.sourceCount,0,'Retired ID is still a map record: '+row.fromId);
   assert.equal(row.targetCount,1,'Canonical record missing or repeated: '+row.toId);
   assert.equal(row.resolved,row.toId,'Retired ID does not resolve: '+row.fromId);
  }
  for(const merge of merges){
   const url=new URL(baseURL);url.searchParams.set('institution',merge.fromId);
   await page.waitForLoadState('load',{timeout:90000});
   await page.goto(url.href,{waitUntil:'load',timeout:90000});
   await page.waitForFunction(toId=>document.querySelector('#detail [data-save-id]')?.getAttribute('data-save-id')===toId,merge.toId,{timeout:90000});
   const linked=await page.evaluate(toId=>({name:data.find(x=>x.id===toId)?.name,heading:document.querySelector('#detail h2')?.textContent,panelVisible:document.getElementById('panel').style.display!=='none'}),merge.toId);
   assert.ok(linked.panelVisible&&linked.name===linked.heading,'Legacy URL did not open the canonical institution: '+merge.fromId);

   const savedInput=[merge.fromId,merge.toId,validation.unrelatedId];
   const seeded=JSON.stringify(savedInput);
   await page.evaluate(value=>localStorage.setItem('atlasSaved',value),seeded);
   await page.locator('#myAtlasBtn').click();
   const favorites=await page.evaluate(({fromId,toId})=>({
    ids:savedIds(),rows:myAtlasRows().map(x=>x.id),stored:localStorage.getItem('atlasSaved'),
    recognized:isSaved(fromId)&&isSaved(toId),
    buttons:[...document.querySelectorAll('#myAtlasList [data-ma-open]')].map(x=>x.dataset.maOpen),
    resultCount:document.getElementById('myAtlasResultCount').textContent
   }),merge);
   const expected=[merge.toId,validation.unrelatedId].sort();
   assert.deepEqual([...favorites.ids].sort(),expected,'Alias and canonical favorites were not deduplicated');
   assert.deepEqual([...favorites.rows].sort(),expected,'Favorite rows are missing or duplicated');
   assert.deepEqual([...favorites.buttons].sort(),expected,'Favorite UI is missing or duplicated');
   assert.equal(favorites.stored,seeded,'Reading favorites changed stored data');
   assert.ok(favorites.recognized,'The old ID lost its saved state');
   assert.deepEqual(favorites.resultCount.match(/\d+/g),['2','2'],'Favorite result count is not deduplicated');

   await page.locator('#myAtlasList [data-ma-remove="'+merge.toId+'"]').click();
   const removed=await page.evaluate(()=>({ids:savedIds(),stored:JSON.parse(localStorage.getItem('atlasSaved')),rows:myAtlasRows().map(x=>x.id)}));
   assert.deepEqual(removed.ids,[validation.unrelatedId],'Removing the canonical favorite left an alias behind');
   assert.deepEqual(removed.stored,[validation.unrelatedId],'Removing the canonical favorite changed an unrelated ID');
   assert.deepEqual(removed.rows,[validation.unrelatedId]);

   await page.evaluate(fromId=>toggleSaved(fromId),merge.fromId);
   const readded=await page.evaluate(()=>({ids:savedIds(),stored:JSON.parse(localStorage.getItem('atlasSaved')),rows:myAtlasRows().map(x=>x.id)}));
   assert.deepEqual([...readded.ids].sort(),expected,'Re-adding by the old ID did not resolve');
   assert.deepEqual([...readded.stored].sort(),expected,'Re-adding stored a retired ID');
   assert.deepEqual([...readded.rows].sort(),expected);

   const downloadPromise=page.waitForEvent('download');
   await page.locator('#myAtlasCsv').click();
   const download=await downloadPromise;
   const stream=await download.createReadStream();
   assert.ok(stream,'Favorites CSV was not readable');
   let csv='';for await(const chunk of stream)csv+=chunk.toString();
   const exportedIds=csv.split(/\r?\n/).slice(1).map(line=>line.match(/^"([^"]*)",/)?.[1]).filter(Boolean);
   assert.deepEqual(exportedIds.sort(),expected,'CSV contains an alias, duplicate, or missing favorite');
   checks.push({fromId:merge.fromId,toId:merge.toId,legacyLink:true,favoritesDeduplicated:true,removeAndReAdd:true,csv:true});
  }
  const unknownPreserved=await page.evaluate(({fromId,toId,unrelatedId})=>{
   const unknown='ATLAS-UNKNOWN-SAVED-ID-FOR-REGRESSION';
   localStorage.setItem('atlasSaved',JSON.stringify([fromId,toId,unrelatedId,unknown]));
   toggleSaved(fromId);
   const afterRemove=JSON.parse(localStorage.getItem('atlasSaved'));
   toggleSaved(fromId);
   const afterAdd=JSON.parse(localStorage.getItem('atlasSaved'));
   return afterRemove.includes(unknown)&&afterRemove.includes(unrelatedId)&&afterAdd.includes(unknown)&&afterAdd.includes(unrelatedId)&&afterAdd.includes(toId)&&!afterAdd.includes(fromId);
  },{...merges[0],unrelatedId:validation.unrelatedId});
  assert.ok(unknownPreserved,'A saved ID outside the consolidation was discarded');
  return {checked:checks.length,checks,invalidCasesRejected:Object.keys(validation.rejected),atomic:true,unknownSavedIdsPreserved:true};
 }finally{
  await page.evaluate(({originalSaved,originalURL})=>{
   if(originalSaved===null)localStorage.removeItem('atlasSaved');else localStorage.setItem('atlasSaved',originalSaved);
   renderMyAtlas();document.getElementById('myAtlasPanel').classList.remove('open');
   history.replaceState(null,'',originalURL);
  },{originalSaved,originalURL});
 }
}
