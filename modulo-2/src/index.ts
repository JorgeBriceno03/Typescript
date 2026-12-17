import { obtenerRecurso } from "./services/api_client";
import type { Estudiante } from "./domain/types/Estudiante";
import type { Asignatura } from "./domain/types/Asignatura";

async function probarAPI(): Promise<void> {

    try {

        const respuestaEstudiantes =
            await obtenerRecurso<Estudiante[]>("/estudiantes");

        console.log(respuestaEstudiantes);

        const respuestaAsignaturas =
            await obtenerRecurso<Asignatura[]>("/asignaturas");

        console.log(respuestaAsignaturas);

    } catch (error) {

        if (error instanceof Error) {
            console.error(error.message);
        }

    }

}

probarAPI();