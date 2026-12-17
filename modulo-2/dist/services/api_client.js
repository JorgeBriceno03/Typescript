"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerRecurso = obtenerRecurso;
const estudiantes = [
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
const asignaturas = [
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
function obtenerRecurso(endpoint) {
    return new Promise((resolve, reject) => {
        let datos;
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
        const respuesta = {
            codigoEstado: 200,
            exito: true,
            datos: datos
        };
        resolve(respuesta);
    });
}
