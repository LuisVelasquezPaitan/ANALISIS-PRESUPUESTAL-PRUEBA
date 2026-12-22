'use strict';
// Únicamente datos sintéticos: prueba el motor nuevo junto con los módulos existentes.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const w={state:{entityInfo:{pliego:'999. PRUEBA',ue:'001',anio:'2026',corte:'12'},diagnostics:{lastFileName:'sintetico.xls'},rawRows:[],readonly:false},SIAF_CONFIG:{MONTH_NAMES:[],MONTH_META:{12:100}},SIAF_CC:{getName:k=>k==='0001'?'Centro de prueba':''}};
const ctx=vm.createContext({window:w,TextEncoder,TextDecoder,document:{getElementById(){return null;}},alert:()=>{}});
function part(a,b){const i=html.indexOf(a),j=html.indexOf(b,i+a.length);assert(i>=0&&j>i,a);vm.runInContext(html.slice(i,j),ctx);}
part('window.SIAF_RELEASE = (() => {','window.SIAF_CONFIG = {');
part('window.SIAF_EXCEL = (() => {','window.SIAF_CC = (() => {');
part('window.SIAF_UTILS = {','function getCutKey()');
part('window.SIAF_PARSERS = (() => {','window.SIAF_ANALYTICS = (() => {');
part('window.SIAF_REPORT_AUTOMATION = (() => {','window.SIAF_MANAGEMENT = (() => {');
part('window.SIAF_MANAGEMENT = (() => {','window.SIAF_BACKUP = (() => {');
const m=w.SIAF_MANAGEMENT,info=w.state.entityInfo,diag=w.state.diagnostics;
const row=(id,o={})=>({id:String(id),sourceRef:{pliego:'999',ue:'001',anio:'2026'},metaCode:'0001',metaKind:'sec_func',actividadObra:'Actividad sintética',fuente:'00.RECURSOS ORDINARIOS',pia:100,pim:100,certificado:80,compromisoAnual:70,compromiso:65,devengado:60,girado:50,pagado:40,...o});
const rows=[row(1),row(2,{metaCode:'0002',pim:300,devengado:250}),row(3,{metaKind:'meta',pim:50,devengado:20}),row(4,{metaKind:'none',metaCode:'',pim:0,devengado:0}),row(5,{pim:20,devengado:30})];
const a={scope:{Referencia_avance_pct:90,Tipo_referencia:'Meta manual declarada'},summary:[
 {Id:'a',Prioridad:'Media',Meta:'0001',Rubro:'00',Importe:500,Regla:'Sintética',Accion_sugerida:'Revisar'},
 {Id:'b',Prioridad:'Crítica',Meta:'0002',Rubro:'00',Importe:null,Regla:'Sintética',Accion_sugerida:'Revisar'},
 {Id:'c',Prioridad:'Alta',Meta:'0001',Rubro:'00',Importe:10,Regla:'Sintética',Accion_sugerida:'Revisar'},
 {Id:'d',Prioridad:'Alta',Meta:'0001',Rubro:'00',Importe:100,Regla:'Sintética',Accion_sugerida:'Revisar'}]};
const c={meta:{Corte:'2026-12-21',Metodo:'Sintético',Dias_restantes:10},summary:[{Escenario:'Moderado',Devengado_estimado:400,Avance_estimado_pct:85,Saldo_no_ejecutado:70}]};
const before=JSON.stringify(rows),d=m.analyze(rows,info,diag,a,c,w.SIAF_CC.getName);
assert(d.ok);assert.equal(JSON.stringify(rows),before);assert.equal(d.total.pim,47000);assert.equal(d.total.devengado,36000);assert.equal(d.total.remaining,11000);
assert(Math.abs(d.total.advance-360/470*100)<1e-12);
assert.equal(d.groups.length,4);assert.equal(d.groups.reduce((n,g)=>n+g.pim,0),d.total.pim);
assert.equal(d.groups.reduce((n,g)=>n+g.remaining,0),11000);
assert.equal(d.groups.find(g=>g.key==='0001').label,'Centro de prueba');assert.notEqual(d.groups.find(g=>g.key==='meta:0001').label,'Centro de prueba');
assert.equal(d.unaccredited,2);assert.equal(d.groups.find(g=>g.key==='?').advance,null);
assert.equal(d.groups[0].key,'0002');assert.equal(m.sortGroups(d.groups,'avance')[0].key,'meta:0001');assert.equal(m.sortGroups(d.groups,'avance').at(-1).key,'?');
assert.deepEqual(Array.from(d.alerts,a=>a.Id),['b','d','c','a']);assert.equal(d.counts.Alta,2);
assert.equal(d.scenarios,c);assert.equal(d.gaps[0].value,7000);
console.log('OK: montos a céntimos, avance ponderado, saldo neto, identidad, ranking, prioridad y escenario compartido.');
const partial=m.analyze([row(1),row(2,{metaCode:'0002',devengadoDisponible:false,girado:null})],info,diag,null,null);
assert(partial.ok);assert.equal(partial.total.devengado,null);assert.equal(partial.total.remaining,null);assert.equal(partial.total.advance,null);
assert.equal(partial.groups.at(-1).key,'0002');assert.equal(partial.gaps.find(g=>g.a==='devengado').value,null);
assert.equal(partial.counts,null);assert.equal(partial.scenarios,null);assert(partial.warnings.some(x=>x.includes('incompleta')));
const zero=m.analyze([row(1,{pim:0,devengado:0})],info,diag,a,null);assert.equal(zero.total.advance,null);assert.equal(zero.total.remaining,0);
const negative=m.analyze([row(1,{pim:10,devengado:20})],info,diag,a,null);assert.equal(negative.total.remaining,-1000);
assert.equal(m.analyze([],info,diag).empty,true);assert.equal(m.analyze(rows,{...info,pliego:'123'},diag).ok,false);
assert.equal(m.analyze([row(1,{monthlyDev:[0,0,0,0,0,0,0,0,0,0,0,1]})],{...info,corte:'11'},diag).ok,false);
const demo=m.analyze(rows,info,{lastFileType:'DEMO'},a,c);assert(demo.scope.demo);assert.equal(m.workbook(demo),null);
console.log('OK: cobertura incompleta, PIM cero, saldos negativos, periodo, demo y falta de alertas/escenarios.');
const specs=m.workbook(d);assert.equal(specs.length,7);assert(specs[1].totalLast);assert.equal(specs[1].rows.at(-1).PIM,470);assert.equal(specs[1].rows.at(-1).Saldo_neto,110);
const partialSpecs=m.workbook(partial);assert.equal(partialSpecs[1].rows.at(-1).Devengado,null);assert.match(partialSpecs[3].rows[0].Estado,/confirme/);
const zip=Buffer.from(w.SIAF_EXCEL.build(specs,w.SIAF_EXCEL.context('Prueba')));
assert.equal(zip.readUInt32LE(0),0x04034b50);assert(zip.includes(Buffer.from('Ranking_Centros')));assert(zip.includes(Buffer.from('Supuestos_Cierre')));assert(zip.includes(Buffer.from('0001')));
w.state.rawRows=rows;w.state.filteredRows=[];w.state.simulator={notes:[{fake:true}]};w.SIAF_ALERTS={exportData:()=>a};w.SIAF_CLOSURE={exportData:()=>c};
assert.equal(m.current().total.pim,47000);assert.equal(m.current().total.devengado,36000);
w.state.readonly=true;assert.equal(m.exportExcel(),false);w.state.readonly=false;
console.log('OK: XLSX OOXML, totalidad real independiente de filtros/notas y bloqueo de exportación en solo lectura.');
