# 🐾 PetShopVet4Patas

Projeto didático de Programação Orientada a Objetos com TypeScript e MVC simplificado.

## 1. Requisitos

Instale Node.js (versão 22 recomendada, com npm) e Visual Studio Code. Não é necessário banco de dados, extensão específica nem instalação global do TypeScript.

## 2. Executar no VS Code

1. Extraia o ZIP.
2. Abra a pasta PetShopVet4Patas no VS Code (Arquivo > Abrir Pasta).
3. Abra Terminal > Novo Terminal. Confirme que está na pasta que contém package.json.
4. Execute os comandos abaixo, um de cada vez:

```bash
node -v
npm -v
npm install
npm run dev
```

O último comando compila e executa a aplicação. A instalação inicial requer acesso ao registro npm.

Também é possível executar separadamente:

```bash
npm run build
npm start
```

O JavaScript compilado fica em dist/. Não edite esses arquivos: edite os arquivos TypeScript em src/ e compile novamente.

## 3. Estrutura

```text
PetShopVet4Patas/
  src/
    model/
      Cliente.ts
      Animal.ts
      Veterinario.ts
      Servico.ts
      Atendimento.ts
      Pagamento.ts
    controller/
      AtendimentoController.ts
    view/
      AtendimentoView.ts
    main.ts
    testes.ts
  package.json
  tsconfig.json
  .gitignore
  README.md
```

Model representa os dados e estados do atendimento. Controller cria e valida objetos, mantém uma referência de cada tipo e encaminha ações. View apresenta os resultados no terminal. main.ts organiza a demonstração e testes.ts verifica regras automaticamente.

## 4. Como usar

Não existe menu nem entrada interativa. Altere os argumentos das chamadas em src/main.ts para cadastrar outros clientes, animais, profissionais e serviços. Execute npm run dev novamente.

A demonstração usa Mariana, Thor, Dra. Camila e uma consulta de R$ 150. Primeiro apresenta o atendimento em andamento; simula desconto de 10% (R$ 135), altera observações, recusa finalização sem pagamento, recusa pagamento de R$ 100, confirma PIX de R$ 150 e finaliza. Em seguida demonstra a recusa de cancelamento de atendimento finalizado e cria um segundo atendimento para demonstrar cancelamento.

Para alterar dados:

```typescript
controller.cadastrarCliente(1, 'Ana', '123', '99999', 'ana@exemplo.com');
controller.cadastrarAnimal(1, 'Luna', 'Gato', 'SRD', 2, 4.5, 'Fêmea');
controller.cadastrarVeterinario(1, 'Dr. Pedro', 'CRMV-RS 123', 'Clínica Geral', '99999');
controller.cadastrarServico(1, 'Vacinação', 90, 20);
const atendimento = controller.realizarAtendimento(1, '2026-11-30', 'Vacina de rotina');
if (atendimento) {
    controller.registrarPagamento('PIX', 90, '2026-11-30');
    controller.finalizarAtendimento();
    view.exibirAtendimento(atendimento);
}
```

Substitua a sequência de demonstração existente por esse exemplo, mantendo a criação do controller e da view.


## 5. Decisões de implementação

* Todos os quatro desafios extras e o desafio final foram incorporados. A regra final exige pagamento antes da finalização.
* O desconto é apenas uma simulação, não altera o valor original nem o mínimo exigido para pagamento.
* Um pagamento é criado dentro do atendimento (composição) e guardado somente se confirmado. Cancelar atendimento pago, mas ainda não finalizado, é permitido conforme o enunciado; não existe estorno automático.
* Um novo atendimento só substitui o anterior se ele estiver encerrado. Um novo cliente limpa a referência do animal atual, para preservar a associação correta. Cadastros inválidos não substituem cadastros válidos anteriores.
* Idade e peso recebem validação numérica adicional. CPF, CRMV, telefone e email são textos demonstrativos, sem validação documental; datas são strings, sem validação completa de calendário. Os dados são fictícios.
* Não há arrays no código da aplicação, menus, readline-sync, banco de dados ou armazenamento JSON. package.json e tsconfig.json são arquivos obrigatórios de configuração, não arquivos de dados.
* Os dados existem somente em memória; não há histórico, integração financeira ou persistência. O pagamento é simulado, sem transação real.

## 6. Solução de problemas

Se npm não for reconhecido, instale Node.js e reabra o VS Code. Se o TypeScript não for encontrado, execute npm install. Se npm.ps1 for bloqueado no PowerShell, use o perfil Prompt de Comando do terminal do VS Code ou execute npm.cmd em vez de npm. Se dist/main.js não existir, execute npm run build antes de npm start.
