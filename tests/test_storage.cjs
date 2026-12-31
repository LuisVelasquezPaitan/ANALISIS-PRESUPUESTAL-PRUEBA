const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('index.html','utf8');
const dbRows=new Map();let fail=false,failCount=false,completeDelay=25;
const queue=[];let running=false;
function drain(){if(running||!queue.length)return;running=true;const go=queue.shift();go(()=>{running=false;drain();});}
const db={transaction(name,mode){
 let staged,finish,settled=false,pending=[];
 const tx={error:null,oncomplete:null,onabort:null,onerror:null,abort(){this.error=Error('abort');}};
 const request=(make)=>{const req={};const run=()=>{try{req.result=make();req.onsuccess?.();}catch(e){req.error=e;req.onerror?.();tx.error=e;}};if(staged)run();else pending.push(run);return req;};
 tx.objectStore=()=>({
  count(){return request(()=>{if(failCount)throw Error('count failed');return staged.size;});},
  add(rec){return request(()=>{if(staged.has(rec.id))throw Error('constraint');staged.set(rec.id,rec);});},
  delete(id){return request(()=>staged.delete(id));},
  getAll(){return request(()=>[...staged.values()]);}
 });
 queue.push(done=>{staged=new Map(dbRows);for(const action of pending)action();setTimeout(()=>{if(fail||tx.error){tx.error||=Error('quota');tx.onabort?.();}else{if(mode==='readwrite'){dbRows.clear();for(const [k,v] of staged)dbRows.set(k,v);}tx.oncomplete?.();}done();},completeDelay);});
 setTimeout(drain,0);return tx;
}};
const indexedDB={open(){const req={};setTimeout(()=>req.onsuccess?.({target:{result:db}}),0);return req;}};
const w={indexedDB,SIAF_CONFIG:{DB_NAME:'db',DB_VERSION:1,STORE_SNAPSHOTS:'snapshots',MAX_SNAPSHOTS:3}};
const ctx=vm.createContext({window:w,indexedDB,Date,Math});
const a=src.indexOf('window.SIAF_STORAGE = (() => {'),b=src.indexOf('window.SIAF_PARSERS = (() => {',a);
vm.runInContext(src.slice(a,b),ctx);
(async()=>{
 const st=w.SIAF_STORAGE;let resolved=false;const start=Date.now();const promise=st.saveSnapshot({id:'one',title:'One',rows:[]}).then(()=>resolved=true);await new Promise(r=>setTimeout(r,5));assert.equal(resolved,false);await promise;assert(Date.now()-start>=20);assert(dbRows.has('one'));
 await assert.rejects(st.addSnapshotsAtomic([{id:'two'},{id:'one'}]),/constraint/);assert(!dbRows.has('two'));assert(dbRows.has('one'));
 fail=true;await assert.rejects(st.addSnapshotsAtomic([{id:'three'},{id:'four'}]),/quota/);assert(!dbRows.has('three'));assert(!dbRows.has('four'));await assert.rejects(st.deleteSnapshot('one'),/quota/);assert(dbRows.has('one'));
 fail=false;await st.addSnapshotsAtomic([{id:'three'},{id:'four'}]);assert.equal((await st.listSnapshots()).length,3);await st.deleteSnapshot('four');assert(!dbRows.has('four'));
 // Both write transactions start with 2 records; only the first may commit.
 const race=await Promise.allSettled([st.saveSnapshot({id:'five'}),st.saveSnapshot({id:'six'})]);assert.equal(race.filter(r=>r.status==='fulfilled').length,1);assert.equal(race.filter(r=>r.status==='rejected').length,1);assert.match(String(race.find(r=>r.status==='rejected').reason),/Límite de 3/);assert.equal(dbRows.size,3);
 await assert.rejects(st.addSnapshotsAtomic([{id:'seven'},{id:'eight'}]),/Límite de 3/);assert(!dbRows.has('seven'));assert(!dbRows.has('eight'));
 await st.deleteSnapshot('five');await st.deleteSnapshot('six');failCount=true;await assert.rejects(st.saveSnapshot({id:'nine'}),/count failed/);assert(!dbRows.has('nine'));failCount=false;
 console.log('OK IndexedDB simulado: espera confirmación de transacción, rechazo por colisión y aborto no dejan escrituras parciales, eliminación confirmada.');
})().catch(e=>{console.error(e);process.exitCode=1});
