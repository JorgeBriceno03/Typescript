import type { Estudiante } from "../domain/types/Estudiante";
import type { Asignatura } from "../domain/types/Asignatura";
import type { RespuestaAPI } from "../domain/types/RespuestaApi";

const estudiantes: Estudiante[] = [
    {
        id: 1,
        nombre: "Jorge",
        apellido: "Briceño",
        email: "jorge@example.com"
    },
    {
        id: 2,
        nombre: "Carlos",
        apellido: "García",
        email: "carlos@example.com"
    }
];

const asignaturas: Asignatura[] = [
    {
        id: 1,
        nombre: "Programación",
        creditos: 6
    },
    {
        id: 2,
        nombre: "Bases de datos",
        creditos: 6
    }
];

export function obtenerRecurso<T>(
    endpoint: string
): Promise<RespuestaAPI<T>> {

    return new Promise((resolve, reject) => {

        let datos: unknown;

        switch (endpoint) {

            case "/estudiantes":
                datos = estudiantes;
                break;

            case "/asignaturas":
                datos = asignaturas;
                break;

            default:
                reject(new Error("Recurso no encontrado"));
                return;
        }

        const respuesta: RespuestaAPI<T> = {
            codigoEstado: 200,
            exito: true,
             datos: datos as T
          };

        resolve(respuesta);

    });

}