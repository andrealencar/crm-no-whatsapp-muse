# Como recriar o CRM no seu Muse, pelo WhatsApp

Você não precisa programar. O CRM é criado conversando com o Muse pelo WhatsApp e fica salvo em um espaço do Muse, que você abre em **Espaços** tanto no app do WhatsApp quanto no app do Muse. Pelo WhatsApp você também comanda: criar card, mover de etapa, criar tarefa, perguntar o que vence hoje.

## Antes de começar

- Tenha o Muse conectado no seu WhatsApp.
- Reserve uns 10 minutos: criar, testar os comandos e conferir a tela.

## Passo 1 — Cole o prompt

1. Abra o arquivo [`../prompt-aluno.txt`](../prompt-aluno.txt).
2. Copie o prompt inteiro (da linha “Quero que você recrie exatamente o CRM…” até “…como comando pelo WhatsApp.”).
3. Cole na conversa com o Muse no WhatsApp e envie.

O prompt não descreve o app por instruções: ele manda o Muse **ler o código-fonte deste repositório arquivo por arquivo** (HTML, React, estilos, modelo de dados e seed) e recriar exatamente esse código como espaço do Muse, adaptando só a persistência e as ações de comando pelo WhatsApp. Se algum arquivo não abrir, o prompt manda parar e avisar qual faltou, em vez de inventar.

## Passo 2 — Abra nos dois apps

Quando o Muse terminar, abra o CRM nos dois caminhos e confira se é o mesmo Kanban:

- **No WhatsApp:** conversa com o Muse → perfil/menu do Muse → **Espaços → CRM no WhatsApp**.
- **No app do Muse:** ícone do Muse → **Espaços → CRM no WhatsApp**.

Confira:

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

Apague os cards de exemplo, crie suas pipelines (ex.: Vendas, Suporte, Conteúdo), comande pelo WhatsApp no dia a dia (“cria um card…”, “move…”, “o que está atrasado?”) e abra o Kanban em Espaços no WhatsApp ou no app do Muse.

## Quer rodar o código?

Este repositório também traz o app em React para rodar localmente (`npm install && npm run dev`). Nessa versão os dados ficam no navegador (`localStorage`) e não recebem comandos do WhatsApp — ela serve para estudar e adaptar. Veja o [README](../README.md).
