'use strict';
// Datos enteramente ficticios, sin relación con pliegos reales. Meses con cobertura completa.
const headers=['Año fiscal','Pliego','UE','sec_ejec','Fuente de Financiamiento','Rubro','Meta','Clasificador','Descripción','PIA','PIM','Certificado','Compromiso anual','Compromiso','Devengado','Girado','Pagado',...Array.from({length:12},(_,i)=>'mto_devenga_'+String(i+1).padStart(2,'0'))];
const row=(year,scope,meta,partida,rubro,values)=>[year,scope+'. ENTIDAD FICTICIA '+scope,'001. UE FICTICIA',scope,rubro.startsWith('00')?'1. RECURSOS ORDINARIOS':'2. RECURSOS DIRECTAMENTE RECAUDADOS',rubro,meta,partida,'Partida ficticia '+meta,...values,values[5],...Array(11).fill(0)];
const expense2026=[headers,row(2026,999,'0001','2.3.1.1.1.1','00. RECURSOS ORDINARIOS',[1000,1200,900,800,750,700,600,550]),row(2026,999,'0002','2.3.1.1.1.2','00. RECURSOS ORDINARIOS',[200,300,200,180,160,150,140,100]),row(2026,999,'0003','2.3.1.1.1.3','09. RECURSOS DIRECTAMENTE RECAUDADOS',[100,150,100,90,80,70,60,50])];
const expense2027=[headers,row(2027,999,'0001','2.3.1.1.1.1','00. RECURSOS ORDINARIOS',[1500,1600,100,90,80,50,40,30])];
const other2027=[headers,row(2027,998,'0001','2.3.1.1.1.1','09. RECURSOS DIRECTAMENTE RECAUDADOS',[500,600,100,80,60,50,30,20])];
const incomeRow=(year,scope)=>[year,'10. SECTOR FICTICIO',scope+'. ENTIDAD FICTICIA '+scope,'001. UE FICTICIA',scope,'2. RECURSOS DIRECTAMENTE RECAUDADOS','09. RECURSOS DIRECTAMENTE RECAUDADOS','1. INGRESOS', '3. GRUPO','1. SUB','1. SUBDET','1. ESP','1. ESPDET',100,150,120,...Array(11).fill(0)];
module.exports={headers,expense2026,expense2027,other2027,incomeRow};
