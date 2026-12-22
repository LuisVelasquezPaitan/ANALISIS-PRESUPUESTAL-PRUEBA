# Historial de cambios

## v4.9.9.3-r15 — Candidata para Fase 16

- Plan de acción con prioridad y evidencia por partida, asignación declarativa, plazos, estados y seguimiento por centro de costo.
- Persistencia por ámbito/año, historial de actualizaciones, reapertura y distinción entre alerta detectada/no detectada y atención declarada.
- Excel profesional de siete hojas; comprobación de solo lectura, conflicto local y validación del nuevo registro en respaldo completo.
- Octava suite sintética, integración de DOM simulado con reporte local y lectura estructural XLSX. Pendientes: pruebas en navegador y Excel de escritorio, restauración de prueba y autorización de publicación.
- No se modifica el motor de cálculo ni se agregan dependencias o servicios externos.

## v4.9.9.3-r14 — Candidata para Fase 15

- Seguimiento histórico de reportes archivados y activos del mismo ámbito y ejercicio; fechas confirmadas, sin alterar el repositorio ni notas simuladas.
- Variaciones netas de etapas, avance en puntos porcentuales y ritmo diario observado; gráficos por fecha de reporte y devengado mensual del final.
- Ranking por Sec. Func., detalle por rubro + Sec. Func. + clasificador completo y grupos sin variación neta con saldo; identificación de cobertura y grupos exclusivos.
- Libro profesional de siete hojas y resumen gerencial; mantiene exportaciones anteriores.
- Séptima suite sintética, integración local con el reporte de prueba y lectura estructural XLSX. Pendientes: revisión visual/funcional en navegador del usuario, comparación de dos reportes independientes, Excel de escritorio y autorización de publicación.

## v4.9.9.3-r13 — Candidata para Fase 14

- Tablero ejecutivo integrado en Analítica & Cierre y acceso rápido, sin modificar los módulos existentes.
- Fases de gasto y brechas netas, avance ponderado y cobertura; ranking completo por centro de costo con búsqueda y orden.
- Reutilización de alertas y acciones sugeridas del motor, y de escenarios de cierre confirmados vigentes.
- Nuevo libro Excel del tablero, independiente de los filtros y notas simuladas, mantiene exportaciones de la Fase 13.
- Bloqueos existentes de periodo, ámbito, demostración y solo lectura. Sin nuevas dependencias ni formato de respaldo.
- Seis suites sintéticas de validación. Pendientes: revisión visual y apertura del libro en Chrome/Edge y Excel de escritorio, y aprobación de publicación.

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
