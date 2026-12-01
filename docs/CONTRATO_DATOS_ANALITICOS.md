# Preparación analítica de P22

GET /api/v1/demand/dataset usa sesión canónica y exige conjuntamente
reports:read:institution y audit:read:institution, además de cuenta activa.
La institución procede de la sesión, nunca de parámetros del navegador.
Respuesta privada Cache-Control: no-store. No hay escrituras ni migraciones.

Reutiliza DemandService.observed, el mismo origen de datos del pronóstico.
Solo devuelve filas {date,count}, fuente operacional, zona America/Lima,
unidad tickets/day, cobertura y fecha de preparación. Excluye isDemo.
No entrega personas, UUID, cursos, secciones, descripciones, archivos ni eventos
individuales. La agregación elimina identificadores directos; no es una garantía
universal contra reidentificación por información externa.

Sin cobertura declarada devuelve unavailable con rows vacío. Los ceros solo se
completan dentro de la cobertura ya declarada y hasta ayer en Lima, con el límite
histórico del servicio existente. No se inventa eficacia de un modelo ni se
exige el mínimo de 126 días para descargar observaciones; ese mínimo corresponde
al entrenamiento/evaluación del pronóstico.

P22 ofrece preparación/descarga JSON solo con ambos permisos. Esta función no
publica una política, no acepta consentimiento ni modifica los datos operativos.
El texto vigente y su aceptación se conservan como funciones separadas.

Pruebas: analytical-dataset.test.cjs comprueba alcance, exclusión de datos,
permisos insuficientes y ausencia de cobertura. La validación HTTP autenticada y
la regeneración de OpenAPI deben completarse cuando estén disponibles todas las
dependencias de la API.
