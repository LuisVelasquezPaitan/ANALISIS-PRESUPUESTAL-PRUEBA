const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('index.html','utf8');
let sheets={};
const XLSX={read:()=>({SheetNames:Object.keys(sheets),Sheets:sheets}),utils:{sheet_to_json:s=>s}};
const els={};
const w={XLSX,state:{scaleFactor:1,expandedKeys:new Set(),entityInfo:{corte:'12',anio:'2026'}},SIAF_CONFIG:{MONTH_META:{12:100},MONTH_NAMES:['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],GENERICAS:{'2.3':'2.3 BIENES Y SERVICIOS'}},SIAF_CC:{getName:()=>'',getPoi:()=>''}};
const context=vm.createContext({window:w,XLSX,document:{getElementById(id){return els[id]||=( {innerHTML:'',value:'',textContent:'',classList:{remove(){},toggle(){}},style:{},addEventListener(){}})}},TextDecoder});
function part(a,b){const start=src.indexOf(a),end=src.indexOf(b,start+a.length);assert(start>=0&&end>start);vm.runInContext(src.slice(start,end),context,{timeout:1000});}
part('window.SIAF_UTILS = {','function getCutKey()');
part('window.SIAF_PARSERS = (() => {','window.SIAF_ANALYTICS = (() => {');
part('window.SIAF_ANALYTICS = (() => {','window.SIAF_PIVOT = (() => {');
part('window.SIAF_PIVOT = (() => {','window.SIAF_SIMULATOR = (() => {');
vm.runInContext('const {formatCurrency,formatMoney,escapeHtml}=window.SIAF_UTILS; let pendingUploadPayload=null;',context);
part('function closeUploadValidationModal() {','function commitUploadPayload(payload) {');
const p=w.SIAF_PARSERS,a=w.SIAF_ANALYTICS;
const headers=['Año fiscal','Pliego','UE','Rubro','Meta','Clasificador','Descripción','PIA','PIM','Certificado','Compromiso anual','Devengado','Girado','Pagado','mto_devenga01','mto_devenga02','mto_at_comp01','Compromiso'];
const row=(meta='0001',partida='2.3.1.1.1.1',changes={})=>{
 const values=[2026,'001','001','00. RECURSOS ORDINARIOS',meta,partida,'Servicio',1000,1200,900,800,700,500,400,300,300,350,600];
 Object.entries(changes).forEach(([k,v])=>{const i=headers.indexOf(k);assert(i>=0,k);values[i]=v;});return values;
};
async function parse(sheetMap,file='test.xlsx',ref=false){sheets=sheetMap;return p.parseFile({name:file,arrayBuffer:async()=>new ArrayBuffer(0)},ref);}
const combine=(results,ref=false)=>p.combineImports(results,[],ref);
let n=0;
async function test(name,fn){await fn();console.log('OK '+name);n++;}
(async()=>{
 await test('Monedas: ambos formatos, ceros, negativos, inválidos',()=>{
   for(const [str,num] of [['S/ 1,234.56',1234.56],['S/ 1.234,56',1234.56],['(1.234,56)',-1234.56],['-S/ 50.25',-50.25],['−15,25',-15.25],['1.234',1234],['0',0],['1 234,56',1234.56],['',null],['N/A',null],['ABC123',null],['1,23,4',null],['-',null],['0.125',null]])assert.equal(p.parseImportAmount(str),num,str);
 });
 await test('Encabezado desplazado, total rotulado y encabezado repetido',async()=>{
  const subtotal=row('TOTAL','',{'PIM':1200});
  const res=await parse({Detalle:[['REPORTE DE GASTOS'],[],headers,row(),headers,subtotal]});
  const payload=combine([res]);assert(payload.report.ok);assert.equal(res.records.length,1);assert.equal(res.diagnostics.totalRowsSkipped,1);assert.equal(payload.report.sumPim,1200);assert.equal(res.records[0].sourceRef.row,4);
 });
 await test('Acumulado prevalece; discrepancia visible',async()=>{
  const res=await parse({Detalle:[headers,row()]});
  assert.equal(res.records[0].devengado,700);assert.equal(res.records[0].compromiso,600);assert.equal(res.records[0].monthlyDev[0],300);assert(res.diagnostics.warnings.some(s=>s.includes('Devengado acumulado vs. suma mensual')));assert(combine([res]).report.ok);
 });
 await test('Suma mensual si acumulado no está informado; meses no disponibles',async()=>{
  const res=await parse({Detalle:[headers,row('0001','2.3.1.1.1.1',{'Devengado':'','mto_devenga02':''})]});
  assert.equal(res.records[0].devengado,300);
  assert.equal(res.records[0].monthlyDevMask[1],false);assert.equal(a.monthlyCoverage(res.records).counts[1],0);
  assert(combine([res]).report.ok);
 });
 await test('No usar PIA como PIM; Saldo PIM no es PIM',async()=>{
  const h=headers.slice();h[h.indexOf('PIM')]='Saldo PIM';const res=await parse({Detalle:[h,row()]});
  assert(!combine([res]).report.ok);assert(res.diagnostics.errors.some(x=>x.includes('PIM')));
 });
 await test('PIM o fase obligatoria con texto inválido bloquea',async()=>{
  const res=await parse({Detalle:[headers,row(),row('0002','2.3.1.1.1.2',{'PIM':'1200ABC'})]});
  const payload=combine([res]);assert(!payload.report.ok);assert.equal(payload.allRecords.length,1);assert.equal(res.diagnostics.invalidRows,1);
 });
 await test('No convertir ausencia en cero: PIA, Certificado, CA y Dev',async()=>{
  for(const col of ['PIA','Certificado','Compromiso anual','Devengado']){
    const changes={[col]:''}; if(col==='Devengado'){changes.mto_devenga01='';changes.mto_devenga02='';}
    const res=await parse({Detalle:[headers,row('0001','2.3.1.1.1.1',changes)]});assert(!combine([res]).report.ok,col);
  }
  const res=await parse({Detalle:[headers,row('0001','2.3.1.1.1.1',{'PIA':0,'Certificado':0,'Compromiso anual':0,'Devengado':0})]});assert(combine([res]).report.ok);
 });
 await test('No inventar Meta, preservar códigos con ceros',async()=>{
  const invalid=await parse({Detalle:[headers,row('','2.3.1.1.1.1')]});assert(!combine([invalid]).report.ok);
  const valid=await parse({Detalle:[headers,row(7,'2.3.1.1.1.1')]});assert.equal(valid.records[0].metaCode,'0007');
 });
 await test('Clasificador directo y de seis componentes',async()=>{
  const h=['sec_func','rubro','tipo_transaccion','generica','subgenerica','subgenerica_det','especifica','especifica_det','mto_pia','mto_pim','mto_certificado','mto_compro_anual','mto_devenga'];
  const res=await parse({Detalle:[h,['0003','00',2,3,1,1,1,99,100,200,150,120,90]]});
  assert(combine([res]).report.ok);assert.equal(res.records[0].partida,'2.3.1.1.1.99');
 });
 await test('Duplicados iguales bloquean, partidas repetidas distintas se conservan',async()=>{
  const same=await parse({Detalle:[headers,row(),row()]});assert(!combine([same]).report.ok);assert.equal(combine([same]).report.duplicates,1);
  const different=await parse({Detalle:[headers,row(),row('0001','2.3.1.1.1.1',{'PIM':1500})]});
  assert(combine([different]).report.ok);assert.equal(combine([different]).report.repeatedKeys,1);
  assert.equal(combine([different]).report.sumPim,2700);
 });
 await test('Duplicado entre dos archivos de la misma entidad',async()=>{
  const first=await parse({Detalle:[headers,row()]},'A.xlsx');
  const second=await parse({Detalle:[headers,row('0001','2.3.1.1.1.1',{'Rubro':'00'})]},'B.xlsx');
  const result=combine([first,second]);assert(!result.report.ok);assert.equal(result.report.duplicates,1);assert(result.lastDiagnostics.lastFileName.includes('A.xlsx + B.xlsx'));
 });
 await test('Jerarquía padre-detalle mezclada',async()=>{
  const res=await parse({Detalle:[headers,row('0001','2.3'),row('0001','2.3.1.1.1.1')]});
  assert(!combine([res]).report.ok);assert.equal(combine([res]).report.hierarchyConflicts,1);
 });
 await test('Hoja resumen ignorada; diagnósticos por cada hoja',async()=>{
  const res=await parse({Resumen:[['PIM','Devengado'],[1200,700]],Detalle:[headers,row()]});
  assert(combine([res]).report.ok);assert.equal(res.records.length,1);assert(res.diagnostics.warnings.some(x=>x.includes('Resumen')));
 });
 await test('Una hoja con detalle pero campos insuficientes bloquea toda la carga',async()=>{
  const res=await parse({Detalle:[headers,row()],Incompleta:[['Meta','Clasificador','PIM'],['0002','2.3.1.1.1.2',1000]]});
  assert(!combine([res]).report.ok);assert(res.diagnostics.errors.some(x=>x.includes('Incompleta')));
 });
 await test('Encabezado duplicado de PIM',async()=>{
  const res=await parse({Detalle:[[...headers,'PIM'],[...row(),1500]]});assert(!combine([res]).report.ok);assert(res.diagnostics.errors.some(x=>x.includes('encabezados ambiguos')));
 });
 await test('Año fiscal o ámbito diferente impide consolidar',async()=>{
  const res=await parse({Detalle:[headers,row(),row('0002','2.3.1.1.1.2',{'Año fiscal':2025})]});assert(!combine([res]).report.ok);
 });
 await test('Carga de referencia MEF conserva PIM y Devengado sin exigir otras fases',async()=>{
  const res=await parse({Ref:[['Meta','Clasificador','PIM','Devengado'],['0001','2.3.1.1.1.1',1000,600]]},'MEF.xlsx',true);
  assert(combine([res],true).report.ok);assert.equal(res.records[0].devengado,600);
 });
 await test('TXT cinco importes, sin meta bloquea y seis importes bloquean',()=>{
  const good=p.parsePlainTextLines(['00. RECURSOS ORDINARIOS','Meta: 0001 SERVICIOS','2.3.1.1.1.1 Servicio 1000 1200 900 800 700'],'ok.txt','TXT');
  assert(combine([good]).report.ok);assert.equal(good.records[0].devengado,700);assert.equal(good.records[0].giradoDisponible,false);
  const missing=p.parsePlainTextLines(['2.3.1.1.1.1 Servicio 1000 1200 900 800 700'],'sinmeta.txt','TXT');assert(!combine([missing]).report.ok);
  const ambiguous=p.parsePlainTextLines(['Meta: 0001 SERVICIOS','2.3.1.1.1.1 Servicio 1000 1200 900 800 700 600'],'ambiguo.txt','TXT');assert(!combine([ambiguous]).report.ok);
 });
 await test('Tesorería y matriz mensual no muestran ficticios ceros',async()=>{
  const res=await parse({Detalle:[headers,row('0001','2.3.1.1.1.1',{'Girado':'','Pagado':'','mto_devenga01':'','mto_devenga02':''})]});
  assert(combine([res]).report.ok);
  assert.equal(a.formatFloatingDebt(a.computeTotals(res.records)),'No disponible');
  w.SIAF_PIVOT.renderTreasuryTable('tesoreria',res.records);assert(els.tesoreria.innerHTML.includes('No disponible'));
  w.SIAF_PIVOT.renderMonthlyMatrixTable('mensual',res.records);assert(els.mensual.innerHTML.includes('—'));assert(els.mensual.innerHTML.includes('700.00'));
 });
 await test('Validación modal bloquea botón con error y mantiene diagnóstico',async()=>{
  const bad=await parse({Detalle:[headers,row(),row()]});
  context.payload=combine([bad]);
  vm.runInContext('openUploadValidationModal(payload)',context);
  assert.equal(els['btn-confirm-upload'].disabled,true);assert(els['upload-validation-body'].innerHTML.includes('duplicados exactos'));
  const ok=await parse({Detalle:[headers,row()]});context.payload=combine([ok]);vm.runInContext('openUploadValidationModal(payload)',context);
  assert.equal(els['btn-confirm-upload'].disabled,false);
 });
 console.log('TOTAL '+n+' escenarios de importación/validación correctos.');
})().catch(e=>{console.error(e);process.exitCode=1;});
