# Laboratório de TDD: multas da biblioteca

A biblioteca do campus (fictícia) quer calcular a multa por atraso na devolução de livros. Você vai construir a função `calcularMulta` **guiado por testes**.

## Preparação

Node.js 22.12 ou mais recente.

```bash
npm install
npm run tdd
```

`npm run tdd` deixa o Vitest rodando: a cada vez que você salva um arquivo, os testes rodam de novo. Para rodar uma vez só: `npm test`.

## O ciclo

1. **Vermelho:** escreva **um** teste em `tests/multa.test.js`. Rode e veja falhar.
2. **Verde:** escreva em `src/multa.js` o **mínimo** de código para ele passar.
3. **Refatore:** melhore o código (e os testes) sem mudar o comportamento. Tudo continua verde.
4. Volte ao passo 1 com o próximo teste.

## Regras da biblioteca (Parte 1)

`calcularMulta({ diasAtraso, reserva })` devolve a multa em reais.

- **R1.** Devolução no prazo (0 dias de atraso): sem multa.
- **R2.** Livro comum: R$ 0,50 por dia de atraso.
- **R3.** Livro comum: a multa máxima é R$ 10,00.
- **R4.** Livro de reserva (`reserva: true`): R$ 2,00 por dia, com máximo de R$ 20,00.
- **R5.** `diasAtraso` negativo ou não inteiro: lança `RangeError`.

Dica: `expect(() => calcularMulta({ diasAtraso: -1 })).toThrow(RangeError)`.

## Diário do TDD

Anote cada ciclo:

| Ciclo | Teste (nome) | Falhou antes? | O que mudou no código | Refatorei? |
|---|---|---|---|---|
| 1 | devolução no prazo não tem multa | sim | `return 0` | não |
| 2 | livro comum cobra multa por dia de atraso | sim | `return diasAtraso * 0.5` | não |
| 3 | livro comum tem limite maximo da multa | sim | limitei a multa a 10 reais usando if | não |
| 4 | multa diária de livro reservado | sim | adicionei um if para cobrar R$ 2,00 por dia de atraso em livros reservados | não |
| 5 | limite da multa de livro reservado | sim | limitei a multa de livros reservados a R$ 20,00 | não |
| 6 | validação de dias negativos | sim | adicionei um if com RangeError quando os dias de atraso são negativos | não |
| 7 | validação de dias não inteiros | sim | utilizei Number.isInteger para lançar RangeError quando os dias de atraso não são inteiros | não |
| 8 | tolerância de dois dias para livros comuns | sim | ajustei os testes anteriores e implementei a tolerância de dois dias para livros comuns, mantendo as regras dos livros reservados | não |
| final | refatoração do código | não se aplica | unifiquei as validações e simplifiquei os cálculos utilizando Math.min e Math.max. os 11 testes continuaram passando | sim |

## Parte 2 — Mudança de requisito

**R6.** Livros comuns possuem dois dias de tolerância.
A multa começa a ser cobrada a partir do terceiro dia
de atraso. Livros reservados não possuem tolerância.

## Resultado final

- 6 regras de negócio implementadas.
- 8 ciclos de TDD realizados.
- 11 testes aprovados.
- Refatoração concluída sem falhas nos testes.
- Evidências disponíveis na pasta `evidencias`.

## Desafio

Publique no GitHub com o workflow `.github/workflows/testes.yml` e faça um commit a cada ciclo **verde**. A aba *Actions* vai mostrar o histórico.
