# SIAF-Analítica Pro v4.9.9.3 — Revisión 32 (Fase 26B.3)

**Candidata: alertas inteligentes y priorización presupuestal + porcentajes con dos decimales.**
Base: R31 publicada (PR #21, validación #66 y GitHub Pages #23 correctos según capturas).
Pruebas locales antes de autorizar publicación. No subir reportes reales, respaldos, configuraciones personales ni el ZIP de pruebas a GitHub.

## 1. Preparación

1. Desde la versión publicada R31, exportar respaldo cifrado y guardar los JSON de favoritos por separado si se desean conservar. No compartir credenciales ni respaldos.
2. Descargar el HTML R32 y abrirlo en Chrome/Edge como archivo local. La sesión local puede estar vacía y es independiente de GitHub Pages. Mantener conexión para dependencias externas existentes (lectura CSV/XLSX genérico y estilos).
3. Descomprimir el ZIP de pruebas ficticias en otra carpeta. No reemplazar todavía el index de GitHub.
4. Verificar encabezado: v4.9.9.3 · Revisión 32 (Fase 26B.3) · Alertas inteligentes y priorización.

## 2. Precisión porcentual

Cargar un ReporteGasto de uso autorizado o el ficticio; confirmar pliego, UE, año y mes. Desde Reporte dinámico:
- Certificado/PIM, compromiso anual/PIM y devengado/PIM con dos decimales, en detalle y totales. 75% se muestra 75.00%, 0% informado 0.00%; PIM cero o no acreditado permanece N/D.
- KPIs, corte, avance, brecha (pp), semáforo e informes gerenciales siguen los mismos criterios, solo cambia la presentación. Se conserva cálculo de ratios sobre importes agregados, sin promediar porcentajes ni redondearlos antes de clasificar.
- Cerca de un umbral puede verse el mismo valor redondeado, pero el color responde al valor completo. Ejemplo: 64.9999% se ve 65.00% y sigue ámbar; 99.999% parece 100.00% aunque subsista saldo.
- Exportar 13 columnas, abrir Excel y revisar porcentajes numéricos con formato 0.00%, no cadenas. Libro Gerencial y constructor conservan importes y coberturas.
- Ejemplo de contraste de presentación (no archivo de datos incluido): devengado 30,601,313.85 / PIM 35,021,177.00 se ve 87.38% en lugar de 87.4%. No usar ese porcentaje si se carga otro corte.

## 3. Prueba controlada: bandeja de prioridades

Cargar **Gasto_FICTICIO_R32_ALERTAS.csv**, ámbito 999 / UE 001, 2026, diciembre, 4 filas. En modo edición pulsar **Alertas** del menú superior (Analítica y cierre → Alertas de ejecución presupuestal). Restablecer criterios por defecto si existiera configuración anterior para ese ámbito:
- S/ 5,000 mínimo; brecha 10 pp / alta 20 pp; saldo mínimo 20% / alto 50%; cierre desde mes 10; referencia lineal (diciembre 100.00%).
- Reporte completo: PIM S/ 220,000.00 y devengado S/ 61,000.00 (27.73%). Bandeja: **15 alertas**, **2 grupos**, **3/4 registros únicos señalados**, **1 calidad / 3 gestión / 1 en ambas**.
- PIM de filas señaladas S/ 210,000.00 (3/3), saldo positivo por devengar S/ 159,000.00 (3/3). Contexto de filas señaladas; no sumar importes de reglas distintas.
- Grupo 0001 / rubro 00 primero (Crítica), "Compromiso anual supera Certificado", importe principal S/ 10,000.00; 1 regla de calidad, 7 de gestión, 2 filas únicas; PIM S/ 160,000.00, saldo positivo S/ 129,000.00. Segundo grupo 0002 / rubro 09; la meta 0003 no está priorizada.
- Categoría Calidad y consistencia: un grupo, una fila; Gestión de ejecución: dos grupos, tres filas. Filtro de prioridad máxima opera sobre la tabla dentro de la categoría (indicadores corresponden a categoría completa).
- Abrir "Reglas detectadas y cobertura". Revisar frecuencia y filas por regla; no sumar filas entre reglas. "Ver alertas" de un grupo filtra el detalle inferior por meta y rubro; muestra todas sus reglas, no solo la categoría visible. Expandir evidencia.
- Ajustar monto mínimo a S/ 100,000.00: alertas operativas por debajo del monto desaparecen, control de compromiso anual sobre certificado permanece. Restablecer criterios. Configuración previa por ámbito/mes, sin claves nuevas.

## 4. Excel y cobertura

Aun con filtros, pulsar **Excel de prioridades (completo)**. Debe exportar ámbito real completo sin filtros ni notas simuladas, siete hojas:
- Resumen: universo, registros únicos, categorías superpuestas, PIM/saldo de filas señaladas y cobertura.
- Prioridades: una fila por grupo, ranking completo, regla principal, importe, cobertura, coordinación y acción.
- Reglas_detectadas: frecuencia, grupos, filas únicas por regla, cobertura parcial; no universo de evaluaciones.
- Cobertura: filas señaladas, PIM válido, par PIM/devengado válido, estado y alertas parciales.
- Alertas y Evidencia: todas las alertas y partidas de origen, que pueden repetirse entre reglas.
- Criterios: ámbito, archivo, referencia, configuración y explicación del ranking.

Montos numéricos, sin fórmulas ejecutables. Importe principal no es suma de alertas. Los saldos por devengar son positivos por fila, sin compensación por sobreejecución; no equivalen a deuda, disponibilidad ni reversión.

Cargar **Gasto_FICTICIO_R32_COBERTURA.csv**, confirmar reemplazo. Un Pagado falta: revisar alerta de cobertura incompleta, no tratarlo como cero. PIM/saldo contextual sigue completo porque solo usa PIM/devengado; cobertura de cada alerta se muestra por separado. Si PIM/devengado de las filas señaladas no está acreditado o es negativo, el contexto correspondiente queda N/D (Excel en blanco). No tener alerta no acredita ausencia de riesgos.

## 5. Regresión y aislamiento

- Filtro global por fuente, tabla dinámica, simulación y pausa: bandeja usa siempre reporte real completo (rawRows).
- Solo lectura: consulta disponible; exportación bloqueada. Retornar a edición si corresponde.
- Preparar ámbito vacío 2027: resultados anteriores se retiran. Cargar **Gasto_FICTICIO_2027.csv**, confirmar 2027, enero. No heredar filas/alertas 2026 ni sus criterios. Nuevas alertas se calculan sobre archivo cargado.
- Revisar constructor R31, plantillas, fórmulas, favoritos, ingresos, consolidación UE y respaldo.
- Nueva bandeja bloqueada para demostración o ámbito/periodo inválido según SIAF_RELEASE; alertas clásicas intactas.

## 6. Publicación (solo tras aprobar pruebas locales)

Ejecutar node tests/validar-publicacion.cjs. Deben aprobar 25 suites. DOM/IndexedDB simulados no sustituyen Chrome y Excel de escritorio.

Actualizar en rama mejoras-sistema exactamente estas rutas:
- index.html
- README.md
- CHANGELOG.md
- GUIA_PRUEBAS_R32.md (nuevo)
- tests/validar-publicacion.cjs
- tests/test_validacion_fase25e.cjs
- tests/test_excel_profesional.cjs
- tests/test_prioridades_fase26b3.cjs (nuevo)

Mantener archivos anteriores, no crear otra carpeta que oculte index.html, no subir ZIP pruebas locales. Commit: "Actualización Fase 26B.3 - Alertas inteligentes y precisión porcentual - Revisión 32". Esperar Actions verde del último commit, PR hacia main, revisar checks y conflictos; fusionar si aprobados. Esperar pages build and deployment en main verde, Ctrl+F5 y confirmar R32. Mantener rama mejoras-sistema. No publicar datos institucionales.

## Alcance y limitaciones

Priorización determinista explicable (reglas existentes; no IA generativa ni pronóstico legal). Una fila cuenta una vez dentro de su selección; categorías y reglas se superponen. Orden: gravedad máxima, importe de alerta principal de esa gravedad, meta/rubro/regla. Coordinaciones sugeridas, no asignación de responsabilidad ni hallazgos oficiales. No incorpora metas normativas, nuevas proyecciones, cuentas multiusuario ni acceso SIAF en tiempo real. Reporte real y reglas clásicas no cambian. Verificación visual final pendiente.
