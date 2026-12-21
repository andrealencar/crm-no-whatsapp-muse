# Como recriar o CRM no seu Muse, pelo WhatsApp

Você não precisa programar. O CRM é criado conversando com o Muse e fica salvo em um painel do Muse, que você abre no celular ou no computador. Pelo WhatsApp você comanda: criar card, mover de etapa, criar tarefa, perguntar o que vence hoje.

## Antes de começar

- Tenha o Muse conectado no seu WhatsApp.
- Reserve uns 10 minutos: criar, testar os comandos e conferir a tela.

## Passo 1 — Cole o prompt

1. Abra o arquivo [`../prompt-aluno.txt`](../prompt-aluno.txt).
2. Copie o prompt inteiro (da linha “Crie um CRM para mim…” até “…como eu comando pelo WhatsApp.”).
3. Cole na conversa com o Muse no WhatsApp e envie.

O prompt já traz todas as correções que fizemos durante a gravação do tutorial: menu retrátil fechado por padrão, colunas vazias sempre visíveis, arrastar para reordenar prioridade, formulário no celular com scroll e botão acessível, e nada de barra de comandos na tela.

## Passo 2 — Abra o painel

Quando o Muse terminar, ele mostra o painel do CRM. Abra e confira:

- As pipelines **Pipeline Padrão** e **Vendas** existem.
- Os cards de exemplo estão marcados com a label `exemplo`.
- No celular, os chips de etapas aparecem em cima das colunas; em tela grande, não.

## Passo 3 — Teste comandando pelo WhatsApp

Envie um comando de cada vez (lista completa em [`comandos-whatsapp.txt`](comandos-whatsapp.txt)):

1. `O que vence hoje no CRM?`
2. `Cria um card chamado Teste em Vendas`
3. `Adiciona no card Teste a tarefa ligar amanhã`
4. `Move o card Teste para a próxima etapa`
5. `Cria uma label chamada urgente, na cor vermelha`
6. `Cria uma pipeline chamada Suporte, com as etapas Novo, Em andamento e Concluído, e me mostra as três colunas`

## Passo 4 — Teste na tela

- **Tela maior:** arraste um card para cima e para baixo dentro da coluna. A linha azul mostra onde ele vai cair. Recarregue e confirme que a ordem de prioridade continua.
- **Celular:** abra **+ Nova**, role o formulário na vertical até o fim e confirme que **Criar demanda** continua visível e clicável no rodapé.
- **Configurações (engrenagem):** crie uma label, edite nome e cor, exclua uma label de teste e veja que nenhum card some.

## Passo 5 — Confira e corrija

Passe o [`checklist.txt`](checklist.txt). Se algum item sair diferente do vídeo, copie o prompt correspondente de [`correcoes.txt`](correcoes.txt) e cole no WhatsApp — são as correções reais que usamos na gravação.

## Passo 6 — Comece a usar

Apague os cards de exemplo, crie suas pipelines (ex.: Vendas, Suporte, Conteúdo) e passe a comandar pelo WhatsApp no dia a dia: “cria um card…”, “move…”, “o que está atrasado?”.

## Quer rodar o código?

Este repositório também traz o app em React para rodar localmente (`npm install && npm run dev`). Nessa versão os dados ficam no navegador (`localStorage`) e não recebem comandos do WhatsApp — ela serve para estudar e adaptar. Veja o [README](../README.md).
