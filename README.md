# CRM no WhatsApp — criado com o Muse

Um CRM kanban simples e completo, criado conversando com o **Meta Muse pelo WhatsApp** e aberto em **Espaços**, tanto no app do WhatsApp quanto no app do Muse. Este repositório é o material do aluno do tutorial **“Meta Muse Criou um CRM no WhatsApp com Kanban”**: tem o prompt para recriar o mesmo app no seu Muse e o código React completo para rodar localmente.

> Como funciona: você **instala e comanda pelo WhatsApp** (pede, o Muse atualiza) e **abre o Kanban em Espaços nos dois apps**. No WhatsApp: conversa com o Muse → perfil/menu do Muse → **Espaços → CRM no WhatsApp**. No app do Muse: ícone do Muse → **Espaços → CRM no WhatsApp**.

## O que o CRM faz

- **Várias pipelines configuráveis** (começa com Pipeline Padrão e Vendas), com etapas editáveis: criar, renomear, excluir e reordenar.
- **Cards** com contato, responsável, valor, labels, notas, histórico e **tarefas dentro do card**, com prazo e progresso.
- **Labels com CRUD** em Configurações (nome e cor), chips coloridos e criação rápida no formulário.
- **Busca, filtros e totais** numa área retrátil no topo, fechada por padrão; só a seta abre e fecha.
- **Colunas sempre visíveis**, inclusive vazias, mesmo com filtro ativo. Em tela grande o sistema ocupa a janela inteira.
- **Arrastar e soltar** em tela maior: mover entre colunas e **reordenar a prioridade** dentro da coluna, com linha de inserção. No celular, botão **Mover** e chips de etapas sincronizados com a rolagem.
- **Formulário de nova demanda pensado para o celular**: cabe na largura, rola na vertical e o botão Criar demanda fica fixo no rodapé.
- Comandos pelo WhatsApp no espaço do Muse: criar card, mover de etapa, criar e concluir tarefa, adicionar nota, perguntar o que vence hoje ou está atrasado.

Os cards que vêm de exemplo são **100% fictícios** e marcados com a label `exemplo`. Apague quando começar a usar com seus dados.

## Caminho 1 — Recriar no Muse pelo WhatsApp (recomendado para o aluno)

1. Abra o arquivo [`prompt-aluno.txt`](prompt-aluno.txt).
2. Copie o prompt inteiro e cole na sua conversa com o Muse no WhatsApp. O prompt manda o Muse **ler o código-fonte deste repositório arquivo por arquivo** e recriar exatamente esse app, em vez de criar a partir de instruções resumidas.
3. Quando o CRM ficar pronto, abra em **Espaços** no WhatsApp e no app do Muse e teste com os comandos do fim do arquivo (também em [`docs/comandos-whatsapp.txt`](docs/comandos-whatsapp.txt)).
4. Confira item a item com [`docs/checklist.txt`](docs/checklist.txt). Se algo sair diferente, use os prompts prontos de [`docs/correcoes.txt`](docs/correcoes.txt).

Passo a passo detalhado: [`docs/como-recriar.md`](docs/como-recriar.md).

## Caminho 2 — Rodar o código localmente

Pré-requisito: Node.js 18 ou mais novo.

```bash
git clone https://github.com/andrealencar/crm-no-whatsapp-muse.git
cd crm-no-whatsapp-muse
npm install
npm run dev
```

Abra o endereço que o Vite mostrar (normalmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura do repositório

```text
.
├── prompt-aluno.txt          # prompt para colar no Muse pelo WhatsApp
├── docs/
│   ├── como-recriar.md       # passo a passo para o aluno
│   ├── comandos-whatsapp.txt # comandos de teste e de uso
│   ├── correcoes.txt         # prompts prontos para corrigir desvios
│   ├── checklist.txt         # conferência final
│   ├── modelo-de-dados.md    # entidades e ações que o Muse expõe
│   ├── icones.md             # ícones exatos usados na tela (sem biblioteca, sem emoji)
│   ├── icones/               # SVG de cada ícone usado na tela
│   ├── controles.md          # seletores e inputs exatos (fundo, borda, altura, seta)
│   └── referencias/          # 10 imagens de referência do layout (tela grande e celular) para conferir o visual
├── index.html
├── package.json
└── src/
    ├── main.tsx              # entrada do React
    ├── App.tsx               # quadro, cards, arrastar, formulários, configurações
    ├── styles.css            # visual escuro azul-marinho/coral, mobile e desktop
    ├── types.ts              # modelo de dados (pipeline, etapa, card, label…)
    ├── crm.ts                # regra de mover/reordenar cards (prioridade)
    └── seed.ts               # dados fictícios de exemplo
```

## Como os dados são salvos

São três situações diferentes:

- **CRM original em Espaços:** os dados ficam no banco do espaço do Muse. É esse CRM que você abre no WhatsApp e no app do Muse e comanda pela conversa no WhatsApp. Ele não usa o `localStorage` do navegador.
- **Link público de compartilhamento:** ao usar **Compartilhar**, o Muse publica uma cópia do CRM com banco de dados próprio. A cópia começa com as pipelines, etapas, cards, labels e tarefas que existiam no momento do compartilhamento — por isso elas aparecem mesmo em uma janela anônima, sem login. Depois disso, os dados se separam: mudanças no CRM original não aparecem na cópia pública, mudanças na cópia pública não voltam para o original e os dados nunca sincronizam entre os dois. Atualizações de código da cópia só entram quando você sincroniza manualmente.
- **Código deste repositório rodando localmente:** com `npm run dev`, os dados ficam no `localStorage` do navegador. Essa versão serve para estudar, testar e adaptar, mas não sincroniza entre aparelhos nem recebe comandos do WhatsApp.

> Antes de divulgar um link público, revise o que estava no CRM quando ele foi compartilhado. Qualquer pessoa com o link pode ver aquela cópia dos dados. Não compartilhe uma cópia feita a partir de um CRM com dados reais de clientes.

## Limitações honestas da versão local

- **Persistência local:** nesta versão, os dados ficam no `localStorage` do navegador, como explicado acima.
- **Comandos do WhatsApp** dependem das ações que o espaço do Muse expõe; a lista equivalente está em [`docs/modelo-de-dados.md`](docs/modelo-de-dados.md) para quem for recriar ou adaptar.
- Não há login, usuários múltiplos nem integração com Chatwoot ou outro sistema — de propósito, para o tutorial ser simples para iniciantes.

## Licença de uso

Material educacional do canal **@empreendedorserial**. Use, adapte e recrie o seu CRM; se publicar a sua versão, credite o tutorial.
