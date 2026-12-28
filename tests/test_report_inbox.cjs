'use strict';
// Archivos sintéticos mediante un lector Excel simulado. No se usan datos institucionales ni red.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const els={};
const w={state:{rawRows:[{id:'active',pim:500}],entityInfo:{anio:'2026'}},SIAF_CONFIG:{MONTH_NAMES:[],GENERICAS:{"2.3":"2.3 BIENES Y SERVICIOS"}},SIAF_ACTION_PLAN:{today:()=> '2026-12-28'}};
w.XLSX={read(bytes){const sheets=JSON.parse(new TextDecoder().decode(bytes));return {SheetNames:Object.keys(sheets),Sheets:sheets};},utils:{sheet_to_json:s=>s}};
const ctx=vm.createContext({window:w,TextEncoder,TextDecoder,console,document:{getElementById:id=>els[id]||={innerHTML:'',textContent:'',value:'',querySelectorAll:()=>[],addEventListener(){}}}});
function part(a,b){const i=html.indexOf(a),j=html.indexOf(b,i+a.length);assert(i>=0&&j>i);vm.runInContext(html.slice(i,j),ctx);}
part('window.SIAF_UTILS = {','function getCutKey()');
part('window.SIAF_PARSERS = (() => {','window.SIAF_ANALYTICS = (() => {');
part('window.SIAF_INCOME_REPORTS = (() => {','window.SIAF_BACKUP = (() => {');
const Q=w.SIAF_REPORT_INBOX,I=w.SIAF_INCOME_REPORTS;
const fh=['Año fiscal','Pliego','UE','Rubro','Meta','Clasificador','Descripción','PIA','PIM','Certificado','Compromiso anual','Devengado'];
const frow=(year=2026,pliego='999 - FICTICIO',ue='001 - PRUEBA')=>[year,pliego,ue,'00. RECURSOS ORDINARIOS','0001','2.3.1.1.1.1','Servicio',1000,1200,900,800,700];
const irow=(year=2025,pliego='999 - FICTICIO',ue='001 - PRUEBA')=>[year,'10. SECTOR',pliego,ue,999,'2. FUENTE','09. RUBRO','1. INGRESOS','3. GRUPO','1. SUB','1. SUBDET','1. ESP','1. ESPDET',50,100,40,...Array(11).fill(0)];
function file(name,sheets){const bytes=new TextEncoder().encode(JSON.stringify(sheets));return {name,size:bytes.length,arrayBuffer:async()=>bytes.buffer};}
const expense=file('ReporteGasto.xlsx',{Detalle:[fh,frow()]}),income=file('archivo_renombrado.xls',{SheetIngreso:[I.fields,irow()]});
const bad=file('malformado.xls',{Data:[['recaudacion_ene','mto_pim'],[10,100]]});
(async()=>{
  const snapshot=JSON.stringify(w.state);
  const e=await Q.inspect(expense),i=await Q.inspect(income);
  assert.equal(e.type,'Gasto');assert.equal(e.scope.year,2026);assert.equal(e.pim,1200);assert.equal(e.count,1);
  assert.equal(i.type,'Ingreso');assert.equal(i.scope.year,2025);assert.equal(i.pim,100);assert.equal(i.count,1);
  assert.equal(JSON.stringify(w.state),snapshot);
  await assert.rejects(()=>Q.inspect({...income,name:'ReporteGasto.xls'}),/nombre sugiere/);
  await assert.rejects(()=>Q.inspect({...expense,name:'ReporteIngreso.xls'}),/nombre sugiere/);
  await assert.rejects(()=>Q.inspect(bad),/Faltan/);
  await assert.rejects(()=>Q.inspect({...expense,name:'otro.pdf'}),/solo admite/);
  await assert.rejects(()=>Q.inspect({...expense,size:0}),/vacío/);
  await assert.rejects(()=>Q.inspect({...expense,size:16*1024*1024+1}),/16 MiB/);
  await assert.rejects(()=>Q.inspect(file('sin_ambito.xls',{Detalle:[fh,frow(2026,'','')]})),/ámbito|verificar/);
  await assert.rejects(()=>Q.inspect(file('mezcla.xls',{Detalle:[fh,frow(),frow(2025)]})),/distintos valores/);
  await assert.rejects(()=>Q.inspect(file('ingreso_duplicado.xls',{Data:[I.fields,irow(),irow()]})),/duplicada/);
  assert.throws(()=>Q.checkBatch(Array(21).fill(expense)),/20 archivos/);
  assert.throws(()=>Q.checkBatch(Array(5).fill({...expense,size:16*1024*1024})),/64 MiB/);
  let dispatch=[];
  Q.bind(async(f,type)=>dispatch.push([f.name,type]));
  const hostile={...bad,name:'<img src=x onerror=alert(1)>.xls'};
  await Q.scan([expense,income,hostile]);
  const view=els['inbox-results'].innerHTML;
  assert(view.includes('2 reconocidos'));assert(view.includes('1 rechazados'));assert(view.includes('2025'));assert(view.includes('2026'));
  assert(view.includes('&lt;img'));assert(!view.includes('<img src=x'));
  await Q.send(0);await Q.send(1);await Q.send(2);
  assert.deepEqual(dispatch,[[expense.name,'Gasto'],[income.name,'Ingreso']]);
  w.state.readonly=true;await Q.send(0);assert.equal(dispatch.length,2);
  Q.clear();w.state.readonly=false;
  // A cancelled asynchronous scan cannot restore a cleared queue.
  let resolve;const delayed={...expense,arrayBuffer:()=>new Promise(r=>resolve=r)};
  const scanning=Q.scan([delayed]);Q.clear();resolve(await expense.arrayBuffer());await scanning;
  assert.equal(els['inbox-results'].innerHTML,'');await Q.send(0);assert.equal(dispatch.length,2);
  w.state.backupBusy=true;await Q.scan([expense]);assert.equal(els['inbox-results'].innerHTML,'');
  assert.equal(JSON.stringify(w.state.rawRows),JSON.stringify([{id:'active',pim:500}]));
  console.log('OK — Bandeja: clasificación por contenido, dos ejercicios, límites, ámbitos, rechazo, escaping, revisión independiente, cancelación, solo lectura y respaldo.');
})().catch(e=>{console.error(e);process.exitCode=1;});
