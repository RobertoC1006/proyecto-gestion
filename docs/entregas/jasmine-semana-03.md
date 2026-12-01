# Entrega Semana 3 · Jasmine

## Rama y alcance

- Rama: `reportes-operativos`
- Base: `origin/main`
- Commits de privacidad/auditoría:
  - `3ae0363` — Integré main preservando privacidad y auditoría.
  - `4ae4b6b` — Implementé controles de privacidad y auditoría.
- Commit P15: `41652a7` — Implementé P15 reportes operativos.
- Alcance implementado: P15 Reportes operativos y comparación.
- No se integraron módulos de Semana 4 ni `validacion-constancias`.
- Privacidad/auditoría y Constancias conservan sus ramas independientes.

## P15 implementado

- Se añadió `GET /api/v1/reports` para conteos operativos reales de Tickets.
- Se añadió `GET /api/v1/reports/export` con los mismos filtros y alcance.
- Los filtros incluyen periodo diario/semanal/mensual, fechas, categoría, estado
  y alcance institucional o de equipo.
- Los indicadores calculan total, estados, tasa de resolución y cumplimiento
  de resolución solo cuando existen resoluciones con plazo registrado.
- Las categorías se derivan de los Tickets encontrados.
- Los valores ausentes se muestran como “no disponible”, no como cero.
- La exportación CSV no contiene datos personales ni pronósticos inventados.
- El frontend reutiliza componentes compartidos y muestra observado,
  categorías, filtros, carga, error y datos vacíos.

## Corrección de origen de datos (T4 · S1–S3)

Los conteos conservan su población y definiciones: incluyen los Tickets que
coinciden con fechas, categoría, estado e institución/equipo autorizado, también
los marcados `isDemo`. No se excluyen silenciosamente casos de demostración.
`synthetic` es un booleano: `true` cuando al menos uno de esos Tickets es de
demostración; `false` para selección vacía o solo real. No significa que todos
los casos sean sintéticos. Datos de otra institución o equipo fuera del alcance
no cambian la marca. El CSV repite la marca de la selección completa en cada
fila temporal (no una marca independiente por periodo). La interfaz muestra
“Incluye tickets de demostración: Sí/No” a partir del mismo campo.

Verificación aislada de esta corrección:

- RED API: regresiones reprodujeron `false` en población mixta y CSV demo;
  8 aprobadas, 3 fallidas incluyendo el contenedor de subpruebas, salida 1.
- RED navegador: ambos mensajes dinámicos ausentes, 2 fallidas, salida 1.
- GREEN: 11 pruebas de reportes aprobadas; cierre API con workflow, tickets,
  academic, auth/provider, role-permissions, users y reports: 74 aprobadas.
- Frontend compilado estáticamente en copia temporal privada; 2 recorridos
  Playwright con origen verdadero/falso aprobados y API no simulada bloqueada.
- Se conservaron los fixtures numéricos anteriores y se comprobó CSV exacto,
  campos vacíos, comillas y separadores CRLF. Filtros y rechazos se comprueban
  por HTTP; las aserciones de negocio no consultan almacenamiento interno.
- PostgreSQL descartable en red interna; sin acceso a Supabase, instalación
  habitual, migraciones compartidas ni cambios de dependencias.

Para reproducir API: construir desde esta rama con
`docker build --target test -t campusitsm-reports-t4:green-20261121 -f apps/api/Dockerfile .`;
crear una copia temporal de `scripts/verify-workflow.py`, cambiando solo `ROOT`
al worktree y la imagen a ese tag; ejecutar
`python <runner> --tests test/workflow.test.cjs test/tickets.test.cjs test/academic.test.cjs test/auth.test.cjs test/auth.provider.test.cjs test/role-permissions.test.cjs test/users.test.cjs test/reports.test.cjs test/reports.http.test.cjs`.
Estos resultados no acreditan integración en main ni sesión real Supabase.

## Pronóstico

No existe un servicio analítico de pronóstico publicado en `main`:
`services/predictions/app.py` responde `not_implemented`.
P15 no crea ni calcula un modelo alternativo. La interfaz y exportación indican
explícitamente que el pronóstico no está disponible.

## Seguimiento posterior — P15 en `auditoria-constancias`

En esta rama de integración, P15 consulta `GET /api/v1/demand?source=operational`
para mostrar el pronóstico institucional existente, en vez de calcular uno
propio. La consulta solo se habilita con `reports:read:institution`; el
histórico y la exportación CSV conservan sus filtros y alcance actuales. El
panel distingue la unidad y fuente del pronóstico y aclara que los filtros del
histórico no se aplican a ese agregado institucional.

Validación de esta modificación local:

- 3/3 pruebas de interfaz P15 aprobadas con API y sesión simuladas: origen
  operativo y gráfico visible para lector institucional; no se solicita demanda
  institucional para lector limitado al equipo.
- 2/2 regresiones existentes de Demanda/Modelos aprobadas con datos sintéticos
  simulados a 1440 × 950 y 390 × 950; no hubo desbordamiento horizontal. Esto no
  sustituye la revisión de las nueve pantallas del plan.
- `npm run build` aprobado, incluido `tsc --noEmit`.
- No se probaron servicios reales, cuentas, bases de datos ni el contrato HTTP
  contra una API en ejecución en esta validación.
- Es un cambio local de `auditoria-constancias`; no equivale a integración en
  `main` ni a aceptación real de Semana 3/4. Continúan pendientes la revisión
  visual en los tamaños del plan, la comprobación conjunta con datos reales y
  las validaciones de privacidad/consentimiento y CU02 que dependen de acceso
  autorizado.
- El build conserva la advertencia de chunk principal de 516.57 kB, superior
  al umbral de 500 kB; no impidió compilar.

## P21, P22 y P23

- P21 — Completado y publicado en `main`: matriz real por institución/rol,
  permisos efectivos, motivos, versiones, protección de última administración
  y endpoints autorizados. Migración `20261111000100_role_permissions` ya aplicada
  y registrada por el equipo.
- P22 — Implementado y probado aisladamente en `privacidad-auditoria`: versión
  mostrada/esperada, aceptación explícita, idempotencia e institución. La ruta
  privada permite el consentimiento a usuarios autenticados; la consulta
  administrativa usa `audit:read:institution`. La migración
  `20261112000100_consent` no está acreditada como aplicada en Supabase.
- P23 — Implementado y probado aisladamente en `privacidad-auditoria`: consulta
  institucional paginada, filtros, detalle sancionado, integración con
  `TicketChange`, solo lectura y exportación CSV autorizada. Sigue pendiente
  integración a `main`.

## Pruebas

- 4 pruebas unitarias P15 aprobadas.
- 4 subpruebas HTTP P15 aprobadas sobre PostgreSQL 17 aislado.
- Se verificaron conteos reales, alcance institucional/de equipo, permisos,
  exportación, filtros inválidos y ausencia de pronóstico.
- API compilada correctamente.
- Frontend compilado correctamente.
- Prisma validado.
- OpenAPI y tipos web regenerados.
- `git diff --check` aprobado.

## Base de datos y migraciones

- No se creó migración de P15 porque reutiliza las tablas reales de Tickets.
- Las pruebas usaron PostgreSQL local aislado.
- No se aplicaron migraciones ni datos a Supabase o la base compartida.

## Dependencias reales

- Roberto debe publicar el contrato y servicio real de pronóstico observado/
  pronosticado si P15 debe añadir comparación predictiva.
- Johan debe conservar los campos reales de Ticket usados por la consulta.
- El QR, constancias y notificaciones no forman parte de P15.

## Validación visual

La interfaz P15 fue renderizada desde Vite en el entorno local con datos
interceptados únicamente para presentación. El navegador disponible mostró
renderizado responsive, filtros, KPIs, gráfico observado, categorías y aviso de
pronóstico. No se acreditó una sesión real ni una comparación automatizada
exacta contra la lámina del mockup por limitaciones de viewport/sesión.

## Estado de cierre

- Completado y verificado en P15: backend de conteos reales, alcance, filtros,
  CSV, estados de datos ausentes, pruebas unitarias/HTTP y builds.
- Completado y publicado en P21: permisos y matriz vigente en `main`.
- Implementado y probado aisladamente en P22/P23: consentimiento y auditoría
  de la rama `privacidad-auditoria`.
- Pendiente de integración: P22/P23 en `main` y aplicación coordinada de la
  migración de consentimiento.
- Bloqueado por dependencia: pronóstico observado/pronosticado de Roberto.
- Pendiente de validación real: sesión Supabase, escritorio/móvil con datos
  reales y comparación visual exhaustiva contra el mockup.
