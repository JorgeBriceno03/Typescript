export function calcularMedia(numeros: number[]): number | null {

    if (numeros.length === 0) {
        return null;
    }

    let suma: number = 0;

    for (const numero of numeros) {
        suma += numero;
    }

    return suma / numeros.length;
}

export function calcularMediana(numeros: number[]): number | null {

    if (numeros.length === 0) {
        return null;
    }

    const ordenado: number[] = [...numeros].sort((a, b) => a - b);

    const mitad: number = Math.floor(ordenado.length / 2);

    if (ordenado.length % 2 === 0) {
        return (ordenado[mitad - 1] + ordenado[mitad]) / 2;
    }

    return ordenado[mitad];
}

export function filtrarAtipicos(array: number[] ,limite: number): number[] {

    if (limite < 0) {
        throw new Error("El límite no puede ser negativo");
    }

    const media = calcularMedia(array);

    if (media === null) {
        return [];
    }

    const resultado: number[] = [];

    for (const numero of array) {

        if (Math.abs(numero - media) <= limite) {
            resultado.push(numero);
        }

    }

    return resultado;
}