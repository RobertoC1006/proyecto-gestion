# Entrega de Jasmine — Semana 4: validación y cierre progresivo

## Estado

**Parcial; no equivale al cierre integral del plan.** Se completó la revisión
visual local de las nueve pantallas asignadas con fixtures y se corrigieron dos
detalles de interfaz. Persisten validaciones reales que requieren cuentas,
datos y coordinación autorizados.

Rama: `auditoria-constancias`. No se creó commit ni se hizo push. Se preservó
el cambio previo staged de login.

## Evidencia ejecutada

- Capturas locales de P09, P10, P11, P12, P15, P20, P21, P22 y P23 en
  1440 × 900 y 390 × 844. Directorio:
  `.local/visual-review-week4-20261201`.
- 11 casos de Playwright focalizados finalmente aprobados. Las API, sesiones,
  usuarios y datos de esas pruebas son mocks/fixtures; no son aceptación
  funcional con cuentas reales.
- `npm run build` de `apps/web`: aprobado. Vite conserva la advertencia de que
  el chunk principal excede 500 kB.
- La evidencia histórica de CU02 sigue en
  [yasmin-constancias.md](./yasmin-constancias.md): cuatro pruebas de frontend
  con mocks y 12 pruebas HTTP sobre API/PostgreSQL aislada. No se repitieron.

Las imágenes generadas son locales y no están versionadas. Incluyen fixtures
de prueba, no personas ni registros de la instalación persistente.

## Correcciones de esta revisión

- **P09/P10:** la respuesta fixture actualiza la lista después de emitir; la
  captura muestra la constancia emitida y ya no ofrece emitirla de nuevo.
- **P15:** la etiqueta de inicio del pronóstico se ubica dentro del gráfico y
  permanece visible en el viewport móvil.
- **P23:** la tabla de resultados se expone como región desplazable con nombre
  accesible y foco de teclado, para consultar las columnas en pantallas
  estrechas sin desbordar la página.

## Cumplimiento por criterio de Semana 4

| Criterio del plan | Estado de esta revisión |
| --- | --- |
| Sesiones, roles y cambios de acceso | Revisados con fixtures; falta recorrido autenticado real. |
| Constancias no elegibles, concurrencia, integridad y privacidad pública | Respaldado por las 12 pruebas HTTP aisladas y cuatro casos UI mock documentados; falta CU02 manual con PDF propio. |
| Auditoría de registro, asignación, resolución, emisión y configuración | Vista/filtros/detalle y permiso comprobados con fixtures; no se verificó la secuencia completa con eventos reales entre módulos. |
| P15 frente a P13/P16 | Contrato y procedencia institucional presentados en fixtures; falta validación HTTP de extremo a extremo con servicio/datos autorizados. No se recalculó el modelo. |
| Nueve pantallas, escritorio/móvil y estados | Capturas revisadas a los viewports del plan; pruebas de interacción seleccionadas aprobadas con mocks. No cubre aceptación real ni todos los estados de cada pantalla. |
| Manuales y evidencia | Esta entrega deja pasos de demostración y ruta de capturas locales; falta transferir las capturas a un canal compartido aprobado. |
| Preparación para integración | Cambios locales listos para revisión; no se hizo commit, push ni PR. |

## Pasos concretos para aceptación manual CU02

1. El equipo debe proporcionar una cuenta/sesión de titular autorizada y un
   ticket de prueba de su institución, `resuelto`, con falla confirmada y
   `resolvedAt` definido, sin constancia previa. No crear esos datos sin
   autorización.
2. Entrar como titular, abrir **Mis constancias**, confirmar elegibilidad y
   solicitar la emisión. Verificar que repetir la acción no genere otra
   emisión.
3. Descargar y conservar el PDF original. Confirmar que el archivo se abre.
4. Consultar el código/QR en la ruta pública y comprobar que la información
   visible está minimizada.
5. Cargar el PDF original y comprobar resultado válido; cargar una copia con
   bytes modificados y comprobar que se rechaza como alterada.
6. Si se prueba el QR con otro dispositivo, coordinar antes un `APP_ORIGIN`
   accesible desde esa red.

No se hizo esta aceptación: la documentación previa informa cero tickets y
constancias en la base persistente. No se alteraron datos ni se usaron
credenciales reales durante este corte.

## Bloqueos y estado final

- **Externo:** cuenta del titular y ticket elegible de prueba autorizados para
  CU02; sesión real con permisos para P20–P23; disponibilidad del servicio
  institucional de P13/P16 y coordinación de la integración con el equipo.
- **No ejecutado:** pruebas con sesiones reales, eventos reales entre módulos,
  consulta pública desde teléfono y comparación de la interfaz con datos
  productivos. No se simulan como completadas.
- **Seguridad de datos:** no se ejecutaron migraciones ni operaciones sobre
  Supabase, Docker o bases persistentes.

La Semana 4 queda **parcialmente validada**, no cerrada. La conclusión de las
cuatro semanas depende de los pasos externos indicados y de la revisión del
equipo.
