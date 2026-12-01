# Estado del equipo — candidato validado en aislamiento, 1 de diciembre de 2026

## Reanudación actual con Docker/red operativos

Integración Git real en `integracion-cierre-equipo-20261201`, con Johan 32bd4e7 y
Jasmine c4c8fde como ancestros. V6 conservado idéntico. API/web compilan, OpenAPI
y tipos P22 completos, 168 pruebas API con PostgreSQL descartable, 68 Playwright
con Nginx y fixtures y cinco Python aprobadas. Estas pruebas no sustituyen login
y aceptación de usuarios con Supabase. Ver entrega de Roberto del 01/12.

Migración de adjuntos aplicada por el procedimiento Prisma/manual, rol migrador
separado y TLS; diecinueve checksums reales exactos. Respaldo previo recuperado
en aislamiento, datos/sesiones/volúmenes conservados. Única instalación habitual
reconstruida con candidato y saludable en localhost:8080; HTML/módulos compilados
correspondientes verificados. Main sigue be57841, pendiente de aceptación real.

Bucket preexistente inspeccionado desde panel autorizado: privado, 5242880 bytes,
PNG/JPEG/PDF y cero políticas públicas o generales en objects/buckets. No se
modificó. El secreto de Storage aún no está configurado y el conector Supabase
sigue sin permiso; faltan bytes reales, acceso ajeno y disponibilidad entre
computadoras. GROQ_API_KEY ausente aquí; no se repitió la evaluación externa v6.

P22: implementación y permisos HTTP comprobados, aceptación personal pendiente.
CU01/CU02/P15/P20–P23: recorridos reales pendientes de login personal/titular
autorizado y datos elegibles. Diez tickets compartidos (cuatro demo), una
resolución elegible, cero constancias y cero ConsentVersion/ConsentAcceptance al
verificar; no atribuir a Supabase los cero tickets locales de Jasmine.

Política propuesta permanece BORRADOR. Roberto indicó responsable/contacto/canal
y 24 horas para tickets, adjuntos, auditoría y constancias; revisar operación del
plazo, respaldos y QR antes de publicar. No se insertó versión ni aceptación.

## Antecedente del chat anterior

Roberto autorizó completar, validar e integrar las entregas en main, conservando
el clasificador v6 de Johan. Candidato: Johan 32bd4e7 y Jasmine c4c8fde sobre
main be57841. Se preparó P22 (conjunto agregado privado reutilizando Demanda),
con dos pruebas de servicio y una de interfaz. No se cambiaron permisos comunes
ni el adaptador v6. Ver entregas/roberto-integracion-cierre-20261201.md.

Pasaron build web, 17 recorridos UI con API/sesiones simuladas y 12 pruebas
focalizadas (P22, clasificador y parser PDF). La API no compila completamente
porque sharp no está instalado y npm devuelve ENOTFOUND. Docker responde acceso
denegado desde esta sesión; el conector Supabase no tiene permiso del proyecto.
No se ejecutaron migraciones, cambios de Storage ni aceptación real. La política
propuesta es un borrador, no se publicó ni se aceptó en nombre de nadie.

Los registros siguientes son históricos o de la rama de Jasmine. Sus referencias
a cero tickets describen su base local y no comprueban la base compartida.
Las frases anteriores a la publicación de c4c8fde que dicen sin commit/push
ya no representan el estado remoto de esa entrega.

## Antecedente: actualización del 27 de noviembre

## Cierre vigente de implementación e integración de Roberto

Entrega nueva de Johan `5833298` incorporada con historia conservada. Corrección
de integración: adaptador v5 conserva bloqueo y unifica impacto, sin enviar texto
libre a Groq. API/web compilan; 153 pruebas API y 64 de navegador aprobadas sobre
el candidato. localhost:8080 reconstruido, tres servicios saludables y 18
checksums reales coincidentes. No se aplicaron migraciones ni se alteraron volúmenes.

| Responsable | Estado vigente | Pendiente fuera del cierre de Roberto |
| --- | --- | --- |
| Roberto | Calendario/CSV, contexto/SLA, pronóstico/evaluación, alertas/avisos e integración de la última entrega de Johan completados | Coordinar aceptación conjunta; no falta otro módulo propio por desarrollar. |
| Johan | Clasificación y CU01 entregados con evaluación y evidencia autenticada v4; correcciones v5 de integración probadas | Reevaluar precisión de v5 con una reserva independiente. No reutilizar 7/11 de urgencia u otros resultados v4 como medición de v5. |
| Jasmine | P09–P12, P20–P23 y P15 implementados en las ramas correspondientes; en `auditoria-constancias` se revisaron las nueve pantallas con fixtures en escritorio/móvil y pasaron 11 pruebas UI focalizadas | Aceptación real de consentimiento/auditoría, sesiones/roles y CU02 con un PDF propio; integración y revisión del equipo. |

Reportes indica correctamente que Demanda/Modelos contienen el pronóstico
institucional y ofrece acceso según permisos. El reporte filtrado mantiene
forecast=null: no hay una predicción por equipo/categoría/estado inventada.
En `auditoria-constancias`, P15 ya presenta ese pronóstico institucional con el
endpoint `demand?source=operational`; únicamente lo consulta con permiso
institucional. El CSV sigue incluyendo solo el histórico filtrado. En la
validación del 1 de diciembre se generaron capturas fixture de P09–P12, P15 y
P20–P23 a 1440 × 900 y 390 × 844; se revisó el render responsive y pasaron 11
casos UI focalizados. También pasó `npm run build` (con la advertencia conocida
de chunk mayor a 500 kB). API/sesión/datos permanecieron simulados: no acredita
integración HTTP real, aceptación de usuarios ni publicación en `main`.
La aceptación CU02 con PDF propio y la revisión autenticada de privacidad y
permisos continúan pendientes de un entorno/datos autorizados.
La clave privada de Groq no está configurada en esta instalación; el proveedor
real fue probado en la entrega documentada de Johan, no durante esta regresión.
No se volvió a ejecutar un recorrido autenticado hoy; se conservan las evidencias
previas con sus versiones. Adjuntos y despliegue público continúan aplazados.

## Validación integrada Jasmine — 1 de diciembre de 2026

Se revisaron las nueve pantallas P09, P10, P11, P12, P15, P20, P21, P22 y P23
en escritorio (1440 × 900) y móvil (390 × 844), usando respuestas y usuarios
fixture. Las capturas locales están en
`.local/visual-review-week4-20261201`; no se presentan como evidencia de datos
ni sesiones reales. Pasaron 11 pruebas UI focalizadas y el build web. La prueba
de auditoría móvil se ajustó para llevar su columna a la vista antes de la
aserción; el caso final pasó.

Se corrigió el recorte de la etiqueta de inicio del pronóstico en el gráfico
P15. P23 ahora expone su tabla horizontal como región enfocables por teclado,
con etiqueta accesible; se conservó el control de desbordamiento de página. En
la fixture P09/P10 la respuesta de listado cambia a emitida después del POST,
para que la captura refleje el estado coherente del flujo. No se alteraron
servicios, bases, migraciones ni Supabase.

El estado sigue siendo parcial: los flujos CU02, consentimiento, auditoría y
permisos no se ejecutaron con cuentas/sesiones reales. Los resultados API
aislados de CU02 (12/12) y los cuatro casos UI mock previos se conservan según
`docs/entregas/yasmin-constancias.md`; no se repitieron. Hace falta un titular
autenticable y un ticket elegible autorizado para la demostración real, además
de autorización del equipo para validar las migraciones/servicios que aún no
están disponibles en el entorno de esta rama.

Los apartados fechados el 25/11 que siguen se conservan como antecedentes.

## Bloque de Roberto completado y validado

Publicación comprobada: merge `5ce401dae4d61f8e8e03fc2c9dca1d439d3ec0e9`
en origin/main, conservando como ancestros las ocho referencias de equipo
revisadas. Instalación reconstruida desde main: web/api/predictions saludables
en localhost:8080, mismas sesiones/volúmenes y 18 migraciones coincidentes.
Este registro documental posterior forma parte del cierre de esa publicación.

Código `d8d0a37`, integrado y publicado mediante el merge indicado arriba.
CSV del calendario, P13/P14/P16/P24, tareas persistentes y contratos analíticos
implementados. 149 pruebas API, 62 recorridos de navegador y 5 pruebas Python
aprobados. PostgreSQL 17 aislado, actualización conservando constancia histórica,
roles limitados/RLS, recuperación de respaldo y 500 lecturas concurrentes sin
errores ni datos cruzados. Las latencias de la prueba local no acreditan Auth
externo ni rendimiento en Supabase. localhost:8080 saludable, sin otra instalación.

Administrador real: pronóstico y evaluación sintéticos guardados, revisión de
alerta con motivo DEMO, avisos propios y registro en Auditoría comprobados.
Sin pérdida de sesión al reconstruir. Tres migraciones aditivas de Roberto
aplicadas mediante el procedimiento manual; 18 checksums verificados.

| Responsable | Entregado | Pendiente concreto |
| --- | --- | --- |
| Roberto | Identidad/base/permisos; calendario/CSV; contexto/prioridad/SLA comunes; pronóstico/evaluación; alertas y avisos; operación/recuperación; integración y publicación en main | Coordinar aceptación conjunta. El histórico real requiere cobertura y suficientes días; no es una función pendiente de programar. |
| Johan | Incidencias, seguimiento/cola/atención, adaptador Groq y metadatos; privacidad e historial corregidos en integración | Clave/configuración privada de Groq, prueba real y evaluación independiente etiquetada de clasificación; evidencia CU01. No depende del pronóstico. |
| Jasmine | Usuarios/permisos, consentimiento/auditoría, PDF/QR verificable y reportes operativos; SQL aplicado conservado | Consumir resultados de Roberto en P15, preparación analítica de privacidad y aceptación de sus pantallas/CU02 con cuentas reales. |

Para Jasmine están disponibles [analítica](CONTRATO_ANALITICA.md) y
[avisos](CONTRATO_NOTIFICACIONES.md). Mantener filtros/alcances de reportes;
no presentar un agregado institucional como pronóstico por categoría/equipo.
Para Johan, [especificaciones de cierre](entregas/johan-pendientes-cierre-20261125.md).
No hace falta esperar nuevos módulos de los compañeros para usar lo de Roberto.

Los apartados siguientes son registros de versiones anteriores; sus cifras y
pendientes no reemplazan este cierre. El recorrido real de estudiante y la
emisión/verificación con PDF propio siguen pendientes para aceptación conjunta.

## Integración de nuevas entregas corregida; login real pendiente

Corregido durante el login real: el parser especial de PDFs hacía que Nest
omitiera el parser JSON general y login recibiera campos vacíos. Ahora se
registra el parser normal explícitamente, manteniendo límites de PDF.
Regresión RED/GREEN y suite completa de 139 tests API aprobados. Sin nuevas
migraciones ni cambios de cuentas/contraseñas por esta corrección.

Merge funcional `9a3eaf4` guardado, sin conflictos; todas las entregas revisadas
son ancestros. Resultado final conjunto: 138 pruebas API y 56 de navegador
aprobadas, sin omisiones. Índice servido igual al dist validado y salud ok.

Roberto autorizó integrar todo en main y confirmó Groq. Candidato en
integracion-avances-equipo con Johan `786154d` y Jasmine `c218cf4`; conflictos
resueltos preservando historia y correcciones. Proyección técnica sin texto
personal para Groq, historial atómico con actor automático, auditoría completa
de constancias, multipart/JSON y archivo original conservado.

Quince migraciones verificadas; doce SQL previos intactos y tres ampliaciones
aplicadas por el procedimiento manual. Constancias sin UPDATE/DELETE para API.
138 tests API y 56 recorridos de navegador distintos aprobados; actualización
desde el esquema previo con datos existentes comprobada. npm audit sin avisos.
La instalación campusitsm habitual está saludable en localhost:8080.

Faltan login personal y recorrido real administrador → estudiante → público →
administrador antes de publicar. Main todavía d8ef0ca. La autorización de
publicación sigue vigente; no requiere nueva aprobación. Groq no tiene clave
local y deriva a revisión manual hasta configurarla privadamente. Ver
[entrega actual](entregas/roberto-integracion-equipo-20261125.md) y registro BD.
No se retiraron ramas/worktrees del equipo. Estados siguientes históricos.

## Integración actual validada automáticamente; recorrido real pendiente

Roberto autorizó la publicación en main después de validar. Bundle esperado
`fb3cd26827ae7a335729f3ca7fd32bc7f76afb98` importado en
`integracion-avances-equipo`, con el parche previo ya incluido. Correcciones
adicionales `00eb7a2`: eventos de constancias en Auditoría, filtros del formulario,
fechas/agrupaciones de reportes en Lima, contrato nullable para actor público y
dependencia Effect corregida. No se alteraron migraciones existentes.

GitHub consultado directamente: main `d8ef0ca`; las entregas actuales de Johan
`622c43b` y Jasmine `7becc12`/`4ae4b6b`/`750bf86` ya están incluidas por ascendencia.
Se conservan sus commits, ramas y worktrees; no aparecieron avances posteriores.

Resultado actual del código: API/web compilan, 120 pruebas API con PostgreSQL 17
descartable y 54 recorridos Playwright aprobados, sin omisiones; npm audit: cero
avisos. Los tests automáticos usan proveedores/respuestas sustituidos; no son
evidencia de login Supabase real. Los contenedores/redes de prueba se retiraron.

Supabase: las dos migraciones nuevas se aplicaron mediante el rol migrador tras
validarlas y comprobar que estaban pendientes. Doce checksums exactos y
RLS/privilegios verificados. Ver [registro BD](REGISTRO_CAMBIOS_BD.md).
La instalación habitual sirve el candidato y devuelve salud API/base/Python ok;
el índice web coincide con la compilación verificada, sin otra aplicación activa.
Volúmenes y configuración privada conservados. PostgreSQL histórico detenido.

Falta el recorrido en pantalla con administrador y estudiante reales: cola,
corrección/asignación/atención/resolución, seguimiento, emisión/descarga,
archivo original/alterado, auditoría y reportes. El control de pantalla se
interrumpió por no poder verificar la URL de la ventana Windows. Roberto inicia
sesión personalmente al reanudar. Hay cuatro tickets DEMO (uno elegible), cero
constancias y ninguna política vigente publicada; no se inventó una política.
Main sigue en `d8ef0ca`; merge/push y reconstrucción desde main quedan pendientes
del recorrido satisfactorio. [Entrega y continuación](entregas/roberto-integracion-equipo-20261124.md).

Las secciones siguientes son evidencia histórica y no sustituyen este estado.

## Revisión de las entregas del 20 de noviembre

El candidato local `fix/integration-ready@9294147` incluye `main@d8ef0ca` y
las cuatro ramas conocidas del equipo. Johan amplió P02/P05/P06 y la corrección
manual de servicio. Jasmine entregó P09–P12, P22/P23 y P15 en sus ramas de
constancias, privacidad/auditoría y reportes. Los apartados siguientes conservan
el estado histórico del 12 de noviembre.

Se corrigieron acceso al consentimiento, auditoría por permiso efectivo, filtros
en hora local, consistencia del CSV, verificación pública de constancias, carga
de PDF y estados de error. El detalle de la
[revisión de integración](entregas/roberto-revision-equipo-20261124.md)
conserva los límites de la evidencia y los pasos pendientes para main.

## Flujo integrado en main y aviso para los agentes

Roberto autorizó continuar con la integración y publicación del flujo del caso
práctico. Merge `eccd465`, conservando `1e82d84` y la historia de Johan
`1667778`. El código funcional no cambia respecto a la entrega validada; no se
reaplican migraciones ni se reescriben los planes. Este punto actualiza las
referencias anteriores que indicaban integración pendiente.

Comprobación de publicación: API/web recompiladas desde main, cliente Prisma
generado, tres servicios saludables y HTTP 200 en localhost:8080; salud de base
y servicio auxiliar ok. El paquete web servido coincide con la compilación.

Johan y Jasmine deben comprobar el nuevo origin/main e incorporarlo en sus ramas
sin descartar trabajo, con el esquema Prisma compatible, y reconstruir su única
instalación campusitsm. Aviso listo para compartir o pegar a sus agentes:
[CONTINUIDAD_AGENTES_CASO_PRACTICO.md](CONTINUIDAD_AGENTES_CASO_PRACTICO.md).

Se preservan las ramas del equipo. Se detectó `constancias-verificables@f15d204`
con vistas iniciales explícitamente sin backend/PDF/verificación real; no se
integra ni se declara módulo terminado. `privacidad-auditoria` también conserva
su alcance separado. Los apartados siguientes mantienen la evidencia histórica.

## Flujo del caso práctico implementado en rama propia

Encargo de Roberto: tres perfiles visibles (administrador/TI, profesor y
estudiante), programación académica propia, prioridad contextual, cola,
atención/resolución y seguimiento. Rama `flujo-caso-practico`, código `48b78d8`,
desde la revisión de Johan, sin integrar main ni alterar sus ramas.

Servidor y web compilan. 58 pruebas aisladas aprobadas: identidad, permisos,
usuarios, calendario, cuatro puntajes, aislamiento institucional/titular,
profesor limitado a sus asignaciones, reintentos, versiones concurrentes y
resolución con SLA desde el registro. Dos migraciones aplicadas por autorización
específica, diez checksums coincidentes y protección de tablas comprobada.
La instalación habitual está saludable. Registro y contrato del flujo detallan
el alcance. No se afirma medir mejoras porcentuales ni rendimiento de IA.

Escenario cargado mediante la interfaz y sesión real de Roberto: dos cursos,
dos secciones, asociaciones del estudiante, examen y entrega, cuatro tickets
identificados como demostración. Comprobados 12/P1, 9/P1, 6/P2 y 2/P4 en la
base compartida y la cola. En pantalla: orden técnico T2→T1 y contextual T1→T2.
T1 pasó de registrada a en_atencion y resuelto, con primera respuesta, solución
explícitamente simulada e historial; sus plazos originales se conservaron.
Calendario administrativo muestra ambos eventos y su detalle. No se presenta
la resolución de demostración como reparación real de Moodle. Con sesión real
estudiante se comprobaron dashboard, las dos actividades en calendario, enlace
a nuevo reporte con curso/sección y contexto precargados, listado de cuatro
incidencias y seguimiento de T1 resuelta con la misma solución e historial.
Se reinició la API sin perder sesión, datos ni estado. La pestaña del seguimiento
de T1 queda abierta para revisión. Son comprobaciones manuales con API real;
no se declara ejecutada toda la suite de navegador. Las pruebas de interfaz
afectadas se adaptaron a los tres perfiles y a los controles actuales.
Detalle: [entrega del flujo](entregas/roberto-flujo-caso-practico.md).
Roberto aplaza la prueba del profesor con una cuenta real; no se crean cuentas
ni se cambian roles del equipo para simularla. Constancias, IA, pronósticos,
adjuntos y consentimiento/auditoría global conservan su alcance pospuesto.

## Revisión en pantalla de incidencias — 12 de noviembre de 2026

Johan publicó `gestion-incidencias@1667778`, que incorpora main `4855a10` y
conecta P03 con cursos/secciones propios. Roberto pidió ver esta versión y
autorizó expresamente aplicar su migración ya revisada. Se aplicó y verificó
`20261108000100_tickets_core` en la base compartida: ocho migraciones y checksums
coincidentes, RLS y privilegios de las dos tablas comprobados. Ver
[REGISTRO_CAMBIOS_BD.md](REGISTRO_CAMBIOS_BD.md).

La rama local de revisión `revision-incidencias-pantalla` conserva el código
de Johan. API/web compilan, cinco pruebas de servicio sin red pasan, y la única
instalación campusitsm está saludable en localhost:8080 con sus volúmenes.
Roberto inició sesión personalmente con la cuenta estudiante y se abrió P03
con servicios reales y selector General/Curso. Se mostró el alcance Curso;
no se enviaron reportes. Creación, persistencia y aislamiento HTTP entre dos
cuentas siguen pendientes de comprobar. No se crearon tickets ni se cambiaron
roles o permisos para esta revisión. Main no se fusionó;
consentimiento/auditoría global y adjuntos siguen pospuestos por la priorización
de Roberto conservada en `alcance-primer-avance@bb8df0a`. Esta sección actualiza
los estados anteriores que indicaban `90a2790` o migración pendiente.

## P20 integrado por autorización de Roberto

Por solicitud de Roberto, rama creada directamente desde la entrega de Jasmine
`administracion-usuarios@7ab1ed7`. Se conserva su historia y su rama remota.
Listado a ancho completo y edición en el Modal compartido: tarjetas para un rol
y un equipo, switch activo/inactivo, motivo y protección de cambios sin guardar.
Se corrigen UUID/paginación/filtros inválidos y se publican OpenAPI/tipos en esta
rama. No hay nuevas tablas ni migraciones. P20 figura disponible en el catálogo.

Compilaciones aprobadas; 50 comprobaciones PostgreSQL aisladas y ocho recorridos
de Usuarios aprobados, más las 33 comprobaciones de pantallas comunes realizadas
durante la regresión. Roberto revisó y autorizó integrar esta versión en main, conservando la historia
de Jasmine y la corrección `8350650`. La única instalación campusitsm conserva
este código verificado en localhost:8080, con sus volúmenes y base compartida.
No se modificaron cuentas reales para probar guardado. Las ramas remotas de los
compañeros se conservan: Jasmine continúa consentimiento/auditoría y Johan su
núcleo de tickets. No se integra su rama de incidencias en esta publicación.
Detalle: [publicación de Usuarios](entregas/roberto-publicacion-usuarios.md).
Los compañeros incorporan el nuevo main antes de continuar, sin descartar su
trabajo. Alcance y operación: [CONTRATO_USUARIOS.md](CONTRATO_USUARIOS.md).

## Publicación conjunta autorizada en main — 11 de noviembre

Roberto autorizó integrar todos los avances propios preparados. Main incorpora
acceso/dashboard `b54bed3`, servidor y migración de permisos `9491eab`, matriz
`eead97b` y la revisión/documentación `810cfe0`/`38c9a1e`. Se conservan las dos
líneas de historia; la coincidencia documental se resuelve conservando ambas.
El código de API/web es el mismo que aprobó 39 comprobaciones PostgreSQL y 33
de navegador. La integración no vuelve a aplicar migraciones ni cambia cuentas.

Johan/Jasmine deben incorporar este main en sus propias ramas y reconstruir su
instalación para consumir permisos efectivos. Sus ramas gestion-incidencias y
administracion-usuarios conservan su trabajo sin integrar en esta publicación.
P20/Usuarios sigue con Jasmine; el núcleo de tickets de Johan continúa pendiente.
Adjuntos y Storage siguen pospuestos para el primer avance. Se regeneran los
paquetes y se retiran solo las ramas propias después de verificar su integración
y publicación. Detalle: [entrega de publicación](entregas/roberto-publicacion-acceso-roles.md).

## Roles y permisos con casillas — roles-permisos

Roberto pidió una matriz similar a su referencia de VEXOR y confirmó que debe
guardar permisos reales por rol, conservando los cinco roles acordados. Esta
rama parte del dashboard/acceso local `b54bed3`; backend/migración en `9491eab`.
Pantalla `/admin/permisos`, accesible desde Permisos y el dashboard para
administrador. Selector de roles, módulos desplegables, casillas individuales y
agrupadas, búsqueda, motivo, protección de cambios sin guardar y conflictos.

RoleAccess es la nueva fuente por institución/rol sobre los valores iniciales.
RolePermissionChange guarda actor/motivo/antes/después de forma atómica. La
sesión resuelve permisos efectivos en cada solicitud; el calendario deja de
autorizar por una lista fija del rol. Usuarios/P20 sigue con Jasmine y su cambio
de rol usa IdentityDirectory.changeAccess. Esta entrega concreta la matriz P21
por solicitud de Roberto; no integra ni modifica la rama de Jasmine.

Migración 20261111000100_role_permissions aplicada y verificada en la base
compartida, tablas nuevas vacías, siete checksums coincidentes y RLS activo.
No se cambiaron permisos de cuentas reales. 39 comprobaciones PostgreSQL
aisladas y 33 de navegador aprobadas, con revisión visual escritorio/móvil.
Instalación campusitsm saludable. Código integrado en la publicación conjunta
autorizada arriba; compartir la nueva base con Johan/Jasmine antes de utilizar configuraciones
distintas, porque sus backends anteriores no las interpretan. Contrato:
[CONTRATO_ROLES_PERMISOS.md](CONTRATO_ROLES_PERMISOS.md). Registro:
[REGISTRO_CAMBIOS_BD.md](REGISTRO_CAMBIOS_BD.md). Ver
[entrega](entregas/roberto-roles-permisos.md).

## Corrección local de acceso y navegación — acceso-navegacion

Por el problema reportado por Roberto, se preparó desde main `f4a4457` una
corrección de P01 y del layout compartido. Sin sesión, la entrada y las rutas
privadas llevan a `/login` antes de montar el panel. Menú y pantallas usan los
permisos efectivos enviados por la API; el alumno no ve administración ni TI.
La entrada `127.0.0.1` redirige a `localhost`, conservando puerto/ruta/parámetros,
para respetar APP_ORIGIN sin relajar la comprobación de origen del servidor.

Por indicación posterior de Roberto se recuperó el dashboard privado como
destino tras el login y en `/`. Muestra el nombre de la sesión y los accesos
del rol, sin contadores ni tickets de ejemplo. Comparte el catálogo de navegación
filtrado con Sidebar; las secciones pendientes mantienen su estado no disponible.
Usuarios/P20 y Permisos/P21 conservan su responsable Jasmine; este paso no los
implementa ni integra su rama.

La interfaz está reconstruida y activa en la única instalación `campusitsm`
de Roberto. Compilación y 25 pruebas de navegador aprobadas; la entrada sin
sesión también se comprobó contra la API real. Los roles se comprobaron con
respuestas de prueba del navegador, sin cambiar cuentas de la base compartida.
Sin migraciones ni integración/publicación en main. Jasmine/Johan deben conservar
estos controles al conectar sus pantallas. Ver
[entrega](entregas/roberto-acceso-navegacion.md).

## Prioridad vigente — primer avance sin adjuntos

Roberto pospone evidencias y Storage para concentrar la presentación en acceso,
registro/consulta de incidencias, calendario manual y administración básica
validada. Ver [PRIMER_AVANCE.md](PRIMER_AVANCE.md). Esta decisión actualiza la
prioridad de la revisión conservada debajo: **el bucket y la carga de archivos
no son una dependencia para avanzar el núcleo de tickets ni otros módulos.**

Siguiente trabajo de coordinación de Roberto: preparar la utilización conjunta
del núcleo de tickets y revisar la entrega de administración; Johan conecta sus
cursos y prueba registro/listado/detalle sin adjuntos. No se ha aplicado una
migración, integrado ramas ni completado el avance por actualizar este plan.

## Revisión de tickets y contrato de evidencias — rama revision-incidencias

Roberto solicitó revisar la migración de Johan y definir evidencias. Trabajo
preparado en `revision-incidencias`, desde main `f4a4457`, integrado como
documentación en esta publicación. La migración de tickets no se aplicó remotamente. Dictamen:
[REVISION_MIGRACION_TICKETS.md](REVISION_MIGRACION_TICKETS.md).
Contrato para Johan: [CONTRATO_EVIDENCIAS.md](CONTRATO_EVIDENCIAS.md).

- Revisión favorable del núcleo y metadatos en `gestion-incidencias@90a2790`:
  35 comprobaciones SQL en PostgreSQL aislado y Prisma válido. Se mantienen los
  once servicios existentes y el código INC-año UTC-24 dígitos hexadecimales.
- Consulta remota de solo lectura: seis migraciones con checksums iguales al
  código, doce tablas de negocio; Ticket/TicketAttachment todavía ausentes.
  Rol API, esquema y SSL verificados. No se aplicó migración ni se escribieron
  datos de prueba en la base compartida.
- Antes de habilitar carga, Johan debe añadir en otra migración el máximo de
  5242880 bytes. El SQL inicial solo limita el tamaño a valores positivos.
- Contrato definido: un archivo opcional PNG/JPEG/PDF, hasta 5 MiB; JSON/Base64
  con protección actual, descarga autorizada por NestJS y PUT idempotente.
  Supabase Storage privado común es la recomendación concreta; no se creó
  el bucket ni se entregó una credencial de servidor. Falta su habilitación.
- Las ramas de compañeros no se modificaron. Consentimiento/auditoría conservan
  su responsable; esta revisión no implementa sus módulos ni inicia semana 2.

## Consulta de cursos propios — punto 1 integrado en main

Roberto autorizó implementar únicamente este punto y después publicar e integrar
su entrega en main el 11 de noviembre. Implementación `498d410`, desde main
`69a6907fb0b8ecf5fd5148e584aabb37c05b8895`, integrada conservando su historia.
Se añadieron GET `/academic/me/courses` y
`/academic/me/sections?courseId=…`, con identidad de sesión, paginación y filtrado
por asociaciones propias e institución. No hay tablas ni migraciones nuevas.

Contrato para Johan: [CONTRATO_CURSOS_PROPIOS.md](CONTRATO_CURSOS_PROPIOS.md).
Le corresponde conectar el selector de su formulario y conservar General sin
curso. La revisión de migración y el contrato de adjuntos están preparados en
la rama indicada arriba; la implementación de archivos y aplicación remota siguen pendientes;
consentimiento/auditoría global mantienen su responsable. Este punto no cierra
la semana 1 del equipo ni inicia CSV/SLA/predicción.

Verificación: 29 pruebas de identidad/calendario aprobadas en PostgreSQL
descartable, compilación API y tipos web aprobados. Detalle y estado de revisión
local en [la entrega](entregas/roberto-semana-01-cursos-propios.md).

Ramas de compañeros comprobadas en GitHub antes de publicar el 11 de noviembre:
Johan `gestion-incidencias@90a2790`, Jasmine `administracion-usuarios@a5a8059`.
Jasmine tiene avances posteriores a la revisión inicial de cursos propios;
esta publicación no los integra ni modifica sus ramas. Sus entregas no están
integradas en main. El estado de infraestructura y accesos del 7 de noviembre se conserva
debajo; no acredita por sí solo aceptaciones posteriores.

## Base de negocio trasladada y conectada para Roberto

Supabase CampusITSM, organización exclusiva CampusITSM (exhurkcxcrjlskvldchp),
esquema privado campusitsm; proyecto npjibnlxepiwfermtcmo conservado tras traslado.
Se aplicaron las seis migraciones Prisma, se copiaron las 12 tablas con verificación
de conteos/contenido, conservando UUID, permisos y sesiones de Roberto. Auth/storage
no se sobrescribieron. Base local detenida y volumen conservado; respaldos privados
restaurados correctamente en PostgreSQL descartable.

Docker normal inicia web/api/predictions en localhost:8080. Migrar es un comando
manual, con credencial separada. La API no puede crear tablas ni escribir el
historial; comprueba las migraciones requeridas al iniciar. Sesiones y PKCE tienen
ámbito por instalación y claves propias. No compartir claves de cifrado.

[Operación](OPERACION_SUPABASE.md), [coordinación](COORDINACION_SUPABASE.md),
[registro BD](REGISTRO_CAMBIOS_BD.md) y
[entrega](entregas/roberto-semana-01-base-compartida.md).

## Código en main y accesos pendientes

Roberto autorizó publicar en main el 7 de noviembre de 2026. Se integraron
identidad 8b02d6f, coordinación 1b84ba8/13c6cc7, transición 864413a y entrega
de colaboradores 478ea0f, partiendo de origin/main 02d10f5. Comprobar el SHA
actual al sincronizar. Las ramas propias se retiran solo tras verificar la
integración completa; front-vistas se conserva. Ver
[entrega de publicación](entregas/roberto-publicacion-identidad-supabase.md).

Johan/Jasmine: invitaciones Developer enviadas en la organización gratuita
exclusiva CampusITSM; Roberto sigue Owner. Roberto informó que una invitación fue aceptada; falta
identificar/verificar el resto y entregar configuración privada. El código común
ya se obtiene de main. VEXOR permanece en RobertoC1006. El conector de este chat
aún necesita autorizar CampusITSM; panel y aplicación funcionan. Ver
[COLABORADORES_SUPABASE.md](COLABORADORES_SUPABASE.md).

SMTP para confirmaciones fuera del equipo Supabase pendiente; no desactivar
confirmación ni crear cuentas ficticias. Consentimiento/auditoría global y P20/P21
siguen a cargo de Jasmine sobre la identidad común.

## Reparto y autonomía vigentes

| Persona | Trabajo y dependencias |
| --- | --- |
| Roberto | P01/identidad/permisos comunes, infraestructura, calendario/configuración, predicción y notificaciones. Identidad/transición publicadas en main; acompañar conexión de compañeros y contratos pendientes |
| Johan | P02–P08, incidencias/prioridad/atención/clasificación y evolución de componentes. Reutilizar identidad y calendario |
| Jasmine | P09–P12/P15/P20–P23, administración con servicios comunes, consentimiento/auditoría, constancias/privacidad/reportes |

Cada integrante hace frontend/backend/pruebas de su módulo. Con sus accesos,
puede crear tablas/columnas/índices compatibles nuevos dentro del plan sin permiso
por cambio: validar, migración en Git, registro y aviso. Consultar antes partes
comunes, otros módulos o incompatibilidades. No borrar tablas/datos ni duplicar
login/catálogos. Git separa código; la base compartida recibe cambios inmediatamente.
Ver datos/tablas no requiere reconstruir Docker; consumir nuevas funciones sí
puede requerir actualizar código/modelo y reconstruir esa aplicación.

## Funcional y pruebas

- Roberto comprobó registro/confirmación/login y autorizó su primer administrador.
  Tras el traslado, se verificaron su sesión real, el evento conservado y Crear evento.
- 22 pruebas PostgreSQL de identidad/calendario/proveedor pasaron, incluido el control de conexiones y la de
  dos instalaciones con claves distintas: mismo usuario y evento, sin usar/borrar
  sesiones o flujos PKCE ajenos. Proveedor sustituido exclusivamente en pruebas.
- Respaldo inicial y final restaurados en PostgreSQL 17 descartable; contenido de
  las 12 tablas comparado dentro de la transacción de importación.
- Base visual/calendario en main mediante PR #1/#2; DM Sans/Manrope y Phosphor
  portados de casos-gestion, según DISENO_COMPONENTES.md.
- /academic/me/events existe; contexto/factor/SLA, CSV, tickets, PDF, IA y pronóstico
  siguen pendientes. No se inició otra semana ni se eligió proveedor de IA.

Una instalación de trabajo campusitsm en 8080; conservar volúmenes. Las pruebas
se aíslan y cierran sus contenedores. Los archivos/modelos siguen siendo locales.
Los ZIP son documentación regenerable, sin secretos, y no sustituyen el código
ni acreditan integración. Revisar Git, contratos y el plan propio antes de avanzar.

## Avance de Johan — Semana 1 de incidencias — 12 de noviembre de 2026

En `gestion-incidencias` se conectó P03 al contrato ya integrado de cursos
propios (`GET /academic/me/courses` y `GET /academic/me/sections?courseId=...`).
El cliente conserva `allPages` y los tipos de `lib/api/academic`; General no
consulta cursos y envía `scope: general` con curso/sección nulos. Curso exige un
curso asociado a la sesión, permite sección opcional y limpia la selección al
cambiar de curso. Estados vacíos y errores de consulta se muestran por separado,
con reintento y preservación del formulario. El servidor sigue derivando titular
e institución de la sesión y valida la asociación al crear el reporte.

P02–P05 mantienen el recorrido existente de tickets: creación con código y
estado inicial `registrado`/clasificación `pendiente`, listado y detalle del
titular, paginación/búsqueda y misma respuesta 404 para tickets ajenos o
inexistentes. Se mantiene la clave de idempotencia al reintentar la misma
solicitud. Se añadieron casos Playwright para los alcances General y Curso y para
limpiar la sección al cambiar de curso.

Verificación de código disponible en esta sesión: compilación de API, generación
de OpenAPI y tipos web, `tsc --noEmit` del frontend y cinco pruebas unitarias de
tickets aprobaron. `git diff --check` pasó. Los recorridos Playwright, los
alcances con base local, el 404 HTTP entre dos cuentas y persistencia tras
reinicio quedan pendientes de ejecución en Compose local. La última salida
compartida por Johan mostraba API reiniciándose, mientras PostgreSQL y Python
estaban saludables; el contenedor `migrate` reflejaba una ejecución de cinco
días antes. La migración de permisos `20261111000100_role_permissions` es
posterior, por lo que debe aplicarse y verificarse primero en PostgreSQL local.
No usar esta indicación para apuntar a Supabase.

La revisión técnica previa de Roberto para la migración inicial de tickets está
registrada en [REVISION_MIGRACION_TICKETS.md](REVISION_MIGRACION_TICKETS.md),
incluidas 35 comprobaciones PostgreSQL descartables. En esta sesión no se pudo
repetirlas porque el entorno de ejecución no tenía Docker disponible. No se
modificó ni aplicó la migración de tickets a la base compartida.

El contrato de evidencias ya está publicado, pero el bucket privado compartido
y su configuración de servidor siguen sin habilitarse: carga/descarga no forman
parte de este avance. `ticket.created` continúa como futura integración de
Jasmine y no bloquea la creación ni introduce auditoría paralela. Detalle:
[entrega de Johan, Corte 4](entregas/johan-semana-01-corte-04.md).

## Seguimiento personal de incidencias — responsable asignado — 19 de noviembre

En `gestion-incidencias`, el detalle personal de `GET /tickets/:id` ahora
incluye `assigneeName` cuando existe una asignación. La búsqueda limita el
responsable a la institución del titular y no expone su UUID en la respuesta
personal. P06 muestra el nombre o indica que aún no hay responsable. El detalle
operativo también filtra la consulta del nombre por institución y conserva en
el selector el responsable actual al recargar.

OpenAPI y tipos web se regeneraron desde NestJS. Las compilaciones de API y web
pasaron. No se añadieron ni ejecutaron pruebas en este corte, no hubo cambios de
esquema ni migraciones y no se accedió a Supabase PostgreSQL. Siguen pendientes
el ajuste manual de categoría/servicio, el acuerdo del mecanismo de actualización
por eventos y la revisión integral de P06–P08. Adjuntos e IA permanecen aplazados.

## Resumen personal y filtros de incidencias — 20 de noviembre

En `gestion-incidencias`, P02 consulta los conteos propios de tickets por estado
desde `GET /tickets/summary`; P05 presenta filtros Todas/Activas/Resueltas y el
filtro Activas agrupa registros pendientes y en atención. El resumen se limita
al titular e institución autenticados. Se actualizó OpenAPI, tipos web y los
contratos de tickets; no se modificó Prisma ni se generó una migración.

Compilaron API y web y `git diff --check` pasó. No se ejecutaron pruebas
automatizadas ni se conectó a Supabase PostgreSQL. La validación visual y de
datos en la base local sigue pendiente mientras Supabase Auth esté pausado.
La tarjeta de constancia reciente depende de la entrega de Jasmine y no se
simuló con datos ficticios.

## Corrección manual y seguimiento P06 — 20 de noviembre

En `gestion-incidencias`, TI puede corregir el servicio de una incidencia
abierta mediante una acción versionada con motivo. El catálogo proviene del
mismo módulo usado por P03; la corrección queda en `TicketChange` y no altera
urgencia, puntaje ni plazos. API y web compilaron. La cuenta de estudiante
disponible mostró correctamente acceso denegado a la vista de TI; la acción
operativa queda pendiente de comprobación visual con una cuenta autorizada.

P06 consulta las etiquetas del servicio para mostrar su nombre legible y
presenta la prioridad junto al estado cuando ya existe una evaluación. Se
reconstruyó la web con `compose.local.yml` y se comprobó en el navegador un
ticket propio registrado, con servicio «Equipo de cómputo», contexto pendiente
y plazos aún no definidos. No se generaron ni ejecutaron migraciones.
