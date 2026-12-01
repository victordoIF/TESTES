// Sua missão: automatize as operações do README, uma por vez, e rode a cada passo.
import { test, expect } from "@playwright/test";

const NOME = "Seu Nome";
const DIGITO = 0;                     // último dígito da sua matrícula
const CONCLUIR = DIGITO % 5;          // posição da tarefa a concluir (a primeira é 0)
const EXCLUIR = (DIGITO + 1) % 5;     // posição da tarefa a excluir

test("minha missão", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");
  const itens = page.getByTestId("todo-item");

  // Operação 1: adicione 5 tarefas (a primeira com o seu NOME)

  // Operação 2: verifique que há 5 tarefas e o texto "5 items left"

  // Operação 3: conclua a tarefa CONCLUIR
  // Dica: itens.nth(CONCLUIR).getByRole("checkbox").check()

  // Operação 4: clique em Completed e verifique que só ela aparece

  // Operação 5: volte para All e exclua a tarefa EXCLUIR
  // Dica: passe o mouse (hover) para o botão Delete aparecer

  // Operação 6: edite a última tarefa da lista (duplo clique, novo texto, Enter)
  // Dica: itens.last().getByRole("textbox", { name: "Edit" })

  // Operação 7: recarregue a página e verifique que tudo continua lá

  // Operação 8: tire a captura de tela
  // Dica: page.screenshot({ path: "evidencia.png" })
});
