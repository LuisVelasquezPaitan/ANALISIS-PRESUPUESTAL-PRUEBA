'use strict';
// Datos completamente sintéticos. No se consulta red ni se publica información real.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const w={SIAF_CONFIG:{MONTH_NAMES:[],MONTH_META:{}},state:{},SIAF_CC:{getName:k=>'Centro '+k,getPoi:()=>'',getAll:()=>({})}};
const ctx=vm.createContext({window:w,TextEncoder,TextDecoder,document:{getElementById:()=>null},alert:()=>{},console});
function part(a,b){let i=html.indexOf(a),j=html.indexOf(b,i+a.length);assert(i>=0&&j>i,a);vm.runInContext(html.slice(i,j),ctx);}
part('window.SIAF_RELEASE = (() => {','window.SIAF_CONFIG = {');
part('window.SIAF_EXCEL = (() => {','window.SIAF_CC = (() => {');
part('window.SIAF_UTILS = {','function getCutKey()');
part('window.SIAF_PARSERS = (() => {','window.SIAF_ANALYTICS = (() => {');
part('window.SIAF_ANALYTICS = (() => {','window.SIAF_PIVOT = (() => {');
part('window.SIAF_PIVOT = (() => {','window.SIAF_SIMULATOR = (() => {');
part('window.SIAF_CLOSURE = (() => {','window.SIAF_REPORTS = (() => {');
part('window.SIAF_REPORT_AUTOMATION = (() => {','window.SIAF_BACKUP = (() => {');
const I=w.SIAF_INVESTMENTS,H=w.SIAF_HISTORY,info={pliego:'999. PRUEBA',ue:'001',anio:'2026',corte:'2'},diag={lastFileName:'Prueba-2026-02-21.xls'};
const row=(id,o={})=>({id,sourceRef:{pliego:'999',ue:'001',anio:'2026'},metaKind:'sec_func',metaCode:'0001',fuente:'00. RECURSOS ORDINARIOS',rubroDisponible:true,partida:'2.6.1.1.1.1',tipoProdProy:'2.PROYECTO',productoProyecto:'0123456. Proyecto <prueba>',pia:100,pim:100,certificado:90,compromisoAnual:80,compromiso:70,devengado:60,girado:40,pagado:30,monthlyDev:[30,30,...Array(10).fill(0)],monthlyDevMask:Array(12).fill(true),...o});
const base=[row('a'),row('b',{partida:'2.3.1.1.1.1',fuente:'18. CANON'}),row('c',{tipoProdProy:'3.PRODUCTO',productoProyecto:'0123456. Producto'}),row('d',{productoProyecto:'12345678. No acreditado'}),row('e',{tipoProdProy:'3.PRODUCTO',partida:'2.60.1.1.1.1'}),row('f',{productoProyecto:'7654321. Solo base'})];
const final=[row('g',{devengado:65,monthlyDev:[30,35,...Array(10).fill(0)]}),row('h',{partida:'2.3.1.1.1.1',productoProyecto:'0123456. Otro nombre',fuente:'18. CANON',devengadoDisponible:false}),row('i',{tipoProdProy:'3.PRODUCTO',productoProyecto:'0123456. Producto'}),row('j',{productoProyecto:'12345678. No acreditado'}),row('k',{tipoProdProy:'3.PRODUCTO',partida:'2.60.1.1.1.1'}),row('l',{productoProyecto:'1234567. Solo final',devengado:0,monthlyDev:Array(12).fill(0)})];
const before=JSON.stringify(final),v=I.analyze(final,info,diag,80);
assert(v.ok,v.error);assert.equal(v.total.rows,4);assert.equal(v.known.rows,3);assert.equal(v.other.rows,1);assert.equal(v.total.pim,40000);assert.equal(v.known.pim,30000);assert.equal(v.other.pim,10000);assert.equal(v.total.devengado,null);
const g=v.projects.find(x=>x.key==='0123456');assert.equal(g.total.rows,2);assert.equal(g.total.pim,20000);assert.equal(g.total.devengado,null);assert.equal(g.advance,null);assert(g.alerts.some(x=>x.rule==='Cobertura incompleta'));assert(g.alerts.some(x=>x.rule==='Denominaciones diferentes'));
assert(!v.projects.some(x=>x.key==='OTROS_26'));assert.equal(v.projects.find(x=>x.key==='SIN_CODIGO').total.rows,1);assert(v.rows.every(I.isProject));
assert(v.projects.find(x=>x.key==='1234567').alerts.some(x=>x.rule==='Sin devengado neto'));
assert.equal(I.code(row('x',{productoProyecto:'0000000. Vacío'})),null);
// La clasificación se basa en el tipo presupuestal, no en genérica, texto ni longitud del código.
const example=[row('pre',{productoProyecto:'2001621. ESTUDIOS DE PRE-INVERSION',partida:'2.3.2.7.1.1'}),row('activity',{tipoProdProy:'3.PRODUCTO',productoProyecto:'3000001. ACCIONES COMUNES'}),row('product',{tipoProdProy:'3.PRODUCTO',productoProyecto:'3999999. SIN PRODUCTO'}),row('unknown',{tipoProdProy:'',productoProyecto:'2001621. ESTUDIOS DE PRE-INVERSION'}),row('otherType',{tipoProdProy:'1.ACTIVIDAD',productoProyecto:'3000797. INFRAESTRUCTURA Y EQUIPAMIENTO ADECUADOS'})];
const onlyProjects=I.analyze(example,info,diag,80);
assert(onlyProjects.ok);assert.equal(onlyProjects.total.rows,1);assert.equal(onlyProjects.total.pim,10000);assert.equal(onlyProjects.projects[0].cui,'2001621');assert.equal(I.identity(example[1]),null);assert(!I.code(example[3]));assert.equal(onlyProjects.institution.rows,5);
const onlyBook=I.workbook(onlyProjects);assert(onlyBook[1].rows.every(x=>x.Codigo==='2001621'));assert(onlyBook[2].rows.every(x=>x.Tipo==='2.PROYECTO'));assert.equal(onlyBook[2].rows[0].Clasificador,'2.3.2.7.1.1');
assert(!I.analyze(final,{...info,ue:'004'},diag).ok);assert(!I.analyze(final,info,{...diag,lastFileType:'DEMO'}).ok);assert(!I.analyze(final,info,diag,101).ok);
const cat=H.catalog({rawRows:final,entityInfo:info,diagnostics:diag,snapshots:[{id:'a',title:'Base',rows:base,...info,diagnostics:{lastFileName:'Prueba-2026-02-20.xls'}},{id:'b',rows:base,...info,ue:'002'}]});
assert.equal(cat.items.length,2);assert.equal(cat.excluded.length,1);
const comp=I.compare(cat,'snap:a','2026-02-20','2026-02-21',true,80);assert(comp.ok,comp.error);assert.equal(comp.days,1);
assert.equal(comp.groups.find(x=>x.key==='0123456').devDelta,null);assert.equal(comp.groups.find(x=>x.key==='0123456').pimDelta,0);assert.equal(comp.groups.find(x=>x.key==='7654321').status,'Solo base');assert.equal(comp.groups.find(x=>x.key==='7654321').devDelta,null);assert.equal(comp.groups.find(x=>x.key==='1234567').status,'Solo final');assert.equal(comp.groups.find(x=>x.key==='1234567').devDelta,null);
assert(!I.compare(cat,'snap:a','2026-02-20','2026-02-21',false,80).ok);assert(!I.compare(cat,'snap:a','2026-02-30','2026-02-21',true,80).ok);assert(!I.compare(cat,'snap:a','2026-02-22','2026-02-21',true,80).ok);
const vs=I.analyze(base,info,diag,80);assert(vs.ok);assert.equal(vs.known.advance,60);assert.equal(vs.projects.find(g=>g.key==='0123456').monthly.match,true);
assert.equal(JSON.stringify(final),before);
const wb=I.workbook(v,comp);assert.equal(wb.length,8);assert.equal(wb[1].rows.find(x=>x.Codigo==='0123456').Devengado,null);assert.equal(wb[2].rows.length,4);assert.equal(wb[6].rows.find(x=>x.Codigo==='7654321').Variacion_Devengado,null);
const ficha=I.workbook(v,comp,'0123456');assert.equal(ficha[1].rows.length,1);assert.equal(ficha[2].rows.length,2);assert.equal(ficha[3].rows.length,2);assert.equal(ficha[6].rows.length,1);assert.equal(I.workbook(v,comp,'unknown'),null);
// La ficha usa título corto y conserva la denominación íntegra en el contexto.
const longName='2328946. MEJORAMIENTO DEL SERVICIO ADMINISTRATIVO CENTRAL DE LA UNIVERSIDAD NACIONAL DE PRUEBA EN LA CIUDAD DE PRUEBA, DISTRITO DE PRUEBA, PROVINCIA DE PRUEBA, DEPARTAMENTO DE PRUEBA';
const long=I.analyze([row('long',{productoProyecto:longName})],info,diag,80);
const longSpec=I.workbook(long,null,'2328946');
assert.equal(longSpec[0].title,'Ficha financiera — código 2328946');
assert.equal(longSpec[0].subtitle,longName);
const longZip=Buffer.from(w.SIAF_EXCEL.build(longSpec,{entity:'999. ENTIDAD SINTÉTICA / 001. UNIDAD EJECUTORA SINTÉTICA',period:'2026',source:'Sintético',note:'No oficial'})).toString();
assert(longZip.includes(longName));assert(longZip.includes('Ficha financiera — código 2328946'));
const titleHeight=Number(longZip.match(/<row r="1" ht="([\d.]+)"/)[1]);
const contextHeight=Number(longZip.match(/<row r="2" ht="([\d.]+)"/)[1]);
assert(titleHeight>=30);assert(contextHeight>=72);assert(contextHeight<409);
const zip=Buffer.from(w.SIAF_EXCEL.build(wb,{entity:'Prueba',period:'2026',source:'Sintético',note:'No oficial'}));assert.equal(zip.readUInt32LE(0),0x04034b50);assert(zip.includes(Buffer.from('0123456')));assert(zip.includes(Buffer.from('Historico')));
// Regresión de edición nativa: input y change no sustituyen los controles,
 // invalidan la comparación anterior, y exigen confirmar nuevamente.
const controls=new Map();let panelWrites=0,panel;
function control(value='',checked=false){const handlers={};return {value,checked,innerHTML:'',addEventListener:(e,f)=>{handlers[e]=f;},fire(e){handlers[e]?.({target:this});}};}
panel={querySelectorAll:()=>[],set innerHTML(markup){
  panelWrites++;controls.clear();controls.set('investment-portfolio-panel',this);
  for(const x of markup.matchAll(/id="([^"]+)"/g))controls.set(x[1],control());
  for(const name of ['inv-bd','inv-fd']){
    const match=markup.match(new RegExp('id="'+name+'"[^>]*value="([^"]*)"'));
    if(match)controls.get(name).value=match[1];
  }
  this.markup=markup;
}};
controls.set('investment-portfolio-panel',panel);ctx.document.getElementById=id=>controls.get(id)||null;
w.state={rawRows:final,entityInfo:info,diagnostics:diag,snapshots:[{id:'a',title:'Base',rows:base,...info,diagnostics:{lastFileName:'Prueba-2026-02-20.xls'}}],readonly:false};
I.render();const get=id=>controls.get(id);
get('inv-confirm').checked=true;get('inv-confirm').fire('change');
assert.match(panel.markup,/min="2026-02-01" max="2026-02-28"/);
const bdField=get('inv-bd'),fdField=get('inv-fd'),writes=panelWrites;
get('inv-hconfirm').checked=true;get('inv-hconfirm').fire('change');get('inv-compare').fire('click');
assert.match(get('inv-history-output').innerHTML,/Comparación confirmada/);
const save=w.SIAF_EXCEL.save;let exported;w.SIAF_EXCEL.save=specs=>{exported=specs;return true;};
assert(I.exportExcel());assert(exported[6].rows.length>0);
for(const [field,dates] of [[bdField,['','0026-02-20','2026-02-19']],[fdField,['','0026-02-21','2026-02-21']]]){
  for(const date of dates){field.value=date;field.fire('input');field.fire('change');assert.equal(get('inv-bd'),bdField);assert.equal(get('inv-fd'),fdField);assert.equal(panelWrites,writes);assert(!get('inv-hconfirm').checked);assert.equal(get('inv-history-output').innerHTML,'');}
}
assert(I.exportExcel());assert.equal(exported[6].rows.length,0);
get('inv-compare').fire('click');assert.match(get('inv-history-output').innerHTML,/Confirme fechas/);
get('inv-hconfirm').checked=true;get('inv-hconfirm').fire('change');get('inv-compare').fire('click');assert.match(get('inv-history-output').innerHTML,/2026-02-19→|2026-02-19 → 2026-02-21/);
assert(I.exportExcel());assert(exported[6].rows.every(x=>x.Fecha_base==='2026-02-19'&&x.Fecha_final==='2026-02-21'));
assert.equal(panelWrites,writes);w.SIAF_EXCEL.save=save;
// La vista de trece columnas conserva preinversión y excluye absolutamente
// los productos, actividades y tipos ausentes aunque tengan partidas 2.6.
for(const id of ['legacy','summary','badge-count-inv'])controls.set(id,control());
w.state.scaleFactor=1;w.SIAF_PIVOT.renderInvestments26('legacy',example,'summary');
assert.equal(get('badge-count-inv').textContent,'1');
assert.match(get('legacy').innerHTML,/ESTUDIOS DE PRE-INVERSION/);
assert.doesNotMatch(get('legacy').innerHTML,/ACCIONES COMUNES|SIN PRODUCTO|INFRAESTRUCTURA Y EQUIPAMIENTO/);
assert.match(get('legacy').innerHTML,/TOTAL GENERAL CONSOLIDADO \(1 partidas\)/);
w.SIAF_PIVOT.renderInvestments26('legacy',example.slice(1),'summary');
assert.equal(get('badge-count-inv').textContent,'0');assert.match(get('legacy').innerHTML,/Sin datos/);

w.state={rawRows:final,entityInfo:info,diagnostics:diag,snapshots:[],readonly:true};assert.equal(I.exportExcel(),false);
console.log('OK — Cartera CUI: solo proyectos y preinversión, exclusión de actividades y productos, códigos textuales, desconocidos, cobertura y alertas, identificación, fechas, grupos exclusivos, mensual, ficha, XLSX con títulos largos, fechas sin pérdida del control, invalidación del histórico y solo lectura.');
