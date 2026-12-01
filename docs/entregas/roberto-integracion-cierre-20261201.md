# Integración del cierre del equipo — 1 de diciembre de 2026

Estado: candidato preparado; validación integral y publicación en main pendientes.
Roberto autorizó completar los seis puntos e integrar en main. V6 debe conservarse.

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

## Bloqueos actuales y continuación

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
