# SIAF-Analítica Pro — Revisión 33 (Fase 26C.1)
## Arquitectura, seguridad local y rendimiento

Candidata basada en R32 publicada (PR #22, validación #69 y despliegue de Pages #24 según capturas). No se ha publicado R33. Mantiene HTML autónomo, funcionalidades, claves, esquema de respaldo 2, base IndexedDB y porcentajes de dos decimales. No necesita migración de base.

### 1. Preparación y primera revisión
- En R32, preparar un respaldo cifrado con historial. Guardar por separado las configuraciones de favoritos; no publicar copias o reportes.
- Abrir `index_revision_arquitectura_33.html` en Chrome o Edge. Verificar la cabecera R33. El almacenamiento del archivo local no necesariamente es el mismo de GitHub Pages. Conectar a Internet para las dependencias CDN existentes.
- Descomprimir el kit en una carpeta distinta. No cargar la data ficticia en la sesión de producción si se encuentra trabajando con datos reales.
- Ir a **Carga y cortes → Estado técnico y compatibilidad → Volver a comprobar**. Deben verse registros activos/filtrados, historial y límite 250, cuota estimada (N/D si la API no está disponible), modo local, avisos y métricas por operación.
- Descargar el diagnóstico técnico JSON. Contiene revisión, recuentos, tiempos, capacidades y estados del navegador; no contiene importes, partidas, pliego, UE, nombres de archivos, contraseñas ni notas. No se envía automáticamente. Los tiempos miden trabajo JS, no pintado ni latencia real completa del navegador.

### 2. Prueba funcional de 4 filas
- Cargar `Gasto_FICTICIO_R32_ALERTAS.csv`. Confirmar pliego 999 (entidad ficticia), UE 001, año 2026, corte diciembre.
- PIM S/ 220,000.00, devengado S/ 61,000.00, avance 27.73%; con criterios de alertas por defecto, 15 alertas, 2 grupos y 3 filas únicas señaladas. Ver la guía R32 si se ajustaron criterios.
- Alternar auditoría rápida y filtros de rubro/genérica. Comparar el detalle y total. Restablecer. Abrir constructor, generar reporte, exportar Excel; comprobar que el resultado coincide con R32.
- Abrir diagnóstico: deben aparecer mediciones de lectura/validación y de actualización de vista.
- Archivar un corte; intentar doble clic. Debe aparecer un único corte nuevo por operación y el botón estar bloqueado mientras guarda. No perder el reporte activo ni cambiar sus importes. El límite de 250 cortes se comprueba dentro de la transacción de inserción, incluida la unión al restaurar.
- Guardar respaldo cifrado de los datos ficticios; verificar y restaurar. Probar una contraseña diferente primero. No borrar el historial para ensayar el límite; las pruebas automáticas ya ejercitan un límite simulado reducido.

### 3. Prueba de dos pestañas
En una sesión de prueba, abrir dos pestañas de la MISMA dirección/origen. Para archivos file:// el comportamiento de almacenamiento puede variar; repetir tras publicación si no comparten almacenamiento.
1. Desde A, guardar o eliminar un corte ficticio. En B, si BroadcastChannel está disponible, observar el aviso de historial y actualizar en **Carga y cortes → Estado técnico y compatibilidad → Actualizar historial local**. El reporte activo de B no debe reemplazarse. Las acciones de carga, referencia y eliminación de un historial señalado como obsoleto se detienen hasta actualizar.
2. Cambiar un catálogo/ajuste presupuestal ficticio desde A: B debe advertir sobre configuración externa cuando el evento storage es soportado; no sustituye la sesión. Cambiar únicamente tema o filtros no genera el aviso.
3. Verificar una copia en B; antes de aplicar, modificar una configuración o guardar un corte en A. B debe pedir verificar nuevamente si recibió el aviso. En caso de fallo al restaurar, se intentan revertir las escrituras propias y se evitan valores que ya cambiaron de forma observable.
4. Cerrar las pestañas de prueba y volver a abrir solo una para editar. El aviso no es un bloqueo distribuido y no detecta todos los cambios de versiones antiguas, otras direcciones o dispositivos. No es autenticación, autorización ni garantía absoluta de concurrencia; no usar edición simultánea real.

### 4. Prueba opcional con volumen
`Gasto_FICTICIO_R33_10000.csv`: 10,000 partidas sintéticas, entidad ficticia 999, año 2026, diciembre. Los códigos son de prueba, no un catálogo oficial. Carga distinta, no consolidar con el archivo de 4 filas.
- PIA/PIM S/ 10,000,000.00; certificado S/ 9,000,000.00; compromiso anual S/ 8,000,000.00; compromiso mensual S/ 6,000,000.00; devengado/girado/pagado S/ 4,500,000.00; avance 45.00%.
- Auditoría 0%: 1,000 partidas; PIM filtrado S/ 1,000,000.00; devengado 0.00, avance 0.00%. No mantener ese filtro al comparar totales.
- Probar búsqueda y selección de meta; regresar a Todos. Medir con el diagnóstico y comparar en el propio equipo. No se promete una aceleración global: la mejora de auditoría reduce 2 evaluaciones de reglas a 1 cuando hay filtro rápido activo, se reutiliza el resumen de cobertura de compromiso y se elimina una actualización completa redundante al cargar.

### 5. Apertura fiscal
Cargar `Gasto_FICTICIO_2027.csv` después de guardar el corte de prueba de 2026. Verificar cambio de ámbito, separación de configuraciones, identificación del año y cobertura. Regresar al corte previo desde el historial actualizado. El constructor, plantillas, favoritos, fórmulas y alertas de fases anteriores permanecen.

### 6. Publicación solo después de aceptar
El paquete de código incluye `index.html`, README, CHANGELOG, guías, `tests/`, `.github/workflows/` y .gitignore. Subir únicamente archivos de código modificados a `mejoras-sistema`; esperar validación verde, abrir PR hacia `main`, fusionar y verificar Pages. No publicar el ZIP de pruebas, CSV, respaldos, diagnóstico personal ni archivos reales. La validación local usa Node sin red ni datos institucionales (26 suites); el DOM e IndexedDB son simulados. La validación del navegador de escritorio, almacenamiento nativo y Excel corresponde a esta comprobación de aceptación.
