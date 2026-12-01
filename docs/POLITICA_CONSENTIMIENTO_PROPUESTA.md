# Propuesta de política para el prototipo CampusITSM

Estado: borrador para revisión de Roberto y Jasmine. No es una versión publicada
ni una aceptación de ningún usuario. Roberto indicó el 01/12/2026 el responsable,
contacto, canal y plazo que siguen. Falta revisar el procedimiento operativo y
aprobar/publicar una versión. No se debe afirmar cumplimiento legal certificado.

## Texto propuesto

CampusITSM es un prototipo académico de mesa de ayuda. Utiliza tu perfil,
asignaciones académicas y reportes para registrar incidencias, establecer su
prioridad, permitir su seguimiento y documentar la atención. Los registros
operativos incluyen las acciones necesarias para auditoría y, cuando corresponda,
la emisión de una constancia verificable.

El responsable del prototipo es Roberto. Puedes solicitar acceso, rectificación
o eliminación de tus datos escribiendo a rocsrrisi@gmaiil.com, el correo y canal
indicados por Roberto. Para este entorno de prueba, se propone conservar tickets,
adjuntos, registros de auditoría y constancias durante 24 horas. El punto de inicio
del plazo y el tratamiento de copias de respaldo y verificaciones posteriores
deben quedar definidos antes de publicar esta política.

Las evidencias de incidencias son opcionales. Evita incluir contraseñas, datos
de otras personas u otra información que no sea necesaria para explicar la
incidencia. Los archivos se almacenan de forma privada cuando esa función está
habilitada; la aplicación comprueba titular e institución antes de entregarlos.

La clasificación asistida utiliza Groq y envía señales técnicas de vocabulario
cerrado. No envía el texto completo del reporte ni los archivos al clasificador.
Las propuestas pueden requerir revisión humana. Los pronósticos se procesan
mediante el servicio Python del proyecto a partir de conteos y variables técnicas,
sin nombres, correos ni contenido de los archivos.

La preparación analítica proporciona conteos diarios institucionales sin
identificadores directos. No elimina ni altera los tickets operativos y no hace
público su historial. El acceso a los datos y a la auditoría depende de los
permisos efectivos de cada cuenta.

El sistema registra la versión de esta política que aceptas y la fecha del
servidor. La aceptación requiere una acción explícita; no se registra por
visitar la pantalla ni se realiza en tu nombre.

## Pendiente antes de publicar

- Responsable: Roberto; contacto y canal: rocsrrisi@gmaiil.com, transcrito
  exactamente como lo confirmó el usuario. No se ha comprobado la entrega de correo.
- Plazo indicado: 24 horas para tickets, adjuntos, auditoría y constancias.
  Definir desde qué evento se cuenta, copias de respaldo y respuesta del QR tras
  el vencimiento; el sistema actual preserva constancias/auditoría y no implementa
  una eliminación programada. Esta decisión para el borrador no autoriza borrar
  los datos existentes ni modificar migraciones históricas.
- Definir atención de solicitudes y alcance de uso de los datos de prueba.
- Revisar y aprobar el texto con los responsables del proyecto.
- Registrar una nueva ConsentVersion mediante el procedimiento versionado,
  conservar versiones anteriores y probar el cambio de versión concurrente.
