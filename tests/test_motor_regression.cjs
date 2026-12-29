const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const src = fs.readFileSync('index.html','utf8');
const els={};
const w = {state:{scaleFactor:1,filteredRows:[],entityInfo:{corte:'12',anio:'2026'}},SIAF_CONFIG:{MONTH_META:{6:50,12:100},MONTH_NAMES:[],GENERICAS:{'2.3':'2.3 BIENES Y SERVICIOS'}},SIAF_CC:{getName:()=>'',getPoi:()=>''}};
let workbookRows=[];
const XLSX={read:()=>({SheetNames:['Test'],Sheets:{Test:{}}}),utils:{sheet_to_json:()=>workbookRows}};
w.XLSX=XLSX;
const context=vm.createContext({window:w,XLSX,TextDecoder,document:{getElementById(id){return els[id] ||= {value:'',innerHTML:'',textContent:'',classList:{remove(){}},style:{},addEventListener(){}};}},getCutKey:()=> '2026-12',getIncomeStore:()=>({})});
function part(start,end) {
 const a=src.indexOf(start), b=src.indexOf(end,a+start.length);
 assert(a>=0&&b>a); vm.runInContext(src.slice(a,b),context,{timeout:1000});
}
part('window.SIAF_UTILS = {','function getCutKey()');
part('window.SIAF_PARSERS = (() => {','window.SIAF_ANALYTICS = (() => {');
part('window.SIAF_ANALYTICS = (() => {','window.SIAF_PIVOT = (() => {');
part('window.SIAF_PIVOT = (() => {','window.SIAF_SIMULATOR = (() => {');
part('window.SIAF_REPORTS = (() => {','(function () {\n      const { formatCurrency');
vm.runInContext('const {formatCurrency,formatMoney,escapeHtml}=window.SIAF_UTILS; let currentDetailRows=[], detailChartInstance=null;',context);
part('window.openDetailModal = function','function closeUploadValidationModal()');
part('function renderRoClosureBoard(rows, info) {','function refreshAllModules(forceTab=false) {');
const a=w.SIAF_ANALYTICS, u=w.SIAF_UTILS;
const mk=(id,other={})=>({id:String(id),metaCode:'0001',partida:'2.3.1.1.1.1',generica:'2.3 BIENES Y SERVICIOS',descripcion:'Prueba',fuente:'00.RECURSOS ORDINARIOS',pia:1000,pim:1000,certificado:950,compromisoAnual:900,compromiso:900,devengado:800,girado:700,pagado:700,...other});
let passes=0;
function test(name,fn){fn();console.log('OK '+name);passes++;}
async function asyncTest(name,fn){await fn();console.log('OK '+name);passes++;}
function report(rows){return w.SIAF_REPORTS.buildExecutiveReportHtml(rows,{corte:'12',anio:'2026'});}
function board(rows){context.rows=rows;vm.runInContext("renderRoClosureBoard(rows,{corte:'12'})",context,{timeout:1000});return els['ro-closure-board'].innerHTML;}
function detail(rows){w.state.filteredRows=rows;w.openDetailModal('2.3 BIENES Y SERVICIOS','generica');return els['modal-detail-body'].innerHTML;}
const fmt=v=>u.formatCurrency(v);
(async()=>{
test('RO: formatos de etiqueta 00, 0 y nombre',()=>{
 for(const fuente of ['00.RECURSOS ORDINARIOS','00','0','00 - Recursos Ordinarios','RECURSOS ORDINARIOS','1. RECURSOS ORDINARIOS',0]) assert(a.isRO({fuente}),String(fuente));
 for(const fuente of ['001.OTRO','09.RECURSOS DIRECTAMENTE RECAUDADOS','SIN FUENTE IDENTIFICADA','',null,'100']) assert(!a.isRO({fuente}),String(fuente));
 assert(a.isRO({rubro:'00',fuente:''}));
});
const mixed=[mk(1),mk(2,{fuente:'0',pim:100,certificado:105,compromisoAnual:110,devengado:150,girado:200,pagado:200}),mk(3,{fuente:'09.RECURSOS DIRECTAMENTE RECAUDADOS',pim:1000,certificado:900,compromisoAnual:800,devengado:750,girado:700,pagado:700})];
test('RO: no compensar saldos positivos con negativos; tablero e informe iguales',()=>{
 const t=a.computeTotals(mixed);
 assert.equal(t.pimRO,1100); assert.equal(t.devengadoRO,950); assert.equal(t.riesgoRO,200); assert.equal(t.pendienteDevRO,100); assert.equal(t.deudaFlotante,150);
 assert(report(mixed).includes('Riesgo de reversión RO (00): <strong>'+fmt(200)+'</strong>'));
 assert(board(mixed).includes('SALDO RO POR DEVENGAR</div><div class="font-bold num-col text-rose-800 mt-0.5">'+fmt(200)+'</div>'));
 assert(board(mixed).includes('COMP. ANUAL PEND. DEV.</div><div class="font-bold num-col text-amber-900 mt-0.5">'+fmt(100)+'</div>'));
});
test('deuda flotante: detalle coincide con resumen e informe',()=>{
 assert(detail(mixed).includes('Deuda Flotante (Dev-Gir)</div><div class="font-bold num-col text-rose-800">'+fmt(150)));
 assert(report(mixed).includes('Deuda Flotante: 2 ('+fmt(150)+').'));
});
test('deuda parcial, no disponible y cero informado son distintos',()=>{
 const absent=mk(4,{girado:800,giradoDisponible:false,pagadoDisponible:false});
 const partial=a.computeTotals([mk(1),absent]);
 assert.equal(partial.deudaFlotante,100); assert.equal(a.formatFloatingDebt(partial),fmt(100)+' (parcial)');
 assert.equal(a.formatFloatingDebt(a.computeTotals([absent])),'No disponible'); assert.equal(a.getAuditFlags(absent).deudaFlot,false);
 assert.equal(a.formatFloatingDebt(a.computeTotals([mk(1,{girado:800})])),fmt(0));
 assert.equal(a.formatFloatingDebt(a.computeTotals([mk(1,{girado:0})])),fmt(800));
 assert(detail([absent]).includes('Girado: No disponible'));
});
test('fuente desconocida: cobertura parcial o no disponible',()=>{
 const unknown=mk(4,{fuente:''});
 assert.equal(a.computeTotals([unknown]).riesgoRO,0); assert.equal(a.formatRiskRO(a.computeTotals([unknown])),'No disponible');
 assert.equal(a.formatRiskRO(a.computeTotals([mk(1),unknown])),fmt(200)+' (parcial)');
 assert(report([mk(1),unknown]).includes('Riesgo de reversión RO (00): <strong>'+fmt(200)+' (parcial)</strong>'));
 assert(board([unknown]).includes('Sin registros RO identificados'));
 assert(w.SIAF_PIVOT.groupRows([unknown],'fuente')[0].key==='SIN FUENTE IDENTIFICADA');
});
test('alerta de un céntimo y no alertas por coma flotante',()=>{
 const r=mk(4,{pim:100,certificado:100.01,compromisoAnual:100,compromiso:99,devengado:90,girado:89.99,pagado:89});
 assert.equal(a.getAuditFlags(r).incons,true); assert.equal(a.detectAnomalies([r]).length,1); assert.equal(a.getAuditFlags(r).deudaFlot,true); assert.equal(a.computeTotals([r]).deudaFlotante,0.01);
 const precise=mk(5,{pim:.1+.2,certificado:.3,compromisoAnual:.3,compromiso:.3,devengado:.3,girado:.3,pagado:.3});
 assert.equal(a.getAuditFlags(precise).incons,false);
 const missing=mk(6,{girado:900,giradoDisponible:false,pagado:1000,pagadoDisponible:false});
 assert.equal(a.getAuditFlags(missing).incons,false);
});
test('proyección: junio, diciembre y saldo proyectado negativo',()=>{
 const t=a.computeTotals([mk(1,{pim:1000,devengado:600})]);
 const p=a.computeProjection(t,'6'); assert.equal(p.mesesRest,6); assert.equal(p.proyeccionAnual,1200); assert.equal(p.saldoProy,-200); assert(Math.abs(p.ritmoReq-400/6)<1e-8);
 const d=a.computeProjection(t,'12'); assert.equal(d.ritmoReq,null); assert.equal(d.saldoProy,400);
});
test('regresión: saldos negativos corregidos en revisión 01',()=>{
 const r=mk(7,{pim:1000,certificado:1050,compromisoAnual:1100,devengado:1150,girado:1000});
 assert(report([r]).includes('Saldo por devengar: <strong>'+fmt(-150)+'</strong> · Brecha Cert.-Dev.: <strong>'+fmt(-100)+'</strong>'));
 assert(detail([r]).includes('Comp. Anual - Dev.</div><div class="font-bold num-col text-amber-900">'+fmt(-50)));
 const g=w.SIAF_PIVOT.groupRows([r],'generica')[0]; assert.equal(g.pimPorEjec,-150); assert.equal(g.canualMenosDev,-50);
});
test('TXT: encabezado ausente no equivale a RO; encabezado correcto se reconoce',()=>{
 const no=w.SIAF_PARSERS.parsePlainTextLines(['2.3.1.1.1.1 SERVICIO 1000 900 800 700 600']);
 assert.equal(no.records.length,1); assert.equal(no.records[0].fuente,'SIN FUENTE IDENTIFICADA'); assert.equal(no.records[0].giradoDisponible,false);
 assert.equal(a.formatFloatingDebt(a.computeTotals(no.records)),'No disponible');
 const si=w.SIAF_PARSERS.parsePlainTextLines(['00. RECURSOS ORDINARIOS','2.3.1.1.1.1 SERVICIO 1000 900 800 700 600']);
 assert(a.isRO(si.records[0])); assert.equal(si.records[0].giradoDisponible,false);
});
await asyncTest('Excel: fuente desconocida, giro 0, faltante, texto inválido y acumulado alternativo',async()=>{
 workbookRows=[
 ['rubro','sec_func','partida','pia','pim','certificado','compromiso anual','devengado','girado','mto_girado01','pagado'],
 [0,'0001','2.3.1.1.1.1',100,100,100,80,70,0,'',0],
 ['','0002','2.3.1.1.1.1',100,100,100,80,70,'','',''],
 ['09','0003','2.3.1.1.1.1',100,100,100,80,70,'N/A','',''],
 ['00','0004','2.3.1.1.1.1',100,100,100,80,70,60,'',50],
 ['00','0005','2.3.1.1.1.1',100,100,100,80,70,60,55,50]
 ];
 const p=await w.SIAF_PARSERS.parseFile({name:'test.xlsx',arrayBuffer:async()=>new ArrayBuffer(0)});
 const r=p.records;
 assert.equal(r.length,5); assert(a.isRO(r[0])); assert.equal(r[0].girado,0); assert.equal(r[0].giradoDisponible,true);
 assert.equal(r[1].fuente,'SIN FUENTE IDENTIFICADA'); assert.equal(r[1].giradoDisponible,false); assert.equal(r[2].giradoDisponible,false);
 assert.equal(r[3].girado,60); assert.equal(r[3].giradoDisponible,true); assert.equal(r[4].girado,60);
 assert.equal(a.computeTotals(r).deudaFlotante,90); assert(p.diagnostics.warnings.some(x=>x.includes('2 registros sin Girado')));
});
console.log('TOTAL '+passes+' escenarios satisfactorios.');
})().catch(e=>{console.error(e);process.exitCode=1;});
