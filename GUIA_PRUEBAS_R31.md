# SIAF-Analítica Pro — R31 / Fase 26B.2
## Guía de aceptación local — 30/12/2026

**Candidata, no publicada.** La R30 publicada permanece como base estable. Realizar primero un respaldo cifrado de la sesión real. Probar el HTML local en Chrome o Edge con un perfil separado; no cargar los CSV ficticios en la sesión institucional. No subir a GitHub reportes reales, respaldos, CSV, Excel o JSON de configuración. Se conserva el diseño y el motor anterior.

### A. Biblioteca de plantillas

1. Abrir `index_revision_plantillas_31.html`. Confirmar encabezado **Revisión 31 (Fase 26B.2) · Plantillas y fórmulas personalizadas**.
2. Cargar `Gasto_FICTICIO_R30_SERIES.csv` del kit local, diciembre 2026, pliego ficticio 999/UE 001. Son tres registros. Abrir **Reporte dinámico → Constructor avanzado de reportes personalizados**.
3. En Biblioteca de plantillas, elegir Gerencia → Resumen por rubro y genérica, pulsar Aplicar plantilla y confirmar la sustitución del diseño. Pulsar Generar reporte. PIA 1,300.00; PIM 1,650.00; certificado 1,200.00; compromiso anual 1,070.00; devengado 920.00; saldo por devengar 730.00; avance 55.76%. Los KPIs globales y los datos no cambian al aplicar un modelo.
4. Cambiar categoría a Fuentes y rubros → Recursos Ordinarios (00), aplicar y generar. Debe mostrar 2/3 registros, PIA 1,200.00, PIM 1,500.00, certificado 1,100.00, devengado 850.00, avance 56.67%. Aplicar Canon (18): el archivo ficticio no contiene ese rubro, por lo que se bloquea la generación, no se amplía silenciosamente a todas las fuentes.
5. Probar Control financiero → Saldo sin certificar por meta. Revisar el orden descendente por saldo y el gráfico. La suma de saldo sin certificar total es 450.00 y no equivale a disponibilidad autorizada. Las plantillas son configuraciones orientativas, no formatos oficiales.
6. Períodos → Flujos del trimestre del corte aplica Oct–Dic para corte diciembre. Elegir Ene–Mar y generar; devengado del tramo 320.00, compromiso 380.00, girado 250.00, pagado 190.00; PIM anual al corte 1,650.00, participación 19.39%. El modelo se adapta al mes declarado cuando se aplica. No son valores históricos de PIM ni se suman los presupuestos entre tramos.

### B. Fórmulas personalizadas

Restablecer o aplicar Resumen por rubro y genérica y generar sin filtros. Expandir **Fórmulas personalizadas**. Para cada ejemplo escribir el nombre, seleccionar A, operación y B, pulsar Agregar fórmula y volver a generar. Las columnas aparecen seleccionadas; pueden desmarcarse, reordenarse, usarse de criterio de orden y de gráfico.

| Nombre sugerido | A | Operación | B | Total esperado |
|---|---|---|---|---:|
| Variación neta del marco | PIM | A − B | PIA | S/ 350.00 |
| Variación relativa del marco | PIM | (A − B) / B × 100 (%) | PIA | 26.92% |
| Certificación relativa | Certificado | A / B × 100 (%) | PIM | 72.73% |
| Relación devengado/girado | Devengado | A / B (veces) | Girado | 1.15 x |
| Suma de brechas | PIM − certificado | A + B | Comp. anual − devengado | S/ 600.00 |

La última fórmula es solo un ejemplo matemático sobre dos brechas; no acredita disponibilidad ni debe generalizarse a indicadores superpuestos. Los operandos no tienen que estar visibles entre las columnas elegidas. No se promedian porcentajes, sino que se calcula A y B por grupo/subtotal/total sobre la base única. La división exige denominador agregado positivo; faltantes y series no conciliadas dan N/D. El semáforo solo se aplica a indicadores estándar de avance al corte, no a fórmulas propias aunque se llamen «Avance».

- Editar la primera fórmula y cambiar su nombre; revisar que se reemplaza la columna, no se duplica. Quitar un indicador personalizado y generar. Intentar crear dos fórmulas con el mismo nombre (incluyendo diferencias de mayúsculas y acentos): debe rechazarlo.
- Cambiar a Trimestral, Ene–Mar; crear una fórmula % con A = Devengado del período y B = PIM anual al corte. Esperado 19.39%. Las fórmulas que usaban certificado o compromiso anual quedan definidas pero inactivas para períodos; al volver a Acumulado al corte pueden seleccionarse de nuevo. No se trasladan automáticamente sus resultados.
- Cargar `Gasto_FICTICIO_R30_SERIE_INCONSISTENTE.csv` en ámbito ficticio de diciembre. Para el mismo trimestre y fórmula, devengado total y % personalizados N/D (1/3 filas válidas, 1 fila con serie no conciliada). PIM total continúa 1,650.00. En acumulado, use acumulados informados, no serie defectuosa.
- No admite expresiones libres, código, constantes, productos de importes ni fórmulas anidadas. Implementa cinco operaciones controladas entre dos indicadores monetarios estándar (incluye saldos), hasta 12 definiciones por configuración.

### C. Favoritos, persistencia y compatibilidad

1. Volver al CSV de series correctas. Aplicar Recursos Ordinarios y crear Variación relativa del marco (PIM, variación relativa, PIA): 25.00%. Cambiar nombre del reporte a «RO — Seguimiento personalizado».
2. Pulsar Guardar configuración actual en Mis favoritos. Seleccionar ese favorito, restablecer el constructor, abrirlo de nuevo y Generar. Deben recuperarse filtros, niveles, período, indicadores, orden y fórmulas, no importes. Modificar nombre y guardar crea otro favorito; mismo nombre actualiza previa confirmación.
3. Recargar la página en el mismo perfil y regresar al mismo ámbito (cargar de nuevo el archivo si corresponde). Revisar que aparece el favorito. Usar Eliminar favorito con confirmación solo para un modelo de prueba. No debe eliminar ningún reporte.
4. Guardar la configuración JSON, restablecer y abrir el JSON. También se pueden abrir los dos JSON ficticios del kit en 999/001/2026: el R30 filtra RO (PIM 1,500.00), el R31 incluye los cinco ejemplos de B sin filtros. En R31 se emite esquema 2 del constructor; se siguen leyendo archivos R30 esquema 1 del mismo ámbito. El JSON incluye diseño, filtros y fórmulas, no registros ni valores del presupuesto. Puede contener nombres internos; consérvelo en privado. R30 no puede leer R31. No confundir con el formato del respaldo general (sigue en esquema 2).
5. Los favoritos se guardan con almacenamiento local del navegador, máximo 24 por pliego/UE/ejercicio. NO se incluyen en el respaldo general, no se sincronizan entre dispositivos/orígenes y pueden perderse al limpiar almacenamiento. Para conservarlos o transferirlos, abrir cada favorito y guardar su JSON. Si hay error de almacenamiento, no asumir que se guardó.
6. Activar Solo Lectura. Es posible consultar y aplicar plantillas/favoritos para ver resultados; se deshabilitan escritura/eliminación de favoritos, edición de fórmulas, importar/guardar JSON y exportar Excel. El modo local no es autenticación.
7. Nuevo ámbito 2027: cargar `Gasto_FICTICIO_2027.csv`, enero. Confirmar configuración inicial, PIM 1,600.00, devengado 50.00; favorito 2026 no aparece, JSON 2026 rechazado. No se arrastran importes, fórmulas ni favoritos. Al volver al ámbito 2026, la biblioteca local sigue disponible.

### D. Excel

Exportar un reporte con fórmulas seleccionadas y verificar las cinco hojas: Reporte, Jerarquia (opcional, con más de un nivel y subtotales), Cobertura, Formulas, Criterios. La hoja Formulas solo aparece si al menos una está seleccionada: registra el cálculo legible, unidad, base, denominador y período. No contiene celdas de fórmula ejecutable; los resultados son números precalculados. % en formato porcentual, factor en número de dos decimales, moneda en soles. N/D en blanco; cobertura explica la causa. Los totales y resultados son fijos al filtrar en Excel. No sumar subtotales con su detalle.

### E. Aceptación institucional

Después de las pruebas ficticias, usar una copia del mismo reporte real que se empleó en R30. Contrastar los ocho indicadores acumulados del constructor con el tablero ejecutivo, sin filtros ni simulaciones. Comprobar una plantilla de uso habitual en OPP y una fórmula (ej. PIM – PIA). Validar visualmente Chrome/Edge y Microsoft Excel, con reporte y fecha de corte correctos. Mantener los datos dentro de su sesión. Las validaciones no certifican conciliación MEF ni cumplimiento normativo.

### F. Publicación (solo si el usuario acepta)

En `mejoras-sistema`, actualizar: `index.html`, `README.md`, `CHANGELOG.md`, agregar `GUIA_PRUEBAS_R31.md`; en `tests/`, reemplazar `validar-publicacion.cjs`, `test_validacion_fase25e.cjs` y agregar `test_plantillas_fase26b2.cjs`. Conservar `test_constructor_fase26b1.cjs` y los demás archivos, workflow incluido. No subir los ZIP ni el kit de datos.

- Commit: Actualización Fase 26B.2 - Plantillas y fórmulas personalizadas - Revisión 31
- PR: Publicación Fase 26B.2 - SIAF-Analítica Pro - Revisión 31
- Ejecutar `node tests/validar-publicacion.cjs`, comprobar Actions y Files changed, PR a main, checks verdes y sin conflictos, fusionar; conservar rama de mejoras. Comprobar despliegue Pages y encabezado R31 mediante Ctrl+F5.

24 suites sintéticas ejecutadas y aprobadas localmente en Node; el DOM e IndexedDB simulados no sustituyen las pruebas en navegador ni Office.
