"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularMedia = calcularMedia;
exports.calcularMediana = calcularMediana;
exports.filtrarAtipicos = filtrarAtipicos;
function calcularMedia(numeros) {
    if (numeros.length === 0) {
        return null;
    }
    let suma = 0;
    for (const numero of numeros) {
        suma += numero;
    }
    return suma / numeros.length;
}
function calcularMediana(numeros) {
    if (numeros.length === 0) {
        return null;
    }
    const ordenado = [...numeros].sort((a, b) => a - b);
    const mitad = Math.floor(ordenado.length / 2);
    if (ordenado.length % 2 === 0) {
        return (ordenado[mitad - 1] + ordenado[mitad]) / 2;
    }
    return ordenado[mitad];
}
function filtrarAtipicos(array, limite) {
    if (limite < 0) {
        throw new Error("El límite no puede ser negativo");
    }
    const media = calcularMedia(array);
    if (media === null) {
        return [];
    }
    const resultado = [];
    for (const numero of array) {
        if (Math.abs(numero - media) <= limite) {
            resultado.push(numero);
        }
    }
    return resultado;
}
