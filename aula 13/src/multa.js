// Multa por atraso na devolução de livros da biblioteca do campus (sistema fictício).
// Escreva o código AQUI, sempre DEPOIS de um teste vermelho.

export function calcularMulta({ diasAtraso, reserva = false }) {

    if (diasAtraso < 0) {
        throw new RangeError("Dias de atraso não podem ser negativos");
    }

    if (!Number.isInteger(diasAtraso)) {
        throw new RangeError("Dias de atraso devem ser inteiros");
    }

    if (reserva) {
        const multaReserva = diasAtraso * 2;

        if (multaReserva > 20) {
            return 20;
        }

        return multaReserva;
    }

    if (diasAtraso <= 2) {
        return 0;
    }

    const multa = (diasAtraso - 2) * 0.5;

    if (multa > 10) {
        return 10;
    }

    return multa;
}