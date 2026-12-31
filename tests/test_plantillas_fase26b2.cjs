'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),{makeBrowser}=require('./dom_harness.cjs');
const {expense2026,expense2027}=require('./fixtures_fase25e.cjs');
const clone=x=>JSON.parse(JSON.stringify(x)),html=fs.readFileSync('index.html','utf8'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,msg){for(let i=0;i<200;i++){if(fn())return;await sleep(5);}throw Error(msg);}
const file=name=>({name,size:1,arrayBuffer:async()=>new Uint8Array([0]).buffer});
(async()=>{
 let table=expense2026;
 const br=makeBrowser(html,{workbook:()=>({SheetNames:['Detalle'],Sheets:{Detalle:{data:table,'!ref':'A1:AC'+table.length}}})});
 await br.boot();
 const {w,get,doc}=br,B=w.SIAF_REPORT_BUILDER;
 async function load(t,y,m='12'){table=t;const el=get('siaf-file-input');el.files=[file('Gasto_'+y+'_ficticio.xlsx')];await el.fire('change');await until(()=>doc.getElementById('upload-month')&&!get('btn-confirm-upload').disabled,'No abrió validación');get('upload-month').value=m;await get('btn-confirm-upload').click();}
 const set=async(id,v)=>{get(id).value=v;await get(id).fire('change');};
 await load(expense2026,2026);await doc.querySelector('[data-tab-btn="tab-pivot"]').click();get('rb-card').open=true;await get('rb-card').fire('toggle');
 const rows=clone(w.state.rawRows),info=clone(w.state.entityInfo),diag=clone(w.state.diagnostics),base=JSON.stringify(w.state.rawRows);
 // 30 modelos independientes, sin registros ni importes; períodos adaptados al corte.
 const ts=B.templates();assert.equal(ts.length,30);assert.equal(new Set(ts.map(t=>t.id)).size,30);
 for(const t of ts){for(const cut of [1,3,4,6,7,12]){const c=B.templateConfig(t.id,cut);B.validate(c);B.windowPeriod(c,cut);assert.equal(c.name,t.name);assert.equal(c.formulas.length,0);}}
 assert.equal(B.templateConfig('quarter',7).period,3);assert.equal(B.templateConfig('semester',6).period,1);assert.equal(B.templateConfig('month',8).period,8);
 assert.throws(()=>B.templateConfig('missing',12),/no reconocida/);assert.throws(()=>B.templateConfig('annual',13),/corte/);
 for(const t of ts.filter(t=>!t.filters||['ordinary','direct','goods'].includes(t.id))){
  const c=B.templateConfig(t.id,12),r=B.analyze(rows,info,diag,c);
  assert(r.records>0);assert.equal(r.leaf.reduce((n,g)=>n+g.count,0),r.records);
 }
 let c=B.templateConfig('ordinary',12),r=B.analyze(rows,info,diag,c);assert.equal(r.records,2);assert.equal(r.total.v.pim,150000);
 assert.throws(()=>B.analyze(rows,info,diag,B.templateConfig('canon',12)),/sin correspondencia/);
 // Fórmulas con dependencia directa y derivada: cinco operaciones y unidades.
 const f=(id,name,a,b,op)=>({id,name,a,b,op});
 const formulas=[f('fx1','Variación absoluta','pim','pia','difference'),f('fx2','Variación relativa','pim','pia','variation'),f('fx3','Certificación sobre PIM','certificado','pim','percent'),f('fx4','Relación devengado girado','devengado','girado','factor'),f('fx5','Suma de brechas','saldoCert','pendDev','sum')];
 c={...B.defaults(),formulas,metrics:['pim','devengado',...formulas.map(f=>f.id)],chart:'fx2',sort:'fx2',direction:'desc'};
 r=B.analyze(rows,info,diag,c);const v=r.total.v;
 assert.equal(v.fx1,35000);assert(Math.abs(v.fx2-(1650/1300-1)*100)<1e-9);assert(Math.abs(v.fx3-1200/1650*100)<1e-9);assert.equal(v.fx4,920/800);assert.equal(v.fx5,60000);
 assert.notEqual(v.fx3,r.leaf.reduce((s,g)=>s+g.v.fx3,0)/r.leaf.length);for(const f of formulas)assert.equal(r.total.coverage[f.id].known,3);
 const book=B.workbook(r);assert.equal(book[0].rows.at(-1)['Fórmula: Variación absoluta (S/)'],350);assert.equal(book[0].rows.at(-1)['Fórmula: Relación devengado girado (veces)'],1.15);assert.equal(book[0].columnTypes['Fórmula: Variación relativa (%)'],'pct2');assert.equal(book.find(s=>s.name==='Formulas').rows.length,5);assert.equal(book[0].advanceColumns.length,0);
 const missing=clone(rows);missing[0].certificadoDisponible=false;missing[1].pimDisponible=false;
 r=B.analyze(missing,info,diag,c);assert.equal(r.total.v.fx3,null);assert.equal(r.total.coverage.fx3.known,1);assert.equal(r.total.v.fx5,null);assert.equal(r.total.coverage.fx5.known,1);
 const zero=clone(rows);zero.forEach(r=>r.pia=0);r=B.analyze(zero,info,diag,c);assert.equal(r.total.v.fx2,null);assert.equal(r.total.coverage.fx2.status,'Denominador no positivo');assert.equal(r.total.coverage.fx2.known,3);assert.equal(r.total.v.fx1,165000);
 const negative=clone(rows);negative.forEach(r=>r.girado=-1);assert.equal(B.analyze(negative,info,diag,c).total.v.fx4,null);
 // Las fórmulas no exigen que los operandos estén entre las columnas visibles.
 const single={...B.defaults(),formulas:[formulas[0]],metrics:['fx1'],chart:'fx1'};assert.equal(B.analyze(rows,info,diag,single).total.v.fx1,35000);
 const temporal={...B.defaults(),formulas:[f('fx1','Dev sobre PIM','devengado','pim','percent')],mode:'trimestre',period:1,metrics:['pim','fx1'],chart:'fx1'};
 r=B.analyze(rows,info,diag,temporal);assert(Math.abs(r.total.v.fx1-920/1650*100)<1e-9);
 const bad=clone(rows);bad[0].monthlyDev[0]+=1;r=B.analyze(bad,info,diag,temporal);assert.equal(r.total.v.fx1,null);assert.equal(r.total.coverage.fx1.mismatch,1);assert.equal(r.total.coverage.fx1.known,2);
 assert.throws(()=>B.validate({...temporal,formulas:[formulas[2]],metrics:['fx3'],chart:'fx3'}),/indicadores/);
 // Validación estricta: JSON antiguo/actual, IDs, operadores, nombres, referencias y extras.
 const old=B.defaults();delete old.formulas;const legacy={format:'siaf-report-builder',schema:1,scope:B.envelope(c,info).scope,config:old};assert.equal(B.decode(JSON.stringify(legacy),info).formulas.length,0);
 const envelope=B.envelope(c,info);assert.equal(envelope.schema,2);assert.equal(B.decode(JSON.stringify(envelope),info).formulas.length,5);
 assert.throws(()=>B.decode(JSON.stringify(envelope),{...info,anio:'2027'}),/ámbito/);
 assert.throws(()=>B.decode(JSON.stringify({...envelope,schema:1}),info),/incompatible/);assert.throws(()=>B.decode(JSON.stringify({...envelope,config:legacy.config}),info),/no reconocida/);
 for(const malformed of [{...formulas[0],op:'eval'}, {...formulas[0],a:'fx2'}, {...formulas[0],b:'avance'}, {...formulas[0],id:'__proto__'}, {...formulas[0],name:'\u0000'}, {...formulas[0],extra:true}])assert.throws(()=>B.validate({...c,formulas:[malformed,...formulas.slice(1)]}),/Fórmula inválida/);
 assert.throws(()=>B.validate({...c,formulas:[formulas[0],{...formulas[1],name:'VARIACION ABSOLUTA'},...formulas.slice(2)]}),/distintos/);
 assert.throws(()=>B.validateFavorites({schema:1,items:[c,c]}),/repetidos/);
 assert.equal(B.analyze(rows,info,diag,{...single,query:'no_existe'}).total.v.fx1,null);
 // UI: aplicación de modelo, fórmula, favorito, refresco de resultado, Excel y JSON.
 await set('rb-template-category','Fuentes y rubros');await set('rb-template','ordinary');assert.match(get('rb-template-preview').textContent,/Rubro: 00/);
 await get('rb-template-apply').click();assert.equal(get('rb-fval-0').value,'00');await get('rb-generate').click();assert.match(get('rb-result').textContent,/2 \/ 3 registros/);
 await set('rb-name','Mi prueba R31');await set('rb-fx-name','Avance PIM PIA personalizado');await set('rb-fx-a','pim');await set('rb-fx-b','pia');await set('rb-fx-op','variation');await get('rb-fx-save').click();assert(get('rb-xlsx').disabled);assert(doc.querySelector('[data-rb-metric="fx1"]').checked);
 await get('rb-generate').click();assert.match(get('rb-result').textContent,/25\.00%/);assert.match(get('rb-result').textContent,/Fórmula: Avance PIM PIA personalizado/); // PIA RO=1200, PIM RO=1500
 let n=doc.downloads.length;await get('rb-xlsx').click();assert.equal(doc.downloads.length,n+1);
 const bytes=Buffer.from(await doc.downloads.at(-1).blob.arrayBuffer());assert(bytes.includes(Buffer.from('Formulas')));assert(bytes.includes(Buffer.from('Fórmula: Avance PIM PIA personalizado')));assert(!bytes.includes(Buffer.from('<f>')));
 if(process.env.R31_XLSX)fs.writeFileSync(process.env.R31_XLSX,bytes);
 await get('rb-fav-save').click();assert.match(get('rb-status').textContent,/Favorito guardado/);
 const k=w.SIAF_SETTINGS.key('siaf_builder_favorites_v1',info),stored=JSON.parse(br.storage.getItem(k));assert.equal(stored.items[0].formulas.length,1);assert.equal(stored.items[0].filters[0].key,'00');assert(!JSON.stringify(stored).includes('rawRows'));
 const savedRaw=br.storage.getItem(k),originalSet=br.storage.setItem;
 br.storage.setItem=(key,value)=>{if(key===k)throw Error('Cuota ficticia agotada');return originalSet(key,value);};
 await get('rb-fav-save').click();assert.match(get('rb-status').textContent,/No se guardó/);assert.equal(br.storage.getItem(k),savedRaw);
 br.storage.setItem=originalSet;await get('rb-fav-save').click();assert.match(get('rb-status').textContent,/Favorito guardado/);
 await get('rb-save').click();const saved=await doc.downloads.at(-1).blob.text();assert.equal(B.decode(saved,info).formulas[0].name,'Avance PIM PIA personalizado');
 await get('rb-reset').click();await set('rb-favorite','Mi prueba R31');await get('rb-fav-apply').click();assert.equal(get('rb-name').value,'Mi prueba R31');await get('rb-generate').click();assert.match(get('rb-result').textContent,/25\.00%/);
 // Edición y eliminación de fórmulas no mutan favoritos anteriores.
 await doc.querySelector('[data-rb-fx-edit="fx1"]').click();await set('rb-fx-name','Otra razón');await get('rb-fx-save').click();await get('rb-generate').click();assert.match(get('rb-result').textContent,/Otra razón/);
 await doc.querySelector('[data-rb-fx-delete="fx1"]').click();assert(!doc.querySelector('[data-rb-metric="fx1"]'));assert.equal(JSON.parse(br.storage.getItem(k)).items[0].formulas[0].name,'Avance PIM PIA personalizado');
 await get('rb-reset').click();const loadConfig=get('rb-load');loadConfig.files=[{size:saved.length,text:async()=>saved}];await loadConfig.fire('change');assert.match(get('rb-status').textContent,/recuperada/);await get('rb-generate').click();assert.match(get('rb-result').textContent,/25\.00%/);
 // Cambio de período conserva definición incompatible pero no la calcula.
 await set('rb-fx-name','Certificación');await set('rb-fx-a','certificado');await set('rb-fx-b','pim');await set('rb-fx-op','percent');await get('rb-fx-save').click();
 await set('rb-mode','mes');assert(!doc.querySelector('[data-rb-metric="fx2"]'));assert.match(get('rb-fx-controls').textContent,/No disponible en este período/);await set('rb-mode','corte');assert(doc.querySelector('[data-rb-metric="fx2"]'));assert(!doc.querySelector('[data-rb-metric="fx2"]').checked);
 // Solo lectura: se permite consultar, no persistir ni editar una fórmula, ni exportar.
 await get('btn-security-toggle-ro').click();for(const id of ['rb-fav-save','rb-fav-remove','rb-fx-save','rb-xlsx','rb-save','rb-load'])assert(get(id).disabled,id);
 await set('rb-favorite','Mi prueba R31');await get('rb-fav-apply').click();await get('rb-generate').click();assert.match(get('rb-result').textContent,/25\.00%/);await get('btn-security-toggle-ro').click();
 // Recarga simulada: el favorito local se recupera, y el ámbito nuevo lo aísla.
 const second=makeBrowser(html,{storage:Object.fromEntries(br.storage.data),workbook:()=>({SheetNames:['Detalle'],Sheets:{Detalle:{data:expense2026,'!ref':'A1:AC'+expense2026.length}}})});
 await second.boot();const secondInput=second.get('siaf-file-input');secondInput.files=[file('Gasto_2026_ficticio.xlsx')];await secondInput.fire('change');await until(()=>second.doc.getElementById('upload-month')&&!second.get('btn-confirm-upload').disabled,'Recarga no abrió validación');second.get('upload-month').value='12';await second.get('btn-confirm-upload').click();await second.doc.querySelector('[data-tab-btn="tab-pivot"]').click();second.get('rb-card').open=true;await second.get('rb-card').fire('toggle');assert(second.get('rb-favorite').options.some(x=>x.value==='Mi prueba R31'));assert.deepEqual(second.errors,[]);
 // Eliminación confirmada y recuperación desde la configuración actual.
 await set('rb-favorite','Mi prueba R31');await get('rb-fav-remove').click();assert.equal(JSON.parse(br.storage.getItem(k)).items.length,0);
 await get('rb-fav-save').click();assert.equal(JSON.parse(br.storage.getItem(k)).items.length,1);
 assert.equal(JSON.stringify(w.state.rawRows),base);
 await get('btn-new-scope').click();await load(expense2027,2027,'01');get('rb-card').open=true;await get('rb-card').fire('toggle');assert.equal(get('rb-favorite').options.length,1);assert(!doc.querySelector('[data-rb-metric="fx1"]'));assert(br.storage.getItem(k));assert.deepEqual(br.errors,[],br.errors.join('\n'));
 console.log('OK — R31: 30 plantillas, cinco operaciones tipadas, agregados y coberturas, JSON R30/R31, Excel sin código, favoritos persistentes por ámbito, controles y regresión UI.');
})().catch(e=>{console.error(e);process.exitCode=1;});
