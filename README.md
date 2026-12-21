# SIAF-Analítica Pro

Herramienta local de análisis y seguimiento del presupuesto público. La versión candidata contiene el código de la revisión 11 (v4.9.9.3), preparado para la fase 12 de publicación controlada.

## Uso
Abrir `index.html` en un navegador moderno con JavaScript. Cargar manualmente un reporte SIAF compatible, revisar la validación de carga y confirmar la entidad, el año y el periodo. El sistema trabaja con el reporte importado por el usuario; no es una conexión en tiempo real con el MEF ni sustituye los sistemas oficiales.

### Revisión técnica
Desde **Carga & Cortes → Estado técnico y compatibilidad** compruebe las APIs del navegador. Algunas funciones dependen de bibliotecas CDN (Excel, PDF, gráficos y estilos). La disponibilidad de una API no sustituye una prueba completa del navegador.

### Datos y privacidad
No subir reportes SIAF, bases, copias de seguridad, credenciales ni informes generados. Este repositorio debe contener solamente código y documentación técnica. El bloqueo local es preventivo; no autentica usuarios. Los respaldos cifrados no cifran automáticamente la información durante su uso. Verificar antes de trasladar información privada y limitar el acceso según las políticas de la entidad.

Los datos de navegador dependen del origen (dominio y protocolo). La versión publicada, una vista previa y una copia abierta desde el disco pueden tener historiales separados. Preparar copias de respaldo antes de cualquier migración y no borrar los datos del navegador sin verificarlas.

## Validación automática
Requiere Node.js 24; no necesita instalar paquetes npm.

```bash
node tests/validar-publicacion.cjs
```

Se comprueban la sintaxis, los controles HTML, el ámbito y periodo, la importación, los saldos, el motor y el almacenamiento simulado mediante casos sintéticos. Las pruebas no contienen el ReporteGasto institucional. No prueban los CDN, la apariencia visual, la exportación XLSX real ni un IndexedDB de navegador real.

El flujo opcional `.github/workflows/validacion.yml` ejecuta estas comprobaciones al actualizar `mejoras-sistema` o abrir/actualizar una solicitud de cambios. No contiene pasos de despliegue. GitHub Pages o Vercel podrían tener su propia automatización independiente.

## Publicación y recuperación
1. Comprobar qué repositorio está conectado al sitio y qué rama/fuente de publicación usa cada plataforma. No cambiar esa configuración para hacer pruebas.
2. Antes de editar, anotar el identificador del último commit de producción y conservar una copia de su `index.html`. Exportar asimismo un respaldo cifrado local de los datos, si corresponde.
3. En una rama de prueba que no sea la de producción, cargar los archivos revisados. Si `mejoras-sistema` es producción, usar otra rama y ajustar la validación si procede.
4. Abrir una solicitud de cambios hacia la rama de producción, sin fusionarla todavía. Revisar los archivos, resultados de las pruebas y el comportamiento en una vista previa o copia local.
5. Tras aprobación explícita, fusionar y verificar el despliegue. Si falla, recuperar la versión anterior mediante un nuevo commit de reversión del cambio o restaurar el despliegue previo con la plataforma; no sobrescribir historia con un push forzado. Verificar después el sistema y sus datos.
6. Conservar changelog y, tras aprobar la publicación, crear una etiqueta de versión que apunte al commit correcto: propuesta `v4.9.9.3-r11`.

Los cambios de esta fase preparan el candidato y la validación. No implican que el sistema haya sido desplegado o certificado.
