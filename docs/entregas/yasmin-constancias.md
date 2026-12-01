# Yasmin · Constancias verificables P09-P12

## Implementación actual

- Elegibilidad basada únicamente en un ticket propio de la institución con estado
  `resuelto` y `failureConfirmed=true`.
- Emisión persistente con una sola constancia por ticket y reutilización ante
  solicitudes repetidas.
- PDF real generado con `pdf-lib`, código `CITS-*`, QR público y huella SHA-256
  del archivo final.
- Almacenamiento local bajo `FILES_DIR`, con el volumen `files_data` previsto por
  Compose.
- Descarga privada protegida por sesión y permiso
  `certificates:request:self`.
- Consulta pública mínima sin correo, adjuntos, descripción ni historial.
- Comprobación pública del PDF presentado contra la huella registrada.
- Estados diferenciados para constancia encontrada, código inexistente, PDF
  alterado y archivo no verificable.

## Corrección de integridad y ruta pública — T2

- `/verificar/:codigo` se monta en una `Route` pública real: una URL de QR
  consulta su código sin exigir sesión y el formulario actualiza ese parámetro.
- La huella SHA-256, identidad, código y fechas de una emisión ya registrada
  no se sustituyen para recuperar un PDF. Los cambios posteriores de nombre de
  titular/institución no convierten un documento nuevo en el original.
- Si el archivo falta, no se puede leer o no coincide con la huella emitida,
  emisión repetida, detalle y descarga responden **503**:
  `CERTIFICATE_FILE_UNAVAILABLE`, con el mensaje exacto:
  «El PDF original no está disponible. La emisión y su huella se conservan para verificar el archivo original.»
- La lista privada conserva los metadatos originales. La consulta pública del
  código sigue disponible y el PDF original presentado sigue verificando como
  `valida`; otro contenido sigue siendo `alterado`. La consulta de código sola
  no acredita integridad de bytes. El nombre público continúa enmascarado.
- No se regenera automáticamente: no se almacenan todos los campos originales
  renderizados (nombre completo del titular/institución, origen del QR y
  metadatos del generador) para garantizar los mismos bytes. La recuperación
  requiere restaurar una copia exacta del PDF original; no se ofrece una
  reemisión que reemplace su huella ni se modifica el esquema.
- En nuevas emisiones, los bytes se escriben antes de confirmar la transacción
  que bloquea el ticket, permitiendo que solicitudes simultáneas reutilicen la
  misma emisión. La descarga entrega los mismos bytes que acaba de verificar,
  conservando `Cache-Control: private, no-store` y los controles de sesión,
  permiso, institución y titular. Los errores de archivo no se ocultan.

## Evidencia de la corrección T2

- RED en el código previo: tres recorridos públicos de navegador fallaron
  porque no se consultaba el código de la URL. Los casos HTTP de archivo
  ausente/corrupto demostraron que la huella registrada era sustituida.
- GREEN: cuatro recorridos de navegador con API simulada y bloqueo de toda API
  no simulada; 16 comprobaciones focalizadas de constancias y 79 comprobaciones
  en la suite conjunta de constancias, tickets, flujo, calendario, identidad,
  permisos y usuarios, sin fallos ni omisiones.
- Compilaciones de API/web aprobadas. PostgreSQL, almacenamiento y frontend de
  prueba fueron descartables y aislados, sin consultar `.env`, Supabase o la
  instalación habitual. Los cambios de nombres y fallos de archivo se inyectan
  únicamente en las fixtures de prueba; se comprueban resultados y metadatos
  por HTTP, no leyendo filas de constancias como aserción.
- Límite histórico de la primera entrega: no se podían comprobar por HTTP los
  conteos de `CertificateVerification`, porque no existe una consulta pública de
  ese historial. La verificación independiente posterior (mwqymi8b-b-pegf),
  reportada por el coordinador, cerró esa carencia con espías de escrituras y
  metadatos a través de métodos públicos de `CertificatesService`: 16 pruebas
  API y tres sondeos de servicio sin bloqueos. No se añadió un endpoint de
  auditoría ni se consultó almacenamiento privado real.
- Los tres sondeos están conservados en
  `apps/api/test/certificates.integrity.test.cjs`, con base simulada y archivos
  temporales propios: fallo inicial ENOTDIR sin publicación ni auditoría y con
  centinela intacto; reintento con bytes/huella presentes antes del commit;
  archivos ausentes, vacíos o directorios con 503 sin cambiar emisión, huella,
  auditoría o contenido; identificadores inválidos con 400 y otro titular o
  institución con 404 sin mutaciones. Tras restaurar el original se conserva la
  emisión y su PDF verifica como válido, con una única escritura de auditoría.
- En la reanudación de persistencia, `node --check` del test de integridad pasó.
  Su ejecución montada de solo lectura en la imagen existente
  `campusitsm-cert-t2:cert-t2-o4e4ihmg-green` no llegó a iniciar las pruebas:
  Docker no pudo conectar con `dockerDesktopLinuxEngine` (pipe inexistente).
  Esta limitación ambiental no es un fallo funcional ni una nueva prueba GREEN;
  queda pendiente repetir ese comando cuando el motor esté disponible. No se
  reconstruyó la imagen ni se repitieron las suites completas o de navegador.
- La primera ejecución del navegador falló por resolución de dependencias del
  runner temporal; se corrigió la ubicación de su configuración. Tras corregir
  la ruta pública, dos selectores de prueba requerían incluir el texto de ayuda
  en el nombre accesible; se ajustaron al prefijo observado, sin cambiar la UI.
  Estos fallos de preparación/selectores no se presentan como RED funcional.

## Contrato y migración

- Las rutas públicas y privadas se exportaron a OpenAPI y sus tipos se
  regeneraron en el cliente web.
- Se añadió la migración aditiva
  `20261120000100_certificates/migration.sql`.
- Crea `Certificate` y `CertificateVerification`; conserva Tickets, identidad,
  usuarios y permisos.
- La migración no fue aplicada a Supabase ni a la base compartida.

## Dependencias reales

- La emisión consume la resolución y la falla confirmada existentes en Tickets.
- `APP_ORIGIN` debe apuntar a una URL accesible por teléfono para que el QR
  pueda consultarse desde otro dispositivo.
- La coordinación de notificaciones/aviso no está disponible en este módulo;
  no se creó un servicio paralelo.

## Validación aislada completada

- Migración `20261120000100_certificates/migration.sql` aplicada en PostgreSQL
  17 local dedicado, sin uso de `.env`, Supabase ni la base compartida.
- Las 11 migraciones quedaron registradas en la base de prueba; la migración
  final creó las tablas `Certificate` y `CertificateVerification`, índices,
  claves únicas y relaciones con Institution, Ticket y AppUser.
- Pruebas HTTP reales aprobaron emisión repetida, descarga privada, restricción
  a otro usuario, consulta pública mínima, PDF válido, PDF alterado, ticket ajeno
  y código inexistente.
- Pruebas unitarias aprobadas para reutilización, SHA-256, PDF alterado y
  privacidad pública.
- API y web compilan correctamente.


## Continuación recibida el 25 de noviembre

# Yasmin · Constancias verificables P09-P12

## Implementación actual

- Elegibilidad basada únicamente en un ticket propio de la institución con estado
  `resuelto` y `failureConfirmed=true`.
- Emisión persistente con una sola constancia por ticket y reutilización ante
  solicitudes repetidas.
- PDF real generado con `pdf-lib`, código `CITS-*`, QR público y huella SHA-256
  del archivo final.
- Almacenamiento local bajo `FILES_DIR`, con el volumen `files_data` previsto por
  Compose.
- Descarga privada protegida por sesión y permiso
  `certificates:request:self`.
- Consulta pública mínima sin correo, adjuntos, descripción ni historial.
- Comprobación pública del PDF presentado contra la huella registrada.
- Auditoría institucional append-only para emisión, descarga, consulta pública
  de un código existente y resultado de verificación del PDF. El administrador
  puede filtrar por fechas, código, actor y acción.
- Estados diferenciados para constancia encontrada, código inexistente, PDF
  alterado y archivo no verificable.
- La lectura y descarga verifican la huella registrada. Un archivo ausente,
  corrupto o alterado produce un error explícito; no se regenera ni cambia el
  SHA-256 registrado.
- El verificador público recibe un solo archivo multipart de hasta 5 MiB. No se
  incluye el PDF, correo ni identificador de titular en el registro público.

## Contrato y migración

- Las rutas públicas y privadas se exportaron a OpenAPI y sus tipos se
  regeneraron en el cliente web.
- Se añadió la migración aditiva
  `20261120000100_certificates/migration.sql`.
- Crea `Certificate` y `CertificateVerification`; conserva Tickets, identidad,
  usuarios y permisos.
- La API solo recibe permisos de lectura/inserción para las tablas de constancia
  y eventos; la consulta de auditoría siempre filtra por la institución del actor.
- La migración no fue aplicada a Supabase ni a la base compartida.

## Dependencias reales

- La emisión consume la resolución y la falla confirmada existentes en Tickets.
- `APP_ORIGIN` debe apuntar a una URL accesible por teléfono para que el QR
  pueda consultarse desde otro dispositivo.
- La coordinación de notificaciones/aviso no está disponible en este módulo;
  no se creó un servicio paralelo.

## Validación de esta continuación

- La migración se aplicó únicamente en PostgreSQL 17 descartable en Docker,
  mediante `scripts/verify-workflow.py --tests test/certificates.http.test.cjs`;
  el contenedor usó tmpfs, no leyó `.env` y se retiró al terminar.
- Pruebas HTTP: emisión idempotente, descarga privada, aislamiento entre
  titulares, consulta pública mínima, verificación válida/alterada, permisos
  de auditoría, filtros y código inexistente: **7 aprobadas, 0 fallidas**.
- Pruebas unitarias: reutilización, SHA-256, detección de alteración/archivo
  ausente, privacidad, filtro por institución y denegación sin permiso:
  **6 aprobadas, 0 fallidas**.
- API compila; esquema Prisma valida y genera cliente; OpenAPI y tipos web se
  regeneran; frontend compila para producción.
- Pruebas de navegador con Vite local y respuestas API simuladas:
  `apps/web/test/certificates.spec.cjs`, **2 aprobadas, 0 fallidas**; verifican
  filtros/permisos y que un usuario sin permiso no consulta ni ve la auditoría.
- `git diff --check`: correcto; solo reportó avisos de conversión LF/CRLF en
  OpenAPI y tipos generados.
- `npm audit` reportó 3 vulnerabilidades altas en la cadena de dependencias de
  Prisma; no se actualizaron versiones fuera del alcance.

## Evidencia de aceptación CU02 — 1 de diciembre de 2026

Este corte documenta resultados ya obtenidos en la rama `auditoria-constancias`.
No se repitieron pruebas, no se crearon registros y no se modificaron servicios
ni bases de datos durante su documentación.

### Frontend — pruebas con mocks

- `apps/web/test/certificates.spec.cjs`: **4 aprobadas, 0 fallidas**.
- Comando registrado, desde `apps/web`:
  `npm run test:e2e -- --grep 'QR directo|Formulario cambia|Comprobar bytes|ruta privada'`.
- Se verificaron la consulta pública desde el código QR, el paso de código
  inexistente a válido, la respuesta de interfaz para PDF original/alterado y
  el cierre de la ruta privada a visitantes anónimos.
- Las respuestas de API y los bytes se simularon en Playwright; esto no acredita
  una emisión, descarga ni sesión real.

### API — pruebas HTTP aisladas

- `apps/api/test/certificates.http.test.cjs`: **12 aprobadas, 0 fallidas**
  (suite raíz y 11 subpruebas).
- La API NestJS y PostgreSQL 17 temporal comprobaron emisión idempotente,
  descarga privada con PDF y SHA-256, aislamiento de titular/institución,
  permisos y acceso anónimo, consulta pública mínima, verificación del PDF
  original y detección de alteración, archivos ausentes/corruptos, emisiones
  simultáneas y rechazo de tickets no elegibles o códigos inexistentes.
- El proveedor de autenticación fue sustituido por un fixture. La base de
  prueba fue temporal, en `tmpfs`, con red interna; el runner no leyó `.env`.
  Contenedor y red se retiraron al finalizar. No se usó la PostgreSQL local
  persistente ni Supabase.
- Nota de alcance: para preparar el esquema de esa prueba, el runner aplicó
  migraciones al PostgreSQL temporal. No se aplicaron a ninguna base persistente.
  La reproducción de este runner requiere autorización explícita mientras siga
  vigente la instrucción de no ejecutar migraciones, incluso temporales.

### Aceptación manual real — pendiente

- La última consulta de solo lectura a la PostgreSQL local persistente encontró
  **0 tickets, 0 tickets elegibles y 0 constancias**; por tanto, no hay un ticket
  existente que permita completar CU02 sin crear datos.
- No se comprobó una sesión real del titular ni un recorrido real de emisión,
  descarga, consulta pública y verificación del archivo. Los resultados
  automatizados anteriores no se presentan como aceptación manual.
- Para completar ese recorrido se necesita un entorno de prueba autorizado con
  un titular autenticable y un ticket de su institución que tenga `status=resuelto`,
  `failureConfirmed=true` y `resolvedAt` no nulo, sin constancia previa. La
  solicitud debe hacerse con la sesión/permisos del titular; después se conserva
  el PDF original para verificarlo y se compara con una copia alterada.
- No se crearon usuarios, tickets ni constancias porque no fueron autorizados.
  Hace falta que el equipo proporcione ese entorno/datos o autorice expresamente
  su preparación aislada. Para probar el QR desde un teléfono, `APP_ORIGIN` debe
  ser accesible desde ese dispositivo.

### Estado de Git al documentar

- Rama `auditoria-constancias`, 42 commits adelantada respecto de
  `origin/auditoria-constancias`; sin commit ni push nuevos.
- Se conserva staged `apps/web/src/app/login/page.tsx`; permanece sin stage la
  regresión de `apps/web/test/auth.spec.cjs`. Este corte añade únicamente esta
  actualización documental y no altera esos cambios.

## Continuación de validación visual — Semana 4, 1 de diciembre de 2026

La suite de navegador con fixtures se ejecutó sobre P09–P12 y P15; P20/P21 se
cubrieron con sus pruebas enfocadas, y P22/P23 con la prueba de privacidad.
Los 11 casos UI focalizados terminaron aprobados. Se generaron capturas a
1440 × 900 y 390 × 844 para las nueve pantallas que enumera
`planes/PLAN_JASMINE.md`; están localmente en
`.local/visual-review-week4-20261201`. No contienen una sesión ni datos reales
del sistema y no son aceptación manual.

Se ajustó el fixture de P09/P10 para que el ticket pase a emitido al completar
el POST, evitando mostrar a la vez el mismo ticket como elegible y emitido. Se
corrigió el recorte de la etiqueta “Pronóstico” en el gráfico responsive P15.
En P23, la tabla móvil ahora es una región con etiqueta accesible y foco de
teclado para permitir recorrer sus columnas; la página continúa sin
desbordamiento horizontal.

`npm run build` pasó después de las correcciones; permanece la advertencia de
tamaño del chunk principal superior a 500 kB. No se repitieron las 12 pruebas
HTTP aisladas ya documentadas ni las cuatro pruebas frontend históricas de
CU02. Las pruebas nuevas de interfaz siguen usando mocks/fixtures.

La aceptación manual CU02 sigue bloqueada: el corte previo registró cero
tickets y constancias en la base persistente y no hay autorización para crear
datos. Se requiere una cuenta autorizada del titular y un ticket elegible de
prueba, conservando el PDF emitido para verificar el original y una copia
alterada. No se accedió a bases de datos, Docker o Supabase en esta validación.
