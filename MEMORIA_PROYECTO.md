# Memoria de CampusITSM

## Reanudación operativa — 1 de diciembre de 2026

Leer primero `docs/entregas/roberto-integracion-cierre-20261201.md`. Rama normal
`integracion-cierre-equipo-20261201` conserva los cambios locales y merges reales
de Johan 32bd4e7/Jasmine c4c8fde. V6 idéntico; no repetir evaluación externa.
Docker/Git/npm operativos. API/web, OpenAPI/tipos P22, 168 tests API aislados,
68 navegador con Nginx/fixtures y cinco Python aprobados. Diecinueve migraciones
reales exactas: adjuntos aplicada manualmente con migrador separado/TLS tras
preflight y respaldo restaurado en aislamiento. Sin borrar datos ni volúmenes.

Candidato instalado/saludable en localhost:8080, correspondencia comprobada.
Main todavía be57841: falta login personal y aceptación CU01/CU02/P15/P20–P23.
Bucket preexistente privado y límites/políticas comprobados desde panel autorizado;
secreto servidor de Storage ausente. Conector Supabase sigue sin autorización,
pero la conexión PostgreSQL documentada y panel de propietario sí funcionan.
Faltan bytes reales/otra cuenta/otra instalación. No presentar mocks como aceptación.
Política BORRADOR con responsable Roberto, correo/canal exacto rocsrrisi@gmaiil.com,
24 horas indicadas; falta cerrar operación del plazo y revisión/publicación.
No hay ConsentVersion ni aceptación remota. No purgar por esta anotación.

## Reanudación de integración — 1 de diciembre de 2026

Roberto autorizó terminar los pendientes e integrar en main, conservando v6.
Se reunieron las entregas remotas Johan 32bd4e7 y Jasmine c4c8fde y se preparó
P22 sin identificadores directos reutilizando Demanda. Build web, 17 pruebas UI
con mocks y 12 pruebas focalizadas aprobadas. El cierre no está completado:
Docker responde acceso denegado, npm no resuelve el registro para instalar sharp
y el conector de Supabase no tiene permiso para CampusITSM. No aplicar SQL ni
atribuir verificaciones remotas a esta sesión. Política propuesta sin publicar.
Consultar docs/entregas/roberto-integracion-cierre-20261201.md antes de retomar.


## Cierre de integración de Roberto — 27 de noviembre de 2026

Roberto encargó cerrar y subir su parte. Sus módulos ya estaban en main
`d80171f`; esta entrega termina la integración nueva de Johan `5833298`,
conservando su commit como ancestro y sus evidencias de clasificación/CU01.
Las ramas publicadas de Jasmine no presentaron cambios respecto del corte anterior.

Adaptador Groq v5: conserva señales de bloqueo para «no prende», «no envía» y
«no abre» y emite un solo alcance de impacto, evitando señales contradictorias.
Dos regresiones reprodujeron los defectos en v4 y pasan tras la corrección.
Se mantienen proyección de etiquetas cerradas, fallback sin servicio/por
ambigüedad, validación de respuesta, historial atómico y revisión de TI.
No se cambió el proveedor ni se envían descripciones completas.

Reportes ya no afirma que el pronóstico de Roberto no está publicado. Muestra
su histórico filtrado y ofrece enlaces a Demanda/Modelos solo con permiso
institucional. Esto no combina un pronóstico global con filtros de categoría,
estado o equipo: la comparación integrada en P15 sigue con Jasmine.

Validación actual: API/web compilan, 153 pruebas API con PostgreSQL temporal y
64 de navegador aprobadas. Única instalación campusitsm reconstruida y saludable
en localhost:8080. Lectura real: campusitsm_api, esquema campusitsm, TLS y 18
checksums aplicados coincidentes. Sin migraciones nuevas, reset, db push ni seed
compartido; sesiones, credenciales, volúmenes y outputs existentes conservados.

Johan documentó la prueba real de Groq y CU01 sobre v4 y dos reservas sintéticas
con resultados por caso. Esas métricas permanecen históricas: no corresponden a
v5. Esta instalación continúa sin GROQ_API_KEY; v5 se comprobó funcionalmente
con dobles/aislamiento y no se atribuye una nueva exactitud real al proveedor.
Ampliar/repetir evaluación independiente corresponde al cierre de calidad de IA.

La implementación e integración de Roberto quedan cerradas en esta entrega.
Siguen pendientes del equipo: P15 integrado, aceptación de privacidad/consentimiento
y el recorrido real completo de CU02 con PDF original/alterado. Adjuntos y
publicación pública siguen fuera de este cierre. Comprobar el SHA remoto al
retomar, sin confundir los registros históricos que siguen con el estado vigente.

## Cierre del bloque de Roberto — 25 de noviembre de 2026

Encargo vigente: terminar su parte completa, sin depender de nuevos desarrollos
de Johan/Jasmine. Código validado `d8d0a37`, sobre la integración del equipo.
CSV atómico en el calendario existente; demanda P13, alertas P14, evaluación P16
y notificaciones P24 conectadas a Nest/Prisma/Python. No se creó otro login,
catálogo académico ni motor de prioridad. Contratos analítico y de avisos en docs.

SARIMAX semanal frente a referencia semanal, tres cortes temporales de 14 días,
selección por MAE y MAPE con ceros excluidos. Dataset reproducible de 24 meses y
43 000 registros solo en models_data, separado de Ticket. Datos operativos sin
cobertura suficiente responden unavailable; no se inventa eficacia real.
pg-boss 12.39.0, SQL manual, diario 06:00 y domingo 02:00 America/Lima; recuperación,
reintentos y último resultado válido. Corregida la adaptación de resultados SQL
multisentencia del mantenimiento, comprobada también contra el destino habitual.

18 migraciones finalizadas/checksums idénticos. Las tres nuevas se aplicaron
manualmente con campusitsm_migrator y TLS el 25/11 a las 20:25 UTC; ver registro BD.
Volúmenes/sesiones conservados y base/archivos/modelos respaldados/restaurados
solo en PostgreSQL temporal. 149 pruebas API, 62 navegador y 5 Python aprobadas.
Prueba aparte de 500 consultas concurrentes aisladas: cero errores/cruces,
p95 501 ms. No mide 500 sesiones de Supabase Auth ni disponibilidad productiva.

La sesión real del administrador se conservó al reconstruir localhost:8080.
Se ejecutaron pronóstico/evaluación sintéticos, alerta revisada con motivo DEMO,
lectura personal de avisos y detalle de la revisión en Auditoría. El login
pendiente del registro anterior queda resuelto para administrador. No se
atribuye a esta sesión un recorrido real de estudiante/constancia: aún pendiente
para la aceptación conjunta. Las pruebas de PDF actuales sí están en la regresión.

Johan: configurar Groq privadamente (sin clave en esta instalación al comprobar),
prueba real del proveedor, evaluación etiquetada y evidencia de CU01. Su texto
completo no sale al proveedor y su historial conserva las correcciones.
Jasmine: conectar P15 con CONTRATO_ANALITICA, cerrar preparación analítica de
privacidad/consentimiento y aceptación CU02. La migración aplicada de constancias
se conservó; no volver a sustituirla por su versión reescrita.

Publicado y verificado origin/main en merge `5ce401dae4d61f8e8e03fc2c9dca1d439d3ec0e9`.
Reconstrucción desde main saludable; este registro documental es posterior al
merge. Comprobar siempre el SHA remoto vigente al continuar.
Ramas/worktrees activos del equipo y outputs existentes conservados.

## Reanudación vigente — 25 de noviembre de 2026

Durante el intento de login real se detectó un fallo del parser: el middleware
JSON específico de PDFs impedía el registro automático del parser general de
Nest. Corregido con parser normal explícito de 100 KiB tras el específico.
Regresión que reproduce el fallo antes del cambio y 139 tests API aprobados.
Sin cambios de credenciales/cuentas ni migraciones nuevas por esta corrección.

Roberto pidió integrar todo corregido en main y confirmó Groq como proveedor.
Merge funcional preparado `9a3eaf4`, con 138 pruebas API y 56 recorridos de
navegador en una ejecución conjunta final, sin fallos/omisiones. La aplicación
sirve ese código; el índice coincide con dist. Falta login personal para la
comprobación real, antes de main/push ya autorizados.
Se incorporaron Johan `786154d` y Jasmine `c218cf4` en integracion-avances-equipo,
preservando historia y ramas. Conflictos resueltos conservando las correcciones
previas. Groq recibe señales técnicas de vocabulario cerrado; no texto libre.
Clasificación/fallback guardan antes/después atómicos con actor automático nulo.
Constancias incorpora auditoría de emisiones/descargas/consultas/verificaciones
y multipart con compatibilidad JSON. No se regenera el original ni su huella.

Quince migraciones aplicadas y verificadas. Las doce anteriores están intactas;
no se aceptó la reescritura de SQL aplicado de Jasmine. Actualización con datos
existentes validada en PostgreSQL aislado, 138 pruebas API y 56 recorridos de
navegador distintos aprobados. Instalación habitual saludable en localhost:8080.
Groq confirmado pero falta clave local privada; funciona revisión manual.

Pendiente: login personal de Roberto para recorrido administrador/estudiante,
PDF original/alterado, auditoría/reportes. La pestaña actual está en login.
Después del recorrido satisfactorio, merge/push ya autorizados: publicar main,
verificar SHA remoto y reconstruir desde main. Main aún conserva d8ef0ca.
Detalle y evidencia: [entrega del 25](docs/entregas/roberto-integracion-equipo-20261125.md).
Las secciones siguientes conservan el contexto histórico.

## Reanudación vigente — integración de equipo, 24 de noviembre de 2026

Roberto autorizó corregir, validar, integrar y publicar los avances de Johan y
Jasmine en main cuando termine la validación. Bundle verificado/importado:
`integracion-avances-equipo@fb3cd26827ae7a335729f3ca7fd32bc7f76afb98`;
el parche `CampusITSM_correcciones_9294147.patch` ya estaba incluido y no se reaplicó.
Fetch/ls-remote actuales: main local/remoto `d8ef0ca`, sin avances posteriores
en las entregas `622c43b`, `7becc12`, `4ae4b6b`, `750bf86`; todas son ancestros
del candidato, al igual que Usuarios `7ab1ed7`. Worktrees y ramas ajenas conservados.

Corrección funcional `00eb7a2`: Auditoría incorpora emisión y verificación de
constancias, identificando la verificación como pública sin atribuirla al titular;
reportes filtran y agrupan en fecha de Lima y exportan la misma selección.
OpenAPI/tipos actualizados y Effect fijado en 3.22.1. Validación actual de ese
código: 120 pruebas API en PostgreSQL aislado y 54 recorridos Playwright aprobados;
npm audit sin avisos. Los recorridos automatizados usan identidades/respuestas
de prueba y no sustituyen las sesiones reales.

Aplicadas únicamente `20261112000100_consent` y `20261120000100_certificates`
con el comando migrador documentado, tras comprobar que faltaban. Doce huellas
coincidentes, rol/esquema/TLS y RLS/privilegios comprobados; consultar el registro BD.
La única instalación campusitsm sirve el candidato en localhost:8080 y está
saludable; volumen PostgreSQL histórico conservado y contenedor detenido.
No se modificaron roles, cuentas ni claves para probar. Hay cuatro tickets DEMO,
uno resuelto con falla confirmada, cero constancias y cero políticas publicadas.

**Pendiente para publicar:** recorrido real administrador → estudiante →
administrador, emisión/descarga y validación pública del original y copia alterada.
Roberto inicia/cambia las cuentas personalmente. El control de pantalla de esta
sesión se interrumpió al no poder verificar la URL de una ventana Windows.
Main conserva `d8ef0ca`; no está publicada esta integración. La autorización de
publicación sigue vigente para después del recorrido satisfactorio. Detalle y
comandos en [la entrega actual](docs/entregas/roberto-integracion-equipo-20261124.md).
Los apartados siguientes conservan su fecha y alcance histórico.

## Reanudación — revisión de entregas del equipo, 24 de noviembre de 2026

El flujo del caso práctico ya se integró en main mediante el merge `eccd465`.
La publicación documental termina en `d8ef0ca`. Los avances del 20 de noviembre
de Johan y Jasmine están reunidos en el candidato local `9294147`, con historia
y correcciones previas. La revisión del 24 registra sus hallazgos, las correcciones
adicionales y las pruebas disponibles. Consultar
[estado del equipo](docs/ESTADO_EQUIPO.md) y
[revisión de integración](docs/entregas/roberto-revision-equipo-20261124.md).
La validación en la instalación habitual y el estado remoto de las dos nuevas
migraciones siguen pendientes de comprobación.

## Encargo vigente — flujo del caso práctico y tres perfiles visibles

12 de noviembre de 2026. Roberto autorizó implementar el recorrido profesor →
actividad → reporte → contexto/prioridad → atención/resolución → seguimiento,
en rama nueva `flujo-caso-practico`, conservando la entrega de Johan. Código
inicial `48b78d8`. Tres perfiles visibles: administrador (también TI en el
prototipo), profesor (`docente`) y estudiante. Se conservan los enums históricos
de TI por compatibilidad; esta decisión sustituye la selección de cinco roles.
Profesor solo programa en sus cursos/secciones asignados. No es un aula virtual.

Dos migraciones aplicadas a la base compartida por autorización específica;
diez migraciones con checksums coincidentes. Ver REGISTRO_CAMBIOS_BD y
CONTRATO_FLUJO_CASO_PRACTICO. 58 pruebas aisladas aprobadas y API/web compiladas.
En esa entrega se verificó campusitsm en localhost:8080 y se conservaron los volúmenes.
Más tarde se integró en main con `eccd465`. Profesor con sesión real se aplaza por decisión de Roberto; la
autorización se prueba con cuentas descartables. No duplicar Auth ni perfiles.
IA, pronóstico, PDF/QR, adjuntos y consentimiento/auditoría global siguen fuera
de este bloque. Revisar ESTADO_EQUIPO para los recorridos visuales completados.

## Reanudación más reciente — integración autorizada de P20

Roberto solicitó corregir la entrega de Jasmine y sustituir su panel lateral por
edición modal con tarjetas para rol/equipo y switch de acceso. Por su corrección
expresa, `usuarios-modal-correcciones` parte directamente de
`administracion-usuarios@7ab1ed7`, conserva su historia y no modifica esa rama.
Incluye validación de UUID/paginación/filtros, OpenAPI/tipos actualizados y pruebas.
50 comprobaciones PostgreSQL aisladas y ocho recorridos del nuevo modal
aprobados; pantallas comunes comprobadas durante la regresión. Sin migraciones
nuevas ni cambios de cuentas reales para pruebas. La instalación campusitsm en
localhost:8080 conserva esta versión verificada. Roberto revisó la pantalla y
autorizó integrar y publicar P20 en main; se conserva la historia de Jasmine y
la corrección `8350650`. Sin reaplicar migraciones. Consultar ESTADO_EQUIPO,
CONTRATO_USUARIOS y la entrega de publicación de Usuarios.
Las publicaciones de main descritas debajo conservan su fecha y alcance.

Actualizada el 11 de noviembre de 2026 con la integración autorizada de acceso, dashboard, roles/permisos y la documentación del primer avance. Este archivo conserva acuerdos y puntos de reanudación; el código y las ramas deben revisarse de nuevo antes de implementar.

## Reanudación vigente — publicación conjunta del 11 de noviembre

Roberto autorizó integrar en main todos los avances propios preparados:
`b54bed3` acceso/dashboard, `9491eab` permisos efectivos, `eead97b` matriz con
casillas y `810cfe0`/`38c9a1e` revisión/primer avance. Se conserva la historia.
No confundir esta publicación con la integración de ramas de compañeros.

La aplicación exige login antes del panel. Dashboard usa nombre/permisos de
sesión y no cifras de ejemplo; `/admin/permisos` guarda permisos reales por
institución/rol con motivo/versiones/historial. El calendario usa capacidades
efectivas. Se mantienen cinco roles, alcances y protección de administración.
La migración RoleAccess/RolePermissionChange ya está aplicada y verificada;
son siete migraciones. No repetir su aplicación ni modificarla. La publicación
no cambia permisos de cuentas reales. Validación vigente: 39 comprobaciones de
servidor y 33 de navegador aprobadas. Única instalación campusitsm saludable.

Johan/Jasmine incorporan este main en sus ramas y reconstruyen su instalación
para usar la nueva fuente de permisos. Jasmine mantiene P20/Usuarios; esta parte
P21 fue entregada por solicitud de Roberto. Código de tickets de Johan pendiente
de integrar/aplicar; revisión favorable conservada. Primer avance sin adjuntos:
Storage/evidencias siguen pospuestos. No iniciar CSV/IA/pronóstico por esta
publicación. Consultar ESTADO_EQUIPO, PRIMER_AVANCE, CONTRATO_ROLES_PERMISOS
y REGISTRO_CAMBIOS_BD; los apartados antiguos debajo conservan su fecha.

## Proyecto y fuentes de trabajo

- Carpeta: `C:\Users\ROBERTO CARLOS\Documents\GitHub\proyecto-gestion`.
- Repositorio: `https://github.com/RobertoC1006/proyecto-gestion.git`.
- CampusITSM es la mesa de ayuda universitaria del caso académico de la Universidad Privada Tallán, institución ficticia. No es el proyecto Soluciona TI del minimarket ni VEXOR.
- El documento académico de origen está en `C:\Users\ROBERTO CARLOS\Downloads\Proyecto Final Gestion del Servicio TI.docx`. No contiene por sí solo todas las decisiones actuales; los acuerdos posteriores recogidos aquí y en los planes actualizan el alcance.
- Los tres planes son independientes: [Roberto](planes/PLAN_ROBERTO.md), [Johan](planes/PLAN_JOHAN.md) y [Jasmine](planes/PLAN_JASMINE.md). Cada uno contiene contexto, stack, tareas semanales, dependencias, pruebas, mockups y reglas de Git. No volver a solicitar los archivos al usuario si siguen disponibles en la carpeta.
- [Casos de uso y catálogo de pantallas](diseno/campusitsm/CASOS_DE_USO_Y_PANTALLAS.md). Los detalles marcados como pendientes en ese documento inicial pueden haber quedado resueltos por los planes y esta memoria.

## Estado vigente y decisiones expresas

- Base Docker publicada mediante PR #1, main `196a2144aae253ca672eeeaf721c62204516245a`: web, NestJS, PostgreSQL/Prisma, Python interno, salud, migraciones y volúmenes verificados. La historia de `front-vistas@a4896261f92507155f5f153f7476fd29d99d631b` quedó preservada al mover el frontend a `apps/web`.
- Calendario manual y pantallas P17/P18 integrados mediante [PR #2](https://github.com/RobertoC1006/proyecto-gestion/pull/2), main `f519466850d28f2ab28d2b69cfc4146c60149717`. Código visual aprobado: `047d1a2e0fd4f71bb189ff301cacb6e1f21019cf`. Verificar el commit actual antes de consumirlo.
- La base visual usa componentes reales de `RobertoC1006/casos-gestion`, adaptados a las pantallas del mockup. Guía vigente: `docs/DISENO_COMPONENTES.md`. Las demás vistas provisionales aún necesitan adaptación por sus responsables.
- Roberto asume P01, Supabase Auth y la base de roles/permisos. Jasmine conserva administración de usuarios/permisos sobre esa base, consentimiento, auditoría, constancias y reportes. Ver `docs/CONTRATO_IDENTIDAD.md`.
- Supabase Auth alojado implementado/configurado en `8b02d6f` y publicado en main junto con la transición `864413a`, por autorización expresa de Roberto del 7 de noviembre. Las ramas identidad-supabase/base-compartida-supabase son referencias históricas de esa entrega. Roberto completó registro, confirmación, login y acceso al formulario académico como administrador, tras autorizar esa asignación. No crear otro login ni accesos ficticios. Ver `docs/CONTRATO_IDENTIDAD.md`.
- Roberto decidió una misma base de desarrollo PostgreSQL en Supabase para los tres backend, cada uno ejecutado en su propio Docker, y acceso de colaboradores para Johan/Jasmine. El traslado de estructura/datos y la conexión de Roberto se ejecutaron y verificaron en base-compartida-supabase. Docker normal no inicia db ni migrate; se usan credenciales separadas y sesiones por instalación. PostgreSQL local está detenido con su volumen intacto. Cifrado obligatorio de Supabase activado y verificado desde la conexión de API tras el reinicio. Los dos respaldos privados se restauraron y las 12 tablas se compararon por conteo/contenido. Roberto recibió sus correos y autorizó crear una organización gratuita exclusiva CampusITSM (exhurkcxcrjlskvldchp), trasladar solo el proyecto npjibnlxepiwfermtcmo e invitarlos como Developer. Traslado e invitaciones verificados; Roberto sigue Owner y VEXOR permanece en RobertoC1006. Pendientes aceptación y configuración privada. El conector de este chat debe autorizar la nueva organización; panel/aplicación siguen funcionando. Ver docs/COLABORADORES_SUPABASE.md. Ver docs/OPERACION_SUPABASE.md. Identidad, conexión y documentación se integraron/publicaron en main por autorización de Roberto. Ver docs/entregas/roberto-publicacion-identidad-supabase.md. Ver [coordinación](docs/COORDINACION_SUPABASE.md).
- No hay tickets, constancias, IA ni pronósticos reales implementados. CSV y factores/SLA siguen siendo semana 2.
- Los tres planes se sincronizan con esta entrega. Regenerar sus ZIP al modificarlos. Verificar siempre Git, ramas ajenas y `docs/ESTADO_EQUIPO.md`; esta memoria no prueba el estado remoto futuro.

## Acuerdos de producto y arquitectura

Tres casos de uso amplios: CU01 registrar/priorizar/atender incidencias; CU02 emitir y verificar constancias; CU03 anticipar demanda y administrar operación, permisos y datos.

Stack decidido por Roberto: React con Vite y TypeScript, NestJS, PostgreSQL con Prisma, Docker Compose. Se aceptó un contenedor auxiliar Python para entrenamiento y predicción. Una sola API modular y un único esquema/migraciones Prisma. Destino acordado: una misma base de desarrollo en Supabase para el equipo; PostgreSQL local para pruebas aisladas. Contratos OpenAPI; React Router, TanStack Query, Phosphor y DM Sans/Manrope. Recharts y pg-boss se incorporarán al implementar sus módulos.

Primera versión acordada: frontend/backend y Python en Docker, base de negocio compartida en Supabase, ya conectada para Roberto, Supabase Auth alojado, calendario manual/CSV, una institución/equipo, constancias PDF reales verificables y notificaciones internas. Roberto eligió registro propio y recuperación por enlace; SMTP para confirmaciones externas pendiente. Quedan fuera conexión institucional externa, correo de notificaciones generales, firma digital certificada, multiinstitución y despliegue público de la aplicación. La base remota no comparte automáticamente los archivos/modelos de volúmenes locales.

La IA clasificadora interpreta el texto y propone categoría y valores técnicos. El pronóstico de demanda es otro modelo, ejecutado en Python. **Preguntar a Roberto cuando llegue el módulo de IA para elegir un proveedor con opción gratuita vigente; no elegirlo ni contratarlo de antemano.** Consideró Gemini, Grok u otros como posibilidades, sin escoger uno.

Las constancias requieren ticket resuelto y falla confirmada. Deben tener PDF/QR reales, consulta pública mínima con nombre enmascarado y comprobación de alteraciones del archivo; identidad visible de prototipo, sin afirmar firma certificada. Una consulta de código no comprueba por sí sola que un PDF arbitrario esté intacto.

Regla de prioridad: urgencia (1–3) × impacto técnico (1–3) × factor académico. Factores regular 1; entrega futura <48 h: 1,5; matrícula en curso: 1,7; examen en curso o <24 h: 2. Aplicar el mayor que corresponda al usuario/curso. P1 ≥9; P2 ≥5 y <9; P3 ≥3 y <5; P4 <3. Respuesta/resolución: P1 15 min/2 h, P2 1 h/4 h, P3 4 h/24 h, P4 8 h/72 h. No usar el valor estático erróneo de 30 min para P1. Comparar orden técnico y contextual para demostrar T2→T1, sin falsear el orden por llegada.

Predicción: historial sintético reproducible y claramente separado, 24 meses; objetivo tickets diarios, horizonte 14 días. Comparar referencia semanal con candidato SARIMAX, evaluar temporalmente y mostrar métricas calculadas. Alerta al superar capacidad semanal configurada. No convertir las cifras de mockups o metas del Word en resultados logrados. El pronóstico no cambia automáticamente prioridades individuales.

## Equipo y ritmo de cuatro semanas

Roberto, Johan y Jasmine trabajan por **módulos completos: frontend, backend y pruebas**. Roberto no desarrolla todo el backend. Dedicación prevista: 11–20 horas por persona/semana. Semanas relativas, todavía sin fecha de inicio fijada.

| Persona | Responsabilidades | Pantallas |
| --- | --- | --- |
| Roberto | Base Docker, esquema/migraciones y coordinación; P01, Supabase Auth y autorización común; calendario/configuración; predicciones, alertas y notificaciones | P01, P13, P14, P16, P17, P18, P19, P24 |
| Johan | Componentes compartidos; incidencias, prioridad, seguimiento, atención y clasificación IA | P02–P08 |
| Jasmine | Administración de usuarios/permisos sobre la base de Roberto; consentimiento, constancias, privacidad, auditoría y reportes | P09–P12, P15, P20–P23 |

1. Semana 1: base Docker/calendario entregados; identidad implementada en rama. La base común ya está trasladada/conectada para Roberto; entregar código autorizado y accesos de compañeros cuando corresponda. Johan reutiliza componentes para registro/listado; Jasmine prepara administración/consentimiento/auditoría con los contratos comunes. Revisar esta carga antes de comprometer plazos posteriores.
2. Semana 2: calendario CSV/configuración; atención y prioridad manual completas; constancias verificables.
3. Semana 3: elección e integración de IA, predicciones/alertas y administración/reportes restantes.
4. Semana 4: integración, fidelidad visual, permisos, fallos, persistencia, respaldo/restauración, carga, manuales y demostración.

**Avanzar solo la etapa indicada.** No recrear identidad por su estado anterior en main. La transición fue solicitada y ejecutada; las invitaciones están enviadas, pendientes de aceptación. Leer operación/estado antes de aplicar nuevos cambios. Esta entrega no inicia otras semanas.

## Docker primero y colaboración

Roberto ya recuperó el frontend, preservó su historia y publicó Docker Compose, salud, volúmenes, configuración sin secretos, migraciones y contratos. Cada persona conserva su Docker local y se conecta al mismo Supabase al recibir su configuración privada; no depende de la computadora de Roberto. La instalación de Roberto ya usa la base remota. Las claves de cifrado se generan por instalación; no compartirlas. Archivos/modelos siguen siendo locales.

Decisión expresa de Roberto: una sola instalación de trabajo `campusitsm` por computadora, en `http://localhost:8080`. Los avances se revisan reconstruyendo la misma instalación desde la rama activa, con sus volúmenes conservados. No crear otra aplicación Compose por módulo/revisión ni otro puerto para mostrarla. Esto no integra la rama en main: la integración sigue requiriendo su autorización. La instalación adicional `campusitsm-calendar-review` se cerró conservando sus volúmenes; no volver a levantarla para revisiones. Las pruebas automatizadas con datos descartables se mantienen aisladas de la base de trabajo y no dejan otra aplicación encendida.

`PROYECTO.md`, `docs/CONTRATOS.md`, `docs/ESTADO_EQUIPO.md` y `docs/COORDINACION_SUPABASE.md` registran la transición ejecutada y los accesos pendientes del equipo. El arranque normal no migra; usar el comando manual y la credencial migradora por separado. No inventar otra infraestructura o identidad por falta temporal de contratos.

Antes de cada avance: revisar cambios sin confirmar, referencias remotas, diferencias con `main`, ramas activas de compañeros, contratos y dependencias. Inspeccionar una rama ajena no autoriza a modificarla, fusionarla o borrarla. No descartar cambios para sincronizarse. Si no hay red, declarar que el estado remoto no fue verificado.

## Ramas y reutilización

- Una rama nueva por módulo con nombre normal, **sin `codex/` ni prefijos similares**, por instrucción expresa del usuario. No cambiar identidad de Git para aparentar otra autoría.
- Puede haber hasta tres ramas activas, una por persona. Cada módulo se integra verificado en `main`; después se borra su rama local y de GitHub. No borrar trabajo sin integrar ni ramas activas ajenas; no usar borrado forzado como limpieza.
- Un módulo puede durar más de una semana. `base-proyecto` ya se integró; `calendario-academico` corresponde a PR #2. Siguientes ramas previstas de Roberto: `identidad-supabase`, una rama de continuación de calendario al retomar CSV/configuración, `prediccion-demanda`, `alertas-notificaciones`, `integracion-final`. Las de compañeros se detallan en sus planes.
- Reutilizar los componentes existentes y una sola familia compartida de controles, tablas, estados y layouts. No duplicar catálogos, lógica, servicios o esquemas para avanzar en paralelo.
- Roberto coordina esquema/migraciones/configuración/contratos e identidad/autorización; Johan componentes/navegación/prioridad; Jasmine administración/consentimiento/auditoría. Cambios compartidos se coordinan con su responsable.
- Aclaración de Roberto: el acceso de colaboradores permite a cada integrante y su agente crear tablas, columnas e índices nuevos de su módulo dentro del plan, compatibles y validados, sin pedirle permiso por cada cambio una vez habilitado el entorno. Registrar/avisar y guardar la migración en Git; consultar previamente si afecta partes comunes, otro módulo o compatibilidad. No borrar tablas/datos existentes. Una migración ordinaria delegada puede aplicarse antes de fusionar todo el módulo. Una rama Git no aísla la base; conservar el historial exacto y compartir dependencias. Ver `docs/REGISTRO_CAMBIOS_BD.md`. Ver datos o tablas en Supabase no requiere reconstruir Docker; solo se actualiza la aplicación que vaya a consumir una función/modelo nuevo.
- Las reglas de negocio y autorización viven en NestJS; React muestra resultados. No almacenar datos de negocio en localStorage. No duplicar cálculo de prioridad en Python.

## Mockups finales que ya están disponibles

Los mockups siguen definiendo pantallas, estructura y funciones. Roberto pidió usar el diseño y componentes reales de casos-gestion y aprobó la adaptación del calendario: esa decisión actualiza el acabado visual anterior. Reutilizar la guía compartida, reemplazar datos ilustrativos por reales y comparar capturas de escritorio/móvil; cada entrega tiene aceptación funcional y visual.

| Lámina final en `diseno/campusitsm/` | Pantallas y responsables |
| --- | --- |
| `01_cu01_ingreso_reporte_v2.png` | P01 Roberto; P02–P04 Johan |
| `02_cu01_seguimiento_atencion_v2.png` | P05–P08 Johan |
| `03_cu02_constancias.png` | P09–P12 Jasmine |
| `04_cu03_predicciones_alertas.png` | P13, P14, P16 Roberto; P15 Jasmine |
| `05_cu03_calendario_configuracion.png` | P17–P19 Roberto; P20 Jasmine |
| `06_cu03_permisos_privacidad_auditoria_v2.png` | P21–P23 Jasmine; P24 Roberto |

Cada lámina tiene cuatro vistas en orden arriba izquierda, arriba derecha, abajo izquierda, abajo derecha. Usar las versiones `_v2` indicadas, no bocetos anteriores. Los planes tienen enlaces relativos e imágenes incorporadas y especifican cada posición.

Paquetes vigentes: `outputs/planes_para_compartir/PAQUETE_ROBERTO.zip` y equivalentes Johan/Jasmine; se generan con `python scripts/prepare-plan-packages.py`. Incluyen planes, coordinación Supabase, registro de cambios, contratos, guía visual y mockups, sin secretos ni dependencias. Los compañeros obtienen el código base autorizado por Roberto; un ZIP no prueba integración en main ni habilitación remota. Las copias compartidas del 6 de noviembre son históricas y no se actualizaron por esta edición. Si cambia un plan, regenerar sus paquetes.

## Punto de reanudación en otro chat

Abrir esta misma carpeta. Leer esta memoria, el plan personal, COORDINACION_SUPABASE y ESTADO_EQUIPO; comprobar Git y configuración real. Identidad y transición están publicadas en main; sincronizar y crear la rama del siguiente módulo desde esa base, sin repetir infraestructura. Roberto ya usa Supabase, con PostgreSQL local detenido y volumen intacto. Siguiente paso de coordinación: que los compañeros actualicen main, confirmen las invitaciones y reciban configuración privada; autorizar la organización CampusITSM en los conectores; SMTP externo pendiente. Leer OPERACION_SUPABASE. No repetir el traslado, recrear Docker/diseño/login ni aplicar migraciones por leer los planes. Los mockups ya existen. No desarrollar módulos ajenos ni avanzar de semana por esta coordinación documental.
