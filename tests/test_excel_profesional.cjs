'use strict';
// Prueba OOXML autónoma: únicamente datos inventados, sin CDN ni paquetes externos.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const a=html.indexOf('window.SIAF_EXCEL = (() => {'),b=html.indexOf('window.SIAF_CC = (() => {',a);
assert(a>=0&&b>a);const w={state:{entityInfo:{pliego:'999. PRUEBA',ue:'001',anio:'2026',corte:'12'},diagnostics:{lastFileName:'prueba.xls'},filters:{fuente:'00',programa:'ALL'}}};
let errors=[];
vm.runInNewContext(html.slice(a,b),{window:w,TextEncoder,alert:x=>errors.push(x)});
const e=w.SIAF_EXCEL;
const records=[
  {Meta_SecFunc:'0001',PIM:12345678.91,Saldo:-9876.54,Avance_pct:81.9234567,Girado:null,Descripcion:'=SUM(A1:A3) & <texto>',Brecha_min_pp:2.75,Filas:1},
  {Meta_SecFunc:'0002',PIM:0,Saldo:0,Avance_pct:40,Girado:0,Descripcion:'+123',Brecha_min_pp:0,Filas:1},
  {Meta_SecFunc:'TOTAL',PIM:12345678.91,Saldo:-9876.54,Avance_pct:81.9234567,Girado:null,Filas:2}
];
const ctx=e.filteredContext(records.slice(0,2),'Prueba sintética');
const specs=[{name:'Resumen',title:'Ejecución de prueba',rows:records,totalLast:true},{name:'Detalle',rows:[{Dato:'@texto'}]}];
const buf=Buffer.from(e.build(specs,ctx));const files={};let offset=0;
while(buf.readUInt32LE(offset)===0x04034b50){
 const method=buf.readUInt16LE(offset+8),crc=buf.readUInt32LE(offset+14),size=buf.readUInt32LE(offset+18),n=buf.readUInt16LE(offset+26),x=buf.readUInt16LE(offset+28);
 assert.equal(method,0);const name=buf.toString('utf8',offset+30,offset+30+n),data=buf.subarray(offset+30+n+x,offset+30+n+x+size);
 assert.equal(zlib.crc32(data),crc,name);files[name]=data.toString();offset+=30+n+x+size;
}
assert.equal(buf.readUInt32LE(offset),0x02014b50);assert.equal(buf.readUInt32LE(buf.length-22),0x06054b50);
assert.equal(buf.readUInt16LE(buf.length-12),7);assert.match(files['xl/workbook.xml'],/name="Resumen".*name="Detalle"/);assert.match(files['xl/workbook.xml'],/\$1:\$6/);
const s=files['xl/worksheets/sheet1.xml'];
assert.match(s,/topLeftCell="B7"/);assert.match(s,/autoFilter ref="A6:H8"/);assert.match(s,/conditionalFormatting sqref="D7:D8"/);
assert.match(s,/r="A7" s="4" t="inlineStr"><is><t xml:space="preserve">0001/);
assert.match(s,/r="B7" s="5"><v>12345678\.91<\/v>/);assert.match(s,/r="C7" s="5"><v>-9876\.54/);
assert.match(s,/r="D7" s="6"><v>0\.819234567/);assert.match(s,/r="E7" s="4"\/>/);assert.match(s,/r="E8" s="9"><v>0<\/v>/);
assert.match(s,/=SUM\(A1:A3\) &amp; &lt;texto&gt;/);assert.doesNotMatch(s,/<f[ >]/);
assert.match(s,/r="G7" s="5"><v>2\.75/);assert.match(s,/r="H7" s="7"><v>1/);assert.match(s,/r="B9" s="13"><v>12345678\.91/);
assert.match(s,/Fuente|fuente: 00/);assert.match(s,/Moneda: soles \(S\/\)/);
assert.match(files['xl/styles.xml'],/formatCode="0\.00%/);assert.match(files['xl/styles.xml'],/\[Red\]/);
assert.match(s,/orientation="landscape"/);
assert.throws(()=>e.build([{name:'A',rows:[{X:Infinity}]}],ctx),/no finito/);assert.throws(()=>e.build([{name:'A',rows:[]},{name:'a',rows:[]}],ctx),/repetido/);
w.state.readonly=true;assert.equal(e.save(specs,'prueba.xlsx',ctx),false);assert.deepEqual(errors,[]);
console.log('OK — Excel profesional: ZIP y CRC, hojas, importes, negativos, porcentajes, blancos, identificadores, texto seguro, filtros, totales, semáforo e impresión.');

// Ancho mínimo de encabezado: no reduce un importe largo ni altera el valor.
const extra=Buffer.from(e.build([{name:'Anchos',rows:[{'AVANCE DEVENG. (%)':85.72,PIM:1234567890.12}],minColumnWidths:{'AVANCE DEVENG. (%)':25,PIM:18}}],ctx));
const extraXml=extra.toString('utf8');assert.match(extraXml,/<col min="1" max="1" width="25" customWidth="1"\/>/);assert(extraXml.includes('<v>1234567890.12</v>'));
console.log('OK — Encabezados con anchura mínima configurable sin pérdida de importes.');
