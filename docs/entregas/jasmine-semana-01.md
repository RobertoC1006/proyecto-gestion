# Entrega de Jasmine — Semana 1

## Estado de esta entrega

Esta documentación describe únicamente el alcance de la Semana 1 de
CampusITSM. No incluye exportaciones, anonimización avanzada, reportes
analíticos ni otras funcionalidades de semanas posteriores.

La rama de trabajo es `privacidad-auditoria`. El remoto conserva
`origin/privacidad-auditoria` en `27cfb90` (`Implementé consentimiento y
auditoría institucional`). El checkout local está un commit por delante, en
`826abbb` (`Mejoré el diagnóstico de errores al iniciar la API`), y además
contiene una corrección local de accesibilidad en la pantalla de permisos
descrita más abajo. No se realizó commit ni push de esos cambios locales.

## Objetivo y alcance

La Semana 1 entrega la base de gobierno de acceso y privacidad:

- P20: administración institucional de usuarios, perfiles, roles, estado y
  equipo, reutilizando la identidad y autorización existentes.
- Consentimiento explícito, versionado e idempotente, con fecha UTC generada
  por el servidor.
- Auditoría institucional de solo lectura, con fuentes unificadas,
  aislamiento por institución, filtros y paginación global.
- Vistas iniciales P22 (Consentimientos) y P23 (Auditoría), con estados de
  carga, error, vacío y acceso denegado.

## P20 — Usuarios, perfiles, roles, estado y equipo

P20 ya estaba integrado en `main` y se reutiliza sin duplicar el directorio.
Las rutas están protegidas por `CampusSessionGuard` y `users:manage`. Las
consultas se restringen a la institución de la sesión y no aceptan la
institución ni el actor desde el cliente.

`IdentityDirectory.changeAccess` centraliza los cambios sensibles y:

- valida rol, estado, equipo, versión esperada y motivo;
- verifica nuevamente al administrador dentro de una transacción;
- impide desactivar o quitar privilegios al último administrador activo;
- comprueba que el equipo pertenezca a la institución;
- registra `IdentityChange` de forma atómica;
- incrementa `accessVersion` para invalidar sesiones anteriores.

La corrección local en
`apps/web/src/features/permissions/RolePermissionsPage.tsx` evita mostrar
simultáneamente el mensaje de guardado y el estado de carga durante una
recarga de la matriz de permisos. No cambia las reglas de autorización.

## Consentimiento

Se añadieron los modelos `ConsentVersion` y `ConsentAcceptance` y la
migración aditiva:

`apps/api/prisma/migrations/20261112000100_consent/migration.sql`

La migración incluye claves foráneas, unicidad por usuario y versión, índices
por institución/usuario/fecha y protección de modificaciones de aceptaciones
desde el rol de API cuando está disponible.

Endpoints implementados:

| Método | Ruta | Acceso |
| --- | --- | --- |
| GET | `/api/v1/consent/current` | Sesión válida |
| GET | `/api/v1/consent/me` | Sesión válida |
| POST | `/api/v1/consent/accept` | Sesión válida |

La aceptación requiere acción explícita. El servidor obtiene de la sesión el
usuario y la institución, selecciona la versión vigente, genera la fecha en
UTC y trata los reintentos de la misma versión como idempotentes. No solicita
motivo para aceptar.

## Auditoría institucional

Endpoint implementado:

`GET /api/v1/audit`

Requiere `audit:read:institution`. El servidor combina, sin duplicar
historiales, estas fuentes:

- `AcademicChange`;
- `IdentityChange`;
- `RolePermissionChange`;
- `ConsentAcceptance`.

Los resultados se aíslan por `institutionId`, se ordenan y se filtran después
de unificar las fuentes para mantener una paginación global coherente.
Admite fecha inicial/final, actor, tipo e identificador de objeto, acción,
página y tamaño de página. Los detalles antes/después se sanitizan para no
exponer contraseñas, tokens, secretos, correos, adjuntos ni contenido privado
completo. La API no ofrece edición ni eliminación de registros.

P23 incluye filtros, tabla, detalle y paginación inicial. No incluye
exportaciones ni anonimización avanzada.

## Interfaz P22/P23

La pantalla de privacidad reutiliza `ui.tsx`, `Card`, `Field`, `Select`,
`Notice`, `PageHeading` y la navegación/autorización existentes. P22 muestra
la versión vigente y el estado de aceptación del usuario autenticado. P23
muestra filtros, tabla de auditoría, orden temporal, detalle antes/después,
paginación y estados de carga, error, vacío y acceso denegado.

La interfaz no implementa todavía la administración de versiones ni un
listado administrativo de todas las aceptaciones, porque no forman parte de
los endpoints aprobados para esta Semana 1.

El filtro de fechas de P23 conserva el valor local visible del control
`datetime-local` y lo convierte a UTC únicamente al consultar la API. Las
filas de auditoría también permiten abrir el detalle con teclado.

## Cobertura de los requisitos de Semana 1

| Requisito del plan | Estado verificable |
| --- | --- |
| P20 administra perfiles, estado y equipo | Cubierto por implementación heredada y pruebas de Usuarios |
| Aislamiento y rechazo de cuentas ajenas | Cubierto por pruebas API y E2E |
| Servicio central y protección del último administrador | Cubierto por `IdentityDirectory.changeAccess` y pruebas API/E2E |
| Consentimiento explícito con versión e instante | Cubierto por API, migración y `test:privacy` |
| Auditoría con actor, acción, objeto, cambios y eventos académicos | Cubierto por fuentes unificadas y pruebas de privacidad; integración académica validada en `test:academic` |
| Estados visuales y componentes vigentes | Cubierto por build y E2E local; P22/P23 real con Supabase aún no verificado |

## Validación de base de datos

Se utilizó una PostgreSQL descartable en Docker, conectada mediante una red
interna temporal. No se usaron Supabase ni la base compartida.

Resultado registrado:

- Las ocho migraciones se aplicaron correctamente, incluida
  `20261112000100_consent`.
- Se comprobaron tablas, relaciones, claves únicas, índices y restricciones
  de consentimiento.
- El contenedor y la red temporales se eliminaron al finalizar.

## Pruebas ejecutadas

Las suites de API se ejecutaron contra la PostgreSQL aislada:

| Comando | Resultado |
| --- | --- |
| `npm run test:academic` | 8 pasaron |
| `npm run test:users` | 11 pasaron |
| `npm run test:auth` | 30 pasaron |
| `npm run test:privacy` | 3 pasaron |

La prueba específica de privacidad ahora contiene cuatro aserciones: aceptación
idempotente, aislamiento/permisos/paginación y sanitización de claves sensibles
anidadas y motivos privados. Pasó completa en PostgreSQL aislado.

La primera ejecución de autenticación no fue válida porque se proporcionó al
contenedor un `AUTH_INSTITUTION_CODE` distinto del usado por sus fixtures. Se
repitió con `AUTH-TEST`, que es la configuración contractual de la suite, y
pasó completa. No se consideró el primer resultado como fallo del código.

Validaciones de frontend:

- `npm run build`: pasó TypeScript y Vite.
- `npm run test:e2e` pasó 41/41 contra el contenedor web reconstruido en
  `http://localhost:8080`, incluyendo P20, permisos, aislamiento visual y
  estados de acceso.

## Compilaciones

- API: `apps/api`, `npm run build`, aprobado.
- Frontend: `apps/web`, `npm run build`, aprobado después de la corrección
  local de permisos.

## Ramas y archivos principales

Ramas verificadas:

- `main`: `4855a10`, publicado.
- `administracion-usuarios`: `7ab1ed7`, publicado; no fue modificada.
- `privacidad-auditoria`: `origin` en `27cfb90`; checkout local en `826abbb`
  y con una corrección local aún no publicada.

Archivos principales de la Semana 1:

- `apps/api/prisma/schema.prisma`;
- `apps/api/prisma/migrations/20261112000100_consent/migration.sql`;
- `apps/api/src/consent/`;
- `apps/api/src/audit/`;
- `apps/api/src/app.module.ts`;
- `apps/api/test/privacy.test.cjs`;
- `apps/web/src/features/privacy/PrivacyPage.tsx`;
- `apps/web/src/features/privacy/privacy.css`;
- `apps/web/src/features/permissions/RolePermissionsPage.tsx`;
- `apps/web/src/features/auth/navigation.ts`;
- `apps/web/src/main.tsx`;
- `docs/api/openapi.json`;
- `apps/web/src/lib/api/schema.d.ts`.

## Reproducción

Desde el repositorio:

```powershell
Set-Location .\apps\api
npm run build
npm run test:privacy

Set-Location ..\web
npm run build
npm run test:e2e
```

Las pruebas de persistencia deben usar una PostgreSQL local descartable y una
`DATABASE_URL` aislada. No deben ejecutarse contra Supabase ni contra la base
compartida.

## Pull Requests y publicación

La consulta de GitHub no encontró un Pull Request abierto o cerrado hacia
`main` para `privacidad-auditoria` ni para `administracion-usuarios`.
Por esa razón no se incluye un enlace de PR y no se creó uno durante esta
sesión. Tampoco se hizo push, merge ni rebase.

## Continuación integrada con `main`

Se integró la base actual de `main`, conservando Tickets, identidad,
Usuarios/permisos y el consentimiento/auditoría previo. La implementación
cierra las siguientes mejoras:

- La aceptación exige la versión vigente que el usuario vio; si cambia, rechaza
  con `CONSENT_VERSION_CHANGED` y solicita volver a leerla.
- La pantalla exige una casilla explícita antes de aceptar.
- El aceptante sigue vinculado a sesión, institución y idempotencia.
- La auditoría incorpora `TicketChange` además de cambios académicos,
  identidad, permisos y consentimientos.
- El saneamiento conserva arrays primitivos seguros y elimina claves sensibles
  anidadas.
- La consulta filtra y pagina globalmente las cinco fuentes; exporta CSV con
  los mismos filtros autorizados, sin antes/después ni datos privados.
- La consulta administrativa de aceptaciones requiere `audit:read:institution`
  y devuelve versión, usuario visible y fecha, sin correo.

No se aplicó la migración a Supabase ni se modificaron datos compartidos.

## Pendientes de revisión y aprobación de Roberto

1. Revisar y aprobar los contratos y la implementación de consentimiento y
   auditoría.
2. Confirmar la aplicación coordinada de la migración en el entorno
   compartido; esta entrega solo la validó en PostgreSQL aislada.
3. Revisar la sanitización de detalles y el alcance de los datos visibles en
   la tabla de auditoría.
4. Revisar visualmente P22/P23 y decidir si se requiere un endpoint
   administrativo adicional para listar aceptaciones.
5. Revisar la corrección local de estados de carga en P20 y la accesibilidad
   del detalle de P23.
6. Confirmar en el entorno compartido la migración y el recorrido autenticado
   con cuentas reales; las pruebas actuales son aisladas o con fixtures.
7. Autorizar, si corresponde, el commit/push de los cambios locales y la
   creación posterior del Pull Request.

No se declara iniciada la Semana 2. Exportaciones, anonimización avanzada,
reportes adicionales y cualquier integración con la base compartida quedan
fuera de esta entrega.

## Corrección de preparación para integración — T3 (S1–S3)

Sobre `fix/jasmine-auditoria`, base `4ae4b6b`, se reprodujeron por HTTP cuatro
fallos: coincidencia antigua omitida (0 en lugar de 1), total parcial (8 en
lugar de 12), exportación con fecha rechazada (400) y CSV truncado (100 de
205 registros). No se modificó main ni se aplicaron migraciones compartidas.

La lectura usa `Prisma.sql` parametrizado y UNION ALL estático de las cinco
fuentes. Todos los filtros preceden al conteo y a LIMIT/OFFSET. El total y la
página comparten una transacción Repeatable Read, incluso en páginas vacías.
Orden: instante descendente, UUID descendente y fuente descendente como último
desempate interno. Cada solicitud tiene su propia instantánea; navegar páginas
con escrituras concurrentes no mantiene una instantánea entre solicitudes.

`GET /api/v1/audit/export` valida una sola vez los mismos parámetros y exporta
**todas** las coincidencias autorizadas, independientemente de page/pageSize.
Conserva columnas, nombre de archivo, no-store, escape CSV y saneamiento. Usa
lotes de 100 y cursor (instante, UUID, fuente), dentro de una única instantánea
Repeatable Read. Respeta contrapresión del consumidor y cancela la lectura al
cerrar la conexión. No hay límite de filas de negocio. La transacción tiene un
timeout operativo de 120 segundos: un error después de iniciar el CSV corta la
conexión, no devuelve una exportación parcial como respuesta completada.

Validación aislada reproducible:

1. `docker build --target test -t campusitsm-audit-t3:green-20261121a -f apps/api/Dockerfile .`
2. Copiar `scripts/verify-workflow.py` a un directorio temporal del sistema y
   sustituir únicamente ROOT por este worktree e imagen compartida por el tag
   anterior. Mantener red interna, DB tmpfs y limpieza originales.
3. `python <runner-temporal> --tests test/privacy.test.cjs`: 12/12 pasaron.
4. `python <runner-temporal> --tests test/workflow.test.cjs test/tickets.test.cjs test/academic.test.cjs test/auth.test.cjs test/auth.provider.test.cjs test/role-permissions.test.cjs test/users.test.cjs test/privacy.test.cjs`:
   75/75 pasaron, sin omitidos. La imagen también compila la API.
5. `node --check apps/api/test/privacy.test.cjs` y `git diff --check`.

Regresiones persistidas en privacy.test.cjs: coincidencias detrás del prefijo,
totales exactos y empates entre páginas, página posterior al final, fechas
from/to/ambas, CSV de 205 filas, escape y cabeceras, intercalación de las cinco
fuentes, aislamiento institucional/de actor, 401/403, validación 400 y ausencia
de mutación observable tras rechazos. Se conservan consentimiento y saneamiento.
La ampliación de fixtures tuvo un fallo de preparación (descripción menor al
mínimo de Ticket); se corrigió el fixture y la ejecución final pasó.

Pendiente para revisión independiente: presión de clientes muy lentos,
desconexiones y escrituras concurrentes durante una exportación grande; no se
presentan como pruebas de carga ejecutadas. El timeout y la retención de una
instantánea larga requieren atención operativa. Sin cambios de permisos,
helpers académicos, dependencias, esquema, frontend ni datos reales. No se
creó audit.test.cjs: las regresiones reutilizan el fixture HTTP de privacidad.
Los runners temporales no son artefactos duraderos; reconstruirlos al verificar.

### Evidencia independiente y regresiones de ciclo de vida

El verificador independiente informó 12 pruebas HTTP de privacidad y seis
probes de ciclo de vida/parámetros/cancelación aprobados, con correspondencia
de bytes de 83 archivos y sin bloqueo causado por el candidato. Esta evidencia
no equivale a una declaración de preparación integral para main.

Dos probes EXTRA con PostgreSQL real siguen **sin verificar**: colisión de UUID
idéntico entre fuentes al paginar por cursor y escrituras concurrentes durante
la instantánea. Su preparación agotó la corrección permitida: primero falló una
búsqueda de substring por codificación y después el fixture `reason: 'safe'`
incumplió el mínimo de cinco caracteres. Son fallos de preparación, no defectos
funcionales demostrados. No se reintentaron ni reconstruyeron esos probes.

`apps/api/test/audit.lifecycle.test.cjs` conserva tres regresiones pequeñas del
método público AuditController.export, con EventEmitter y servicio asíncrono
sustituido: drain devuelve true, close devuelve false, ambos retiran los dos
listeners; una excepción posterior a las cabeceras destruye la respuesta con
el mismo Error y nunca llama end. No añade framework ni modifica producción.
Estas regresiones no prueban concurrencia PostgreSQL ni sustituyen los dos
probes EXTRA pendientes.

Validación de persistencia: `node --check apps/api/test/audit.lifecycle.test.cjs`
terminó con código 0. Una única ejecución `node --test test/audit.lifecycle.test.cjs`
en `campusitsm-audit-t3:green-20261121a`, con red deshabilitada y el archivo
montado en solo lectura en `/app/test/audit.lifecycle.test.cjs`, pasó 3/3
(código 0, sin omitidos). No se reconstruyó la imagen ni se repitió la suite
completa o los probes EXTRA.

## Revisión visual integrada en `auditoria-constancias` — 1 de diciembre de 2026

Como parte de la validación de Semana 4 se volvieron a revisar P20–P23 en los
tamaños del plan, junto con P09–P12 y P15. La evidencia es exclusivamente de
Playwright con identidades y respuestas fixture, no de sesiones reales:

- P20: listado y modal de administración en escritorio y móvil; se mantuvieron
  las comprobaciones existentes de foco, teclado, errores y acceso.
- P21: matriz en escritorio y móvil; se comprobó su tabla desplazable y que la
  página no desborde el viewport.
- P22/P23: consentimiento explícito, rechazo de auditoría sin permiso, filtros,
  detalle y exportación con respuestas simuladas; la vista móvil no desborda.
- 11 pruebas UI focalizadas terminaron aprobadas. En el primer intento, una
  aserción añadida para la tabla P23 no llevó su encabezado al viewport vertical;
  se corrigió el propio test y pasó. No se demostró un fallo de la aplicación.
- El build web pasó; conserva la advertencia conocida del chunk principal mayor
  a 500 kB. Las capturas locales están en
  `.local/visual-review-week4-20261201`.

P23 ahora da nombre accesible y foco de teclado a la región desplazable de la
tabla. La prueba de permiso continúa usando fixture; falta comprobar
consentimiento y auditoría con una sesión autorizada en el entorno acordado.
No se ejecutaron migraciones, no se consultó ni modificó una base y no se tocó
Supabase.
