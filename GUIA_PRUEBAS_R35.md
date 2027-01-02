# Guía de pruebas — Fase 26C.3, Revisión 35

## Alcance y procedimiento de uso

1. Abra el HTML candidato localmente en Chrome o Edge actualizado. Confirme el encabezado Revisión 35. Mantenga R34 publicada hasta que la candidata haya sido aceptada. Use una sola pestaña en edición local.
2. Desde el MEF, con su acceso institucional autorizado y en una pestaña separada, siga Ejecución Presupuestal → Reportes → Formatos SIAF → Gastos (Formato A). Seleccione el ejercicio, todos los períodos del año (el encabezado de período debe informar solo el año), expedientes desde 0000000000 hasta 9999999999, todas las fases, tipos de operación, rubros, estados, tipos y procedencias. Exporte el XLSX original. La generación en MEF puede demorar; no se realiza desde SIAF-Analítica.
3. En la pestaña **Libro de gastos**, seleccione ese Excel sin editarlo. Durante la lectura se informa progreso por filas. No confíe en el rango Excel declarado A1: se leen las filas y se valida el total final sin usar ese rango.
4. Confirme fecha real del corte y, solo si corresponde, la exportación completa. Una carga nueva no sustituye el reporte anterior hasta confirmarla. La carga parcial puede consultarse pero no conciliarse. El archivo por mes con estructura no verificada no se admite en esta revisión.
5. Verifique los importes de Compromiso (C), Devengado (D), Girado (G), Pagado (P); la Rendición (R) se presenta como dato independiente. Compruebe resumen de rubros y cobertura.
6. Busque un expediente por código o un certificado; utilice filtros de ejercicio, rubro, meta, fase y estado; abra «Ver movimientos». La tabla de expedientes selecciona entidades completas, no subtotales de las filas coincidentes. Los importes de expedientes de otros ejercicios se muestran N/D en el análisis del ejercicio activo; sus movimientos siguen disponibles.
7. Cargue el reporte PCA de la misma entidad/año en Certificaciones, confirme el corte y vuelva a Libro de gastos → «Cruzar con PCA activo». El enlace usa certificado + secuencia de CA aprobado + rubro + secuencia funcional + clasificador. Es coincidencia de clave, no conciliación de montos individuales ni prueba del mismo instante de corte. Se conserva el dato sin contraparte; no se crea un vínculo por aproximación.
8. Con el reporte de gasto real completo del mismo pliego, UE, año y mes, confirme el mismo alcance e instante del corte y pulse «Conciliar gasto activo». Las diferencias son Libro − Gasto. Si cambia la fuente o el ámbito, se invalida el resultado. La diferencia no corrige ni altera el reporte original. Verifique claves sin contraparte y cobertura parcial; N/D no es cero.
9. Guarde voluntariamente una copia local. Limpie la vista; con el ámbito presupuestal correspondiente activo, pulse «Abrir copia del ámbito activo». El navegador debe recuperar copia íntegra. Borre la copia si desea eliminarla; conservará el reporte en la vista hasta limpiarlo. La última copia por pliego/UE/año reemplaza la anterior. No se incluye en el respaldo general ni se cifra; conserve el XLSX original en ubicación institucional protegida.
10. Exporte Excel completo. Compruebe hojas Resumen, Expedientes, Rubros, Movimientos, Estados y Criterios. Al conciliar se añaden Conciliacion_resumen y Conciliacion. El Excel contiene identificadores de expedientes y certificados, importes y fechas, pero omite proveedor, RUC, cuenta, número de documento y beneficiario; sigue siendo información institucional. No publicar archivos reales.
11. Pruebe Solo Lectura, cambio de ámbito, copia local independiente, carga errónea/cancelada, filtros, navegación y exportación de los módulos anteriores.

## Criterios de cálculo

- El importe es **Monto S/.** del archivo, con signo y en céntimos. Para las sumas se incluye ciclo G, estado de registro A, clasificador histórico de gasto 2 de seis niveles, rubro distinto de 88 y año de ejecución igual al encabezado del reporte. Estado envío no se exige A (puede no informarse). C, D, G, P y R se agregan separadamente; otras fases, años, estados o registros no presupuestales quedan como evidencia. No se suman fases entre sí. No se infiere el saldo legal, deuda o disponibilidad.
- Total de pie = sumatoria firmada de todas las filas sin filtros. Solo sirve como comprobación aritmética de integridad; no es ejecución presupuestal ni certificación de autenticidad. Claves repetidas se rechazan, nunca se eliminan por igualdad de monto.
- El encabezado indica fecha de emisión, no garantiza el instante exacto del contenido ni todos los filtros. La fecha de documento no reconstruye un corte histórico. Fechas de aprobación/proceso ausentes conservadas y cobertura indicada. No se descartan arbitrariamente estados distintos a A del archivo, solo de los importes aprobados.
- Gasto y PCA son fuentes independientes. No comparar C con compromiso anual; no equiparar R a una fase adicional de ejecución. No sumar un total de una fase a otra. Al conciliar, las fases sin evidencia y los datos presupuestales no disponibles quedan N/D; incluso si el total de otra fuente es cero.
- No hay API del MEF, automatización de autenticación ni descarga directa. No se agregaron dependencias externas.

## Límites y seguridad operacional

- XLSX hasta 32 MiB; 75 000 movimientos; 144 MiB por entrada ZIP, 192 MiB de expansión total, máximo 128 entradas y 80 columnas. Los límites se aplican simultáneamente. El lector de Formato A no modifica los límites de los otros importadores.
- Descompresión local por bloques con CRC, validación de cabeceras ZIP y tamaño, control de filas, tipos y claves, sin evaluar fórmulas ni resolver relaciones externas. Reconoce el formato Jasper del MEF verificado; otros diseños pueden requerir actualización. No es una validación formal general de XML/OOXML ni una prueba de autenticidad.
- Para archivos grandes, la carga y la exportación requieren memoria y tiempo de procesamiento; la exportación profesional no comprimida puede ocupar decenas de MiB. Si se supera límite, solicite un reporte de menor alcance (no concilie fragmentos).
- IndexedDB no cifrado, aislado de los cortes y respaldos generales; no es autenticación ni control de acceso multiusuario. Cierre otras pestañas y use equipo institucional autorizado.

## Pruebas y publicación

- Ejecute `node tests/validar-publicacion.cjs` (Node 24). 28 suites sintéticas, sin conexión al MEF ni datos reales.
- Nueva suite: `tests/test_libro_fase26c3.cjs` (ZIP comprimido, CRC, límites, signo, exclusiones, claves, total de pie, alcance, reconciliación, Excel, UI/IndexedDB simulado).
- Constan pruebas privadas sobre un Formato A original anual y PCA original del mismo ejercicio: verificación aritmética exacta, vínculo de certificados, recuperación de copia, Excel abierto mediante lector independiente, regresión de ocho fases y alertas sobre el XLS histórico. No se incluyen los archivos institucionales, copias ni los resultados privados.
- El entorno no dispone de Chromium ejecutable funcional: interfaz y persistencia verificadas con DOM e IndexedDB simulados, no en un navegador de escritorio. Realizar aceptación local con las capturas antes de publicar.

### Archivos que cambian respecto de R34

Raíz: `index.html`, `CHANGELOG.md`, `README.md`, `GUIA_PRUEBAS_R35.md`.
Carpeta `tests`: `dom_harness.cjs`, `test_validacion_fase25e.cjs`, `validar-publicacion.cjs`, `test_libro_fase26c3.cjs` (nuevo).
El workflow no cambia. No suba archivos Excel institucionales, capturas ni el ZIP al repositorio. Cargar primero los cuatro archivos raíz a mejoras-sistema y después los cuatro archivos de pruebas en tests. Validar el último commit; crear PR de mejoras-sistema a main; esperar ambos checks verdes; fusionar y validar Pages. No borrar la rama de trabajo.
