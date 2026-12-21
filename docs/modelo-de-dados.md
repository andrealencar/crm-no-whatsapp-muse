# Modelo de dados e ações do CRM

Referência para quem vai recriar o CRM no Muse ou adaptar o código. No espaço do Muse, os dados ficam no banco do painel; na versão local deste repositório, ficam no `localStorage` do navegador, com o mesmo formato (`src/types.ts` e `src/seed.ts`).

## Entidades

### Pipeline
| Campo | Tipo | Descrição |
| --- | --- | --- |
| `id` | texto | Identificador único |
| `name` | texto | Ex.: Pipeline Padrão, Vendas, Suporte |

### Etapa (stage)
| Campo | Tipo | Descrição |
| --- | --- | --- |
| `id` | texto | Identificador único |
| `pipelineId` | texto | Pipeline dona da etapa |
| `name` | texto | Ex.: Backlog, Em andamento, Concluído |
| `position` | número | Ordem da coluna no quadro |

### Label
| Campo | Tipo | Descrição |
| --- | --- | --- |
| `id` | texto | Identificador único |
| `name` | texto | Único, sem diferenciar maiúsculas/minúsculas; nunca vazio |
| `color` | texto | Cor do chip (hex) |

Labels iniciais: `campanha`, `conteúdo`, `exemplo`, `lead`, `proposta`.

### Card
| Campo | Tipo | Descrição |
| --- | --- | --- |
| `id` | texto | Identificador único |
| `pipelineId` / `stageId` | texto | Onde o card está |
| `title` | texto | Título da demanda |
| `contact` | texto | Contato ou empresa |
| `owner` | texto | Responsável |
| `value` | número ou nulo | Valor opcional em R$ |
| `labelIds` | lista de texto | Labels aplicadas |
| `position` | número | Prioridade dentro da coluna (0 = topo) |
| `createdAt` | data/hora | Criação |

### Tarefa (task)
| Campo | Tipo | Descrição |
| --- | --- | --- |
| `id` / `cardId` | texto | Identificador e card dono |
| `title` | texto | O que fazer |
| `due` | data | Prazo (`AAAA-MM-DD`) |
| `done` | booleano | Concluída ou não |

### Nota (note) e Histórico (history)
| Campo | Tipo | Descrição |
| --- | --- | --- |
| `id` / `cardId` | texto | Identificador e card dono |
| `text` | texto | Nota do usuário ou evento automático (criado, movido, tarefa concluída…) |
| `createdAt` | data/hora | Quando aconteceu |

### Estado geral
Além das listas acima, guarde `lastPipelineId` para reabrir na última pipeline usada.

## Regras de comportamento

- Todas as etapas da pipeline selecionada aparecem como colunas, inclusive vazias, mesmo com busca/filtro ativo.
- Trocar de pipeline limpa busca e filtros.
- Card novo, botão Mover (celular) e comando pelo WhatsApp entram **no fim** da coluna de destino.
- Arrastar em tela maior respeita a posição de inserção (topo, meio, fim, coluna vazia) e grava a nova `position` de todos os cards afetados.
- Excluir label tira a label dos cards, sem apagar card nenhum, e pede confirmação.
- Excluir etapa move os cards dela para a primeira etapa restante da pipeline.
- Excluir pipeline exclui suas etapas, cards, tarefas, notas e histórico, com confirmação.

## Ações que o Muse precisa expor (comandos pelo WhatsApp)

Para o aluno comandar pelo WhatsApp, o espaço do Muse precisa destas operações:

| Ação | O que faz |
| --- | --- |
| `resumo` | Totais por pipeline/etapa, valor total, tarefas de hoje e atrasadas |
| `buscarCards` | Busca por título, contato, responsável ou label, na ordem de prioridade |
| `criarCard` | Cria card (pipeline, etapa, contato, responsável, valor, labels, nota inicial); entra no fim da coluna |
| `moverCard` | Move para outra etapa/pipeline, opcionalmente antes de um card específico (`beforeCardId`) para definir prioridade |
| `editarCard` | Altera título, contato, responsável, valor e labels |
| `excluirCard` | Exclui card com tarefas, notas e histórico (confirmar antes) |
| `criarPipeline` / `renomearPipeline` / `excluirPipeline` | CRUD de pipelines |
| `criarEtapa` / `renomearEtapa` / `excluirEtapa` / `reordenarEtapas` | CRUD de etapas, sempre nomeando a pipeline |
| `adicionarNota` | Acrescenta nota ao card |
| `criarTarefa` / `concluirTarefa` / `reabrirTarefa` / `excluirTarefa` | CRUD de tarefas do card |
| `tarefasDeHoje` / `tarefasAtrasadas` | Lista tarefas abertas vencendo hoje ou atrasadas |
| `listarLabels` / `criarLabel` / `renomearLabel` / `recolorirLabel` / `excluirLabel` | CRUD de labels (excluir pede confirmação) |

Toda mutação relevante registra um evento no histórico do card.
