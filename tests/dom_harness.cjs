'use strict';
// DOM e IndexedDB simulados para pruebas offline; no sustituyen un navegador.
const vm=require('node:vm'),{webcrypto}=require('node:crypto');
const entities={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:'\u00a0'};
function unescapeHtml(s){return String(s??'').replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi,(m,x)=>x[0]==='#'?String.fromCodePoint(x[1]==='x'?parseInt(x.slice(2),16):Number(x.slice(1))):(entities[x]??m));}
const voids=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const dashToCamel=s=>s.replace(/-([a-z])/g,(_,x)=>x.toUpperCase());
function matchesSimple(e,s){
 if(!e||e.tagName==='#DOCUMENT')return false;
 let ok=true;
 const tags=s.match(/^[a-z][\w-]*/i);if(tags&&e.tagName!==tags[0].toUpperCase())return false;
 const id=s.match(/#([\w-]+)/);if(id&&e.id!==id[1])return false;
 const cls=[...s.matchAll(/\.([\w-]+)/g)];if(cls.some(m=>!e.classList.contains(m[1])))return false;
 for(const m of s.matchAll(/\[([^\]=]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\]]+)))?\]/g)){
  const val=m[2]??m[3]??m[4];if(!Object.hasOwn(e.attrs,m[1])||(val!==undefined&&e.attrs[m[1]]!==val))ok=false;
 }
 return ok;
}
function matches(e,sel){
 return String(sel).split(',').some(s=>{
  // selectors used by the app: simple tag/id/attribute, and descendant.
  const p=s.trim().split(/\s+(?![^\[]*\])/);let x=e;if(!matchesSimple(x,p.pop()))return false;
  while(p.length){let q=p.pop();x=x.parentNode;while(x&&!matchesSimple(x,q))x=x.parentNode;if(!x)return false;}return true;
 });
}
class Element {
 constructor(tag,attrs={},doc){this.tagName=tag.toUpperCase();this.attrs={...attrs};this.ownerDocument=doc;this.parentNode=null;this.childNodes=[];this.handlers={};this.style={};this._value=undefined;this._checked=undefined;this._disabled=undefined;this.open=Object.hasOwn(attrs,'open');this.files=[];this._raw='';}
 get id(){return this.attrs.id||'';}set id(x){this.attrs.id=x;}
 get name(){return this.attrs.name||'';}get type(){return this.attrs.type||'';}
 get dataset(){return Object.fromEntries(Object.entries(this.attrs).filter(([k])=>k.startsWith('data-')).map(([k,v])=>[dashToCamel(k.slice(5)),v]));}
 get className(){return this.attrs.class||'';}set className(v){this.attrs.class=String(v);}
 get classList(){let e=this;return {contains:c=>e.className.split(/\s+/).includes(c),add(...cs){e.className=[...new Set(e.className.split(/\s+/).filter(Boolean).concat(cs))].join(' ')},remove(...cs){e.className=e.className.split(/\s+/).filter(x=>!cs.includes(x)).join(' ')},toggle(c,flag){const want=flag===undefined?!this.contains(c):!!flag;want?this.add(c):this.remove(c);return want;}};}
 get disabled(){return this._disabled??Object.hasOwn(this.attrs,'disabled');}set disabled(v){this._disabled=Boolean(v);}
 get checked(){return this._checked??Object.hasOwn(this.attrs,'checked');}set checked(v){this._checked=Boolean(v);}
 get options(){return this.querySelectorAll('option');}
 get value(){
  if(this._value!==undefined)return this._value;
  if(this.tagName==='SELECT'){const selected=this.options.find(o=>Object.hasOwn(o.attrs,'selected'))||this.options[0];return selected?.value??'';}
  if(this.tagName==='OPTION')return this.attrs.value??this.textContent;
  if(this.tagName==='TEXTAREA')return this.textContent;
  return this.attrs.value??(this.type==='checkbox'||this.type==='radio'?'on':'');
 }set value(v){v=String(v??'');this._value=this.tagName==='SELECT'&&!this.options.some(o=>o.value===v)?'':v;}
 get textContent(){return this.childNodes.map(n=>typeof n==='string'?n:n.textContent).join('');}
 set textContent(v){this.childNodes=[String(v??'')];this._raw=String(v??'');}
 get innerHTML(){return this._raw||this.textContent;}
 set innerHTML(v){this._raw=String(v);this.childNodes=[];parseInto(this,String(v),this.ownerDocument);if(this.tagName==='SELECT')this._value=undefined;}
 appendChild(n){n.parentNode=this;this.childNodes.push(n);return n;}
 remove(){if(this.parentNode){const a=this.parentNode.childNodes;a.splice(a.indexOf(this),1);this.parentNode=null;}}
 insertAdjacentHTML(where,html){const tmp=new Element('div',{},this.ownerDocument);parseInto(tmp,html,this.ownerDocument);const nodes=tmp.childNodes;for(const n of nodes)if(typeof n!=='string')n.parentNode=this;if(where==='afterbegin'){this.childNodes.unshift(...nodes);this._raw=html+this._raw;}else{this.childNodes.push(...nodes);this._raw+=html;}}
 querySelectorAll(sel){const out=[],walk=n=>{for(const c of n.childNodes)if(typeof c!=='string'){if(matches(c,sel))out.push(c);walk(c);}};walk(this);return out;}
 querySelector(sel){return this.querySelectorAll(sel)[0]||null;}
 closest(sel){let x=this;while(x){if(matches(x,sel))return x;x=x.parentNode;}return null;}
 getAttribute(k){return this.attrs[k]??null;}
 setAttribute(k,v){this.attrs[k]=String(v);}
 removeAttribute(k){delete this.attrs[k];}
 addEventListener(type,fn,options=false){(this.handlers[type]??=[]).push({fn,capture:options===true||Boolean(options?.capture)});}
 async fire(type,extra={}){
  const e={type,target:this,currentTarget:this,defaultPrevented:false,stopped:false,preventDefault(){this.defaultPrevented=true;},stopImmediatePropagation(){this.stopped=true;},stopPropagation(){this.stopped=true;},...extra};
  const nodes=[];for(let x=this;x;x=x.parentNode)nodes.push(x);
  const invoke=async(n,capture)=>{e.currentTarget=n;for(const {fn,capture:cap} of n.handlers[type]||[]){if(cap===capture){await fn(e);if(e.stopped)return;}}if(!capture&&typeof n['on'+type]==='function')await n['on'+type](e);};
  for(const n of [...nodes].reverse()){await invoke(n,true);if(e.stopped)return e;}
  for(const n of nodes){await invoke(n,false);if(e.stopped)return e;}return e;
 }
 click(){if(this.disabled)return Promise.resolve();if(this.tagName==='A'&&this.download){this.ownerDocument.downloads.push({name:this.download,blob:this.ownerDocument.blobs.get(this.href)});return Promise.resolve();}return this.fire('click');}
 showModal(){this.open=true;} close(){this.open=false;}
 focus(){} scrollIntoView(){} getContext(){return {canvas:this};}
 reset(){for(const n of this.querySelectorAll('input,select,textarea')){n._value=undefined;n._checked=undefined;}}
}
function parseInto(root,html,doc){
 const re=/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-zA-Z][\w:-]*(?:"[^"]*"|'[^']*'|[^'">])*?>|[^<]+|</g;
 const stack=[root];
 for(const m of html.matchAll(re)){
  const t=m[0];if(t.startsWith('<!--')||t.startsWith('<!'))continue;
  if(t.startsWith('</')){const tag=t.slice(2).match(/^[\w:-]+/)?.[0]?.toUpperCase();let i=stack.length-1;while(i>0&&stack[i].tagName!==tag)i--;if(i>0)stack.length=i;continue;}
  if(/^<[a-z]/i.test(t)){
   const tag=t.match(/^<([\w:-]+)/)[1],attrs={};
   const body=t.slice(tag.length+1,-1);for(const a of body.matchAll(/([^\s=\/<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))attrs[a[1]]=unescapeHtml(a[2]??a[3]??a[4]??'');
   const n=new Element(tag,attrs,doc);stack.at(-1).appendChild(n);if(!voids.has(tag.toLowerCase())&&!t.endsWith('/>'))stack.push(n);
  }else stack.at(-1).childNodes.push(unescapeHtml(t));
 }
}
class Document extends Element{
 constructor(html){super('#document');this.ownerDocument=this;this.downloads=[];this.blobs=new Map();parseInto(this,html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,''),this);}
 get body(){return this.querySelector('body');}
 getElementById(id){return this.querySelector('#'+id);}
 createElement(t){return new Element(t,{},this);}
}
function memoryStorage(initial={}){const map=new Map(Object.entries(initial));return {data:map,get length(){return map.size;},key:i=>[...map.keys()][i]??null,getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)};}
function fakeIndexedDB(initial=[]){
 const data=new Map(initial.map(x=>[x.id,structuredClone(x)])),queue=[];let running=false;
 function drain(){if(running||!queue.length)return;running=true;queue.shift()(()=>{running=false;drain();});}
 const db={objectStoreNames:{contains:()=>true},createObjectStore(){},close(){},transaction(name,mode){
  let staged,pending=[];
  const tx={error:null,aborted:false,abort(){this.aborted=true;this.error=Error('Abort');}};
  function request(fn){const req={};const run=()=>{if(tx.aborted)return;try{req.result=fn();req.onsuccess?.();}catch(e){req.error=e;tx.error=e;req.onerror?.();}};if(staged)run();else pending.push(run);return req;}
  tx.objectStore=()=>({
   add(rec){return request(()=>{if(staged.has(rec.id))throw Error('ConstraintError');staged.set(rec.id,structuredClone(rec));});},
   put(rec){return request(()=>staged.set(rec.id,structuredClone(rec)));},
   delete(id){return request(()=>staged.delete(id));},
   count(){return request(()=>staged.size);},
   get(id){return request(()=>structuredClone(staged.get(id)));},
   getAll(){return request(()=>Array.from(staged.values(),x=>structuredClone(x)));}
  });
  queue.push(done=>{staged=new Map(data);for(const r of pending)r();setTimeout(()=>{if(tx.aborted||tx.error)tx.onabort?.();else{
    if(mode==='readwrite'){data.clear();for(const [k,v] of staged)data.set(k,v);}
    tx.oncomplete?.();
  }done();},1);});
  setTimeout(drain,0);return tx;
 }};
 return {data,open(){const req={};setTimeout(()=>req.onsuccess?.({target:{result:db}}),0);return req;}};
}
function makeBrowser(html,opts={}){
 const doc=new Document(html),alerts=[],errors=[],warnings=[],books=[],storage=memoryStorage(opts.storage),indexedDB=fakeIndexedDB(opts.snapshots);
 const pcaDB=fakeIndexedDB(),libroDB=fakeIndexedDB();const openHistory=indexedDB.open;indexedDB.open=(name,...args)=>name==='siaf_pca_local_v1'?pcaDB.open(name,...args):name==='siaf_libro_a_local_v1'?libroDB.open(name,...args):openHistory(name,...args);
 const XLSX={version:'0.20.3 (simulated)',read(){if(opts.workbook)return opts.workbook();throw Error('No external parser in harness')},utils:{sheet_to_json:s=>s.data||s,json_to_sheet:data=>{const d=JSON.parse(JSON.stringify(data));return {data:d};},aoa_to_sheet:data=>({data}),book_new:()=>({}),book_append_sheet:(w,s,k)=>w[k]=s},writeFile:(wb,name)=>books.push({wb,name})};
 class Chart{constructor(ctx,cfg){this.cfg=cfg;}destroy(){}}
 class FormData extends Map{constructor(e){super(e?.querySelectorAll?.('input,select,textarea').filter(n=>n.name&&!n.disabled&&(!['checkbox','radio'].includes(n.type)||n.checked)).map(n=>[n.name,n.value])||[]);}}
 let id=0;
 const timer=(fn,delay,...args)=>{const t=setTimeout(fn,delay,...args);if(delay>1000)t.unref();return t;};
 const windowHandlers={};
 const env={BroadcastChannel:opts.broadcastChannel,document:doc,localStorage:storage,indexedDB,crypto:webcrypto,TextEncoder,TextDecoder,DecompressionStream,Blob,URL:{createObjectURL(blob){const u='blob:test/'+(++id);doc.blobs.set(u,blob);return u;},revokeObjectURL(){}},btoa,atob,FormData,Chart:opts.chart===false?undefined:Chart,XLSX:opts.xlsx===false?undefined:XLSX,console:{log:console.log,warn:(...x)=>warnings.push(x.map(String).join(' ')),error:(...x)=>errors.push(x.map(e=>e?.stack||String(e)).join(' '))},alert:x=>alerts.push(String(x)),confirm:()=>true,prompt:()=>null,setTimeout:timer,clearTimeout,performance:require('node:perf_hooks').performance,navigator:{storage:{estimate:async()=>({usage:123,quota:100000000})}},isSecureContext:true,location:{protocol:'https:'},print(){},addEventListener(type,fn){(windowHandlers[type]??=[]).push(fn);},tailwind:opts.tailwind===false?undefined:{},pdfjsLib:opts.pdf===false?undefined:{version:'3.11.174',getDocument(){throw Error('No PDF parser in harness')}}};
 env.window=env;env.globalThis=env;
 const context=vm.createContext(env);const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).filter(s=>s.trim());
 for(const s of scripts)vm.runInContext(s,context,{filename:'app.js',timeout:20000});
 const get=id=>{const n=doc.getElementById(id);if(!n)throw Error('Control ausente: '+id);return n;};
 return {w:env,doc,context,get,alerts,errors,warnings,books,storage,indexedDB,pcaDB,libroDB,windowEvent:(type,event)=>{for(const fn of windowHandlers[type]||[])fn(event);},boot:()=>doc.fire('DOMContentLoaded')};
}
module.exports={makeBrowser};
