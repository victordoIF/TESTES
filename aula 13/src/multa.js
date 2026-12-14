// Multa por atraso na devolução de livros da biblioteca do campus (sistema fictício).
// Escreva o código AQUI, sempre DEPOIS de um teste vermelho.


export function calcularMulta({ diasAtraso, reserva = false }) {

    if (reserva) {
        return diasAtraso * 2;
    }

    const multa = diasAtraso * 0.5;

    if (multa > 10) {
        return 10;
    }

    return multa;
}