'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),w={SIAF_UTILS:{strictAmount:x=>x},SIAF_CONFIG:{DB_NAME:'db',DB_VERSION:1,STORE_SNAPSHOTS:'snapshots'}};
const ctx=vm.createContext({window:w,Uint8Array,ArrayBuffer,DataView,TextDecoder,console});
const slice=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)+a.length));
vm.runInContext(slice('window.SIAF_PARSERS = (() => {','window.SIAF_ANALYTICS = (() => {'),ctx);
const P=w.SIAF_PARSERS,L=P.LIMITS;
function zip({expanded=5,flag=0,method=8,comment=0}={}){
 // Local header + directory entry + EOCD: metadata only, not actual XLSX.
 const b=Buffer.alloc(30+46+22+comment),c=30,e=76;
 b.writeUInt32LE(0x04034b50,0);b.writeUInt16LE(flag,6);b.writeUInt16LE(method,8);
 b.writeUInt32LE(0x02014b50,c);b.writeUInt16LE(flag,c+8);b.writeUInt16LE(method,c+10);b.writeUInt32LE(expanded,c+24);
 b.writeUInt32LE(0x06054b50,e);b.writeUInt16LE(1,e+8);b.writeUInt16LE(1,e+10);b.writeUInt32LE(46,e+12);b.writeUInt32LE(30,e+16);b.writeUInt16LE(comment,e+20);
 return b;
}
(async()=>{
 assert.doesNotThrow(()=>P.checkZip(zip({comment:2})));
 assert.throws(()=>P.checkZip(zip({expanded:L.zipEntry+1})),/Límite preventivo/);
 assert.throws(()=>P.checkZip(zip({flag:1})),/ZIP no admitida/);
 assert.throws(()=>P.checkZip(zip().subarray(0,90)),/directorio central/);
 assert.throws(()=>P.checkSelection(Array.from({length:21},()=>({size:1}))),/20 archivos/);
 assert.throws(()=>P.checkSelection([{size:40*1024**2},{size:30*1024**2}]),/64 MiB/);
 let read=0;await assert.rejects(P.readCheckedBytes({size:L.file+1,arrayBuffer:async()=>{read++;return new ArrayBuffer(0)}}),/48 MiB/);assert.equal(read,0);
 await assert.rejects(P.readCheckedBytes({size:12,arrayBuffer:async()=>new ArrayBuffer(2)}),/incompleta/);
 let converts=0,ref='A1:XFD1048576';
 w.XLSX={read:()=>({SheetNames:['S'],Sheets:{S:{'!ref':ref}}}),utils:{sheet_to_json:()=>{converts++;return [[1,2]];}}};
 assert.throws(()=>P.readIncomeWorkbook(zip()),/dimensiones declaradas/);assert.equal(converts,0);
 ref='A1:IV100000';assert.throws(()=>P.readIncomeWorkbook(zip()),/8 millones/);assert.equal(converts,0);
 ref='A1:B2';assert.equal(P.readIncomeWorkbook(zip()).sheets.length,1);assert.equal(converts,1);
 assert.throws(()=>P.parseSafeJson('{"nested":{"__proto__":{"polluted":true}}}'),/no permitida/);
 assert.throws(()=>P.parseSafeJson('{"constructor":{"prototype":{}}}'),/no permitida/);
 assert.equal(P.parseSafeJson('{"name":"constructor"}').name,'constructor');
 assert.throws(()=>P.parsePlainTextLines(['x'.repeat(L.textLine+1)]),/línea de texto/);
 assert.throws(()=>P.combineImports([{records:{length:L.records+1}}]),/150 000/);
 let closed=0,opened=0;
 const pdfjsLib={GlobalWorkerOptions:{},getDocument(opts){assert.equal(opts.isEvalSupported,false);return {promise:Promise.resolve({numPages:301,getPage(){opened++;}}),destroy:async()=>{closed++;}};}};
 w.pdfjsLib=pdfjsLib;ctx.pdfjsLib=pdfjsLib;
 await assert.rejects(P.parseFile({name:'x.pdf',size:1,arrayBuffer:async()=>new ArrayBuffer(1)}),/300 páginas/);assert.equal(opened,0);assert.equal(closed,1);
 pdfjsLib.getDocument=()=>({promise:Promise.reject(Error('Documento inválido')),destroy:async()=>{closed++;}});
 await assert.rejects(P.parseFile({name:'x.pdf',size:1,arrayBuffer:async()=>new ArrayBuffer(1)}),/Documento inválido/);assert.equal(closed,2);
 // Aperturas simultáneas y conteo sin getAll; bloqueo no deja una conexión tardía.
 let calls=0,counts=0,closes=0,rejectNext=false,late=null;
 const db={close(){closes++;},transaction(){const tx={objectStore:()=>({count(){counts++;const req={result:8};setTimeout(()=>tx.oncomplete(),0);return req;}})};return tx;}};
 const indexedDB={open(){calls++;let req={};if(rejectNext){rejectNext=false;late=req;setTimeout(()=>req.onblocked(),0);}else setTimeout(()=>req.onsuccess({target:{result:db}}),0);return req;}};
 ctx.indexedDB=indexedDB;w.indexedDB=indexedDB;
 vm.runInContext(slice('window.SIAF_STORAGE = (() => {','window.SIAF_PARSERS = (() => {'),ctx);
 const S=w.SIAF_STORAGE;assert.deepEqual(await Promise.all([S.countSnapshots(),S.countSnapshots()]),[8,8]);assert.equal(calls,1);assert.equal(counts,2);
 db.onversionchange();assert.equal(closes,1);
 rejectNext=true;await assert.rejects(S.countSnapshots(),/bloqueada/);late.onsuccess({target:{result:db}});assert.equal(closes,2);
 assert.equal(await S.countSnapshots(),8);assert.equal(calls,3);
 assert.match(html,/Content-Security-Policy[^>]+connect-src 'none'/);
 assert.match(html,/if\(activeTab==='tab-pivot'\)try/);
 assert.match(html,/if\(analytics\)sim\.renderNotesList/);
 assert.match(html,/if\(activeTab==='tab-report'\)try/);
 assert.match(html,/setText\('badge-count-inv'/);
 console.log('OK — Límites ZIP/Excel/selección/JSON/PDF; limpieza PDF; IndexedDB concurrente y conteo; contención y render selectivo.');
})().catch(e=>{console.error(e);process.exitCode=1});
