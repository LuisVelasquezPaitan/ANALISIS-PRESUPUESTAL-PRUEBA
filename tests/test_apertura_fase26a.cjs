'use strict';
// Regresión de interfaz y de motor de consolidación: datos ficticios.
const assert=require('node:assert/strict'),fs=require('node:fs'),{makeBrowser}=require('./dom_harness.cjs');
const {expense2026,expense2027,other2027}=require('./fixtures_fase25e.cjs');
const html=fs.readFileSync('index.html','utf8'), sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,msg){for(let i=0;i<200;i++){if(fn())return;await sleep(5);}throw Error(msg);}
const clone=x=>JSON.parse(JSON.stringify(x));
let table=expense2026;
const file=name=>{const b=Buffer.from('archivo ficticio');return {name,size:b.length,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};};
(async()=>{
 const br=makeBrowser(html,{workbook:()=>({SheetNames:['Detalle'],Sheets:{Detalle:{data:table,'!ref':'A1:AC'+table.length}}})});
 await br.boot();const {w,get,doc}=br;
 async function load(t,y,m='12'){table=t;const el=get('siaf-file-input');el.files=[file('Gasto_'+y+'_ficticio.xlsx')];await el.fire('change');await until(()=>doc.getElementById('upload-month')&&!get('btn-confirm-upload').disabled,'No abrió validación: '+br.alerts.join(' '));get('upload-month').value=m;await get('btn-confirm-upload').click();}
 const hub=()=>get('btn-quick-scope-hub').click();
 await load(expense2026,2026);await hub();
 assert.equal(w.state.scopeHistoryAvailable,true);assert.equal(get('scope-hub-year').value,'2027');
 assert.equal(get('scope-hub-month').value,'01');
 const source=JSON.stringify(w.state.rawRows);
 const k=w.SIAF_SETTINGS.key('siaf_cost_centers_v41',w.state.entityInfo);
 assert(w.SIAF_SETTINGS.write('siaf_cost_centers_v41',{'0001':{nombre:'Centro 2026 ficticio',poi:'40'}},w.state.entityInfo,br.storage));
 const save=w.SIAF_STORAGE.saveSnapshot;
 w.SIAF_STORAGE.saveSnapshot=async()=>{throw Error('Fallo simulado');};
 await get('scope-hub-open').click();assert.equal(JSON.stringify(w.state.rawRows),source);assert.equal(w.state.entityInfo.anio,'2026');assert.match(br.alerts.at(-1),/Fallo simulado/);
 w.SIAF_STORAGE.saveSnapshot=save;
 w.confirm=()=>false;await get('scope-hub-open').click();assert.equal(JSON.stringify(w.state.rawRows),source);
 w.confirm=()=>true;await get('scope-hub-open').click();
 assert.equal(w.state.entityInfo.anio,'2027');assert.equal(w.state.entityInfo.corte,'01');assert.equal(w.state.rawRows.length,0);assert.equal(w.state.simulator.notes.length,0);assert.equal(br.indexedDB.data.size,1);
 assert.equal(w.SIAF_SETTINGS.read('siaf_cost_centers_v41',null,w.state.entityInfo,br.storage),null);assert(br.storage.getItem(k));
 assert.match(get('kpi-pim').textContent,/N\/D/);assert.equal(JSON.stringify([...br.indexedDB.data.values()][0].rows),source);
 // La confirmación de carga no debe abandonar el ámbito preparado sin permiso.
 const second=clone(other2027);w.confirm=()=>false;await load(second,2027,'01');assert.equal(w.state.rawRows.length,0);assert.match(w.state.entityInfo.pliego,/999/);await get('btn-cancel-upload').click();
 w.confirm=()=>true;await load(expense2027,2027,'01');assert.equal(w.state.rawRows.length,1);assert.equal(w.state.entityInfo.anio,'2027');assert.equal(w.SIAF_ANALYTICS.computeTotals(w.state.rawRows).pim,1600);
 await get('btn-new-scope').click();assert.equal(br.indexedDB.data.size,2);
 // Segunda unidad ejecutora del mismo pliego, otro sec_ejec, mismo 2026.
 const ue2=clone(expense2026.slice(0,2));ue2[1][2]='002. UE FICTICIA DOS';ue2[1][3]='1000';
 await load(ue2,2026);await hub();const H=w.SIAF_SCOPE_HUB;
 const group=get('scope-hub-group');group.value='999_2026_12';await group.fire('change');
 const checks=doc.querySelectorAll('[data-scope-hub-pick]');assert.equal(checks.length,2);assert(checks.every(e=>!e.disabled));
 for(const e of checks){e.checked=true;await e.fire('change');}
 get('scope-hub-date').value='2026-12-01';await get('scope-hub-date').fire('change');get('scope-hub-confirm').checked=true;await get('scope-hub-confirm').fire('change');
 const activeBefore=JSON.stringify(w.state.rawRows),snapBefore=br.indexedDB.data.size;
 await get('scope-hub-calc').click();assert.match(get('scope-hub-result').textContent,/2 UEs seleccionadas · 4 registros/);assert.match(get('scope-hub-result').textContent,/2,850.00/);assert.equal(JSON.stringify(w.state.rawRows),activeBefore);assert.equal(br.indexedDB.data.size,snapBefore);
 const prev=doc.downloads.length;await get('scope-hub-export').click();assert.equal(doc.downloads.length,prev+1);assert.match(doc.downloads.at(-1).name,/Consolidado_UE_2026/);
 const bytes=Buffer.from(await doc.downloads.at(-1).blob.arrayBuffer());assert(bytes.includes(Buffer.from('TOTAL SELECCIÓN')));assert(bytes.includes(Buffer.from('Cobertura')));assert(bytes.includes(Buffer.from('Fuentes')));
 const cs=w.SIAF_FISCAL.catalog(w.state).filter(c=>H.group(c)==='999_2026_12');
 const result=H.consolidate(cs,'2026-12-01',true,'2027-01-01');
 assert.equal(result.total.pim,285000);assert.equal(result.total.devengado,162000);assert.equal(result.total.rows,4);
 assert(Math.abs(result.total.advance-162000/285000*100)<1e-9);
 assert.equal(H.workbook(result)[0].rows.at(-1)['Avance (%)'],result.total.advance);
 assert.throws(()=>H.consolidate([cs[0],clone(cs[0])],'2026-12-01',true,'2027-01-01'),/misma UE/);
 assert.throws(()=>H.consolidate(cs,'2026-11-30',true,'2027-01-01'),/distinta/);
 assert.throws(()=>H.consolidate(cs,'2026-12-01',false,'2027-01-01'),/Confirme/);
 assert.throws(()=>H.consolidate(cs,'2026-12-01',true,'2026-11-30'),/futura/);
 const missing=clone(cs);delete missing[0].rows[0].sourceRef.ue;assert.throws(()=>H.consolidate(missing,'2026-12-01',true,'2027-01-01'),/acreditar/);
 const overlap=clone(cs);for(const r of overlap[0].rows)r.sourceRef.secEjec=overlap[1].rows[0].sourceRef.secEjec;assert.throws(()=>H.consolidate(overlap,'2026-12-01',true,'2027-01-01'),/secuencia/);
 const incomplete=clone(cs);incomplete[0].rows[0].pagadoDisponible=false;const z=H.consolidate(incomplete,'2026-12-01',true,'2027-01-01');assert.equal(z.total.pagado,null);assert.equal(z.total.stats.pagado.known,3);
 const wrong=clone(cs);wrong[1].info.pliego='998. OTRO PLIEGO';assert.throws(()=>H.consolidate(wrong,'2026-12-01',true,'2027-01-01'),/mismo pliego/);
 get('scope-hub-date').value='2026-12-02';await get('scope-hub-date').fire('change');assert(get('scope-hub-export').disabled);
 await get('btn-security-toggle-ro').click();assert(get('scope-hub-open').disabled);assert(get('scope-hub-export').disabled);await get('btn-security-toggle-ro').click();
 // Fallo del repositorio: se impide consolidar, sin borrar el origen.
 const list=w.SIAF_STORAGE.listSnapshots;w.SIAF_STORAGE.listSnapshots=async()=>{throw Error('No disponible');};await get('scope-hub-refresh').click();assert.equal(w.state.scopeHistoryAvailable,false);assert(get('scope-hub-calc').disabled);assert.equal(JSON.stringify(w.state.rawRows),activeBefore);w.SIAF_STORAGE.listSnapshots=list;await get('scope-hub-refresh').click();assert.equal(w.state.scopeHistoryAvailable,true);
 assert.deepEqual(br.errors,[],br.errors.join('\n'));
 console.log('OK — Apertura 2027 con cancelación y fallo de archivado, N/D, separación del catálogo, confirmación de carga, consolidación multi-UE, cobertura, duplicidad y exportación; solo lectura y fallo de IndexedDB.');
})().catch(e=>{console.error(e);process.exitCode=1;});
