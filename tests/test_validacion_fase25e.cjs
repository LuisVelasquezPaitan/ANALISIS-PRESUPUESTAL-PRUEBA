'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),{makeBrowser}=require('./dom_harness.cjs');
const {expense2026,expense2027,other2027,incomeRow}=require('./fixtures_fase25e.cjs');
const html=fs.readFileSync('index.html','utf8');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,msg){for(let i=0;i<200;i++){if(fn())return;await sleep(5);}throw Error(msg);}
function file(name,content='synthetic test bytes'){const b=Buffer.from(content);return {name,size:b.length,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};}
async function make(){let table=expense2026;const br=makeBrowser(html,{workbook:()=>({SheetNames:['Detalle'],Sheets:{Detalle:{data:table,'!ref':'A1:AC'+table.length}}})});await br.boot();br.setTable=t=>table=t;return br;}
async function tab(br,id){await br.doc.querySelector('[data-tab-btn="'+id+'"]').click();assert.equal(br.w.state.activeTab,id);}
async function load(br,table,year,month='12'){br.setTable(table);const el=br.get('siaf-file-input');el.files=[file('Gasto_ficticio_'+year+'.xlsx')];await el.fire('change');await until(()=>br.doc.getElementById('upload-month')&&!br.get('btn-confirm-upload').disabled,'Carga no válida: '+br.alerts.join(' '));br.get('upload-month').value=month;await br.get('btn-confirm-upload').click();}
const phases=['pia','pim','certificado','compromisoAnual','compromiso','devengado','girado','pagado'];
const totals=br=>phases.map(k=>br.w.SIAF_ANALYTICS.computeTotals(br.w.state.rawRows)[k]);
(async()=>{
 const br=await make(),{w,get,doc}=br;
 assert.match(get('ux-scope-status').textContent,/Sin reporte/);assert.equal(w.state.rawRows.length,0);
 await load(br,expense2026,2026);
 assert.deepEqual(totals(br),[1300,1650,1200,1070,990,920,800,700]);assert.equal(w.state.rawRows.length,3);
 const source=JSON.stringify(w.state.rawRows);
 for(const id of ['tab-upload','tab-investments','tab-analytics','tab-report','tab-income','tab-pivot'])await tab(br,id);
 const sel=get('filter-fuente');sel.value=sel.options.find(o=>o.value.includes('09')).value;await sel.fire('change');assert.equal(w.state.filteredRows.length,1);assert.match(get('ux-scope-status').textContent,/vista filtrada/);sel.value='ALL';await sel.fire('change');
 assert.equal(w.state.filteredRows.length,3);
 await tab(br,'tab-analytics');
 const S=w.SIAF_SIMULATOR;const [a,b,c]=w.state.rawRows;
 assert.throws(()=>S.addModificationNote({origenKey:S.rowKey(a),destinoKey:S.rowKey(c),monto:25}),/rubro|fuente/i);
 S.addModificationNote({origenKey:S.rowKey(a),destinoKey:S.rowKey(b),monto:100,sustento:'Prueba ficticia'});
 await tab(br,'tab-pivot');assert(S.hasActiveNotes());assert.equal(w.state.filteredRows.find(r=>r.id===a.id).pim,1100);assert.equal(w.state.filteredRows.find(r=>r.id===b.id).pim,400);
 assert.equal(w.SIAF_ANALYTICS.computeTotals(w.state.filteredRows).pim,1650);assert.equal(JSON.stringify(w.state.rawRows),source);
 assert.match(get('ux-scope-status').textContent,/Escenario hipotético/);
 const n=doc.downloads.length;await get('btn-export-excel').click();assert.equal(doc.downloads.length,n); // no exportación real durante escenario
 await get('btn-sim-banner-clear').click();assert(S.isPaused());assert.equal(S.hasActiveNotes(),false);assert.equal(w.state.filteredRows.find(r=>r.id===a.id).pim,1200);assert.equal(w.state.simulator.notes.length,1);
 await get('btn-export-excel').click();assert(doc.downloads.length>n);assert(doc.downloads.at(-1).name.endsWith('.xlsx'));
 await get('btn-sim-banner-clear').click();assert(S.hasActiveNotes());assert.equal(w.state.filteredRows.find(r=>r.id===a.id).pim,1100);await get('btn-sim-banner-clear').click();
 console.log('OK — 8 fases, seis módulos, filtro RDR, transferencia 003, PIM neto conservado, bloqueo de exportación, pausa/reanudación y Excel real con pausa.');
 await tab(br,'tab-upload');await get('btn-save-snapshot').click();assert.equal(br.indexedDB.data.size,1);
 const I=w.SIAF_INCOME_REPORTS;const income=I.prepare(I.parseSheets([{sheetName:'Ingreso',rows:[I.fields,incomeRow(2026,999)]}],'Ingreso_ficticio.xls'),'2026-01-31',true,'Prueba ficticia','2027-12-31','a'.repeat(32));I.persist(income,br.storage);
 const k=w.SIAF_SETTINGS.key('siaf_cost_centers_v41',w.state.entityInfo);
 assert(w.SIAF_SETTINGS.write('siaf_cost_centers_v41',{'0001':{nombre:'Centro 2026 ficticio',poi:'40'}},w.state.entityInfo,br.storage));assert(br.storage.getItem(k));
 await get('btn-new-scope').click();assert.equal(w.state.rawRows.length,0);assert.equal(br.indexedDB.data.size,2);
 await load(br,expense2027,2027,'01');assert.equal(w.state.entityInfo.anio,'2027');assert.deepEqual(totals(br),[1500,1600,100,90,80,50,40,30]);assert.equal(w.state.simulator.notes.length,0);assert.equal(w.SIAF_SETTINGS.read('siaf_cost_centers_v41',null,w.state.entityInfo,br.storage),null);
 await get('btn-new-scope').click();assert.equal(br.indexedDB.data.size,3);await load(br,other2027,2027,'01');assert.match(w.state.entityInfo.pliego,/998/);assert.equal(w.state.simulator.notes.length,0);assert.equal(w.SIAF_SETTINGS.read('siaf_cost_centers_v41',null,w.state.entityInfo,br.storage),null);
 assert.equal(I.list(br.storage).length,1);console.log('OK — Cambio de ámbito 2026 → 2027 → otro pliego: archivo previo, configuraciones separadas, ingresos independientes.');
 await get('btn-backup-export').click();get('backup-history').checked=true;const pass='Frase ficticia exclusiva de prueba';get('backup-password').value=pass;get('backup-confirm-password').value=pass;await get('backup-encrypted').click();
 assert.match(get('backup-status').textContent,/Copia preparada/);
 const backup=doc.downloads.at(-1);const contents=await backup.blob.text(),envelope=JSON.parse(contents);assert.equal(envelope.protection,'AES-256-GCM');const B=w.SIAF_BACKUP;const decoded=(await B.decodeEnvelope(envelope,pass)).payload;assert.equal(decoded.version,'4.9.9-revision-34');assert.equal(decoded.snapshots.length,3);assert.equal(decoded.activeRows.length,1);assert(decoded.storage[k]);assert.equal(Object.keys(decoded.storage).filter(k=>k.startsWith(I.PREFIX)).length,1);
 await assert.rejects(B.decodeEnvelope(envelope,'Contraseña ficticia distinta'),/incorrecta|alterado/);
 for(const version of ['4.9.9-revision-26','4.9.9-revision-28']){const legacy=await B.encode({...decoded,version},null);assert.equal((await B.decodeEnvelope(legacy)).payload.snapshots.length,3);}
 const fresh=await make();const inp=fresh.get('input-backup-import');inp.files=[file('Respaldo_ficticio.json',contents)];await inp.fire('change');await until(()=>/cifrado reconocido/.test(fresh.get('backup-status').textContent),'No leyó respaldo');fresh.get('backup-import-password').value=pass;await fresh.get('backup-verify').click();assert.match(fresh.get('backup-preview').textContent,/Cortes en copia: 3/);await fresh.get('backup-apply').click();assert.match(fresh.get('backup-status').textContent,/Restauración completada/);
 assert.deepEqual(totals(fresh),totals(br));assert.equal(fresh.indexedDB.data.size,3);assert.equal(fresh.w.SIAF_INCOME_REPORTS.list(fresh.storage).length,1);assert.equal(fresh.storage.getItem(k),br.storage.getItem(k));
 await fresh.get('backup-close').click();await tab(fresh,'tab-upload');const old=[...fresh.indexedDB.data.values()].find(s=>s.anio==='2026');const loadButton=fresh.doc.querySelector('[data-load-snap="'+old.id+'"]');assert(loadButton);const savedActive=JSON.stringify(fresh.w.state.rawRows);fresh.w.confirm=()=>false;await loadButton.click();assert.equal(JSON.stringify(fresh.w.state.rawRows),savedActive);fresh.w.confirm=()=>true;await loadButton.click();assert.equal(fresh.w.state.entityInfo.anio,'2026');assert.equal(fresh.w.state.simulator.notes.length,1);assert(fresh.w.SIAF_SIMULATOR.isPaused());assert.deepEqual(totals(fresh),[1300,1650,1200,1070,990,920,800,700]);
 // Copia anterior sin estado explícito: cargar en pausa, incluso si se venía de simulación activa.
 await tab(fresh,'tab-upload');
 const historical=fresh.w.state.snapshots.find(s=>s.id===old.id);delete historical.simulatorPaused;
 fresh.w.SIAF_SIMULATOR.setPaused(false);
 await fresh.doc.querySelector('[data-load-snap="'+old.id+'"]').click();
 assert(fresh.w.SIAF_SIMULATOR.isPaused());assert.equal(fresh.w.state.simulator.notes.length,1);
 const prev=JSON.stringify(fresh.w.state.rawRows),count=fresh.indexedDB.data.size,downloads=fresh.doc.downloads.length;await fresh.get('btn-security-toggle-ro').click();assert(fresh.w.state.readonly);await fresh.get('btn-new-scope').click();await fresh.get('btn-save-snapshot').click();await fresh.get('btn-export-excel').click();assert.equal(fresh.indexedDB.data.size,count);assert.equal(JSON.stringify(fresh.w.state.rawRows),prev);assert.equal(fresh.doc.downloads.length,downloads);await fresh.get('btn-security-toggle-ro').click();assert(!fresh.w.state.readonly);
 assert.deepEqual(br.errors,[],br.errors.join('\n'));assert.deepEqual(fresh.errors,[],fresh.errors.join('\n'));console.log('OK — Respaldo AES-GCM con 3 cortes, ingreso y configuración; contraseña incorrecta, restauración y recarga histórica, Solo Lectura y retorno sin pérdida.');
})().catch(e=>{console.error(e);process.exitCode=1;});
