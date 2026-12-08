TP11 - Reemplazo completo de reservas desde la web

Descripción del proyecto

Este proyecto corresponde al Trabajo Práctico N.º 11. Es una continuación del TP10, desarrollado con Node.js, Express y MongoDB.

El objetivo principal es incorporar la posibilidad de editar y reemplazar completamente una reserva desde la interfaz web, recuperando previamente sus datos y permitiendo modificarlos.

La aplicación permite administrar reservas de salas, consultar información y realizar operaciones mediante una API REST.

Tecnologías utilizadas

Node.js

Express

MongoDB Atlas

Mongoose

EJS

express-ejs-layouts

Morgan

dotenv

Nombre del proyecto

tp-11-salas-web-completa-mongodb

Base de datos

Motor: MongoDB Atlas

Base de datos: reservas_salas_u11

Colección: reservas

Instalación y configuración

1. Instalar las dependencias

Desde la terminal, dentro de la carpeta del proyecto, ejecutar:

npm ci

2. Configurar las variables de entorno

Crear un archivo .env a partir de .env.example.

Configurar los siguientes valores:

PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://USUARIO:PASSWORD@CLUSTER/reservas_salas_u11

Reemplazar los datos de ejemplo por las credenciales correspondientes de MongoDB Atlas.

Importante: el archivo .env contiene información privada y no debe subirse al repositorio.

3. Verificar la conexión con MongoDB

Ejecutar:

node --env-file=.env scripts/comprobar-conexion.js

4. Verificar la sintaxis del proyecto

Ejecutar:

npm run check

5. Iniciar el servidor

Ejecutar:

node --env-file=.env src/index.js

La aplicación estará disponible en:

http://localhost:3000

Funcionalidades de la aplicación

Gestión de reservas desde la web

La aplicación permite:

Visualizar el listado de reservas.

Consultar el detalle de una reserva.

Crear nuevas reservas.

Acceder al formulario de edición.

Recuperar los datos actuales de una reserva.

Modificar todos los campos de una reserva.

Reemplazar completamente una reserva.

Cancelar la edición sin guardar los cambios.

Validar los datos ingresados.

Mostrar mensajes de error cuando los datos no son válidos.

Reemplazo completo de reservas

Se incorporó la edición completa desde la interfaz web.

El formulario recupera los datos existentes y permite modificar los siguientes siete campos:

estudiante

email

sala

fecha

turno

personas

estado

Cuando los datos son válidos, la aplicación utiliza el servicio reemplazar y redirige al detalle de la reserva actualizada.

Reglas de validación

Los datos de una reserva deben cumplir las siguientes condiciones:

El nombre del estudiante es obligatorio.

El correo electrónico es obligatorio y debe contener @.

La sala debe ser una de las permitidas.

La fecha es obligatoria.

El turno debe ser Mañana, Tarde o Noche.

La cantidad de personas debe ser un número entero entre 1 y 6.

El estado debe ser pendiente o confirmada.

El reemplazo debe contener exactamente los siete campos establecidos.

Si los datos no son válidos, se informa el error y se conservan los valores ingresados para facilitar su corrección.

API REST

Se conserva la API desarrollada en el TP10.

Método

Ruta

Función

GET

/api/reservas

Consultar reservas

GET

/api/reservas/:id

Consultar una reserva

POST

/api/reservas

Crear una reserva

PUT

/api/reservas/:id

Reemplazar completamente una reserva

PATCH

/api/reservas/:id

Modificar parcialmente una reserva

DELETE

/api/reservas/:id

Eliminar una reserva

El método PUT permite reemplazar los siete campos de una reserva existente.

Rutas principales de la aplicación web

Método

Ruta

Función

GET

/reservas

Mostrar el listado

GET

/reservas/nueva

Mostrar el formulario de creación

POST

/reservas

Crear una reserva

GET

/reservas/:id

Mostrar el detalle

GET

/reservas/:id/editar

Mostrar el formulario de edición

POST

/reservas/:id/editar

Guardar el reemplazo completo

La edición web utiliza POST para enviar el formulario y realiza el reemplazo completo mediante el servicio correspondiente.

Pruebas realizadas

Se realizaron pruebas de funcionamiento utilizando el navegador, Postman y MongoDB Atlas.

Entre las verificaciones realizadas se encuentran:

Inicio correcto del servidor.

Conexión con MongoDB Atlas.

Visualización del listado de reservas.

Creación de una reserva.

Acceso al detalle de una reserva.

Recuperación de los datos en el formulario de edición.

Modificación de los siete campos.

Guardado correcto de los cambios.

Redirección al detalle de la reserva actualizada.

Cancelación de la edición sin guardar modificaciones.

Validación de correo electrónico.

Validación de la cantidad de personas.

Rechazo de datos incorrectos mediante la API PUT.

Verificación de los cambios almacenados en MongoDB Atlas.

Herramientas de prueba

Se utilizó Postman para probar las solicitudes de la API REST.

Colección de Postman:

TP11 - Reservas de salas

Consideraciones finales

El TP11 amplía el funcionamiento del TP10 incorporando el reemplazo completo de reservas desde la interfaz web.

Se mantiene la estructura de la aplicación, la conexión con MongoDB Atlas y las funcionalidades de consulta y administración de reservas desarrolladas anteriormente.

El proyecto permite integrar el desarrollo del backend, la persistencia de datos, la validación de información y la interacción con el usuario mediante formularios web.