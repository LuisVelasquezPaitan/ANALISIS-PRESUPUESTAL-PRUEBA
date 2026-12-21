const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const paths = ['index.html'];
const fixtures = [
  { name: 'saldo positivo', rows: [{pim:1000,certificado:900,compromisoAnual:800,devengado:700}], want: [300,200,100]},
  { name: 'saldo cero', rows: [{pim:1000,certificado:1000,compromisoAnual:1000,devengado:1000}], want: [0,0,0]},
  { name: 'saldo negativo', rows: [{pim:1000,certificado:1050,compromisoAnual:1100,devengado:1150}], want: [-150,-100,-50]},
  { name: 'compensación entre partidas', rows: [{pim:1000,certificado:1050,compromisoAnual:1100,devengado:1150}, {pim:200,certificado:150,compromisoAnual:110,devengado:100}], want: [-50,-50,-40]},
  { name: 'decimales y formato de origen', rows: [{pim:'S/ 1,000.25',certificado:'1,000.30',compromisoAnual:'1,000.35',devengado:'1,000.50'}], want: [-0.25,-0.20,-0.15]},
  { name: 'sin registros', rows: [], want: [0,0,0]}
];

function load(path) {
  const src=fs.readFileSync(path,'utf8');
  const els={};
  const context=vm.createContext({
    window: {
      state:{scaleFactor:1,filteredRows:[],entityInfo:{corte:'12',anio:'2026'}},
      SIAF_CONFIG:{MONTH_META:{12:100},MONTH_NAMES:[]},
      SIAF_CC:{getName:()=>'',getPoi:()=>''}
    },
    document:{getElementById(id) {return els[id] ||= {value:'',innerHTML:'',textContent:'',classList:{remove(){}},style:{},addEventListener(){}};}},
    getCutKey:()=> '2026-12',
    getIncomeStore:()=>({})
  });
  function part(start,end) {
    const a=src.indexOf(start), b=src.indexOf(end,a+start.length);
    assert(a>=0 && b>a);
    vm.runInContext(src.slice(a,b),context,{timeout:1000});
  }
  part('window.SIAF_UTILS = {','function getCutKey()');
  part('window.SIAF_ANALYTICS = (() => {','window.SIAF_PIVOT = (() => {');
  part('window.SIAF_PIVOT = (() => {','window.SIAF_SIMULATOR = (() => {');
  part('window.SIAF_REPORTS = (() => {','(function () {\n      const { formatCurrency');
  vm.runInContext('const {formatCurrency,formatMoney,escapeHtml}=window.SIAF_UTILS; let currentDetailRows=[], detailChartInstance=null;',context);
  part('window.openDetailModal = function','function closeUploadValidationModal()');
  return {window:context.window,els};
}

for (const [index,path] of paths.entries()) {
  const {window:w,els}=load(path);
  for (const f of fixtures) {
    const rows=f.rows.map((r,i)=>({id:String(i),metaCode:'0001',partida:'2.3.1.1.1.1',generica:'2.3 BIENES Y SERVICIOS',fuente:'00.RECURSOS ORDINARIOS',descripcion:'Prueba',...r}));
    const [saldo,brecha,comp]=f.want;
    const fmt=v=>w.SIAF_UTILS.formatCurrency(v);
    const expected=[saldo,brecha,comp];
    const report=w.SIAF_REPORTS.buildExecutiveReportHtml(rows,{corte:'12',anio:'2026'});
    assert(report.includes('Saldo por devengar: <strong>'+fmt(expected[0])+'</strong> · Brecha Cert.-Dev.: <strong>'+fmt(expected[1])+'</strong>'), f.name+' report mismatch '+path);
    if(rows.length) {
      w.state.filteredRows=rows;
      w.openDetailModal('2.3 BIENES Y SERVICIOS','generica');
      assert(els['modal-detail-body'].innerHTML.includes('Comp. Anual - Dev.</div><div class="font-bold num-col text-amber-900">'+fmt(expected[2])+'</div>'), f.name+' detail mismatch '+path);
      const grouped=w.SIAF_PIVOT.groupRows(rows,'generica');
      assert.equal(Number(grouped[0].pimPorEjec.toFixed(2)),saldo);
      assert.equal(Number(grouped[0].canualMenosDev.toFixed(2)),comp);
    }
    console.log('REVISIÓN'+' | '+f.name+' | '+expected.map(fmt).join(' | '));
  }
}
console.log('Pruebas correctas: 6 escenarios sintéticos; informe, detalle (cuando hay registros) y tabla dinámica.');
