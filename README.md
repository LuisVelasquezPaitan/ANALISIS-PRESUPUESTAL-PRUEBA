# SIAF-Analítica Pro

Herramienta local de análisis y seguimiento del presupuesto público. Esta versión candidata corresponde a la revisión 13 (v4.9.9.3-r13), Fase 14: inteligencia presupuestal y análisis gerencial. Se basa en la revisión 12 publicada en GitHub Pages (fusión 6e06d1b). Mantener esa versión publicada hasta aprobar la nueva candidata.

## Uso
Abrir `index.html` en un navegador moderno con JavaScript. Cargar manualmente un reporte SIAF compatible, revisar la validación de carga y confirmar la entidad, el año y el periodo. El sistema trabaja con el reporte importado por el usuario; no es una conexión en tiempo real con el MEF ni sustituye los sistemas oficiales.

### Revisión técnica
Desde **Carga & Cortes → Estado técnico y compatibilidad** compruebe las APIs del navegador. La lectura de otros formatos Excel, PDF, gráficos y estilos puede depender de bibliotecas CDN. El exportador XLSX profesional es local y no requiere SheetJS ni una biblioteca adicional. La disponibilidad de una API no sustituye una prueba completa del navegador.

### Datos y privacidad
No subir reportes SIAF, bases, copias de seguridad, credenciales ni informes generados. Este repositorio debe contener solamente código y documentación técnica. El bloqueo local es preventivo; no autentica usuarios. Los respaldos cifrados no cifran automáticamente la información durante su uso. Verificar antes de trasladar información privada y limitar el acceso según las políticas de la entidad.

Los datos de navegador dependen del origen (dominio y protocolo). La versión publicada, una vista previa y una copia abierta desde el disco pueden tener historiales separados. Preparar copias de respaldo antes de cualquier migración y no borrar los datos del navegador sin verificarlas.

## Tablero ejecutivo (Fase 14)

Acceso: botón **Tablero ejecutivo** en la barra de contexto, o **4. Analítica & Cierre → Tablero ejecutivo de gestión presupuestal**.

- Resume PIM, devengado, avance ponderado, saldo neto, fases del gasto y alertas críticas/altas. El tablero toma **todo el reporte real activo**: no usa filtros globales ni las modificaciones simuladas. Los montos se presentan en soles incluso si el resto de la aplicación está en miles o millones.
- Orden inicial: mayor saldo neto PIM − devengado; también permite ordenar por menor/mayor avance o mayor PIM, buscar por nombre o código y avanzar por páginas. El avance se obtiene a partir de devengado total/PIM total, no promediando porcentajes. Los grupos con PIM igual o inferior a cero tienen avance N/D. La brecha se expresa en puntos porcentuales: avance menos referencia operativa del motor de alertas; no es un incumplimiento normativo.
- Identifica los centros por Sec. Func. explícita en el archivo. Usa el nombre del catálogo local del ámbito si existe, en otro caso las actividades del reporte; separa metas no acreditadas como Sec. Func. y registros de identidad desconocida. No inventa centros ausentes del informe ni asigna nombres del catálogo a metas genéricas.
- Las brechas de etapas son diferencias netas de importes informados; por ello pueden ser negativas y compensarse. No constituyen disponibilidad para modificar presupuesto, obligaciones exigibles ni una pérdida segura. Las coberturas se presentan por fase. Si una fase es incompleta, el total de esa fase y sus indicadores derivados son N/D; no se reemplaza por cero.
- Presenta las ocho primeras alertas por gravedad e importe con regla y acción sugerida. El usuario puede ir al módulo de alertas para inspeccionar toda la evidencia y configurar los criterios. Las alertas pueden referirse a los mismos recursos; **no sumar sus importes**.
- Los escenarios conservador, moderado y optimista provienen exclusivamente de la proyección vigente confirmada en el módulo de cierre. Al modificar los supuestos o reemplazar el reporte, desaparecen hasta recalcular. Son estimaciones hipotéticas, no cierre oficial.
- Exporta un libro XLSX separado con el resumen, ranking completo, prioridades completas, escenarios y criterios; incluye criterios específicos de alertas y supuestos de cierre cuando están disponibles. Conserva formato profesional de la Fase 13, filtros, encabezados inmovilizados, valores ausentes en blanco y total fijo. Independiente de búsqueda, paginación y orden de pantalla. No altera el Libro Gerencial existente.
- Los controles por ámbito y periodo impiden exportar datos incompatibles, la demostración tiene etiqueta explícita y no permite exportar este tablero, y solo lectura bloquea la descarga. No se agregan dependencias, datos institucionales del reporte, almacenamiento nuevo ni conexiones a servicios remotos.

### Prueba manual de Fase 14 antes de publicar

1. Guardar un respaldo cifrado validado de la revisión 12. Abrir el HTML candidato localmente; cargar exactamente el mismo reporte SIAF de prueba o restaurar el respaldo.
2. Confirmar contexto y mes de corte. Abrir el Tablero ejecutivo y cotejar PIM, devengado, saldo y avance con el reporte completo sin filtros.
3. Buscar un centro por código, ordenar de menor a mayor avance y revisar las páginas. Aplicar filtros en Reporte Dinámico y, si corresponde, una nota simulada: el tablero debe seguir mostrando los importes reales completos. Cambiar la escala global: tablero sigue en S/.
4. Revisar las prioridades de alertas. Ajustar el criterio operativo del motor de alertas y volver al tablero: la referencia y el resumen deben actualizarse.
5. Calcular escenarios con fecha y alcance confirmados en Proyección y cierre; comprobar que coincidan en el tablero. Cambiar cualquier supuesto: la proyección debe dejar de mostrarse hasta recalcular.
6. Exportar el tablero y abrir en Excel de escritorio. Comprobar hoja Ranking_Centros, totales, porcentajes y ceros a la izquierda, y que las prioridades y escenarios coincidan. Sin cálculo confirmado debe aparecer estado pendiente. Revisar legibilidad de la vista, especialmente en pantalla pequeña y tema oscuro.
7. Verificar que solo lectura deshabilite exportación y que cambiar a un mes incompatible bloquee el tablero. Confirmar que los reportes clásicos y el Libro Gerencial continúan funcionando.
8. Solo después de la aprobación, subir **index.html, README.md, CHANGELOG.md, tests/test_tablero_gerencial.cjs y tests/validar-publicacion.cjs** a la rama mejoras-sistema. No abrir una fusión con main ni publicar mientras no esté validada. Si la interfaz se traduce al español puede mostrar tests como «pruebas»; conservar el nombre real de la carpeta en GitHub. No subir archivos de datos ni resultados generados.

## Excel profesional (Fase 13)

- Conserva los botones y el diseño de la revisión anterior.
- Archivos XLSX reales: portada compacta con ámbito, año, mes declarado, moneda, origen y alcance; encabezados coloreados, filas alternas, anchos ajustados, encabezado y primera columna inmovilizados, autofiltro, semáforo condicional de avances y filas de total diferenciadas.
- Reporte dinámico y FTE FTO: 13 indicadores más agrupación, totales del conjunto exportado. Para las vistas mensuales y de tesorería se incorpora una hoja específica con cobertura de datos.
- Libro gerencial: genérica, rubro, meta, programa, órgano, inversiones/CUI y detalle. Las vistas no se suman entre sí; la hoja de inversiones es un subconjunto.
- También se aplica a detalle, catálogo de centros de costo, alertas, conciliación, escenarios de cierre y anexo de informe técnico.
- Los importes están en soles, independientemente de la escala de la pantalla. Los ceros son números; los datos ausentes quedan en blanco. En las hojas de tesorería y devengado mensual los importes informados pueden ser parciales: revisar las columnas de cobertura.
- Los avances se almacenan como proporciones numéricas y se muestran con un decimal (por ejemplo, 0.819 se muestra como 81.9%). El total fijo corresponde al conjunto exportado y no cambia al aplicar un filtro dentro de Excel. No se incorporan fórmulas de recálculo.
- Los encabezados de las tablas se encuentran en la fila 6. El libro gerencial incorporó más hojas y columnas que en la revisión 11: adaptar macros o consultas externas si las hubiera.
- Los reportes reales conservan los bloqueos de contexto, demostración, simulación activa y solo lectura que correspondan. El archivo exportado es una copia de análisis, no una validación oficial.

### Prueba manual antes de publicar

1. Hacer respaldo cifrado verificable desde la versión actual en GitHub Pages.
2. Abrir una copia local del candidato, cargar el reporte local o restaurar una copia. Verificar entidad, año, corte y registros.
3. En Reporte Dinámico, comparar PIA, PIM, certificado, compromiso anual, devengado y saldos (a centavos) con la revisión 12 usando exactamente el mismo archivo.
4. Exportar 13 Col. y FTE FTO; abrir en Excel y comprobar que no pide reparación, que A6:N contiene los encabezados, las cifras son números con dos decimales y los avances son porcentajes válidos. Comprobar anchos, autofiltro, paneles y negativos.
5. Exportar el Libro Gerencial y revisar sus siete hojas. Confirmar que los totales de las cinco agrupaciones del mismo conjunto coincidan; inversiones es un subconjunto. Probar una vista filtrada, la matriz mensual y tesorería.
6. Probar la exportación de alertas, conciliación, proyección, catálogo y anexo; verificar que los campos ausentes queden en blanco y los identificadores mantengan sus ceros a la izquierda. Probar solo lectura y simulación activa.
7. Verificar impresión desde Excel; las hojas muy anchas pueden ocupar varias páginas horizontalmente.
8. Mantener los archivos de trabajo fuera de GitHub. Para la candidata actual, seguir los pasos de Fase 14.

## Validación automática
Requiere Node.js 24; no necesita instalar paquetes npm.

```bash
node tests/validar-publicacion.cjs
```

Se comprueban la sintaxis, los controles HTML, el ámbito y periodo, la importación, los saldos, el motor y el almacenamiento simulado mediante casos sintéticos. Las pruebas no contienen el ReporteGasto institucional. La quinta suite verifica la estructura XLSX/OOXML, CRC de ZIP, tipos de celda, porcentajes, filtros, totales, formato e impresión. La sexta suite verifica el nuevo tablero con datos sintéticos, rangos, cobertura, identidad, prioridades, escenarios, exportación e invariancia de los datos. No prueban los CDN, la apariencia visual en Excel de escritorio ni un IndexedDB de navegador real.

El flujo opcional `.github/workflows/validacion.yml` ejecuta estas comprobaciones al actualizar `mejoras-sistema` o abrir/actualizar una solicitud de cambios. No contiene pasos de despliegue. GitHub Pages puede tener su propia automatización de publicación independiente.

## Publicación y recuperación
1. Comprobar qué repositorio está conectado al sitio y qué rama/fuente usa GitHub Pages. No cambiar esa configuración para hacer pruebas.
2. Antes de editar, anotar el identificador del último commit de producción y conservar una copia de su `index.html`. Exportar asimismo un respaldo cifrado local de los datos, si corresponde.
3. En una rama de prueba que no sea la de producción, cargar los archivos revisados. Si `mejoras-sistema` es producción, usar otra rama y ajustar la validación si procede.
4. Abrir una solicitud de cambios hacia la rama de producción, sin fusionarla todavía. Revisar los archivos, resultados de las pruebas y el comportamiento en una vista previa o copia local.
5. Tras aprobación explícita, fusionar y verificar el despliegue. Si falla, recuperar la versión anterior mediante un nuevo commit de reversión del cambio o restaurar el despliegue previo con la plataforma; no sobrescribir historia con un push forzado. Verificar después el sistema y sus datos.
6. Conservar changelog y, tras aprobar la publicación, crear una etiqueta de versión que apunte al commit correcto: propuesta `v4.9.9.3-r13`.

Los cambios de esta fase preparan el candidato y la validación. No implican que el sistema haya sido desplegado o certificado.
