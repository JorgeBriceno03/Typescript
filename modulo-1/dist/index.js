"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const math_utils_js_1 = require("./math-utils.js");
const numeros = [10, 12, 14, 48];
console.log("Array original:", numeros);
console.log("Media:", (0, math_utils_js_1.calcularMedia)(numeros));
console.log("Mediana:", (0, math_utils_js_1.calcularMediana)(numeros));
console.log("Sin atípicos:", (0, math_utils_js_1.filtrarAtipicos)(numeros, 15));
// Pruebas de casos límite
console.log("Media vacía:", (0, math_utils_js_1.calcularMedia)([]));
console.log("Mediana vacía:", (0, math_utils_js_1.calcularMediana)([]));
console.log("Filtro vacío:", (0, math_utils_js_1.filtrarAtipicos)([], 15));
