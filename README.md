Aleix Bonet - AC6 Pizarra Colaborativa Node Backend

## Pizarra Colaborativa Node Backend
Este proyecto consiste en el desarrollo de un servidor en Node.js que permite 
la comunicación en tiempo real entre múltiples usuarios utilizando Socket.IO. 
El servidor actúa como intermediario entre los clientes para sincronizar los 
trazos realizados en una pizarra colaborativa.

El objetivo de esta actividad es comprender cómo funciona la comunicación 
en tiempo real mediante eventos y cómo un servidor puede gestionar múltiples 
clientes conectados simultáneamente.

El servidor recibe los eventos de dibujo enviados por los clientes y los 
retransmite al resto de usuarios conectados para mantener sincronizado el 
canvas en todos los navegadores.


## Funcionalidades
El servidor incluye las siguientes funcionalidades principales:
- Aceptar conexiones de múltiples clientes mediante Socket.IO.
- Recibir eventos de dibujo desde los clientes.
- Retransmitir los eventos a todos los usuarios conectados.
- Gestionar el evento de limpieza del canvas.
- Mantener un historial de trazos para sincronizar nuevos usuarios.
- Enviar el estado actual del canvas a los clientes al conectarse.


## Eventos gestionados
El servidor gestiona los siguientes eventos:

- draw:start  
Recibe el inicio de un trazo y lo retransmite.

- draw:move  
Recibe los movimientos del trazo y los retransmite.

- draw:end  
Recibe el final del trazo y lo retransmite.

- clear  
Recibe la orden de limpiar el canvas y la envía a todos los clientes.

- connection  
Se ejecuta cuando un nuevo cliente se conecta.

- init  
Se envía al cliente con el historial de trazos al conectarse.


## Tecnologías utilizadas
Para el desarrollo de este proyecto se han utilizado las siguientes tecnologías:
- Node.js como entorno de ejecución.
- Express para la creación del servidor HTTP.
- Socket.IO para la comunicación en tiempo real entre cliente y servidor.
- CORS para permitir la conexión desde el frontend.


## Instalación del proyecto
Para ejecutar este proyecto es necesario tener Node.js instalado en el sistema.
Primero se deben instalar las dependencias del proyecto ejecutando el siguiente 
comando dentro de la carpeta del proyecto:

npm install


## Ejecución del proyecto
Una vez instaladas las dependencias, se puede iniciar el servidor 
con el siguiente comando:

npm run dev

Después de ejecutar este comando, el servidor estará disponible en:

http://localhost:3000


## Funcionamiento del servidor
El servidor actúa como un intermediario entre los clientes:

- Cuando un usuario dibuja, el cliente envía eventos al servidor.
- El servidor recibe estos eventos y los retransmite al resto de usuarios.
- Todos los clientes actualizan su canvas con la información recibida.
- Cuando un nuevo usuario se conecta, recibe el historial de trazos para 
  reconstruir el dibujo existente.


## Estructura del proyecto

El proyecto está organizado de forma sencilla para facilitar su comprensión.

**src**
- app.js

- app.js contiene la configuración del servidor Express, la conexión con 
  Socket.IO y la gestión de todos los eventos en tiempo real.