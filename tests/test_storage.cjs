const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('index.html','utf8');
const dbRows=new Map();let fail=false,completeDelay=25;
const db={transaction(name,mode){
 const staged=new Map(dbRows),tx={error:null,oncomplete:null,onabort:null,onerror:null,abort(){this.error=Error('abort');setTimeout(()=>this.onabort?.(),0);}};
 tx.objectStore=()=>({
  add(rec){if(staged.has(rec.id)){tx.error=Error('constraint');return {};}staged.set(rec.id,rec);return {};},
  delete(id){staged.delete(id);return {};},
  getAll(){const req={result:[...dbRows.values()]};setTimeout(()=>req.onsuccess?.(),0);return req;}
 });
 if(mode==='readwrite')setTimeout(()=>{if(fail||tx.error){tx.error||=Error('quota');tx.onabort?.();return;}dbRows.clear();for(const [k,v] of staged)dbRows.set(k,v);tx.oncomplete?.();},completeDelay);
 return tx;
}};
const indexedDB={open(){const req={};setTimeout(()=>req.onsuccess?.({target:{result:db}}),0);return req;}};
const w={indexedDB,SIAF_CONFIG:{DB_NAME:'db',DB_VERSION:1,STORE_SNAPSHOTS:'snapshots'}};
const ctx=vm.createContext({window:w,indexedDB,Date,Math});
const a=src.indexOf('window.SIAF_STORAGE = (() => {'),b=src.indexOf('window.SIAF_PARSERS = (() => {',a);
vm.runInContext(src.slice(a,b),ctx);
(async()=>{
 const st=w.SIAF_STORAGE;let resolved=false;const start=Date.now();const promise=st.saveSnapshot({id:'one',title:'One',rows:[]}).then(()=>resolved=true);await new Promise(r=>setTimeout(r,5));assert.equal(resolved,false);await promise;assert(Date.now()-start>=20);assert(dbRows.has('one'));
 await assert.rejects(st.addSnapshotsAtomic([{id:'two'},{id:'one'}]),/constraint/);assert(!dbRows.has('two'));assert(dbRows.has('one'));
 fail=true;await assert.rejects(st.addSnapshotsAtomic([{id:'three'},{id:'four'}]),/quota/);assert(!dbRows.has('three'));assert(!dbRows.has('four'));await assert.rejects(st.deleteSnapshot('one'),/quota/);assert(dbRows.has('one'));
 fail=false;await st.addSnapshotsAtomic([{id:'three'},{id:'four'}]);assert.equal((await st.listSnapshots()).length,3);await st.deleteSnapshot('four');assert(!dbRows.has('four'));
 console.log('OK IndexedDB simulado: espera confirmación de transacción, rechazo por colisión y aborto no dejan escrituras parciales, eliminación confirmada.');
})().catch(e=>{console.error(e);process.exitCode=1});
