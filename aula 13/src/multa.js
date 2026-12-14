// Multa por atraso na devolução de livros da biblioteca do campus (sistema fictício).
// Escreva o código AQUI, sempre DEPOIS de um teste vermelho.

export function calcularMulta({ diasAtraso, reserva = false }) {

    if (!Number.isInteger(diasAtraso) || diasAtraso < 0) {
        throw new RangeError("Dias de atraso devem ser inteiros e não negativos");
    }

    if (reserva) {
        return Math.min(diasAtraso * 2, 20);
    }

    const diasCobrados = Math.max(diasAtraso - 2, 0);

    return Math.min(diasCobrados * 0.5, 10);
}