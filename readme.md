# TypeScript — Fundamentos y arquitectura

Repositorio de prácticas de TypeScript orientado al aprendizaje del tipado estático, modelado de datos, programación asíncrona y reutilización de código mediante genéricos.

## Objetivos

- Comprender los fundamentos de TypeScript.
- Aplicar el tipado estático en modo estricto.
- Desarrollar funciones reutilizables.
- Modelar entidades mediante interfaces y tipos.
- Trabajar con uniones discriminadas.
- Implementar servicios genéricos.
- Gestionar operaciones asíncronas mediante promesas.
- Organizar el código separando responsabilidades.

## Tecnologías utilizadas

| Tecnología   | Descripción                               |
| ------------ | ----------------------------------------- |
| TypeScript   | Lenguaje principal del proyecto.          |
| Node.js      | Entorno de ejecución.                     |
| npm          | Gestor de dependencias.                   |
| TSX          | Ejecución directa de archivos TypeScript. |
| TSC          | Compilador y comprobador de tipos.        |
| Git y GitHub | Control de versiones.                     |

## Estructura del proyecto

```text
typescript/
├── modulo-1/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── modulo-2/
│   ├── src/
│   │   ├── domain/
│   │   │   └── types/
│   │   │       ├── Estudiante.ts
│   │   │       ├── Asignatura.ts
│   │   │       ├── Matricula.ts
│   │   │       └── RespuestaAPI.ts
│   │   ├── services/
│   │   │   ├── ReporteService.ts
│   │   │   └── api-client.ts
│   │   └── index.ts
│   ├── docs/
│   │   └── arquitectura.md
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

## Módulo 1 — Fundamentos de TypeScript

El primer módulo se centra en los fundamentos del lenguaje mediante la implementación de funciones matemáticas y estadísticas.

### Funcionalidades

| Función             | Descripción                                                                   |
| ------------------- | ----------------------------------------------------------------------------- |
| `calcularMedia()`   | Calcula la media aritmética de un conjunto de números.                        |
| `calcularMediana()` | Calcula el valor central de un conjunto de números.                           |
| `filtrarAtipicos()` | Filtra los valores que superan una distancia determinada respecto a la media. |

### Conceptos aplicados

- Tipos primitivos.
- Arrays tipados.
- Tipado de parámetros y valores de retorno.
- Tipos unión.
- Funciones.
- Operador spread.
- Ordenación de arrays.
- Control de valores nulos.
- Configuración estricta de TypeScript.
- Importación y exportación de módulos.

## Módulo 2 — Modelado de datos y genéricos

El segundo módulo consiste en el desarrollo de un sistema sencillo de gestión universitaria que permite representar estudiantes, asignaturas y estados de matrícula, además de simular peticiones a una API.

### Entidades

**Estudiante**

- Identificador de solo lectura.
- Nombre.
- Apellido.
- Correo electrónico.

**Asignatura**

- Identificador de solo lectura.
- Nombre.
- Número de créditos.

### Estados de matrícula

Mediante uniones discriminadas se representan los diferentes estados de una matrícula.

| Estado     | Descripción                                               |
| ---------- | --------------------------------------------------------- |
| ACTIVA     | Contiene las asignaturas que está cursando el estudiante. |
| SUSPENDIDA | Contiene el motivo de la suspensión.                      |
| FINALIZADA | Contiene la nota media obtenida.                          |

La función `generarReporte()` identifica el estado de la matrícula y genera un mensaje descriptivo utilizando una estructura `switch`.

### Servicio de datos genérico

El servicio `api-client.ts` simula el acceso a una API mediante promesas y `setTimeout`.

Los recursos disponibles son:

| Endpoint simulado | Descripción                      |
| ----------------- | -------------------------------- |
| `/estudiantes`    | Obtiene la lista de estudiantes. |
| `/asignaturas`    | Obtiene la lista de asignaturas. |

La interfaz genérica `RespuestaAPI<T>` establece una estructura común para las respuestas:

```typescript
interface RespuestaAPI<T> {
    codigoEstado: number;
    exito: boolean;
    datos: T;
    errores?: string[];
}
```

Ejemplo de utilización:

```typescript
const respuesta = await obtenerRecurso<Estudiante[]>(
    "/estudiantes"
);

console.log(respuesta.datos);
```

Los datos se almacenan temporalmente en memoria. No se utiliza una base de datos ni se realizan peticiones HTTP reales.

### Conceptos aplicados

- Interfaces y tipos personalizados.
- Propiedades `readonly`.
- Uniones discriminadas.
- Tipos literales.
- Type narrowing.
- Genéricos.
- Tipo `unknown`.
- Aserciones de tipo.
- Promesas.
- `async` y `await`.
- Gestión de errores mediante `try/catch`.
- Separación de responsabilidades.

## Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone git@github.com:JorgeBriceno03/Typescript.git
cd Typescript
```

### Ejecutar el módulo 1

```bash
cd modulo-1
npm install
npx tsx src/index.ts
```

### Ejecutar el módulo 2

Desde la raíz del repositorio:

```bash
cd modulo-2
npm install
npx tsx src/index.ts
```

## Comprobación de tipos

Cada módulo dispone de su propia configuración de TypeScript.

Para comprobar que no existen errores de tipado, ejecutar desde el directorio del módulo correspondiente:

```bash
npx tsc --noEmit
```

Para compilar el proyecto:

```bash
npx tsc
```

Los archivos JavaScript generados se almacenarán en el directorio `dist/`.

## Configuración de TypeScript

Ambos módulos utilizan una configuración basada en:

- ECMAScript 2022.
- Sistema de módulos NodeNext.
- Modo estricto habilitado.
- Directorio de código fuente `src/`.
- Directorio de compilación `dist/`.

## Documentación

La documentación técnica del segundo módulo se encuentra en:

- [Arquitectura del módulo 2](./modulo-2/docs/arquitectura.md)

En ella se explica el modelo de datos, las decisiones de arquitectura, el uso de interfaces, las uniones discriminadas y los genéricos.

## Estado del proyecto

- [x] Módulo 1 — Fundamentos de TypeScript.
- [x] Módulo 2 — Modelado de datos y genéricos.

## Autor

**Jorge Briceño**

Estudiante de Desarrollo de Aplicaciones Web (DAW).

GitHub: [JorgeBriceno03](https://github.com/JorgeBriceno03)
