import {
    calcularMedia,
    calcularMediana,
    filtrarAtipicos
} from "./math-utils.js";

const numeros: number[] = [10, 12, 14, 48];

console.log("Array original:", numeros);
console.log("Media:", calcularMedia(numeros));
console.log("Mediana:", calcularMediana(numeros));
console.log("Sin atípicos:", filtrarAtipicos(numeros, 15));

// Pruebas de casos límite

console.log("Media vacía:", calcularMedia([]));
console.log("Mediana vacía:", calcularMediana([]));
console.log("Filtro vacío:", filtrarAtipicos([], 15));