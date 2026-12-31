'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),{makeBrowser}=require('./dom_harness.cjs'),{expense2026}=require('./fixtures_fase25e.cjs');
const html=fs.readFileSync('index.html','utf8');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function file(name,content='synthetic test bytes'){const b=Buffer.from(content);return {name,size:b.length,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};}
async function until(fn){for(let i=0;i<200;i++){if(fn())return;await sleep(5);}throw Error('No completó la operación de prueba');}
(async()=>{
 let channel,posts=[];class MockChannel{constructor(name){assert.equal(name,'siaf_history_change_v1');channel=this;}postMessage(msg){posts.push(msg);}}
 const b=makeBrowser(html,{broadcastChannel:MockChannel,workbook:()=>({SheetNames:['Detalle'],Sheets:{Detalle:{data:expense2026,'!ref':'A1:AC'+expense2026.length}}})});
 await b.boot();const {w,get,doc}=b,R=w.SIAF_RUNTIME,A=w.SIAF_ANALYTICS;
 const inp=get('siaf-file-input');inp.files=[file('Gasto_ficticio_R33.xlsx')];await inp.fire('change');await until(()=>doc.getElementById('upload-month')&&!get('btn-confirm-upload').disabled);get('upload-month').value='12';await get('btn-confirm-upload').click();assert.equal(w.state.rawRows.length,3);
 const original=JSON.stringify(w.state.rawRows),raw=w.state.rawRows;
 // 10,000 rows including absence, zero, and inconsistencies. A single call per row per filter, no stale cache.
 const rows=Array.from({length:10000},(_,i)=>({...raw[i%raw.length],id:'test'+i,devengado:i%4===0?0:raw[i%raw.length].devengado,devengadoDisponible:i%7!==0,compromisoAnual:i%5===0?0:raw[i%raw.length].compromisoAnual}));
 const expectedFlags=rows.map(r=>A.getAuditFlags(r));
 for(const [filter,key] of Object.entries({ALL:null,ZERO_DEV:'zeroDev',CUELLO_LOG:'cuelloLog',CUELLO_CONT:'cuelloCont',CUELLO_CONF:'cuelloConf',DEUDA_FLOT:'deudaFlot',INCONS:'incons'})){
  let calls=0;const result=R.audit(rows,filter,r=>{calls++;return A.getAuditFlags(r);});assert.equal(calls,rows.length);
  for(const k of Object.keys(result.counts))assert.equal(result.counts[k],expectedFlags.filter(f=>f[k]).length);
  assert.equal(result.rows.length,key?expectedFlags.filter(f=>f[key]).length:rows.length);
  if(key)assert.deepEqual(Array.from(result.rows,r=>r.id),rows.filter((r,i)=>expectedFlags[i][key]).map(r=>r.id));
 }
 console.log('OK — Auditoría de 10 000 registros, siete filtros, mismos conteos y orden, una evaluación por fila.');
 // Save once despite duplicate clicks; completed notification only after transaction.
 await doc.querySelector('[data-tab-btn="tab-upload"]').click();
 const save=w.SIAF_STORAGE.saveSnapshot;let release;const gate=new Promise(r=>release=r);w.SIAF_STORAGE.saveSnapshot=async snap=>{await gate;return save(snap);};
 const pending=get('btn-save-snapshot').click();await until(()=>w.state.backupBusy);
 assert(w.state.backupBusy);assert(get('btn-save-snapshot').disabled);
 await get('btn-save-snapshot').click();release();await pending;w.SIAF_STORAGE.saveSnapshot=save;
 assert.equal(b.indexedDB.data.size,1);assert.equal(w.state.backupBusy,false);assert.deepEqual(posts,['history-changed']);
 assert.equal(JSON.stringify(w.state.rawRows),original);
 // External history notification blocks using stale cached cuts; refresh only reloads history.
 channel.onmessage({data:'history-changed'});assert(R.historyStale());assert.equal(w.state.scopeHistoryAvailable,false);assert.match(get('runtime-external-warning').textContent,/historial/);
 const load=doc.querySelector('[data-load-snap]');assert(load);await load.click();assert.match(b.alerts.at(-1),/Actualice el historial/);await get('runtime-refresh-history').click();assert(!R.historyStale());assert(w.state.scopeHistoryAvailable);assert.equal(JSON.stringify(w.state.rawRows),original);
 // UI preferences do not raise warnings. Relevant storage change does.
 const seq=R.sequence();b.windowEvent('storage',{key:'siaf_session_prefs_v46',oldValue:'a',newValue:'b',storageArea:b.storage});assert.equal(R.sequence(),seq);
 b.windowEvent('storage',{key:'siaf_security_cfg_v1',oldValue:'a',newValue:'b',storageArea:b.storage});assert.equal(R.sequence(),seq+1);assert.match(get('runtime-external-warning').textContent,/configuraciones locales/);
 await get('btn-runtime-check').click();assert.match(get('runtime-operational').textContent,/Historial: 1 \/ 250/);assert.match(get('runtime-operational').textContent,/Archivado manual/);
 await get('runtime-export').click();const dl=doc.downloads.at(-1);assert.equal(dl.name,'SIAF_Diagnostico_R33.json');const d=JSON.parse(await dl.blob.text());
 assert.equal(d.activeRows,3);assert.equal(d.historyCount,1);assert(d.metrics.archive);assert(d.metrics.import);assert(d.metrics.refresh);
 for(const forbidden of ['pliego','sourceRef','Gasto_ficticio','devengado','ENTIDAD FICTICIA','simulatorNotes','rawRows'])assert(!JSON.stringify(d).includes(forbidden));
 assert.equal(JSON.stringify(w.state.rawRows),original);
 // Stale verification cannot restore; a new verification is required.
 await get('btn-backup-export').click();get('backup-history').checked=true;await get('backup-plain').click();const backup=await doc.downloads.at(-1).blob.text();await get('backup-close').click();
 const bin=get('input-backup-import');bin.files=[file('Copia_ficticia.json',backup)];await bin.fire('change');await until(()=>/reconocido/.test(get('backup-status').textContent));await get('backup-verify').click();
 assert(!get('backup-apply').disabled);channel.onmessage({data:'history-changed'});await get('backup-apply').click();assert(get('backup-apply').disabled);assert.match(get('backup-status').textContent,/Verifique otra vez/);
 assert.equal(JSON.stringify(w.state.rawRows),original);assert.equal(b.indexedDB.data.size,1);
 // Rollback must not overwrite a later external value in case of history insert failure.
 const p=(await w.SIAF_BACKUP.decodeEnvelope(JSON.parse(backup))).payload,values=w.SIAF_BACKUP.restoreValues(p),key=Object.keys(values).find(k=>k.startsWith('siaf_cost_centers_v41'))||Object.keys(values)[0];assert(key);
 const before='valor externo de prueba';const cloned={...p,snapshots:p.snapshots.map(s=>({...s,id:'otro_id'}))};
 await assert.rejects(w.SIAF_BACKUP.apply(cloned,b.storage,{listSnapshots:async()=>[],addSnapshotsAtomic:async()=>{b.storage.setItem(key,before);throw Error('cuota ficticia');}}),/no se revirtió toda/);
 assert.equal(b.storage.getItem(key),before);
 assert.deepEqual(b.errors,[],b.errors.join('\n'));
 console.log('OK — Doble clic, avisos entre pestañas, historial obsoleto, revalidación de respaldo, rollback sin pisar cambios externos y diagnóstico sin partidas.');
})().catch(e=>{console.error(e);process.exitCode=1;});
