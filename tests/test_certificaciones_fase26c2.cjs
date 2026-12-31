'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{makeBrowser}=require('./dom_harness.cjs');
const b=makeBrowser(fs.readFileSync('index.html','utf8'));
const P=b.w.SIAF_PCA;
const header=['Certificado SIAF','Sec.','Corr.','RB','Cod. Doc.','Número Documento','Fecha Documento','Proveedor','Clasific.','Sec. Func.','Moneda','Tipo Cambio','Monto Origen','Monto S/','Fecha Proceso','Etapa','Tipo Registro','Est. Env.','Est. Reg.'];
const make=(cert,seq,corr,stage,type,value,status='APROBADO',send='A',meta=1)=>[cert,seq,corr,'00','01','=NO_EJECUTAR','01/01/2026','Proveedor de prueba','2.3.1.1.1.1',meta,'S/.','1',value,value,'02/01/2026',stage,type,send,status];
const rows=[['Fecha :','31/12/2026'],['Hora :','09:00:00'],['CERTIFICACIONES Y COMPROMISO ANUAL - 2026'],['PLIEGO :','','123','ENTIDAD DE PRUEBA'],['EJECUTORA :','','001','UE FICTICIA (000321)'],header,make('0000000001','0001','0001','CERTIFICACIÓN','OP.INICIAL',100),make('','0001','0002','CERTIFICACIÓN','REBAJA',-20),make('','0001','0003','COMPROMISO ANUAL','OP.INICIAL',50),make('','0001','0004','COMPROMISO ANUAL','AMPLIACION',60,'REGISTRADO','P'),make('0000000002','0001','0001','CERTIFICACIÓN','OP.INICIAL',25,'APROBADO','A',2),make('','0001','0002','COMPROMISO ANUAL','OP.INICIAL',30,'APROBADO','A',2)];
(async()=>{
 await b.boot();const p=P.parse(rows,'Reporte_PCA_FICTICIO.xlsx','Prueba'),z=P.summarize(p);
 assert.equal(p.scope.pliego,'123');assert.equal(p.scope.ue,'001');assert.equal(p.scope.secEjec,'000321');assert.equal(p.records[1].cert,'0000000001');
 assert.equal(z.total.certified,10500);assert.equal(z.total.annual,8000);assert.equal(z.total.approved,5);assert.equal(z.total.other,1);assert.equal(z.certs.length,2);assert.equal(z.certs[0].balance,3000);assert.equal(z.certs[0].advance,62.5);assert.equal(z.certs[1].balance,-500);
 assert.equal(Object.hasOwn(p.records[0],'provider'),false);
 assert.throws(()=>P.parse([...rows,rows.at(-1)]),/duplicada/);
 const bad=rows.map(r=>r.slice());bad[6][13]='incorrecto';assert.throws(()=>P.parse(bad),/importe/);
 const unknown=rows.map(r=>r.slice());unknown[6][18]='NUEVO';assert.throws(()=>P.parse(unknown),/estado/);
 const noCert=rows.map(r=>r.slice());noCert[6][0]='';assert.throws(()=>P.parse(noCert),/identificador/);
 assert.throws(()=>P.confirmRecord(p,'2026-01-01',true),/posterior/);assert.throws(()=>P.confirmRecord(p,'2027-01-01',true),/fecha/);
 console.log('OK — normalización, certificados con celdas heredadas, portabilidad de ámbito, signo, estados, duplicados, fecha y rechazo atómico.');
 const report=P.confirmRecord(p,'2026-12-31',true),s={entityInfo:{pliego:'123 - ENTIDAD DE PRUEBA',ue:'001 - UE FICTICIA',anio:'2026',corte:'12'},diagnostics:{lastFileName:'Gasto_sintetico.xls'},rawRows:[
   {id:'test1',sourceRef:{pliego:'123',ue:'001',anio:'2026',secEjec:'321'},fuente:'00. RECURSOS ORDINARIOS',rubroDisponible:true,metaCode:'0001',metaKind:'sec_func',partida:'2.3.1.1.1.1',certificado:80,compromisoAnual:55},
   {id:'test2',sourceRef:{pliego:'123',ue:'001',anio:'2026',secEjec:'321'},fuente:'00. RECURSOS ORDINARIOS',rubroDisponible:true,metaCode:'0002',metaKind:'sec_func',partida:'2.3.1.1.1.1',certificado:25,compromisoAnual:30},
   {id:'test3',sourceRef:{pliego:'123',ue:'001',anio:'2026',secEjec:'321'},fuente:'00. RECURSOS ORDINARIOS',rubroDisponible:true,metaCode:'0003',metaKind:'sec_func',partida:'2.3.1.1.1.1',certificado:0,compromisoAnual:0}
 ]};
 const raw=JSON.stringify(s.rawRows),c=P.compare(report,z,s);assert(c.ok,c.message);assert.equal(c.total.pcaCert,c.total.budgetCert);assert.equal(c.total.pcaAnnual-c.total.budgetAnnual,-500);assert.equal(c.detail.find(x=>x.meta==='0003').pcaCert,null);assert.equal(c.detail.find(x=>x.meta==='0003').dc,null);assert.equal(c.detail.find(x=>x.meta==='0001').state,'Diferencia');assert.equal(JSON.stringify(s.rawRows),raw);
 assert.equal(P.compare({...report,complete:false},z,s).ok,false);assert.equal(P.compare(report,z,{...s,entityInfo:{...s.entityInfo,anio:'2027'}}).ok,false);assert.equal(P.compare(report,z,{...s,diagnostics:{lastFileType:'DEMO'}}).ok,false);
 assert.equal(P.compare(report,z,{...s,rawRows:[{...s.rawRows[0],metaKind:'meta'}]}).ok,false);
 const specs=P.workbook(report,z,c);assert.equal(specs.length,7);assert(specs.find(x=>x.name==='Movimientos').rows.every(x=>!Object.hasOwn(x,'Proveedor')));
 const out=b.w.SIAF_EXCEL.build(specs,{entity:'Sintético',period:'2026',source:'Prueba',note:'Prueba'});assert(out.length>1000);
 console.log('OK — conciliación por rubro/meta/clasificador, diferencia con signo, ausencia no es cero, bloqueo parcial/otro ámbito/demo; Excel de siete hojas sin datos reales.');
 await b.doc.querySelector('[data-tab-btn="tab-pca"]').click();assert.equal(b.w.state.activeTab,'tab-pca');assert.match(b.get('pca-panel').textContent,/Certificaciones y compromiso anual/);
 await b.get('btn-security-toggle-ro').click();assert(b.w.state.readonly);assert(b.get('pca-file').disabled);assert(b.get('pca-open').disabled);assert.equal(b.errors.length,0,b.errors.join('\n'));
 console.log('OK — nueva pestaña y solo lectura en DOM simulado.');
})().catch(e=>{console.error(e);process.exitCode=1});
