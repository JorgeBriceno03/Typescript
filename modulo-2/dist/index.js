"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const api_client_1 = require("./services/api_client");
async function probarAPI() {
    try {
        const respuestaEstudiantes = await (0, api_client_1.obtenerRecurso)("/estudiantes");
        console.log(respuestaEstudiantes);
        const respuestaAsignaturas = await (0, api_client_1.obtenerRecurso)("/asignaturas");
        console.log(respuestaAsignaturas);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
    }
}
probarAPI();
