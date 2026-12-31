# Guía de aceptación — SIAF-Analítica Pro R34 / Fase 26C.2

**Candidata local, no desplegada.** Esta revisión añade Certificaciones y compromiso anual sin sustituir las fuentes de ejecución presupuestal ni el motor de R33.

## 1. Abrir y cargar

1. Abra `index_revision_certificaciones_34.html` localmente en Chrome o Edge actualizado (o `index.html` del paquete).
2. Verifique Revisión 34 y la pestaña **Certificaciones**.
3. En SIAF Web: Ejecución Presupuestal → Reportes → Certificación y Compromiso Anual. Exporte el XLSX original indicando ejercicio, periodo de corte y todos los certificados, rubros y estados si pretende conciliar.
4. En Certificaciones, seleccione el XLSX. El importador local verifica el ZIP y su integridad CRC, lee OOXML sin confiar en la dimensión declarada por el Excel y comprueba el encabezado y las filas. El certificado se hereda exclusivamente dentro de un grupo de filas; no se inventan los demás códigos.
5. Confirme la fecha real de corte y marque reporte completo solamente si el alcance realmente lo permite. La fecha de emisión no prueba que el universo esté completo. Si el archivo es parcial, puede consultarlo sin conciliación.
6. Cargue otro archivo incorrecto: la carga activa no debe cambiar. Compruebe los avisos si hay estados no reconocidos, fórmulas, claves duplicadas o importes no válidos.

Límites especializados: un XLSX de hasta 16 MiB comprimidos, hasta 50 000 movimientos y un máximo acumulado de 64 MiB de XML leído. Requiere descompresión nativa del navegador. El lector de R33 y sus límites se conservan. El formato admitido es el reporte original de Certificaciones y CA; no Formato A/B ni archivos modificados de estructura diferente.

## 2. Consulta y alertas referenciales

- Compare número de certificados únicos, movimientos, aprobados y otros estados con el origen.
- Compruebe los netos: solo `EST. REG. APROBADO` y `EST. ENV. A`; los movimientos conservan su signo. No sumar certificados y CA como un solo gasto. No imputar el saldo a liberación de recursos.
- Revise el resumen por rubro, búsqueda por certificado/meta/clasificador, filtros por rubro y meta, alerta de saldo positivo, CA superior al certificado, CA neto cero, otros estados.
- Los filtros seleccionan certificados completos. El detalle identifica la fila de origen, secuencia, correlativo, rubro, meta, clasificador, etapa, tipo, estado, fechas e importe.
- Los aprobados sin fecha de proceso se incluyen con aviso y no se les inventa fecha; el corte es declarado por el operador. Para separar periodos con exactitud se requiere evidencia adicional.
- Los porcentajes se muestran a dos decimales; PIM y demás importes del reporte de gasto no cambian. El avance CA/Certificado no es avance del PIM. Si el certificado neto no es positivo, N/D.

## 3. Conciliar

1. Cargue también el reporte de ejecución presupuestal original en Carga y cortes. Verifique los códigos pliego, UE (y SEC_EJEC cuando sea informado), ejercicio, mes y las fechas reales de ambos reportes.
2. Regrese a Certificaciones, marque que verificó la equivalencia de alcance y corte y pulse **Conciliar reporte activo**.
3. Compare certificación y CA netos de ambas fuentes. Diferencia = PCA − gasto. El detalle agrupa por rubro, secuencia funcional y clasificador; no usa filtros activos ni simulación.
4. Una clave sin contraparte se identifica como Solo PCA o Solo gasto; las celdas de contraparte y diferencias son N/D, no cero supuesto. Los totales de cada fuente se muestran de manera independiente. Las diferencias no modifican la ejecución.
5. Cambie de ejercicio, ámbito o reporte de gasto: la confirmación debe invalidarse. Pruebe reporte de gasto de demostración, parcial o con secuencia funcional faltante: no debe permitir conciliar.

## 4. Copia local y Excel

- **Guardar copia local** es optativo y reemplaza la copia anterior del mismo pliego/UE/año tras confirmación. La base IndexedDB es independiente de los cortes históricos. No se cifra y no forma parte del respaldo JSON general; conserve el Excel oficial. Use una sola pestaña para editar.
- **Abrir copia del ámbito activo** recupera la copia del contexto presupuestal seleccionado; puede consultarse una carga sin reporte de gasto activo, pero para abrir la copia debe seleccionar sus códigos de ámbito. **Limpiar vista** no elimina la copia. **Borrar copia local de este ámbito** la elimina y mantiene la vista hasta limpiarla.
- Exporte **Excel completo (.xlsx)**: Resumen, Certificados, Movimientos, Tipos_estado, Criterios; si la conciliación está confirmada, también Conciliacion_resumen y Conciliacion. Los filtros de pantalla no recortan la exportación. Los códigos son texto (ceros iniciales), los importes son numéricos en soles, los porcentajes son numéricos con dos decimales. N/D se deja en blanco. Por minimización de datos no se recopilan ni exportan nombres de proveedores; los documentos se mantienen para trazabilidad y deben protegerse.
- En Solo Lectura verifique que la carga, persistencia, eliminación y exportación se bloquean. La consulta permanece disponible.

## 5. Regresión

Ejecute desde la raíz del paquete:

```bash
node tests/validar-publicacion.cjs
```

Se mantiene la validación GitHub Actions con 27 suites sintéticas. No suba Excel de trabajo, respaldos ni archivos de proveedores. Pruebas de navegador visual y aceptación en Excel de escritorio siguen pendientes del usuario. Para publicar, cargue los archivos del paquete en la rama mejoras-sistema, no el ZIP como archivo único; espere los checks, cree el PR base main ← compare mejoras-sistema, fusione solo tras validación, espere Pages y compruebe la cabecera R34. Conserve la R33 como referencia de retorno.
