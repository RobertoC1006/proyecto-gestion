# Integración del cierre del equipo — 1 de diciembre de 2026

## Reanudación con accesos operativos — 01/12/2026

Estado: candidato integrado y comprobado en aislamiento, instalado en
localhost:8080; aceptación personal y publicación en main pendientes. La
autorización de Roberto para publicar tras validar sigue vigente.

### Git y conservación

Rama normal `integracion-cierre-equipo-20261201`. Se conservó el candidato local
en `648b3af` y se hicieron merges reales de Johan `32bd4e7` (`5028543`) y Jasmine
`c4c8fde` (`e6d1c8e`); ambos son ancestros comprobados. No se reaplicó el parche,
sobrescribieron ramas ajenas ni incluyeron outputs/ o archivos privados. El
adaptador Groq v6 coincide exactamente con la entrega remota de Johan; no se
repitió su evaluación externa ni se atribuyen métricas nuevas al proveedor.

### Implementación y pruebas

- npm ci API/web desde sus lockfiles, Prisma generado, API/web compilados.
  Se resolvió la ausencia de sharp; queda la advertencia de chunk web >500 kB.
- P22 revisado: guard y servicio exigen ambos permisos efectivos/cuenta activa;
  institución de la sesión, conteos Lima, exclusión de demo y del día incompleto,
  lista cerrada de campos y no-store. DTO de respuesta añadido a OpenAPI; JSON
  y tipos web regenerados, interfaz consume el tipo generado.
- 168 pruebas API aprobadas con las 19 migraciones sobre PostgreSQL descartable,
  cero fallos/omisiones. Incluyen CU01 → resolución → CU02 → verificación
  original/alterado → auditoría/reportes, concurrencia de adjuntos y pruebas HTTP
  nuevas de P22/adjuntos con sesiones canónicas y proveedores inyectados.
- 68 pruebas Playwright aprobadas contra la instalación con Nginx real; sus
  identidades/respuestas fixture no acreditan aceptación con Supabase Auth.
  Las 17 focalizadas previas también pasaron sobre dist con el runner temporal.
- Cinco pruebas Python aprobadas; datos sintéticos de prueba, sin nueva medición
  de eficacia operacional. npm audit --omit=dev sin avisos en API y web.
- git diff --check aprobado. Los intentos iniciales del nuevo test HTTP fallaron
  por fixtures que excedían longitud del código y omitían permisos protegidos;
  se corrigieron las fixtures, sin relajar restricciones, y la suite final pasó.

### Base compartida y almacenamiento

Migración `20261127000100_ticket_attachment_limits` aplicada manualmente con
campusitsm_migrator y TLS a las 21:01:19.663 UTC (16:01 Lima). Diecinueve
migraciones finalizadas/checksums exactos, cero pendientes; CHECK 5242880 e índice
académico comprobados con migrador y API. Datos conservados: diez tickets,
cuatro demo, una resolución elegible; cero adjuntos, constancias y versiones/
aceptaciones de política. Registro/checksum en REGISTRO_CAMBIOS_BD.
Respaldo privado previo restaurado/verificado únicamente en PostgreSQL temporal.

El conector Supabase sigue sin autorización del proyecto. El panel de propietario
sí conserva sesión autorizada: se inspeccionó el bucket **existente**, sin crearlo
ni modificarlo. Consulta SELECT de solo lectura y pantalla de políticas confirman
`public=false`, `file_size_limit=5242880`, MIME PNG/JPEG/PDF y cero políticas en
storage.objects/storage.buckets. Consulta privada del panel:
`47bc9270-7616-4aab-bbeb-37a4552e3c08`. No se ejecutó DDL por el editor.

SUPABASE_STORAGE_SECRET_KEY no está configurada en la instalación: faltan prueba
de bytes reales, reintento/descarga/integridad/acceso ajeno sobre Storage y
comprobación entre computadoras. No se extrajeron credenciales del navegador ni
se cambió el alcance del conector. GROQ_API_KEY también está ausente; la evidencia
externa v6 de Johan se conserva como histórica, con sus límites originales.

### Instalación y aceptación pendiente

Única instalación campusitsm reconstruida desde el candidato; web/api/predictions
saludables, puerto 127.0.0.1:8080, salud API/database/Python correcta. La respuesta
HTML coincide con dist/index.html; SHA256 de los módulos servidos P22 y Groq
coinciden con los compilados locales. Swagger en vivo incluye el DTO P22 y su
endpoint rechaza anónimos con 401. Sesiones cifradas/configuración y volúmenes
conservados; no se inició otra aplicación de revisión ni PostgreSQL persistente.

Pestaña del navegador preparada en /login. Hace falta login personal de Roberto
y de un titular autorizado con ticket elegible para CU01/CU02 y validación
autenticada de P15/P20–P23. No se cambian roles/contraseñas para facilitarla. La
base tiene cero ConsentVersion: no se publica ni acepta una política por los
usuarios para desbloquear el recorrido. P22 está implementado/probado en
aislamiento, pero su aceptación real sigue pendiente.

Política: **borrador** actualizado con decisiones textuales de Roberto (responsable
Roberto, contacto/canal rocsrrisi@gmaiil.com y 24 horas para tickets, adjuntos,
auditoría/constancias). Falta cerrar operación del plazo, respaldos y QR y revisar
el texto antes de publicarlo. No hay purga automática ni aprobación legal.

Main permanece en be57841; no publicar como cierre aceptado mientras falten las
pruebas personales y el Storage real. Continuar aquí con la autorización existente,
sin repetir builds/tests ya aprobados salvo nuevos cambios o fallos.

Código del candidato publicado y comprobado en
`origin/integracion-cierre-equipo-20261201@c0ce99554c5705791a61420dc0d13f24cf039dcb`.
Main remoto sigue `be57841bd1819898b1c7dda235e7d31da997fc0a`. Sin force push;
ramas del equipo intactas. Cambios de capturas generados por las pruebas se
guardaron en `.local/cierre-20261201-generated-captures` y se restauraron solo
esas siete capturas al original; no se reemplazan evidencias históricas reales
con capturas fixture. outputs/ sigue preexistente, sin añadir ni borrar.

## Antecedente: preparación del chat anterior

## Fuentes

- main remoto comprobado: be57841bd1819898b1c7dda235e7d31da997fc0a.
- Johan: gestion-incidencias@32bd4e7e74f6fd010ab9caa903f23a902cc30c84, dos commits nuevos.
- Jasmine: auditoria-constancias@c4c8fde94ad8f199ca694ed6a395540823a8c969, un commit nuevo.
- Las 50 rutas modificadas por ambas entregas son disjuntas. Se conservaron
  archivos remotos exactos y se añadió el cierre P22 sin tocar v6.
- outputs/ preexistente, archivos privados y migraciones aplicadas conservados.

## Preparación añadida

P22 ahora consulta GET /api/v1/demand/dataset y descarga JSON con fecha/conteo,
reutilizando la agregación operacional existente. Requiere permisos efectivos
de reportes institucionales y auditoría y cuenta activa. No devuelve nombres,
correos, UUID, texto ni archivos; no borra tickets ni fabrica datos sin cobertura.
Contrato en CONTRATO_DATOS_ANALITICOS.md. Dos pruebas de servicio y una UI nuevas.

POLITICA_CONSENTIMIENTO_PROPUESTA.md es un borrador para revisión. Faltan
responsable/contacto y conservación acordados; no se insertó una ConsentVersion
ni se aceptó nada por los titulares. No se sustituyen esas decisiones con mocks.

## Comprobaciones ejecutadas

- Build web integrado aprobado, advertencia conocida de chunk principal >500 kB.
- 17 casos Playwright sobre dist en un servidor temporal de la misma ejecución:
  constancias, privacidad/P22, reportes y tickets. Todos aprobados con API y
  sesiones fixture. El servidor temporal se cerró al finalizar.
- 12 pruebas focalizadas aprobadas: dos P22, nueve clasificador v6, un parser PDF.
- El intento de pruebas de constancias aprobó cinco comprobaciones pero falló
  la que carga AppModule por falta de sharp. No se presenta la suite como verde.
- Build API bloqueado por TS2307 (sharp ausente). npm install falló con
  ENOTFOUND registry.npmjs.org. No se sustituyó ni simuló esa dependencia.
- Primer intento UI usó puerto incorrecto y el siguiente servidor de otra
  ejecución no fue accesible; ambos se detuvieron. La ejecución válida fue
  sobre un servidor estático en el mismo proceso de prueba, con 17/17 aprobadas.
- git diff --check sin errores. Git de solo lectura disponible; fetch no puede
  escribir .git/FETCH_HEAD. No se cambió el índice local ni HEAD.

## Bloqueos del chat anterior y continuación histórica

La publicación del candidato por el conector GitHub también está bloqueada:
create_tree devuelve HTTP 403 Resource not accessible by integration. No se
creó rama remota, commit ni PR; main no se modificó. Los cambios completos
permanecen en el directorio de trabajo, sin stage, para revisión y continuidad.
No intentar otra vía para eludir estos permisos; retomar con una sesión/conexión
autorizada para escribir el repositorio y usar Docker/red.

1. Docker Desktop inicialmente no estaba disponible. Tras abrirlo, su tubería
   responde permission denied para esta sesión. Hace falta un entorno autorizado
   con acceso al motor; no se modificaron sus permisos ni volúmenes.
2. Conector Supabase get_project de CampusITSM devuelve falta de permiso.
   Reautorizar CampusITSM antes de inspeccionar datos/buckets mediante él.
3. Habilitar acceso de red al registro npm para instalar el lockfile, generar
   Prisma, compilar API y regenerar OpenAPI/tipos del nuevo endpoint P22.
4. Repetir validación completa en PostgreSQL descartable, preservando las 18
   migraciones históricas; la nueva de adjuntos solo tiene validación histórica
   documentada por Johan. No se ha aplicado remotamente en esta entrega.
5. Revisar bucket privado/políticas, preparar credencial solo servidor, aplicar
   manualmente la migración con el migrador y después habilitar Storage. Probar
   adjuntos entre dos instalaciones y rechazo de acceso directo. No borrar datos.
6. Probar CU02 con titular/ticket elegible reales y PDF original/alterado; verificar
   P15 contra API real, permisos, consentimiento y auditoría entre módulos.
7. Aprobar/publicar la política mediante historial versionado y aceptación
   explícita de cada titular. No presentar el borrador como política vigente.
8. Revisar mediciones generales con sus límites; no repetir ni modificar v6
   para atribuirle métricas nuevas. La muestra de Johan no prueba el objetivo 85 %.
9. Tras resolver/verificar todo lo anterior, publicar en main con la autorización
   ya dada, conservar historia de ambos, verificar SHA remoto y reconstruir la
   única instalación campusitsm. No eliminar ramas activas del equipo.

La base local vacía citada por Jasmine no demuestra ausencia de datos en Supabase.
Los registros anteriores que dicen que c4c8fde no estaba publicado son históricos.
