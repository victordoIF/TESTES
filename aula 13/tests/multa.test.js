// Um teste por vez: escreva, veja falhar, faça passar, refatore. Depois, o próximo.
import { describe, test, expect } from "vitest";
import { calcularMulta } from "../src/multa.js";

describe("calcularMulta", () => {
  // Ciclo 1 (pronto para começar): rode "npm run tdd" e veja este teste FALHAR.
  test("devolução no prazo não tem multa", () => {
    expect(calcularMulta({ diasAtraso: 0 })).toBe(0);
  });

  test("livro comum cobra multa por dia de atraso", () => {
    expect(calcularMulta({ diasAtraso: 3 })).toBe(0.5);
  });

  test("livro comum tem limite maximo da multa", () => {
    expect(calcularMulta({ diasAtraso: 23 })).toBe(10);
  });

  test("livro reservado cobra 2 reais por dia de atraso", () => {
    expect(calcularMulta({
      diasAtraso: 3,
      reserva: true
    })).toBe(6);
  });

  test("livro reservado tem limite maximo da multa", () => {
    expect(calcularMulta({
        diasAtraso: 11,
        reserva: true
    })).toBe(20);
  });

  test("dias de atraso negativos geram erro", () => {
    expect(() => calcularMulta({
        diasAtraso: -1
    })).toThrow(RangeError);
  });

  test("dias de atraso nao inteiros geram erro", () => {
    expect(() => calcularMulta({
        diasAtraso: 2.5
    })).toThrow(RangeError);
  });

  test("livro comum com um dia de atraso nao tem multa", () => {
    expect(calcularMulta({ diasAtraso: 1 })).toBe(0);
  });

  test("livro comum com dois dias de atraso nao tem multa", () => {
      expect(calcularMulta({ diasAtraso: 2 })).toBe(0);
  });

  test("livro comum com 21 dias de atraso cobra 9.50", () => {
      expect(calcularMulta({ diasAtraso: 21 })).toBe(9.5);
  });

  test("livro reservado nao possui tolerancia", () => {
      expect(calcularMulta({
          diasAtraso: 1,
          reserva: true
      })).toBe(2);
  });
});
