'use strict';
// Pruebas autocontenidas: no se necesita npm, red ni información institucional.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'index.html');
const html = fs.readFileSync(file, 'utf8');
assert.match(html, /<!DOCTYPE html>/i, 'Falta el documento HTML');
assert.match(html, /<title>[^<]*SIAF-Analítica Pro/i, 'Falta el título del sistema');
assert.match(html, /<\/html>\s*$/i, 'El HTML parece incompleto');

const scripts = Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi));
const inline = scripts.filter(m => m[1].trim());
assert(inline.length, 'No se encontró el JavaScript de la aplicación');
inline.forEach((m, i) => new vm.Script(m[1], { filename: 'index.html/script-' + i + '.js' }));
console.log('OK — Sintaxis JavaScript de los scripts internos');

const staticMarkup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<!--[^]*?-->/g, '');
const ids = Array.from(staticMarkup.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi), m => m[1]);
assert.equal(ids.length, new Set(ids).size, 'IDs HTML estáticos duplicados');
for (const id of ['tab-upload','tab-income','income-panel','tab-pca','pca-panel','tab-libro','libro-panel','btn-open-income','siaf-file-input','ctx-pliego','ctx-ue','ctx-anio','ctx-corte','kpi-pim','kpi-devengado','pivot-table-container','runtime-check-results','runtime-card','runtime-operational','runtime-external-warning','runtime-export','runtime-refresh-history','investment-portfolio-panel','management-panel','btn-quick-management','history-panel','btn-quick-history','action-plan-panel','btn-quick-plan','programming-panel','btn-quick-programming','fiscal-panel','btn-quick-fiscal','multiyear-panel','btn-quick-multiyear','integrated-panel','btn-quick-integrated','btn-quick-siaf-source','siaf-login-link','siaf-export-link','inbox-files','inbox-clear','inbox-status','inbox-results','btn-new-scope','release-context-warning','auto-report-form','backup-dialog','settings-storage-status','settings-storage-recovery','motor-audit-panel','motor-audit-export','ux-scope-status','ux-scope-count','ux-filter-status','ux-go-load','btn-restore-backup-ui','exit-presentation','btn-quick-scope-hub','scope-hub-card','scope-hub-panel','rb-card','rb-controls','rb-generate','rb-xlsx','rb-save','rb-load','rb-result','rb-template-category','rb-template','rb-template-apply','rb-favorite','rb-fav-save','rb-fav-apply','rb-fav-remove','rb-fx-panel','rb-fx-controls']) {
  assert(ids.includes(id), 'Control requerido ausente: ' + id);
}
console.log('OK — Controles principales e IDs únicos');

const w = {};
const ctx = vm.createContext({window:w});
const from = html.indexOf('window.SIAF_RELEASE = (() => {');
const to = html.indexOf('window.SIAF_CONFIG = {', from);
assert(from >= 0 && to > from, 'Módulo de validación de ámbito ausente');
vm.runInContext(html.slice(from,to), ctx, {timeout:1000});
const data = [{id:'synthetic',sourceRef:{pliego:'123',ue:'001',anio:'2026'},monthlyDev:[10,0,0,0,0,0,0,0,0,0,0,20]}];
const info = {pliego:'123 - ENTIDAD DE PRUEBA',ue:'001',anio:'2026',corte:'12'};
assert.equal(w.SIAF_RELEASE.context(data,info,{}).blocked,false);
assert.equal(w.SIAF_RELEASE.context(data,{...info,corte:'11'},{}).blocked,true);
assert.equal(w.SIAF_RELEASE.context(data,{...info,pliego:'321'},{}).blocked,true);
assert.equal(w.SIAF_RELEASE.context([{id:'demo_test'}],info,{lastFileType:'DEMO'}).demo,true);
console.log('OK — Controles de ámbito, periodo y demostración');

const suites=['test_import.cjs','test_motor_regression.cjs','test_regresion_saldos.cjs','test_storage.cjs','test_excel_profesional.cjs','test_tablero_gerencial.cjs','test_seguimiento_historico.cjs','test_plan_accion.cjs','test_informe_gerencial.cjs','test_inversiones_cui.cjs','test_programacion_multianual.cjs','test_gestion_fiscal.cjs','test_multiyear.cjs','test_income_reports.cjs','test_report_inbox.cjs','test_integrated.cjs','test_integridad_fase25a.cjs','test_motor_fase25b.cjs','test_seguridad_fase25c.cjs','test_usabilidad_fase25d.cjs','test_validacion_fase25e.cjs','test_apertura_fase26a.cjs','test_constructor_fase26b1.cjs','test_plantillas_fase26b2.cjs','test_prioridades_fase26b3.cjs','test_arquitectura_fase26c1.cjs','test_certificaciones_fase26c2.cjs','test_libro_fase26c3.cjs'];
for (const suite of suites) {
  console.log('\n=== '+suite+' ===');
  const r=spawnSync(process.execPath,[path.join(__dirname,suite)],{cwd:root,stdio:'inherit',timeout:60000});
  if (r.error) throw r.error;
  if (r.status !== 0) process.exit(r.status ?? 1);
}
console.log('\nVALIDACIÓN LOCAL SUPERADA: 28 suites sintéticas y controles de publicación.');
