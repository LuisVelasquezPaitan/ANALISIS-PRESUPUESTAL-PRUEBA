# SIAF-Analítica Pro — R30 / Fase 26B.1
## Guía de aceptación local (30/12/2026)

**Candidata, no publicada.** Trabajar primero con el HTML R30 local en un perfil de navegador de prueba. Realizar respaldo de la sesión real R29 antes de cambiar de versión; no publicar archivos reales, respaldos, configuraciones internas ni Excel presupuestales. No cargar datos ficticios en una sesión de producción. Se conserva la interfaz clásica y los módulos R29.

### A. Comprobar versión y base

1. Abrir el archivo `index_revision_constructor_30.html` en Chrome o Edge. Confirmar encabezado **Revisión 30 (Fase 26B.1) · Constructor de reportes personalizados**.
2. Confirmar que siguen disponibles Carga y cortes, Reporte dinámico, Proyectos/CUI, Analítica y cierre, Informes técnicos e Ingresos.
3. En el perfil de prueba cargar `Gasto_FICTICIO_R30_SERIES.csv` del kit. Declarar año 2026, corte diciembre. Entidad ficticia 999 / UE 001. Deben aparecer 3 filas. Rechazar cualquier autocompletado de ámbitos diferentes.
4. En **Reporte dinámico**, abrir el panel desplegable **Constructor avanzado de reportes personalizados**, bajo los filtros clásicos. Pulse **Generar reporte**.

### B. Reporte acumulado (datos ficticios)

| Indicador | Valor esperado |
|---|---:|
| PIA | 1,300.00 |
| PIM | 1,650.00 |
| Certificado | 1,200.00 |
| Compromiso anual | 1,070.00 |
| Compromiso mensual acumulado | 990.00 |
| Devengado | 920.00 |
| Girado | 800.00 |
| Pagado | 700.00 |
| PIM − certificado | 450.00 |
| PIM − devengado | 730.00 |
| Avance devengado | 55.76% |

- Seleccionar niveles Rubro, Genérica, Meta y Clasificador. Generar; agrupar 3 registros una sola vez. El total no cambia al expandir o contraer. Cambiar a Compacta y Plana; confirmar las mismas cifras de la selección.
- Activar o desactivar métricas, cambiar posición con flechas ↑/↓, ordenar por PIM descendente y volver a generar. Confirmar encabezados y orden.
- Elegir filtro Rubro = 00. RECURSOS ORDINARIOS; generar. Debe mostrar 2/3 registros, PIM 1,500.00, devengado 850.00, avance 56.67%. El segundo filtro puede limitar por meta; búsqueda adicional permite localizar partida.
- Aplicar un filtro clásico de Reporte dinámico sin cambiar el constructor y comprobar que el constructor conserva su alcance real e independiente. En ningún caso se suman escenarios simulados. Buscar un código inexistente: 0 registros, importes N/D, Excel deshabilitado.
- Seleccionar la misma dimensión dos veces: debe advertir y no generar resultado nuevo. Corregir y generar.

### C. Períodos

Restablecer, seleccionar período Trimestral y trimestre Ene–Mar. Agregar PIA, PIM, compromiso mensual, devengado, girado, pagado, avance. Generar. Los valores de las cuatro fases **del período** deben ser:

| Período | Compromiso | Devengado | Girado | Pagado |
|---|---:|---:|---:|---:|
| Ene–Mar | 380.00 | 320.00 | 250.00 | 190.00 |
| Abr–Jun | 280.00 | 270.00 | 220.00 | 200.00 |
| Jul–Set | 330.00 | 330.00 | 330.00 | 310.00 |
| Oct–Dic | 0.00 | 0.00 | 0.00 | 0.00 |
| Ene–Jun | 660.00 | 590.00 | 470.00 | 390.00 |
| Jul–Dic | 330.00 | 330.00 | 330.00 | 310.00 |
| Ene–Dic | 990.00 | 920.00 | 800.00 | 700.00 |

PIA/PIM anuales al corte: 1,300 / 1,650 en cada selección, no se suman entre períodos. Participación de devengado del primer trimestre sobre PIM al corte = 19.39%, no es avance acumulado ni lleva semáforo. Año y semestre posteriores al corte se bloquean si totalmente futuros; un tramo que alcanza el corte es parcial. El mes del corte puede estar incompleto en días. La vista acumulada usa acumulados originales; meses/tramos exigen cobertura de toda la serie hasta corte y conciliación por fila. No se infiere PIM de meses anteriores.

### D. Cobertura e inconsistencias

Cargar en el ámbito ficticio el archivo `Gasto_FICTICIO_R30_SERIE_INCONSISTENTE.csv` (diciembre 2026, aceptar las advertencias de revisión si procede). Tiene el mismo acumulado original, pero la primera fila tiene diferencia de S/ 1 en enero y la segunda fila tiene febrero ausente. En modo Trimestral Ene–Mar, devengado total debe ser N/D con cobertura 1/3, igual para su participación sobre PIM. El PIM permanece 1,650.00 y los otros flujos mensuales válidos pueden mostrarse. En el modo acumulado se conserva el total informado de 920.00, no se sustituye por la serie inconsistente. La cobertura no acredita conciliación oficial.

### E. Guardar, recuperar y exportar

1. Volver al archivo de series correctas, elegir dimensiones, métricas, orden y filtros. Pulse Guardar configuración (.json). El archivo contiene únicamente configuración, ámbito y filtros; no contiene importes ni registros. Guárdelo en lugar privado (las denominaciones o búsquedas pueden ser internas). Se conserva mediante archivos locales JSON, no mediante almacenamiento automático ni respaldo general.
2. Pulse Restablecer, abrir el JSON guardado y Generar reporte. Confirmar la configuración y resultado.
3. Exportar Excel. Verificar `Reporte` (grupos finales y total), `Jerarquia` (si se incluyeron subtotales con más de un nivel), `Cobertura` y `Criterios`. En Excel, los porcentajes deben ser números con formato porcentual, importes numéricos y N/D en blanco. No sumar subtotales con detalle; al filtrar en Excel, los totales fijos no cambian.
4. Activar Solo Lectura: consultar/generar permitidos, exportar Excel/guardar/abrir JSON deshabilitados; volver a edición.
5. Archivar y preparar 2027 mediante Nuevo ámbito; cargar `Gasto_FICTICIO_2027.csv` con enero. El constructor vuelve a configuración inicial, PIM 1,600.00, devengado 50.00. No podrá abrir el JSON de 2026 por pertenecer a otro ejercicio. No se trasladan datos presupuestales.

### F. Validación institucional (en sesión propia, después de respaldo)

Con un reporte real, comprobar que el modo acumulado sin filtros del constructor coincide con el Tablero ejecutivo real: PIA/PIM, certificado, compromisos, devengado, girado, pagado y porcentajes. Luego comparar agrupaciones de Rubro/Genérica/Meta y exportaciones. Revisar cobertura por indicador y validar fecha de corte real de la entidad; no basarse en montos anteriores como referencia de un corte nuevo. Revisar visualmente Chrome/Edge y Microsoft Excel.

### G. Publicación posterior a aceptación

Rama `mejoras-sistema`: actualizar únicamente `index.html`, `README.md`, `CHANGELOG.md`, `GUIA_PRUEBAS_R30.md`; en tests, `validar-publicacion.cjs`, `test_validacion_fase25e.cjs`, `test_constructor_fase26b1.cjs`. Mantener los demás archivos, incluyendo workflow. No subir el ZIP como un archivo del sitio ni los CSV/Excel/JSON del kit. Ejecutar `node tests/validar-publicacion.cjs` y, después de aceptación, crear PR a main, verificar checks y archivos, fusionar y verificar Pages. No borrar rama de mejoras.

**Alcance técnico:** máximo cuatro niveles distintos, dos filtros de dimensión y búsqueda; columnas = indicadores seleccionables y reordenables (no pivote de dimensiones en columnas); 20 000 grupos, vista paginada de 100 filas, máximo 180 000 filas potenciales de cobertura de exportación. Listas de filtros de alta cardinalidad muestran hasta 1 500 valores más el seleccionado; usar búsqueda si corresponde. Gráfico de hasta 12 grupos del primer nivel por magnitud. Sin fórmulas programables, plantillas de biblioteca ni persistencia de reportes en servidor; previstos en fases posteriores.
