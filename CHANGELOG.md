# Historial de cambios

## v4.9.9.3-r12 — Candidata para Fase 13

- Exportador XLSX/OOXML nativo local con formato profesional, sin nuevas dependencias.
- Encabezados con contexto de exportación, filtros, paneles inmovilizados, formatos numéricos, semáforo y totales fijos.
- Libro gerencial ampliado a siete hojas y matrices adicionales de tesorería y devengado mensual con cobertura.
- Aplicación del formato a exportaciones complementarias conservando los datos, controles y cálculos de la revisión 11.
- Nueva suite sintética para el exportador; conserva las suites existentes.
- Pendiente: comprobación manual en Excel de escritorio y autorización de publicación en GitHub Pages.

## v4.9.9.3-r11 — Candidata para revisión (fase 12)

### Sistema
- Corrección de saldos, brechas, fases y cobertura de datos del motor presupuestal.
- Validación previa de importaciones y soporte nativo del ReporteGasto XLS compatible.
- Simulador de notas Tipo 003 separado del presupuesto real.
- Conciliación de fuentes y cortes, alertas y escenarios de cierre.
- Generación de borradores de informe y anexos.
- Copias de respaldo con validación y opción de cifrado; modo preventivo de solo lectura.
- Validación de ámbito/periodo, protección contra confusión con datos de demostración, reinicio de filtros y diagnóstico técnico.

### Preparación para publicación
- Código de la revisión 11 conservado byte por byte como `index.html`.
- Pruebas automáticas sintéticas de publicación y flujo opcional de GitHub Actions sin despliegue.
- Documentación de uso, revisión y reversión; exclusión de datos de trabajo.

### Pendiente antes de producción
- Carga y comprobación visual en Chrome/Edge, persistencia real, impresión y exportaciones reales.
- Confirmación del repositorio, rama de producción y configuración de despliegue.
- Revisión y aprobación del usuario.
