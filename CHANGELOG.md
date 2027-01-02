# Historial de cambios

## v4.9.9.3-r35 — Candidata Fase 26C.3
- Libro de gastos Formato A: lectura local por bloques, progreso/cancelación, validación del total de pie, ZIP/CRC y claves; límites independientes de importadores anteriores.
- Expedientes por ejercicio/UE/número: filtros, paginación, evidencia de movimientos y netos firmados C/D/G/P, rendición R separada y cobertura de exclusiones. Sin nombres, RUC, cuentas ni número de documento de proveedores.
- Cruce de certificado/secuencia/rubro/meta/clasificador con CA aprobado del PCA activo; coincidencia de clave, no igualdad de montos. Conciliación independiente con gasto real de mismo corte/ámbito y cobertura por fase.
- Excel completo, copia IndexedDB separada y confirmación de alcance; preservación del reporte de gasto y respaldos previos. No comunicación nueva con MEF.
- 28 suites sintéticas, contraste privado con original del MEF y regresión R34/R35. Pendiente aceptación en navegador de escritorio. Ver GUIA_PRUEBAS_R35.md.

## v4.9.9.3-r34 — Candidata Fase 26C.2
- Pestaña Certificaciones y compromiso anual: importación XLSX original, vista por certificado, rubro, secuencia funcional, consulta de movimientos, alertas referenciales, paginación y Excel profesional.
- Lector local OOXML/ZIP especializado con límites, validación CRC, reconocimiento de encabezados y lectura de celdas reales incluso cuando la dimensión declarada es A1; sin evaluar fórmulas ni conectar con MEF. Rechazo atómico de estructuras, estados, importes o claves no admitidos.
- Agregación a céntimos de movimientos aprobados con signo; otros estados diferenciados. Los aprobados sin fecha de proceso se mantienen con cobertura explícita. Confirmación de fecha y alcance declarado.
- Conciliación por rubro/meta/clasificador contra gasto real completo del mismo ámbito y mes, tras confirmación del operador; diferencias PCA–gasto y claves ausentes N/D. No altera la fuente presupuestal.
- Copia local optativa por pliego/UE/ejercicio en IndexedDB independiente del respaldo general; no cifrada. Sin nombres de proveedores ni credenciales. Sin cambios al esquema de respaldo de R33.
- 27 suites sintéticas. Guía GUIA_PRUEBAS_R34.md. Formato A/B, descarga automatizada, conexión oficial MEF y validación visual en navegador de escritorio quedan fuera de esta revisión.

## v4.9.9.3-r33 — Candidata Fase 26C.1
- Módulo operativo de diagnóstico, métricas locales y exportación JSON técnica sin registros/importes.
- Límite de historial atómico durante inserción individual o por lote; confirmación de transacción; bloqueo de doble clic; rollback prudente ante cambio externo.
- Avisos de otra pestaña, refresco explícito de historial y revalidación de respaldo obsoleto, cuando las APIs lo permiten.
- Una evaluación de reglas de auditoría por fila filtrada, reutilización de agregados y reducción de render redundante; cálculos y diseño conservados.
- 26 suites sintéticas; contraste privado R32/R33 correcto. Pendiente prueba de navegador nativo y aprobación para publicar.

## v4.9.9.3-r32 — Candidata Fase 26B.3
- Dos decimales en porcentajes y brechas de UI, informes y formatos Excel, sin redondear cálculos ni cambiar umbrales.
- Bandeja por meta/rubro con categorías de calidad/gestión, orden explicable, registro único señalado, cobertura y coordinación sugerida.
- Libro de prioridades de siete hojas sobre reporte real completo; no sumar alertas superpuestas, N/D con cobertura incompleta, protección de ámbito/demostración/solo lectura.
- 25 suites sintéticas y contraste privado R31/R32; pendiente aceptación local y publicación.

## v4.9.9.3-r31 — Candidata Fase 26B.2
- 30 plantillas presupuestales organizadas por categoría; aplicación confirmada sin alterar el reporte real.
- Fórmulas controladas de dos operandos, cinco operaciones y máximo 12 definiciones; cobertura conjunta, unidades explícitas y N/D. Hoja Formulas en Excel, resultados no ejecutables y semáforo restringido a avances estándar.
- Favoritos locales aislados por ámbito, máximo 24, fuera del respaldo general. Esquema 2 del constructor compatible con lectura de JSON R30; motor clásico y esquema de respaldo general conservados.
- Nueva suite de validación R31 más las 23 anteriores; pendiente aceptación visual y publicación.

## v4.9.9.3-r30 — Candidata Fase 26B.1
- Constructor independiente sobre reporte real: 4 niveles, indicadores ordenables, 2 filtros y búsqueda, 3 presentaciones, subtotales, gráfico y paginación.
- Períodos y flujos mensuales condicionados a cobertura y conciliación; PIA/PIM anuales al corte, ratios agregados, N/D, semáforo solo acumulado.
- Excel con detalle, jerarquía opcional, cobertura y criterios; configuración JSON estricta por ámbito. No toca motor clásico, dependencias ni esquema de respaldo 2.
- 23 suites sintéticas, comparación privada R29/R30 y comprobación estructural del XLSX. Pendiente aceptación visual y publicación.

## v4.9.9.3-r29 — Candidata Fase 26A
- Centro de ámbitos y apertura guiada, inventario por pliego/UE y consolidación de UEs seleccionadas.
- Protección de reporte activo ante fallo de archivo o límite histórico; advertencia al cargar otro ámbito preparado.
- Consolidación en céntimos con fecha común, origen acreditado, una UE por corte, cobertura y Excel de tres hojas; sin filtros ni simulación.
- 22 suites sintéticas y contraste privado R28/R29 de gastos e ingresos históricos. Esquema de respaldo 2 e IndexedDB conservados. Pendiente aceptación del usuario en navegador/Office; no publicada.

## v4.9.9.3-r28 — Candidata Fase 25E
- Base r27 final conservada. Identificación de revisión 28 en nuevos respaldos; compatibilidad schema 2.
- Confirmación antes de reemplazar reporte activo al cargar corte histórico; pausa preventiva si un corte antiguo no acredita estado de simulación.
- 21 suites sintéticas; recorrido integrado de filtros, pausa, 2026/2027, otro pliego, históricos, ingresos, respaldo cifrado y restauración, bloqueo y retorno a edición.
- Paridad privada con archivos XLS históricos de gastos/ingresos, sin incorporar originales al paquete. Instrucciones de aceptación local. R28 no publicada; aceptación browser/Office/MEF pendiente.

## v4.9.9.3-r27 — Candidata final para Fase 25D
- Ajustes posteriores a las capturas de aceptación: ancho completo del reporte, etiquetas largas en varias líneas, encabezados Excel con holgura, separación y línea de firma opcional en Word y avisos idénticos simultáneos no acumulados.
- Capturas: restauración cifrada del reporte activo de 819 filas y bloqueo de operaciones de edición; no incluye históricos ni ingresos. Pendiente revisión visual de los ajustes y publicación explícitamente aprobada.
- Rediseño visual propio, navegación agrupada y adaptabilidad a pantalla; conserva los seis módulos y sus acciones.
- Alcance y número de registros explícitos en KPIs; indicación de filtros, simulación y datos ficticios. Estado de controles accesible y salida F9 visible.
- Orden natural numérico de agrupaciones y filtros; primera columna de Excel de resumen adaptada. Tabla con desplazamiento y foco.
- Encabezado institucional, oficina y espacio de firma opcionales en informe técnico/gerencial; pie de página DOCX y numeración CSS de impresión compatible.
- 20 suites sintéticas, sin cambios de fórmulas, esquema IndexedDB, respaldos ni dependencias. Pendiente aceptación visual y publicación.

## v4.9.9.3-r26 — Candidata para Fase 25C
- Límites preventivos de archivos, selección, libros, rangos y metadatos ZIP; PDF acotado con limpieza de tarea.
- Validación de JSON y protección frente a cambios de sesión al importar notas. Reutilización de lectura de Excel en bandeja.
- Contención CSP parcial sin eliminar dependencias externas; no equivale a autenticación o aislamiento.
- Apertura IndexedDB compartida, conteo ligero y respuestas de historial ordenadas. Se conserva el esquema de datos existente.
- Renderizado selectivo por pestaña y evaluación de escenario reutilizada; conserva KPIs, contadores, cálculo y aviso de simulación.
- Nueva suite de seguridad y regresión; pendiente aceptación en navegador con CDN y aprobación de publicación.

## v4.9.9.3-r25 — Candidata para Fase 25B
- Motor clásico y agrupaciones con sumas exactas a céntimos y parser monetario estricto.
- Coberturas explícitas, N/D en porcentajes sin base positiva y catálogo sin ejecución; filtro N/D, totales de vista filtrada, avance RO correctamente rotulado.
- Máscaras y procedencia de las cuatro fases mensuales importadas; acumulados derivados incompletos bloquean archivo/exportaciones presupuestales controladas. No se reescriben cortes antiguos.
- Consistencia del criterio de proyectos en Libro Gerencial e informe clásico. Subtotal de referencia manual no RO y denominador referencial explícito. Mes posterior al corte no aplica.
- Control del motor: contraste de ocho fases, seis agrupaciones, mensual/acumulado, observaciones por fila y Excel real sin simulación ni filtros.
- 18 suites sintéticas y dos recorridos DOM simulados sobre originales históricos privados preexistentes; no se incluyen reportes reales. Pruebas manuales A–F cotejadas mediante capturas del usuario; publicación pendiente.
- Ajustes posteriores a la aceptación: nota Excel N/D coherente, diferencias de secuencia a céntimos con ambas fases informadas, fila numérica entera y riesgo RO no aplicable en vista sin RO ni fuente desconocida. Pendiente comprobación visual de estos ajustes.

## v4.9.9.3-r24 — Candidata para Fase 25A

- H01: detección de contenido normalizado coincidente y huella SHA-256 cuando disponible; confirmación de coincidencia entre fechas, sustento y rectificación/consolidación con antecedentes conservados; trazabilidad de ingreso en Alcance.
- H02/H03: claves de configuración por códigos y año, recuperación no destructiva de alias inequívocos, verificación de escritura, conflictos y cambios no guardados visibles, contingencia privada y rollback de catálogo/simulador.
- H04/H05: códigos de meta sin truncamiento, validación POI local y confirmación de actualización; perfil desconocido explícito y referencia local etiquetada. Diciembre deja de etiquetarse como cierre anual por defecto.
- H06: aislamiento lógico de ingresos ilegibles/cadenas inválidas; copia parcial autorizada y restauración con validación de cadenas, sin borrar datos. Se conserva respaldo schema 2 compatible con registros anteriores.
- 17 suites sintéticas, controles de publicación y dos recorridos DOM simulados aprobados. Pendientes pruebas de usuario, 25B–25E y publicación; no cambia cálculos financieros ni rediseña navegación.

## v4.9.9.3-r23 — Candidata para Fase 24

- Nuevo panel integrado en Analítica & Cierre y acceso rápido Ingresos y gastos. Selección de ingreso archivado y gasto activo/archivado compatible; exige pliego, UE, sec_ejec y año acreditados por el archivo, confirmación de alcance y fecha real idéntica para diferencias.
- Totales independientes; agrupación por fuente y fuente-rubro; PIA/PIM, recaudación, 1.9 y otros ingresos, devengado, girado, pagado, ratios y diferencias nominales. N/D, cobertura incompleta, clasificaciones no identificadas o discrepantes y ausencia de registros no se transforman en ceros. Fuente con distinto conjunto de rubros sin diferencias; vista referencial para fechas distintas, sin diferencias. Observaciones descriptivas, no inferencias de caja.
- Seis hojas XLSX, PDF imprimible A4 horizontal, trazabilidad y controles de exportación. No altera almacenamiento ni reportes de las fases anteriores. Sin comunicaciones adicionales.
- 16 suites sintéticas, cruce privado de reportes reales de fechas distintas y recorrido DOM simulado (sin incluir datos reales). Pendiente prueba visual de la candidata y paginación en navegador de usuario. No publicar hasta aprobar.

## v4.9.9.3-r22 — Candidata para Fase 23

- Bandeja única de Excel descargados de SIAF: selección explícita de hasta 20 archivos, clasificación por estructura, validación con importadores existentes, vista por ejercicio y entidad, registros, PIM y advertencias. Separación por archivo y ámbito; no consolida ni guarda automáticamente.
- Envío individual al importador original de gastos o ingresos con nueva validación. Mes de gasto y fecha real de ingreso deben confirmarse, no se deducen desde la bandeja. Se preserva la gestión histórica y no cambia el esquema de almacenamiento.
- Limpieza y cancelación en solo lectura y respaldo; no accede a carpetas, sesiones, credenciales ni portal autenticado. La descarga permanece manual. Evaluación documentada de límites técnicos y necesidad de autorización institucional para un posible piloto.
- 15 suites sintéticas aprobadas y recorrido DOM simulado con reportes reales privados de ambos tipos (no incluidos). Pendiente prueba visual en navegador del usuario, formatos históricos y eventual autorización oficial de integración. No se inició Chromium en el entorno, no se comprobó el portal autenticado.

## v4.9.9.3-r21 — Candidata para Fase 22

- Nueva pestaña 6. Ingresos: importador separado de ReporteIngreso XLS/XLSX, ámbito real detectado, validación de 27 columnas y fecha confirmada. Lector XLS BIFF8 probado con archivo privado real; bloqueo del formato de ingresos en el importador de gastos incluso si se renombra.
- Cálculo en céntimos, N/D con cobertura, signos negativos, mes parcial, PIA/PIM, recaudación, diferencia nominal y porcentaje sin tope. Saldos de balance 1.9 separados de otras partidas; sin inferir liquidez. Fuente, rubro, genérica, serie mensual y partidas filtrables.
- Cortes locales independientes por ámbito y año, detección de duplicados, comparativo de dos ejercicios con cortes equivalentes o referencia sin variación. Siete hojas XLSX (ocho con comparativo) y borrador PDF A4 horizontal.
- Nuevas claves de archivo de ingresos en respaldo schema 2; validación y rechazo ante colisión discrepante. No modifica históricos de gastos, capturas manuales ni motor previo.
- Ajuste posterior a la prueba visual: elimina la repetición de códigos en fuentes, rubros, genéricas y detalle visible; Excel mantiene el código separado de la denominación en hojas agrupadas y los valores de origen en Detalle. Anchos monetarios y cifras sin salto en PDF. No cambia el motor ni los cortes. Pendiente comprobar nuevamente el ajuste visual del PDF en el navegador.
- 14 suites sintéticas y verificación independiente de cálculo e integridad XLSX con muestra privada real, sin incluir archivos ni valores institucionales en el paquete. Pendientes prueba visual en navegador y formatos históricos distintos. No publica ni automatiza la descarga SIAF.

## v4.9.9.3-r20 — Candidata para Fase 21

- Panel multianual de gastos de dos o más ejercicios disponibles, selección por pliego y UE, fecha real, cobertura y clasificación. Vista referencial opcional para fechas distintas sin variaciones improcedentes.
- Gráfico monetario, ocho fases, avance, variación nominal/relativa, mensual, rubros y genéricas; exportación Excel de siete hojas e informe interno imprimible.
- Ajuste tras prueba de escritorio 2024–2026: ejercicios numéricos, fechas Excel nativas dd/mm/aaaa, porcentajes a dos decimales, encabezados legibles, criterios no repetidos por fila y cortes no equivalentes marcados N/D (celdas de variación vacías). PDF A4 horizontal más compacto, variaciones cortas juntas, matriz por semestres e instrucciones de impresión. Sin cambios de cálculo. Prueba OOXML y lectura de las siete hojas sintéticas con openpyxl; paginación visual del PDF aún por confirmar en el navegador del usuario.
- KPIs superiores sin filas: N/D y avance/brecha Sin datos. Se conserva el motor para vistas con filas.
- Acceso asistido a portal oficial SIAF e instrucciones para Gasto e Ingreso. No acceso a credenciales, cookies, ni descarga automática; ReporteIngreso no se admite como gasto. Se requiere muestra de ingresos y formatos históricos para validación futura. Añade ReporteIngreso a .gitignore.
- No cambia esquema de almacenamiento ni datos existentes. 13 suites sintéticas y prueba DOM simulada; pendiente prueba visual en equipo del usuario, Excel/PDF de escritorio, importación de formatos históricos más antiguos y verificación del portal autenticado. No publicar sin aprobación.

## v4.9.9.3-r19 — Candidata para Fase 20

- Precierre y cierre interno de diciembre con fecha real confirmada (31/12 no futura para cierre), sustento y fotografía de filas/diagnóstico en IndexedDB. Vista e informe A4 y anexo XLSX de cinco hojas, sin simulación ni filtros globales.
- Directorio local por pliego/UE, selección de ámbito/año/mes y preparación de año siguiente con archivado previo; denominaciones recuperadas juntas, sin arrastre de importes ni configuraciones.
- Comparativo interanual entre reportes reales del mismo ámbito y cortes equivalentes. Importes nominales, cobertura, avance en pp, rubros y genéricas por código, N/D para faltantes o grupos exclusivos, XLSX.
- Ajuste de presentación solicitado durante la prueba 2024–2025: años dinámicos en encabezados y fechas de la interfaz, en las cuatro hojas de Excel y en títulos del comparativo. Variación porcentual adicional con N/D para denominadores no positivos o comparaciones no disponibles. Sin cambios en motor, ámbitos o almacenamiento histórico.
- Catálogo referencial editable por ámbito fiscal con fuente declarada, validación y búsqueda; no se presume catálogo oficial 2027 ni se modifica motor.
- Respaldo con nuevas claves y metadatos de cierre; fechas de actualización de programación mostradas en horario Lima.
- Doce suites sintéticas aprobadas y recorrido DOM simulado con reporte privado 2026 y prueba sintética comparativa. Pendiente validación visual, exportaciones de escritorio, reporte anual final y datos reales 2027/otras entidades; mantener publicada Revisión 18 hasta aprobación.

## v4.9.9.3-r18 — Candidata para Fase 19

- Programación mensual de devengado, preparación institucional sin reporte, cuatro dimensiones independientes, seguimiento de metas y brechas, semáforo interno y Excel de tres hojas.
- Claves de programación por códigos de pliego, UE y año fiscal; protección frente a ámbito distinto y conservación en respaldo.
- Selector 2000–2100, año/mes inicial Lima, validación explícita de ámbito y corte en importación. Nuevo ámbito / ejercicio archiva el corte real local antes de limpiar y no traslada referencias de conciliación.
- Catálogo histórico UNISCJSA restringido a pliego 551, UE 001, 2026; formulario e informes sin localidad o ley fiscal 2026 prellenadas. Referencia de clasificadores 2026 identificada, no certificación 2027.
- 11 suites sintéticas aprobadas y recorrido de interfaz DOM simulado 2026/2027 con reporte real privado de prueba y entidad sintética. Pendiente comprobación visual en navegador de usuario, Excel de escritorio y aprobación expresa.

## v4.9.9.3-r17 — Candidata para Fase 18

- Cartera financiera sin filtros ni simulaciones, solo tipo proyecto informado, incluida preinversión, con grupos de proyectos sin código separados. Se excluyen los demás gastos 2.6 de todo el módulo 3, también de la vista de 13 columnas y su detalle. Se mantiene el alcance general de otros módulos. Código reportado, sin validación externa.
- Ranking, fichas de fases y rubros, detalle de partidas, conciliación mensual y señales financieras orientativas.
- Comparación histórica por código con fechas y ámbito confirmados, variaciones netas y códigos exclusivos.
- Exportación local de cartera y fichas en XLSX de ocho hojas; bloqueo en solo lectura y confirmación por reporte.
- Ajuste de Excel tras prueba de escritorio: título compacto de ficha, denominación íntegra en contexto, alturas de encabezado combinadas por palabras y fuente. Sin cambios en montos ni análisis.
- Corrección del formulario de comparación: edición de fecha sin reconstruir los controles, límites del mes fiscal y limpieza de comparaciones/exportaciones históricas al cambiar fechas hasta una nueva confirmación.
- Décima suite sintética, preservación de las nueve suites anteriores y del módulo de inversiones legado. Pendientes: prueba visual en navegador y Excel de escritorio, cotejo con dos reportes independientes y autorización de publicación.

## v4.9.9.3-r16 — Candidata para Fase 17

- Nuevo tipo Informe gerencial integral en el generador existente: resumen, diagnóstico de brechas, ranking de centros, proyectos/gasto 2.6, alertas, conclusiones y recomendaciones reproducibles.
- Incorporación compatible del histórico confirmado y del plan actual local, con fechas y límites explícitos; conserva escenarios y conciliación opcionales.
- Word DOCX editable, impresión A4 y anexo XLSX con hojas complementarias; conserva los tipos de informe anteriores.
- Bloqueo de exportación obsoleta y sincronización al cambiar modo solo lectura. Etiqueta de versión sin la palabra candidata en interfaz; la candidatura continúa documentada aquí hasta aprobación.
- Ajuste de presentación tras prueba del usuario en navegador, Word, Excel y PDF: anchos de tabla por contenido compartidos entre vista A4 y DOCX, cifras sin saltos, alineación numérica, conservación del texto previo con su tabla y correcciones de concordancia/numeración. Sin cambios en los cálculos.
- Novena suite sintética, integración DOM simulada y verificación estructural de DOCX/XLSX. Pendientes: revalidar visualmente el PDF/Word corregidos y autorizar publicación.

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
