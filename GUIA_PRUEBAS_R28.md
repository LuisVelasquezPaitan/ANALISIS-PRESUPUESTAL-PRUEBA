# SIAF-Analítica Pro | Guía de aceptación local
**Fase 25E · v4.9.9.3-r28 · 29 de diciembre de 2026 · Candidata, NO publicada**

## Antes de comenzar
1. Conservar la R27 estable publicada y su archivo HTML. En una sesión de trabajo real, descargar y verificar una copia cifrada marcando «Incluir cortes históricos de IndexedDB». Conservar los XLS originales. No subir copias, informes, configuraciones ni contraseñas a GitHub.
2. Abrir el HTML candidato descargado en Chrome o Edge (perfil de pruebas, no usar la sesión de producción). Si el archivo local carga sin datos, no implica pérdida: el almacenamiento del navegador depende del origen; restaurar desde una copia autorizada o cargar un original. Mantener conexión para las dependencias CDN.
3. En Carga y cortes, ejecutar diagnóstico técnico. Confirmar número de revisión 28, seis módulos y acceso a herramientas. Si falla un CDN o IndexedDB, detener las pruebas que dependan de él; registrar mensaje y navegador.
4. La fecha de corte se declara según el contenido del original, no por el nombre ni la fecha de descarga. No tratar Diciembre como cierre anual automático.

## A. Paridad con el mismo ReporteGasto
En la R27 y R28, cargar exactamente el mismo original; si se emplea otro corte, comparar ambas versiones con ese otro original. Mantener moneda en soles, sin filtros ni simulaciones activas.
Referencia de capturas del usuario del **29/12/2026**, 819 filas (no se dispone de ese XLS en esta sesión):
| Indicador | Esperado si es el original de 819 filas |
|---|---:|
| PIA | 36,215,051.00 |
| PIM | 35,021,177.00 |
| Certificado | 31,424,503.97 |
| Compromiso anual | 31,016,222.14 |
| Compromiso mensual | 30,882,103.94 |
| Devengado | 30,021,543.67 |
| Girado | 29,715,295.36 |
| Pagado | 28,750,676.43 |
| Avance devengado/PIM | 85.72% (85.7% en tarjetas) |
| Saldo por devengar | 4,999,633.33 |
| Alertas / observaciones | 129 / 106 |

- Agrupar por genérica, fuente/rubro, programa, órgano y meta; comparar totales. Filtrar RDR: si mismo original, 149 registros, PIM 2,250,041.00, devengado 1,995,466.69. Limpiar filtros.
- En Analítica y cierre → Control del motor: comprobar ocho fases y seis agrupaciones. Las diferencias de cobertura o secuencia son observaciones, no convertirlas en ceros ni asumir conciliación oficial.
- Evidencia: captura de Reporte dinámico completo, filtro RDR y control del motor.

## B. Simulación 003
- En una sesión de prueba, elegir dos registros existentes compatibles con el mismo rubro/fuente/entidad, y con saldo técnico suficiente. Crear transferencia de prueba por S/ 100.00 (o importe inferior si corresponde).
- Confirmar la disminución/incremento respectivos, neto PIM S/ 0.00, reporte real intacto y aviso de escenario. Intentar Excel real: debe bloquearse. Pausar con «Pausar simulación (ver PIM real)»: vuelve el PIM real, nota conservada y exportación disponible. Reanudar y volver a pausar, sin quitar la nota.
- Intentar una transferencia de rubro distinto y otra sin saldo: deben rechazarse. No se acredita autorización legal ni saldo de libre disponibilidad.
- Evidencia: tres capturas (activa, pausada, reanudada).

## C. Histórico y ejercicio 2027
- Archivar el corte real de prueba. Dar nombre identificable. Verificar que el repositorio muestra al menos un corte. Pulsar Nuevo ámbito / ejercicio; aceptar el archivado previo.
- Si todavía no existe reporte real de 2027, usar únicamente datos sintéticos de prueba. No anticipar cierres ni usar datos futuros como reales. Cambiar ejercicio y probar segundo pliego. Comprobar que metas, notas y configuraciones no corresponden a un pliego/año anterior.
- Cargar un corte archivado 2026. Si hay reporte activo, cancelar una vez en el nuevo aviso (no debe cambiar nada). Archivar antes de aceptar el reemplazo. Confirmar datos y ejercicio recuperados. Las notas antiguas sin indicador de pausa se cargan pausadas.
- Ingresos: importar un ReporteIngreso XLS/XLSX de prueba autorizado. Declarar su fecha real, confirmar y archivar. Abrir análisis integrado; comparar solamente ámbito y fecha acreditados, sin inferir liquidez. Pruebas de comparación de ejercicios con cortes equivalentes.
- Evidencia: repositorio histórico, ámbito 2027 y vista de ingresos. No mostrar datos institucionales que no correspondan.

## D. Respaldo completo y recuperación
- En la sesión de prueba con al menos un corte de gastos y uno de ingresos, preparar copia cifrada, con casilla de históricos marcada. Guardar contraseña en lugar seguro, nunca compartirla.
- En otro perfil/sesión de prueba, validar primero una contraseña incorrecta (debe rechazar); luego la correcta. Revisar conteos de históricos/ingresos, PIM, devengado y ámbito antes de restaurar. Confirmar.
- Comprobar los cortes archivados, configuraciones por ámbito, nota pausada, reporte activo; repetir importación de la misma copia, revisar que no duplique cortes idénticos. No restaurar una copia de prueba sobre una sesión real.
- Evidencia: resumen de validación con conteos no cero, pantalla restaurada y repositorio; nunca contraseña.

## E. Documentos y navegación
- Exportar Excel de 13 columnas y Libro Gerencial: verificar números, totales, orden natural de metas, filtros, anchos y N/D en blanco. Abrir tablero y control real; confirmar alcance.
- Generar un informe gerencial de prueba con encabezado, oficina y firma opcionales. Abrir Word y PDF; revisar PRIMERA Y ÚLTIMA PÁGINA, número de página, espacios, saltos y tablas. Mantener marca de borrador. Revisar también sin firma opcional. La numeración PDF depende del navegador.
- Cambiar tema; alternar ventana estrecha/normal, F9 y salida, teclado/Escape. Activar Solo Lectura: no debe permitir archivar, simular, restaurar/exportar o modificar. Volver a edición y comprobar que sigue el mismo reporte. No equivale a autenticación.
- Evidencia: Excel, última página de Word/PDF, Solo Lectura y retorno.

## F. Matriz de decisión
| Control | Resultado automático hasta esta entrega | Aceptación del usuario |
|---|---|---|
| 20 suites heredadas + suite integral 25E | Superado (Node 24, sin red) | No aplica |
| Original histórico disponible: 816 filas | Paridad de 8 fases y 3 contadores en DOM simulado | Cotejar corte actual |
| Original histórico de ingresos | Paridad lector BIFF8, filas/ámbito/agregados | Prueba XLS/XLSX en navegador |
| 003, neto, pausa y regreso | Superado en DOM simulado | Pendiente |
| Multiámbito, histórico y respaldo con gastos/ingresos | Superado en DOM, Web Crypto de Node y almacenamiento simulado | Pendiente |
| Documentos | Regresión estructural XLSX/OOXML/DOCX/HTML superada | Pendiente visual Excel/Word/PDF |
| Diagnóstico CDN, IndexedDB nativo y diseño responsivo | No verificables en este entorno | Pendiente |
| GitHub Actions / Pages | R27 publicado según capturas; R28 sin publicar | Pendiente decisión |

La validación local automatizada no certifica la conformidad legal, no sustituye conciliación SIAF-MEF y no acredita que las observaciones sean errores institucionales. No publicar hasta tener evidencia suficiente en las pruebas locales, CI en verde y aprobación explícita del usuario.

## Archivos de la rama mejoras-sistema (solo después de aceptar)
Reemplazar: index.html, README.md, CHANGELOG.md, tests/validar-publicacion.cjs.
Añadir: tests/dom_harness.cjs, tests/fixtures_fase25e.cjs, tests/test_validacion_fase25e.cjs, GUIA_PRUEBAS_R28.md.
No modificar el workflow ni los demás tests. No subir los archivos de pruebas locales, originales, respaldos, ZIP completo ni evidencia privada. Mantener main estable durante la revisión; PR hacia main después de CI verde y revisión. Propuesta de etiqueta, al publicar: v4.9.9.3-r28.
