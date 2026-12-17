# Arquitectura del módulo 2

## Objetivo

El objetivo de este módulo es desarrollar un sistema sencillo de gestión universitaria utilizando TypeScript, aplicando interfaces, uniones discriminadas, genéricos y programación asíncrona.

## Modelo de datos

El sistema está compuesto por dos entidades principales:

- **Estudiante:** contiene el identificador, nombre, apellido y correo electrónico del estudiante.
- **Asignatura:** contiene el identificador, nombre y número de créditos de la asignatura.

En ambas entidades se utiliza `readonly` en el identificador para evitar su modificación accidental.

## Interfaces y tipos

Se utilizan interfaces para definir la estructura de las entidades, estableciendo las propiedades obligatorias y sus respectivos tipos.

Por otro lado, se utiliza `type` para crear la unión `EstadoMatricula`, ya que permite combinar diferentes interfaces en un único tipo.

## Uniones discriminadas

La matrícula puede encontrarse en tres estados:

- ACTIVA: contiene las asignaturas que está cursando el estudiante.
- SUSPENDIDA: contiene el motivo de la suspensión.
- FINALIZADA: contiene la nota media obtenida.

La propiedad `tipo` permite identificar el estado de la matrícula. Gracias a esta propiedad, TypeScript puede determinar qué atributos están disponibles en cada caso.

La función `generarReporte()` utiliza un `switch` para generar un mensaje descriptivo según el estado de la matrícula.

## Genéricos

La interfaz `RespuestaAPI<T>` permite establecer una estructura común para las respuestas del servicio de datos.

Mediante el genérico `T`, podemos devolver diferentes tipos de datos sin necesidad de crear una interfaz de respuesta para cada entidad.

La función `obtenerRecurso<T>()` también utiliza genéricos para reutilizar la lógica de acceso a los diferentes recursos.

## Programación asíncrona

El servicio de datos simula peticiones a una API mediante promesas y `setTimeout`.

Se utiliza `resolve()` cuando el recurso solicitado existe y `reject()` cuando no se encuentra.

Desde el archivo principal se utiliza `async` y `await` para gestionar las respuestas, junto con `try/catch` para controlar los errores.

## Organización del código

El proyecto se divide en diferentes carpetas según sus responsabilidades:

- `domain/types`: contiene las interfaces y los tipos del dominio.
- `services`: contiene la lógica de generación de reportes y acceso a datos.
- `docs`: contiene la documentación del proyecto.
- `index.ts`: es el punto de entrada de la aplicación y permite comprobar su funcionamiento.

## Conclusión

El uso de TypeScript permite detectar errores de tipado durante el desarrollo, mejorar la organización del código y facilitar su mantenimiento.

Los genéricos permiten reutilizar estructuras y funciones, mientras que las uniones discriminadas ayudan a representar correctamente los diferentes estados de una entidad.

El servicio utiliza datos simulados y aserciones de tipo, por lo que no realiza una validación estricta de los datos durante la ejecución.