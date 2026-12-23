# SIAF-Analítica Pro

Herramienta local de análisis y seguimiento del presupuesto público. Esta versión candidata corresponde a la revisión 18 (v4.9.9.3-r18), Fase 19: programación mensual de metas de devengado, alcance multi-entidad y multi-ejercicio. Se basa en la revisión 17 publicada en GitHub Pages (PR #7, despliegue #9). Mantener esa versión publicada hasta aprobar la nueva candidata.

## Uso
Abrir `index.html` en un navegador moderno con JavaScript. Cargar manualmente un reporte SIAF compatible, revisar la validación de carga y confirmar la entidad, el año y el periodo. El sistema trabaja con el reporte importado por el usuario; no es una conexión en tiempo real con el MEF ni sustituye los sistemas oficiales.

### Revisión técnica
Desde **Carga & Cortes → Estado técnico y compatibilidad** compruebe las APIs del navegador. La lectura de otros formatos Excel, PDF, gráficos y estilos puede depender de bibliotecas CDN. El exportador XLSX profesional es local y no requiere SheetJS ni una biblioteca adicional. La disponibilidad de una API no sustituye una prueba completa del navegador.

### Datos y privacidad
No subir reportes SIAF, bases, copias de seguridad, credenciales ni informes generados. Este repositorio debe contener solamente código y documentación técnica. El bloqueo local es preventivo; no autentica usuarios. Los respaldos cifrados no cifran automáticamente la información durante su uso. Verificar antes de trasladar información privada y limitar el acceso según las políticas de la entidad.

Los datos de navegador dependen del origen (dominio y protocolo). La versión publicada, una vista previa y una copia abierta desde el disco pueden tener historiales separados. Preparar copias de respaldo antes de cualquier migración y no borrar los datos del navegador sin verificarlas.

## Programación mensual de metas y cambio de ejercicio (Fase 19)

Acceso: botón **Programación de metas** en Analítica & Cierre. El sistema no está restringido a una universidad.

- Año fiscal seleccionable 2000–2100 (incluye 2026 y 2027); al comenzar una sesión vacía propone el año y mes de Lima. Al cargar el archivo, el diálogo de validación permite comprobar explícitamente pliego, UE, año y mes. No hereda automáticamente el pliego/UE anterior. El mes sugerido por nombre de archivo debe verificarse. Si falta fecha, seleccionar mes. Se rechazan ámbitos incompatibles con los códigos del archivo y movimientos posteriores al corte.
- **Nuevo ámbito / ejercicio** archiva el reporte real activo validado en IndexedDB antes de abrir una sesión vacía. Si el archivado falla, no limpia el reporte. La edición del ámbito (pliego/UE/año) queda bloqueada con un reporte activo; use el nuevo botón antes de cargar uno de otra entidad o año. Se conservan los cortes, planes y configuraciones guardadas. Abrir un corte archivado recupera su contexto; no se arrastran referencias de conciliación. No realiza cierre contable ni apertura oficial en SIAF. Preparar y verificar respaldo cifrado independiente antes del cambio.
- Catálogo de referencia preexistente de UNISCJSA disponible solo para pliego 551, UE 001 y ejercicio 2026. Otros ámbitos no reciben sus centros ni perfiles; «Traer Metas del Reporte SIAF» importa secuencias funcionales acreditadas, o cree un catálogo local. Las configuraciones anteriores conservan sus claves originales por etiqueta de pliego/UE y año; si cambian las denominaciones, use las etiquetas originales para recuperar el catálogo antiguo. Las nuevas metas se indexan por códigos normalizados de pliego, UE y año, no por nombre. No usa configuraciones antiguas sin ámbito.
- Se elimina la ley presupuestal 2026 y la localidad prellenadas de los informes clásicos: el usuario verifica y consigna normas, lugar y fecha para su ejercicio. La referencia de genéricas procede de la base 2026; requiere revisión cuando se disponga de los clasificadores 2027. No se incorpora ni certifica normativa nueva.
- Registrar 12 importes mensuales de devengado en soles, con cero explícito si corresponde. Antes de disponer de datos del ejercicio, se permite una meta anual institucional/UE con distribución editable; al cargar el archivo real, se calcula el seguimiento. Para centros (Sec. Func.), rubros y códigos de proyecto acreditados (incluida preinversión), se requiere identificación en un reporte del ámbito o una programación existente. No se crean códigos de otros años.
- Cuatro dimensiones independientes, no se suman entre sí (superposición de registros). Se muestra PIM real, meta anual, meta acumulada al mes declarado, devengado real acumulado completo, brecha real menos meta, cumplimiento real/meta si meta positiva y estado. Verde ≥100%; ámbar 90% a menos de 100%; rojo menos de 90%; criterio interno orientativo, no oficial. Meta cero o ausente y datos incompletos tienen estado propio. No se confunde cumplimiento de la meta con el porcentaje de ejecución del PIM.
- Si se decide distribuir una meta anual en doce cuotas, se reparte a céntimos exactos y queda editable sin guardar automáticamente. La meta puede superar el PIM actual previa advertencia; se trata de planificación local no disponibilidad. No modifica el reporte ni las reglas de alertas existentes. Se representa la programación vigente, no un histórico de revisiones ni una aprobación administrativa.
- Series mensuales se leen de las columnas originales con cobertura; meses futuros o ausentes no se imputan a cero. Solo se calcula brecha mensual si la serie completa hasta el corte coincide con el devengado acumulado. El seguimiento acumulado usa el devengado del archivo. N/D indica dato no disponible.
- La edición, retiro o exportación requieren confirmar ámbito y modo edición. Guardado local con detección de cambios en otra pestaña. El Excel profesional de tres hojas (Programacion, Mensual, Criterios) exporta todos los grupos de la dimensión elegida, al margen de búsqueda, filtros y simulaciones.
- Programaciones incluidas en el respaldo cifrado y restauración del sistema. Restaurar reemplaza configuraciones/programaciones de claves coincidentes, no fusiona sus registros; los demás ámbitos se conservan. Un respaldo puede incluir configuraciones de múltiples entidades: no trasladarlo a otra institución sin autorización y revisión de privacidad.

### Prueba manual Fase 19 antes de publicar
1. Guardar respaldo cifrado desde la fase publicada y mantenerlo fuera del navegador. Abrir la candidata local, cargar reporte 2026 y confirmar ámbito/mes en el nuevo diálogo.
2. Abrir Programación de metas, confirmar alcance, registrar meta institucional y una por centro/rubro/CUI. Comprobar que montos y porcentajes concuerdan, exportar Excel y abrirlo en escritorio.
3. Usar Nuevo ámbito / ejercicio, confirmar archivo local, verificar que el corte 2026 aparece en Carga & Cortes. Elegir 2027/enero y registrar códigos de la entidad/UE. No debe aparecer el catálogo 2026 ni sus cifras. Programar meta institucional con reporte vacío y verificar que devengado sea N/D.
4. Probar con un reporte de otra entidad o de 2027 cuando esté disponible. No cargar datos reales 2026 declarando 2027. Comprobar que los ámbitos y las programaciones son independientes. Abrir de nuevo el corte 2026 para comprobar conservación.
5. Revisar solo lectura, exportación y respaldo/restauración en copia de prueba. Mantener publicada la revisión 17 hasta autorización expresa. Para publicar subir solo index.html, README.md, CHANGELOG.md, tests/test_programacion_multianual.cjs y tests/validar-publicacion.cjs; no reportes, respaldos ni Excel generados.

## Seguimiento presupuestal de inversiones y proyectos por CUI (Fase 18)

Acceso: **3. Proyectos / CUI → Cartera y seguimiento financiero por código de proyecto (CUI)**. La vista anterior del módulo se conserva y mantiene sus filtros y simulaciones.

- La cartera nueva utiliza todas las filas reales del reporte activo validado, sin filtros globales ni notas simuladas. Selecciona exclusivamente el tipo proyecto (2) informado en el reporte, incluidos estudios de preinversión, con todas sus partidas sin importar genérica. Excluye actividades, productos y tipos no acreditados aun si registran gasto 2.6. Distingue proyectos con código de siete dígitos y proyectos sin código acreditado. El mismo criterio rige la vista de 13 columnas, su detalle, indicadores y exportaciones del módulo 3; los demás módulos conservan su alcance general. No deduce códigos de las descripciones ni valida códigos en Invierte.pe.
- Indicadores de proyectos identificados, de todos los proyectos y de proyectos sin código; importes en soles. Los datos faltantes se distinguen de los ceros. Los proyectos son parte del total institucional, no debe sumarse nuevamente.
- Ranking por saldo, PIM, devengado o avance; búsqueda por código/denominación y ficha por grupo. Fases financieras con cobertura, rubros, detalle de partidas, devengado mensual y concordancia con el acumulado. No mide avance físico ni costo total ni estado oficial de la inversión.
- Señales orientativas por proyecto identificado: brechas positivas entre fases, ejecución inferior a la referencia editable (inicialmente lineal por mes), devengado cero, cobertura, denominaciones distintas e inconsistencias. No acredita causas ni incumplimientos; los importes pueden superponerse.
- Comparación de un corte archivado con el activo del mismo ámbito y ejercicio. Confirmar ambas fechas exactas y alcance; los nombres de archivo solo sugieren fechas. Se presentan diferencias netas por código y cambios en puntos porcentuales; códigos exclusivos de un corte no se imputan como cero. No reconstruye transacciones. Los campos de fecha admiten digitación por segmentos sin reconstruir el formulario y el calendario limita el mes declarado; al editar se exige reconfirmar.
- Excel local de ocho hojas (Resumen, Proyectos, Detalle, Rubros, Mensual, Alertas, Historico, Criterios): cartera completa o ficha seleccionada, importes numéricos, identificadores textuales; el histórico se incluye solo después de confirmar la comparación. Requiere confirmar alcance activo, y se bloquea en solo lectura. No altera el reporte, cortes ni esquema de respaldo. El título de la ficha es compacto y su denominación completa se conserva en el contexto y en Proyectos; la altura de los encabezados se calcula según palabras y tamaño de fuente.

### Prueba manual Fase 18 antes de publicar

1. Conservar respaldo de la revisión 16. Abrir la candidata local, cargar y validar un reporte SIAF real.
2. Entrar al módulo 3 y comprobar que las filas tipo proyecto y sus importes corresponden al archivo fuente (preinversión incluida, productos y actividades excluidos); distinguir código acreditado y grupos sin código. Probar ranking y búsqueda.
3. Abrir una ficha, contrastar las ocho fases y rubros, revisar meses faltantes, conciliación mensual y señales. Aplicar una referencia orientativa diferente.
4. Confirmar alcance, exportar la cartera y una ficha. Abrir ambos libros en Excel y verificar las ocho hojas, importes y códigos.
5. Archivar un reporte anterior independiente, cargar el final, confirmar ámbito y fechas y comparar. Revisar variaciones y códigos exclusivos. Cambiar una fecha y comprobar que se invalida el histórico. Probar solo lectura y recarga.
6. Mantener la versión publicada hasta la aprobación expresa. Para la rama de mejoras subir solo los archivos modificados: index.html, README.md, CHANGELOG.md, tests/test_inversiones_cui.cjs y tests/validar-publicacion.cjs. Nunca publicar reportes reales ni salidas privadas.

## Informe gerencial integral (Fase 17)

Acceso: botón **Informes técnicos y gerenciales** o **5. Informe Técnico / A4 → Generador de informes técnicos y gerenciales → Informe gerencial integral (Fase 17)**. Se conserva el generador técnico previo, sus cuatro tipos de informe y la vista legada.

- Borrador de uso interno: encabezado institucional editable (número, destinatario, emisor, asunto, referencias verificadas y fecha), resumen ejecutivo, análisis de las ocho fases, brechas netas, rubros y genéricas, centros de costo, proyectos/gastos 2.6, alertas, conclusiones, recomendaciones y limitaciones. Los textos se producen por reglas locales reproducibles, no mediante una IA externa, no incluyen normativa no verificada ni generan firmas.
- Emplea todas las filas reales del archivo activo con ámbito y periodo confirmados; no usa filtros ni simulaciones. PIM y devengado completos son obligatorios; N/D identifica cobertura incompleta, no equivale a cero. Se excluyen demostraciones del nuevo tipo; los tipos técnicos anteriores conservan su comportamiento.
- Diagnóstico: mayor brecha positiva entre fases evaluables, sin atribuir automáticamente su causa; ranking por saldo neto positivo con Sec. Func. acreditada, hasta ocho centros en Word y todos los identificados en Excel. Nombres del catálogo local o reporte, no denominaciones oficiales verificadas. Las alertas se superponen, no sumar importes.
- Proyectos/gasto 2.6: unión de tipo proyecto (2) o clasificador 2.6, sin doble conteo. Código de siete dígitos se lee del campo producto/proyecto solo con tipo proyecto acreditado; los demás registros se conservan como grupo sin código acreditado. No es validación del CUI en Invierte.pe ni mide ejecución física. Word muestra hasta ocho códigos por saldo más el grupo sin código; anexo contiene todos. Los grupos de inversiones son subconjunto del reporte, no adicionar a los totales.
- Histórico: para incluirlo, compare dos cortes en Seguimiento histórico y confirme fecha y alcance. Debe ser el reporte activo como final y la misma fecha exacta de corte en el informe. No se infiere variación a partir de un único archivo; un mismo día no admite ritmo diario. Los cortes ausentes o resultados incompatibles se declaran como no disponibles.
- Plan: para incluirlo, confirme el alcance real en el generador. Lee las acciones locales del mismo ámbito/año, fecha operativa Lima actual, no reconstruye estados a fecha del reporte; incluye registradas, pendientes, en proceso, atendidas, abiertas vencidas, elegibles sin acción, no vinculables y atendidas con alerta aún detectada. Word muestra hasta ocho acciones priorizando abiertas vencidas; anexo todas. No crea ni altera acciones. No agrega los importes de alertas; atención declarada no equivale a subsanación.
- Proyección y conciliación siguen siendo opcionales y requieren resultados compatibles confirmados en sus módulos. Apartados solicitados que no se pueden recuperar se indican en el borrador. El informe no se persiste automáticamente; vuelva a generarlo al cambiar el archivo, contexto, formulario o resultados complementarios. En solo lectura no permite exportar.
- Exportación real Word (.docx) editable, sin servidor adicional, vista de impresión A4 / guardar como PDF del navegador y anexo Excel profesional con hojas complementarias (Diagnostico, Centros_Gerencial, Inversiones_Gerencial, Alcance_Inversiones, Historico_Gerencial, Alcance_Historico, Plan_Gerencial y Resumen_Plan) según disponibilidad. No se modifica el esquema del respaldo.
- Presentación A4 y DOCX: columnas con anchos fijos según su contenido, importes y porcentajes alineados a la derecha sin partir cifras, encabezados repetidos al paginar y texto introductorio unido a su tabla. La vista estrecha permite desplazamiento horizontal.
- Borrador no oficial: revise alcance, cifras, referencias, conclusiones y recomendaciones; no acredita actos administrativos, cumplimiento normativo, ejecución física, disponibilidad de crédito/caja ni cierre oficial.

### Prueba manual Fase 17 antes de publicar

1. Conservar respaldo de la revisión 15 y abrir la candidata localmente. Cargar el mismo reporte real y verificar PIM y devengado.
2. Si hay un corte anterior independiente, comparar en Seguimiento histórico con el activo como final; confirmar fechas. Si no hay corte, el informe debe indicar histórico no disponible.
3. Verificar el plan local (en la copia de prueba). Calcular escenarios con fecha confirmada si se desea incluirlos.
4. En Informes técnicos y gerenciales elegir Informe gerencial integral. Completar encabezado, fecha exacta igual a histórico/proyección, confirmar ámbito y generar. Revisar diagnóstico, inversión, histórico, plan y textos. Comparar los totales con tablero y módulos fuente. Verificar que cambiar filtros no cambie cifras.
5. Exportar DOCX, abrir en Word de escritorio, comprobar que sea editable, tablas/páginas legibles y cifras completas (incluidas tablas de rubros, genéricas, centros e inversiones); revisar vista A4 y anexo Excel sin reparaciones, montos numéricos y códigos textuales. Cambiar fecha o acción y verificar que el borrador previo se invalide; probar modo solo lectura y otro reporte.
6. Solo tras validación manual y autorización, cargar index.html, README.md y CHANGELOG.md a la raíz de mejoras-sistema, y test_informe_gerencial.cjs y validar-publicacion.cjs a tests. Revisar las nueve suites de GitHub Actions, Pull Request, fusión, despliegue y versión en línea. Conservar rama mejoras-sistema. No subir informes, datos reales, respaldos ni resultados de prueba.

## Plan de acción presupuestal (Fase 16)

Acceso: botón **Plan de acción** o **4. Analítica & Cierre → Plan de acción y seguimiento de alertas**.

- Cargue y valide un reporte real; confirme ámbito, año, mes y alcance completo. El módulo reutiliza el resultado del motor de alertas sobre la base real, sin simulación ni filtros globales. Las alertas se ordenan por gravedad y monto, con evidencia por partida. No cambia los criterios de alertas, los importes, el simulador ni los cortes.
- Una acción vinculada por Sec. Func. acreditada, rubro, tipo y regla, por pliego, UE y año fiscal. No se asignan las alertas con identidad desconocida o meta genérica/mixta; se informa la cantidad excluida y quedan visibles en el motor de alertas original. El centro utiliza el catálogo local; el responsable y el plazo deben ser declarados por el usuario. Los montos de alertas se pueden superponer y no se suman. El seguimiento no define disponibilidad ni plazos legales.
- Desde la cola, pulse Registrar acción: complete responsable/área, fecha límite y acción acordada. Estados Pendiente, En proceso y Atendida. Atendida requiere observación/sustento de la atención. Puede reabrir una acción editando su estado. No se eliminan registros ni se cierran automáticamente. Una alerta que deja de detectarse por cambio de reporte, regla o criterio no implica que su acción haya sido atendida; y una acción atendida puede conservar una alerta detectada. La regla puede cambiar (p. ej. de sin devengado a rezago); se trata de otra alerta.
- Vencida: acción no atendida cuya fecha límite es anterior a la fecha calendario de Lima según el reloj del dispositivo. Vence hoy es distinta de Vencida. Atención declarada = acciones atendidas / registradas, N/D sin acciones; no mide ejecución ni plazo normativo. Matriz, buscador, filtros, historial por acción e indicadores de centro de costo.
- Persistencia local por códigos numéricos normalizados de pliego, UE y ejercicio fiscal, en localStorage. Se mantienen el alta y todas las actualizaciones, con reporte, mes, evidencia de alerta al registrar y fecha UTC del dispositivo. No constituye auditoría inalterable ni autenticación. Una acción registrada en otro corte continúa en el mismo año. Se permite editar acciones existentes aunque no se detecte la alerta. No se crean acciones automáticamente. Límites: 1.000 acciones por ámbito, 150 revisiones por acción, 2 millones de caracteres por plan y cuota real del navegador. Si falla la escritura no se informa éxito. Editar desde una sola pestaña; se comprueba si cambió el contenido desde el inicio de la edición, sin garantía de exclusión mutua entre ventanas.
- Nuevo Excel de siete hojas: Resumen, Matriz_Acciones, Centros, Alertas_Sin_Accion, Historial_Acciones, Evidencia_Actual, Criterios. Exporta el ámbito activo completo (no aplica búsqueda ni paginación), con evidencia actual y registro histórico. N/D en blanco para importes; códigos textuales. Requiere confirmación vigente y modo edición.
- El respaldo completo ahora admite claves de plan validadas y conserva las acciones incluso si no incluye cortes históricos. Usar respaldo cifrado para proteger datos al trasladarlos. Restaurar reemplaza planes de ámbito coincidente incluidos en el respaldo, no fusiona revisiones; otras claves se conservan. Un respaldo de la revisión 15 con planes no es admisible en la revisión 14 ni anteriores. Antes de una restauración o retorno de versión, guardar una copia vigente. Un archivo abierto localmente y GitHub Pages tienen almacenamiento independiente. Sin sincronización multiusuario, notificaciones ni conexión MEF.
- No subir a GitHub reportes institucionales, archivos exportados, planes de acción ni respaldos. No incorporar datos personales o sensibles innecesarios en las observaciones.

### Prueba manual histórica de Fase 16

1. Haga un respaldo cifrado verificable de la revisión 14. Abra la candidata localmente, cargue un reporte real y confirme el ámbito y mes.
2. Pulse Plan de acción y confirme el alcance. Registre una alerta con área responsable, fecha límite y acción. Verifique que desaparezca de la cola sin duplicarse y aparezca en la matriz.
3. Cambie a En proceso; luego pruebe Atendida sin sustento (debe rechazar) y con sustento (debe registrar). Revise historial y el indicador por centro. Verifique Vence hoy y Vencida con fechas de prueba. Reabra la acción si procede.
4. Cambie o recargue el reporte del mismo ámbito; confirme de nuevo. La acción debe persistir aunque cambie la señal. Pruebe un ámbito distinto, una búsqueda y solo lectura. Los PIM/devengado y módulos previos se conservan.
5. Exporte el plan y abra Excel de escritorio sin reparaciones. Revise sus siete hojas, montos, códigos, fecha, evidencia, historial y estado. Prepare un respaldo cifrado de prueba con el plan y verifique su restauración en una copia u otro perfil de navegador, sin reemplazar los datos de producción.
6. Con autorización explícita, cargar únicamente index.html, README.md y CHANGELOG.md a la raíz de mejoras-sistema y test_plan_accion.cjs y validar-publicacion.cjs al directorio tests. Verificar pruebas, Pull Request, fusión y despliegue. No eliminar la rama de mejora.

## Seguimiento histórico (Fase 15)

Acceso: botón **Seguimiento histórico** o **4. Analítica & Cierre → Seguimiento histórico y comparación presupuestal**.

- Reutiliza el repositorio local de **Carga & Cortes → Archivar Corte Actual**. Cargue un reporte real y archive los cortes que desee conservar. Se necesita un reporte activo para determinar el ámbito, y dos reportes distintos (activo o archivados) del mismo pliego, UE y año fiscal. La comparación no reemplaza el reporte activo, ni modifica cortes archivados, el motor de conciliación, ni el simulador.
- Revise las fechas de los reportes. El nombre del archivo original puede sugerir una fecha; **la fecha de archivado no acredita la fecha del reporte**. Cada fecha debe corresponder al mes y año declarado de ese corte. Corrija fechas, deje en blanco las desconocidas, elija base y final y confirme explícitamente el alcance completo y las fechas. Los ajustes de fecha y la confirmación son de sesión; no se cambia el formato de respaldo existente. Al reemplazar datos o modificar contexto/cortes, se invalidan resultados y confirmación.
- Variaciones monetarias final menos base, en céntimos; avance calculado del devengado total/PIM total y su variación en puntos porcentuales. PIM no positivo implica avance N/D. Fases incompletas muestran N/D, no ceros. Las cifras negativas se conservan. La media diaria es una variación neta dividida por días calendario del intervalo, no una predicción ni evidencia de transacciones.
- Evolución por fechas observadas, independiente del intervalo seleccionado: todos los cortes compatibles con fechas confirmadas, sin interpolación de días ni extrapolación. Cada archivo de una misma fecha se muestra aparte y el ritmo entre observaciones ambiguas no se calcula. Para el mismo día base/final tampoco se calcula ritmo diario. La vista mensual utiliza las columnas de devengado mensual del reporte final, respeta la máscara de cobertura y avisa si su suma no concuerda con el acumulado; el último mes puede estar incompleto.
- Ranking por Sec. Func. acreditada; agrupación de partidas por Sec. Func. + rubro + clasificador exacto de seis componentes. Las filas sin identidad suficiente se excluyen del detalle y se informa su cantidad. No se equiparan metas genéricas a Sec. Func. Las claves presentes en un solo corte aparecen como Solo base/Solo final y su diferencia es N/D, por lo que el detalle no necesariamente reconcilia con la variación institucional completa.
- **Sin variación neta con saldo** identifica grupos presentes en ambos reportes con saldo final positivo e igualdad monetaria completa en las ocho fases (PIA, PIM, certificado, compromiso anual, compromiso mensual, devengado, girado y pagado). No demuestra inactividad transaccional ni identifica causas. Si falta una fase, no se califica como sin variación.
- Exportación XLSX independiente: Resumen, Evolucion_Cortes, Devengado_Mensual, Ranking_Centros, Partidas, Sin_Variacion, Criterios. Montos en soles, cobertura, fechas, filtros, paneles y tipos del exportador profesional. Las hojas son vistas no aditivas. La búsqueda, orden y paginación no restringen lo exportado. Los filtros globales y notas simuladas no cambian el análisis. No se exporta en modo solo lectura ni con resultados sin confirmación vigente.
- No incorpora conexión al MEF, nuevas dependencias ni publicación de datos. Historial local según navegador y origen. Respalde los cortes con la opción de incluir historial; no borre el almacenamiento local.

### Prueba manual de Fase 15 antes de publicar

1. Guarde un respaldo cifrado de la revisión 13 incluyendo historial. Abra la candidata localmente en Chrome o Edge. Si es otro origen, restaure una copia de prueba o cargue sus reportes anteriores manualmente.
2. Cargue un reporte previo, confirme ámbito/mes y archívelo desde Carga & Cortes. Cargue un segundo reporte más reciente del mismo ámbito; no es necesario archivarlo para comparar con el activo. Si el archivo previo no existe, puede usar dos copias **solo como prueba de variación cero**, no como evidencia de evolución.
3. Pulse Seguimiento histórico; seleccione base/final, revise fechas (no usar fecha de archivado como extracción) y confirme alcance. Calcule; coteje PIM y devengado en ambos archivos y diferencias, avance en pp y días. Pruebe base/final invertidos y fecha fuera del mes.
4. Revise ambos gráficos, fechas repetidas, cobertura mensual, búsqueda del ranking, pestañas de partidas y grupos sin variación neta. El cambio de escala, filtros y notas simuladas no debe cambiar los resultados del histórico.
5. Exporte y abra el Excel de siete hojas en Microsoft Excel de escritorio. Verifique importes, diferencias, códigos con ceros, N/D en blanco, filtros y que exporta todo aunque se busque un solo centro.
6. Cambie fecha, corte, entidad, catálogo o cargue otro reporte: se deben invalidar resultados antiguos. Confirme nuevamente; pruebe exportación en solo lectura. Compruebe que el tablero ejecutivo de la Fase 14 y el Libro Gerencial de la Fase 13 siguen funcionando.
7. Tras validar y autorizar, subir únicamente **index.html, README.md, CHANGELOG.md** a la raíz de mejoras-sistema y **test_seguimiento_historico.cjs, validar-publicacion.cjs** a la carpeta real tests. Confirmar pruebas automáticas, abrir PR, fusionar a main y verificar despliegue. No subir reportes reales, copias JSON, historiales, Excel generados ni credenciales.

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
8. Mantener los archivos de trabajo fuera de GitHub. Para la candidata actual, seguir los pasos de Fase 17.

## Validación automática
Requiere Node.js 24; no necesita instalar paquetes npm.

```bash
node tests/validar-publicacion.cjs
```

Se comprueban la sintaxis, los controles HTML, el ámbito y periodo, la importación, los saldos, el motor y el almacenamiento simulado mediante casos sintéticos. Las pruebas no contienen el ReporteGasto institucional. La quinta suite verifica la estructura XLSX/OOXML, CRC de ZIP, tipos de celda, porcentajes, filtros, totales, formato e impresión. La sexta suite verifica el nuevo tablero con datos sintéticos, rangos, cobertura, identidad, prioridades, escenarios, exportación e invariancia de los datos. La séptima suite verifica ámbito, fechas, evolución, identidades, coberturas, variaciones, filas ausentes, ranking, exportación histórica y casos sin información. La octava suite verifica el plan de acción, ámbito, identidad, estados, plazos, persistencia, conflicto, historial, respaldo y exportación de siete hojas. No prueban los CDN, la apariencia visual en Excel de escritorio ni un IndexedDB de navegador real.

El flujo opcional `.github/workflows/validacion.yml` ejecuta estas comprobaciones al actualizar `mejoras-sistema` o abrir/actualizar una solicitud de cambios. No contiene pasos de despliegue. GitHub Pages puede tener su propia automatización de publicación independiente.

## Publicación y recuperación
1. Comprobar qué repositorio está conectado al sitio y qué rama/fuente usa GitHub Pages. No cambiar esa configuración para hacer pruebas.
2. Antes de editar, anotar el identificador del último commit de producción y conservar una copia de su `index.html`. Exportar asimismo un respaldo cifrado local de los datos, si corresponde.
3. En una rama de prueba que no sea la de producción, cargar los archivos revisados. Si `mejoras-sistema` es producción, usar otra rama y ajustar la validación si procede.
4. Abrir una solicitud de cambios hacia la rama de producción, sin fusionarla todavía. Revisar los archivos, resultados de las pruebas y el comportamiento en una vista previa o copia local.
5. Tras aprobación explícita, fusionar y verificar el despliegue. Si falla, recuperar la versión anterior mediante un nuevo commit de reversión del cambio o restaurar el despliegue previo con la plataforma; no sobrescribir historia con un push forzado. Verificar después el sistema y sus datos.
6. Conservar changelog y, tras aprobar la publicación, crear una etiqueta de versión que apunte al commit correcto: propuesta `v4.9.9.3-r16`.

Los cambios de esta fase preparan el candidato y la validación. No implican que el sistema haya sido desplegado o certificado.
