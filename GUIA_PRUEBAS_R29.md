# SIAF-Analítica Pro | Guía de pruebas locales
**Fase 26A · v4.9.9.3-r29 · 30 de diciembre de 2026 · Candidata NO publicada**

## Preparación
1. En la revisión publicada R28, descargar un respaldo cifrado marcando **Incluir cortes históricos de IndexedDB**. Conservar originales y contraseña por separado. No cargar datos de prueba en producción ni publicar respaldos, reportes o credenciales.
2. Descargar y abrir el HTML de R29 en Chrome o Edge, preferentemente en perfil de prueba. Mantener conexión para dependencias CDN. El archivo local y GitHub Pages no comparten necesariamente el almacenamiento; si aparece N/D, no significa pérdida. Cargar un original autorizado o restaurar una copia en el nuevo perfil.
3. Verificar encabezado R29 y diagnóstico técnico. Conservar la candidata aislada; no cambiar el código publicado hasta aceptación.
4. No declarar el cierre definitivo antes de disponer de un reporte correspondiente al 31/12 y confirmar fecha real. El 29/12 es precierre. No cargar documentos de aprobación del PIA como si fueran ReporteGasto salvo formato compatible y validación de campos.

## A. Paridad con R28
Cargar exactamente el mismo ReporteGasto real en ambas revisiones, sin filtros ni escenario activo. Para el original de 819 filas mostrado en las capturas de R28, la referencia visual actualizada es:

| Indicador | Referencia de R28 (S/) |
|---|---:|
| PIA | 36,215,051.00 |
| PIM | 35,021,177.00 |
| Certificado | 31,520,773.05 |
| Compromiso anual | 31,112,491.22 |
| Compromiso mensual | 30,898,431.47 |
| Devengado | 30,021,543.67 |
| Girado | 29,718,970.36 |
| Pagado | 28,750,676.43 |
| Saldo por devengar | 4,999,633.33 |

No se dispone de ese XLS en esta sesión; las cifras proceden de las capturas, no de conciliación. Si usa otro corte, comparar R28/R29 con ese original. Confirmar 85.7% de avance y las ocho fases del control del motor, agrupaciones y alertas. Revisar reporte dinámico, Excel 13 columnas, Libro Gerencial, simulación pausa/reanudar, proyectos, informes Word/PDF, ingresos y respaldo. Conservar criterios de GUIA_PRUEBAS_R28.md.

## B. Apertura fiscal sin traslados
En perfil ficticio independiente, cargar Gasto_FICTICIO_2026.csv y declarar mes 12. PIM 1650; devengado 920; 3 filas. Ir a Datos y catálogos → Ámbitos y apertura fiscal.
- Verificar pliego ficticio 999 / UE 001, año propuesto 2027 y enero.
- Pulsar Preparar ámbito y cancelar la confirmación: no cambia el activo.
- Repetir y confirmar. Debe quedar un corte archivado, contexto 2027/01, KPIs N/D, cero filas, sin arrastrar datos de 2026.
- Cargar Gasto_FICTICIO_2027.csv (corte 01); confirmar ámbito. PIM 1600; devengado 50; una fila. Si se elige otro pliego/UE/año estando vacío, se presenta confirmación adicional. Las cifras ficticias no corresponden a un PIA real.
- Archivar antes de abrir otro ámbito. Abrir el corte 2026 desde el repositorio: debe recuperar cifras y configuraciones de 2026. Revisar que 2027 sigue separado. No editar el selector de año de un reporte activo para simular otro ejercicio.

## C. Consolidación de dos UEs del mismo pliego
Para una nueva prueba limpia, cargar Gasto_FICTICIO_2026.csv y archivar el corte 12. Nuevo ámbito / ejercicio; después cargar Gasto_FICTICIO_UE002_2026.csv (mes 12) y entrar en Ámbitos y apertura fiscal.
1. Elegir pliego 999, año 2026, mes 12. Seleccionar el reporte UE 001 y el reporte UE 002. Los archivos ficticios representan movimientos hasta la fecha declarada de la prueba.
2. Declarar **2026-12-01** y confirmar fecha común y registros completos por UE. Pulsar Consolidar UEs seleccionadas. Verificar:

| Indicador | Total ficticio (S/) |
|---|---:|
| Filas | 4 |
| PIA | 2,300.00 |
| PIM | 2,850.00 |
| Certificado | 2,100.00 |
| Compromiso anual | 1,870.00 |
| Compromiso mensual | 1,740.00 |
| Devengado | 1,620.00 |
| Girado | 1,400.00 |
| Pagado | 1,250.00 |
| Avance devengado / PIM | 56.84% |

3. Exportar Excel consolidado, abrir tres hojas, verificar importes, porcentajes y cobertura 4/4 en 8 fases. La suma es de UEs seleccionadas, no un padrón completo de pliego. El reporte activo debe seguir siendo UE 002 con PIM 1200.
4. Archivar UE 002 una vez más, actualizar historial y seleccionar sus dos cortes más UE 001: debe rechazar duplicidad. Seleccionar solo una UE: debe rechazar. Cambiar la fecha a otro mes o una fecha futura: debe rechazar. Cambiar selección o fecha: invalida cálculo y exportación hasta confirmar nuevamente.
5. Cargar otro pliego mediante cambio de ámbito; los grupos de pliego quedan separados. Verificar que no pueden sumarse.
6. Pasar a Solo Lectura: apertura y Excel bloqueados. Consulta permitida del historial. Regresar a edición y comprobar conservación.

## D. Respaldo
Con cortes ficticios de distintos ejercicios y UEs, generar copia AES-GCM con históricos, comprobar contraseña errónea y correcta en otro perfil de prueba, restaurar y revisar número de cortes, configuración por ámbito y datos activos. Verificar también lectura de copia R28 autorizada. No usar copia ficticia en producción.

## E. Evidencia de aceptación
- Encabezado R29.
- Reporte de 819 filas (o corte real equivalente) y control del motor.
- Apertura vacía 2027 y archivo histórico 2026.
- Consolidado ficticio 2 UEs con 4 filas y Excel de tres hojas.
- Rechazo de duplicidad y reporte activo intacto.
- Respaldo y restauración, filtros, simulator 003, exportadores existentes.
- Sin errores de navegador, visualización aceptable y confirmación explícita antes de publicar.

**Validación automática:** 22 suites sintéticas y controles de publicación superados; comparación privada sobre otros archivos históricos de gastos (816 filas) e ingresos. El control automatizado usa DOM/IndexedDB simulados y Web Crypto Node, no verifica navegador/Office real. No certifica conciliación MEF ni cierre fiscal. Los CSV ficticios requieren comprobación de lectura con las dependencias del navegador; se validaron sus tablas en el lector de pruebas.

## F. GitHub (solo después de aceptación)
Rama mejoras-sistema. Reemplazar `index.html`, `README.md`, `CHANGELOG.md`, `tests/validar-publicacion.cjs`, `tests/test_validacion_fase25e.cjs`. Añadir `GUIA_PRUEBAS_R29.md` y `tests/test_apertura_fase26a.cjs`. Resto del paquete sin cambios; no modificar workflow. No subir ZIP como único archivo, CSV ficticios, respaldos ni data real. Tras CI verde, revisar PR hacia main y despliegue de Pages. Mantener R28 hasta aceptación.
