'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),{makeBrowser}=require('./dom_harness.cjs');
const {expense2026,expense2027}=require('./fixtures_fase25e.cjs');
const clone=x=>JSON.parse(JSON.stringify(x)),html=fs.readFileSync('index.html','utf8'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,msg){for(let i=0;i<200;i++){if(fn())return;await sleep(5);}throw Error(msg);}
const file=name=>{const b=Buffer.from('ficticio');return {name,size:b.length,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};};
(async()=>{
 let table=expense2026;
 const br=makeBrowser(html,{workbook:()=>({SheetNames:['Detalle'],Sheets:{Detalle:{data:table,'!ref':'A1:AC'+table.length}}})});
 await br.boot();const {w,get,doc}=br,B=w.SIAF_REPORT_BUILDER;
 async function load(t,y,m='12'){table=t;const el=get('siaf-file-input');el.files=[file('Gasto_'+y+'_ficticio.xlsx')];await el.fire('change');await until(()=>doc.getElementById('upload-month')&&!get('btn-confirm-upload').disabled,'No abrió validación');get('upload-month').value=m;await get('btn-confirm-upload').click();}
 await load(expense2026,2026);await doc.querySelector('[data-tab-btn="tab-pivot"]').click();
 const pivot=doc.querySelector('[data-tab="tab-pivot"]')||doc.querySelector('[data-tab-target="tab-pivot"]');
 if(pivot)await pivot.click();
 get('rb-card').open=true;await get('rb-card').fire('toggle');
 assert(get('rb-name'));await get('rb-generate').click();assert.match(get('rb-result').textContent,/3 \/ 3 registros/);assert.match(get('rb-result').textContent,/1,650.00/);assert.match(get('rb-result').textContent,/55.76%/);
 const rows=clone(w.state.rawRows),info=clone(w.state.entityInfo),diag=clone(w.state.diagnostics),base=JSON.stringify(w.state.rawRows);
 let c=B.defaults(),a=B.analyze(rows,info,diag,c);
 assert.equal(a.total.v.pia,130000);assert.equal(a.total.v.pim,165000);assert.equal(a.total.v.devengado,92000);assert.equal(a.total.v.saldoDev,73000);assert(Math.abs(a.total.v.avance-920/1650*100)<1e-9);
 assert.equal(a.leaf.length,2);assert.equal(a.hier.length,4);assert.equal(a.top.length,2);assert.equal(a.leaf.reduce((n,x)=>n+x.v.pim,0),a.total.v.pim);
 assert.equal(B.workbook(a)[0].rows.at(-1).PIM,1650);assert.equal(B.workbook(a)[1].name,'Jerarquia');assert.equal(B.workbook(a)[0].columnTypes['Avance devengado (%)'],'pct2');
 // Combinaciones, subtotales, orden, filtros e identidad de grupos.
 c={...c,dims:['meta','clasificador','rubro'],filters:[{dim:'rubro',key:'00'}],sort:'pim',direction:'desc'};
 a=B.analyze(rows,info,diag,c);assert.equal(a.records,2);assert.equal(a.total.v.pim,150000);assert.equal(a.leaf.length,2);assert(a.top[0].v.pim>=a.top[1].v.pim);
 assert.equal(B.analyze(rows,info,diag,{...c,query:'no_existe'}).records,0);
 assert.throws(()=>B.analyze(rows,info,diag,{...c,filters:[{dim:'rubro',key:'XX'}]}),/sin correspondencia/);
 assert.throws(()=>B.validate({...c,dims:['meta','meta']}),/distintas/);
 assert.throws(()=>B.validate({...c,metrics:['pim','pim']}),/indicadores/);
 assert.throws(()=>B.validate({...c,mode:['corte']}),/Período/);
 const missing=clone(rows);missing[0].devengadoDisponible=false;
 a=B.analyze(missing,info,diag,B.defaults());assert.equal(a.total.v.devengado,null);assert.equal(a.total.v.saldoDev,null);assert.equal(a.total.coverage.avance.known,2);
 const zero=clone(rows);zero.forEach(r=>r.pim=0);a=B.analyze(zero,info,diag,B.defaults());assert.equal(a.total.v.avance,null);assert.equal(a.total.coverage.avance.status,'PIM no positivo');
 // Fases mensuales completas para devengado; las otras fases no tienen series en el fixture.
 c={...B.defaults(),mode:'mes',period:1,metrics:['pim','devengado','girado','avance'],chart:'devengado'};
 a=B.analyze(rows,info,diag,c);assert.equal(a.total.v.pim,165000);assert.equal(a.total.v.devengado,92000);assert.equal(a.total.v.girado,null);assert.equal(a.total.coverage.girado.known,0);
 assert.equal(B.workbook(a)[0].rows.at(-1)['PIM anual al corte'],1650);assert.equal(B.workbook(a)[0].rows.at(-1)['Devengado del período'],920);
 c={...c,period:2};a=B.analyze(rows,info,diag,c);assert.equal(a.total.v.devengado,0);assert.equal(a.total.v.pim,165000);
 const q={...c,mode:'trimestre',period:1};assert.equal(B.analyze(rows,info,diag,q).total.v.devengado,92000);
 assert.equal(B.analyze(rows,info,diag,{...q,mode:'semestre',period:2}).total.v.devengado,0);
 assert.equal(B.analyze(rows,info,diag,{...q,mode:'anio',period:1}).total.v.devengado,92000);
 // Las cuatro series completas, correcciones negativas y participación de un trimestre.
 const complete=clone(rows);
 for(const r of complete)for(const [k,key] of [['compromiso','monthlyComp'],['girado','monthlyGir'],['pagado','monthlyPag']]){r[key]=[r[k],...Array(11).fill(0)];r[key+'Mask']=Array(12).fill(true);}
 const allFlows={...q,metrics:['pim','compromiso','devengado','girado','pagado','avance'],chart:'devengado'};
 a=B.analyze(complete,info,diag,allFlows);assert.equal(a.total.v.compromiso,99000);assert.equal(a.total.v.girado,80000);assert.equal(a.total.v.pagado,70000);assert.equal(a.total.coverage.pagado.known,3);
 const mismatch=clone(rows);mismatch[0].monthlyDev[0]+=1;
 a=B.analyze(mismatch,info,diag,c);assert.equal(a.total.v.devengado,null);assert.equal(a.total.coverage.devengado.mismatch,1);assert.equal(a.total.coverage.devengado.known,2);
 const mask=clone(rows);mask[0].monthlyDevMask[11]=false;a=B.analyze(mask,info,diag,c);assert.equal(a.total.v.devengado,null);assert.equal(a.total.coverage.devengado.known,2);
 const neg=clone(rows);neg[0].monthlyDev[0]+=10;neg[0].monthlyDev[1]=-10;
 a=B.analyze(neg,info,diag,c);assert.equal(a.total.v.devengado,-1000);
 assert.throws(()=>B.analyze(rows,{...info,corte:'01'},diag,c),/posterior al corte/);
 a=B.analyze(rows,{...info,corte:'01'},diag,{...q,mode:'anio'});assert.equal(a.p.partial,true);assert.equal(a.total.v.devengado,92000);
 assert.throws(()=>B.analyze(rows,{...info,pliego:'998'},diag,B.defaults()),/contexto/);
 // Archivo JSON validado, ámbito aislado, sin registros ni montos.
 const model=B.envelope(c,info),json=JSON.stringify(model);
 assert(!json.includes('rawRows'));assert.equal(B.decode(json,info).period,2);assert.throws(()=>B.decode(json,{...info,anio:'2027'}),/ámbito/);
 assert.throws(()=>B.decode(JSON.stringify({...model,extra:1}),info),/incompatible/);
 assert.throws(()=>B.decode(JSON.stringify({...model,config:{...model.config,metrics:['eval']}}),info),/indicadores/);
 assert.throws(()=>B.decode(JSON.stringify({...model,config:{...model.config,extra:'x'}}),info),/no reconocida/);
 // UI: cambia dimensiones, filtra, exporta y reabre la configuración. La base no se toca.
 const set=async(id,v)=>{get(id).value=v;await get(id).fire('change');};
 await set('rb-fdim-0','rubro');await set('rb-fval-0','00');assert(get('rb-xlsx').disabled);
 await get('rb-generate').click();assert.match(get('rb-result').textContent,/2 \/ 3 registros/);
 const first=doc.downloads.length;await get('rb-xlsx').click();assert.equal(doc.downloads.length,first+1);
 const bytes=Buffer.from(await doc.downloads.at(-1).blob.arrayBuffer());assert(bytes.includes(Buffer.from('Reporte')));assert(bytes.includes(Buffer.from('Cobertura')));assert(bytes.includes(Buffer.from('Criterios')));assert(bytes.includes(Buffer.from('TOTAL SELECCIÓN')));assert(!bytes.includes(Buffer.from('<f>')));
 await get('rb-save').click();const saved=await doc.downloads.at(-1).blob.text();assert.equal(B.decode(saved,info).filters[0].key,'00');
 await get('rb-reset').click();const input=get('rb-load');input.files=[{size:saved.length,text:async()=>saved}];await input.fire('change');assert.match(get('rb-status').textContent,/recuperada/);
 await get('rb-generate').click();assert.match(get('rb-result').textContent,/2 \/ 3 registros/);
 await set('rb-mode','mes');assert.equal(get('rb-period').value,'12');await set('rb-period','1');await get('rb-generate').click();assert.match(get('rb-result').textContent,/Devengado del período/);
 const changeMetric=doc.querySelector('[data-rb-metric="girado"]');changeMetric.checked=true;await changeMetric.fire('change');await get('rb-generate').click();assert.match(get('rb-result').textContent,/Girado del período/);
 await get('rb-collapse').click();assert.match(get('rb-result').textContent,/1 filas visibles/);await get('rb-expand').click();
 const oldHead=get('rb-result').textContent;const global=get('filter-fuente');global.value=global.options.at(-1).value;await global.fire('change');await get('rb-generate').click();assert.match(get('rb-result').textContent,/2 \/ 3 registros/);global.value='ALL';await global.fire('change');
 const up=doc.querySelector('[data-rb-up="girado"]');await up.click();await get('rb-generate').click();assert(!get('rb-xlsx').disabled);
 await get('rb-save').click();assert.equal(JSON.stringify(w.state.rawRows),base);
 await get('btn-security-toggle-ro').click();assert(get('rb-xlsx').disabled);assert(get('rb-save').disabled);assert(get('rb-load').disabled);await get('rb-generate').click();assert.match(get('rb-result').textContent,/2 \/ 3 registros/);
 await get('btn-security-toggle-ro').click();assert(!get('rb-save').disabled);
 await get('btn-new-scope').click();await load(expense2027,2027,'01');get('rb-card').open=true;await get('rb-card').fire('toggle');assert.equal(get('rb-mode').value,'corte');assert(get('rb-xlsx').disabled);await get('rb-generate').click();assert.match(get('rb-result').textContent,/1 \/ 1 registros/);
 assert.deepEqual(br.errors,[],br.errors.join('\n'));
 console.log('OK — Constructor: agrupación multinivel, totales/ratios, cobertura, períodos conciliados, filtros, orden, JSON aislado, XLSX, UI, solo lectura y nuevo ámbito.');
})().catch(e=>{console.error(e);process.exitCode=1;});
