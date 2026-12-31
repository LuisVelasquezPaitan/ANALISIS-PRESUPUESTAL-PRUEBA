'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),{makeBrowser}=require('./dom_harness.cjs');
const {headers,expense2026}=require('./fixtures_fase25e.cjs');
const html=fs.readFileSync('index.html','utf8'),clone=x=>JSON.parse(JSON.stringify(x)),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const row=(id,meta,rubro,vals)=>({id:'ficticio_'+id,metaCode:meta,partida:'2.3.1.1.1.'+id,descripcion:'Prueba '+id,actividadObra:'Actividad ficticia',fuente:rubro,rubroDisponible:true,sourceRef:{pliego:'999',ue:'001',anio:'2026',row:id+1,file:'Ficticio.csv',sheet:'Detalle'},pia:vals[0],pim:vals[1],certificado:vals[2],compromisoAnual:vals[3],compromiso:vals[4],devengado:vals[5],girado:vals[6],pagado:vals[7],monthlyDev:[vals[5],...Array(11).fill(0)],monthlyDevMask:Array(12).fill(true)});
(async()=>{
 const base=[
  row(1,'0001','00. RECURSOS ORDINARIOS',[100000,100000,60000,70000,50000,30000,20000,10000]),
  row(2,'0001','00. RECURSOS ORDINARIOS',[50000,60000,10000,8000,6000,1000,1000,1000]),
  row(3,'0002','09. RECURSOS DIRECTAMENTE RECAUDADOS',[50000,50000,40000,30000,20000,20000,10000,5000]),
  row(4,'0003','09. RECURSOS DIRECTAMENTE RECAUDADOS',[10000,10000,10000,10000,10000,10000,10000,10000])
 ];
 const table=[headers,...base.map(r=>[2026,'999. ENTIDAD FICTICIA 999','001. UE FICTICIA','999',r.fuente.startsWith('00')?'1. RECURSOS ORDINARIOS':'2. RECURSOS DIRECTAMENTE RECAUDADOS',r.fuente,r.metaCode,r.partida,r.descripcion,...['pia','pim','certificado','compromisoAnual','compromiso','devengado','girado','pagado'].map(k=>r[k]),...r.monthlyDev])];
 const b=makeBrowser(html,{workbook:()=>({SheetNames:['Detalle'],Sheets:{Detalle:{data:table,'!ref':'A1:AC'+table.length}}})});await b.boot();const {w,get,doc}=b,A=w.SIAF_ALERTS,U=w.SIAF_UTILS;
 const before=JSON.stringify(base),res=A.analyze(base,{},12);assert(res.ok);
 const all=A.priorityView(res,base),qa=A.priorityView(res,base,'CALIDAD'),op=A.priorityView(res,base,'GESTION');
 assert.equal(all.groups.length,2);assert.equal(all.groups[0].meta,'0001');assert.equal(all.groups[0].severity,'CRITICA');assert.equal(all.groups[0].amount,1000000);assert.equal(all.groups[0].lead.type,'JERARQUIA');
 assert.equal(all.records,3);assert.equal(qa.records,1);assert.equal(op.records,3);assert.equal(all.both,1);assert.equal(all.qualityRecords+all.operationalRecords-all.both,all.records);
 assert.equal(all.pim,21000000);assert.equal(all.saldo,15900000);assert.equal(all.groups[0].pim,16000000);assert.equal(all.groups[0].saldo,12900000);assert.equal(all.groups[0].records,2);
 assert.equal(all.groups.reduce((s,g)=>s+g.records,0),all.records);assert.equal(all.groups.reduce((s,g)=>s+g.pim,0),all.pim);assert(all.alerts>all.records);
 assert(all.groups[0].coordinator.includes('Presupuesto'));assert(all.rules.some(z=>z.rule.includes('supera')));
 assert.equal(JSON.stringify(base),before);
 // Prioridad no se define por el importe de otra gravedad; selección de calidad separada.
 assert.equal(op.groups[0].severity,'ALTA');assert.equal(qa.groups.length,1);
 const incomplete=clone(base);incomplete[0].pimDisponible=false;const pi=A.priorityView(A.analyze(incomplete,{},12),incomplete);assert.equal(pi.pim,null);assert.equal(pi.saldo,null);assert(pi.pimKnown<pi.records);
 const negative=clone(base);negative[0].devengado=-5;const nv=A.priorityView(A.analyze(negative,{},12),negative);assert.equal(nv.saldo,null);assert(nv.pairKnown<nv.records);
 const net=clone(base);net[0].devengado=110000;const na=A.priorityView(A.analyze(net,{},12),net);assert.equal(na.saldo,8900000); // exceso no compensa otros saldos.
 const no=A.priorityView(A.analyze([base[3]],{},12),[base[3]]);assert.equal(no.groups.length,0);assert.equal(no.records,0);assert.equal(no.pim,null);
 assert.throws(()=>A.priorityView(res,base.slice(1)),/reporte activo/);assert.throws(()=>A.priorityView(res,base,'x'),/Categoría/);
 // Dos decimales solo presentación, porcentajes y semáforos sin redondear cálculos.
 assert.equal(U.pct(U.ratio(30601313.85,35021177)),'87.38%');assert.equal(U.pct(87.425),'87.42%');assert.equal(U.pct(75),'75.00%');assert.equal(U.pct(null),'N/D');
 assert.equal(U.pp(-12.62054427810921),'-12.62 pp');assert.match(U.getSemaphoreHtml(64.9999),/65\.00%/);assert.equal(U.getSemaphoreLevel(64.9999),'AMBER');assert.match(U.getSemaphoreHtml(null),/N\/D/);assert.match(U.getSemaphoreHtml(87.425,true),/87\.42%/);
 // Render real sobre carga sintética, navegación, filtros propios, exportación y aislamiento.
 const el=get('siaf-file-input');el.files=[{name:'Gasto_FICTICIO_R32.xlsx',size:1,arrayBuffer:async()=>new Uint8Array([0]).buffer}];await el.fire('change');for(let i=0;i<200&&!doc.getElementById('upload-month');i++)await sleep(5);get('upload-month').value='12';assert(!get('btn-confirm-upload').disabled);await get('btn-confirm-upload').click();
 const raw=w.state.rawRows,original=JSON.stringify(raw);
 await doc.querySelector('[data-tab-btn="tab-analytics"]').click();assert.match(get('alert-priority-panel').textContent,/Bandeja de prioridades/);
 const ar=A.currentResult(),view=A.priorityView(ar,raw);
 assert.equal(view.records,3);assert.equal(get('btn-quick-alerts-count').textContent,String(ar.alerts.length));
 get('alert-priority-kind').value='CALIDAD';await get('alert-priority-kind').fire('change');assert.match(get('alert-priority-panel').textContent,/1 \/ 4/);
 get('alert-priority-sev').value='INFORMATIVA';await get('alert-priority-sev').fire('change');assert.match(get('alert-priority-panel').textContent,/Sin grupos/);
 get('alert-priority-kind').value='GESTION';await get('alert-priority-kind').fire('change');assert.equal(get('alert-priority-sev').value,'ALL');
 const groupButton=doc.querySelector('[data-alert-priority-group]');assert(groupButton);await groupButton.click();assert.equal(get('alert-meta').value,'0001');assert.equal(get('alert-rubro').value,'00');
 // Excel completo aunque se filtre la bandeja y el detalle.
 const d=A.exportData(),book=A.priorityBook(ar,raw,d.scope,d);
 assert.deepEqual(Array.from(book,s=>s.name),['Resumen','Prioridades','Reglas_detectadas','Cobertura','Alertas','Evidencia','Criterios']);
 assert.equal(book[0].rows[0].PIM_filas_señaladas,210000);assert.equal(book[1].rows[0].Importe_alerta_principal,10000);assert.equal(book[1].rows.length,2);assert.equal(book[4].rows.length,ar.alerts.length);
 assert.equal(book[1].columnTypes.PIM_filas_señaladas,'money');assert.equal(book[1].columnTypes.Orden,'int');
 await get('alert-priority-xlsx').click();assert.equal(doc.downloads.at(-1).name,'Prioridades_Presupuestales.xlsx');
 const bytes=Buffer.from(await doc.downloads.at(-1).blob.arrayBuffer());assert.equal(bytes.readUInt32LE(0),0x04034b50);
 if(process.env.R32_BOOK_PATH)fs.writeFileSync(process.env.R32_BOOK_PATH,bytes);
 assert.match(get('meta-lineal-label').textContent,/100\.00%/);
 // Filtro global y simulador no modifican agregados de alerta.
 w.state.filters.fuente='00';w.state.filteredRows=[raw[0]];const prior=A.priorityView(A.currentResult(),raw);assert.equal(prior.pim,view.pim);assert.equal(prior.alerts,view.alerts);
 const n=doc.downloads.length;w.state.readonly=true;A.exportPriorities();assert.equal(doc.downloads.length,n);w.state.readonly=false;
 w.state.diagnostics.lastFileType='DEMO';A.exportPriorities();assert.equal(doc.downloads.length,n);w.state.diagnostics.lastFileType='CSV';
 const oldCut=w.state.entityInfo.corte;w.state.entityInfo.corte='13';A.exportPriorities();assert.equal(doc.downloads.length,n);w.state.entityInfo.corte=oldCut;
 assert.equal(JSON.stringify(raw),original);assert.deepEqual(b.errors,[],b.errors.join('\n'));
 console.log('OK — R32: prioridad por grupo, categorías, no suma de riesgos, unión de evidencia, N/D, 2 decimales, UI, filtro, Excel completo y protección.');
})().catch(e=>{console.error(e);process.exitCode=1});
