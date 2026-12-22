# Ícones exatos do CRM

Use **somente** os ícones desta lista, exatamente como estão aqui. O CRM **não usa biblioteca de ícones** (nada de Lucide, Font Awesome, Material Icons etc.) e **não usa emoji** como ícone. São caracteres de texto e um único SVG inline, os mesmos do código em `src/App.tsx` e `src/styles.css`. Não troque por ícones parecidos, não acrescente ícone onde o código não tem e não remova nenhum.

## Lista completa

| Ícone | Onde entra | Código exato |
|---|---|---|
| `⚙` | Botão Configurações, no topo, ao lado do seletor de pipeline | Caractere `⚙` (U+2699) dentro de `<button className="btn-ghost" aria-label="Configurações" title="Configurações">⚙</button>` |
| `⌄` | Seta da área retrátil fechada (abre busca, filtros e totais) | Caractere `⌄` (U+2304), botão `btn-ghost chevron`, `aria-label="Abrir filtros"` |
| `⌃` | Seta da área retrátil aberta (fecha a área) | Caractere `⌃` (U+2303), mesmo botão, `aria-label="Fechar filtros"` |
| Ponto vermelho | Indicador de filtro ativo, sobre a seta da área retrátil | `<span className="filter-dot" />` — círculo de 7×7px, `border-radius: 50%`, fundo `#ff6b5e`, posicionado no canto superior direito do botão da seta |
| `+ Nova` | Botão de nova demanda no topo | Texto literal `+ Nova` no botão `btn-new` |
| `+` | Botão de nova demanda no cabeçalho de cada coluna | Caractere `+` em `<button className="btn-ghost small" aria-label="Nova demanda em {etapa}">+</button>` |
| Pessoa (SVG) | Ao lado do nome do responsável, no topo do card | SVG inline abaixo, 12×12px |
| Ponto colorido | Dentro de cada chip de label no card, antes do nome da label | `<i style={{ background: corDaLabel }} />` — círculo de 7×7px, `border-radius: 50%`, na cor da label |
| `✕` | Fechar modal (canto superior direito) e excluir tarefa na lista de tarefas do card | Caractere `✕` (U+2715) em botão `btn-ghost`, `aria-label="Fechar"` no modal |
| `✓` | Cor selecionada nos seletores de cor de label (criação rápida, criar e editar label em Configurações) | Caractere `✓` (U+2713) dentro do botão `swatch` da cor escolhida; nas outras cores, vazio |
| `↑` | Subir etapa em Configurações → Pipelines e etapas | Caractere `↑` (U+2191) em `<button className="btn-ghost small" aria-label="Subir etapa">↑</button>`, desabilitado na primeira etapa |
| `↓` | Descer etapa em Configurações → Pipelines e etapas | Caractere `↓` (U+2193) em `<button className="btn-ghost small" aria-label="Descer etapa">↓</button>`, desabilitado na última etapa |
| Checkbox nativo | Concluir/reabrir tarefa dentro do card | `<input type="checkbox">` padrão do navegador, sem ícone customizado |
| Seta nativa do `select` | Seletor de pipeline no topo e filtros de responsável/label | Seta padrão do `<select>` do navegador, sem ícone customizado |

## SVG do responsável (único ícone desenhado)

Arquivo solto: [`icones/icone-responsavel.svg`](icones/icone-responsavel.svg). No código ele entra inline, exatamente assim:

```tsx
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></svg>
```

Ele fica dentro de `<span className="card-owner">`, antes do nome do responsável, com `gap: 4px`, cor `#93a9c9` e fonte de 11px (`.card-owner` em `src/styles.css`). A cor do traço vem de `currentColor`, ou seja, a mesma cor do texto do responsável.

## Estilo dos botões de ícone

Todos os ícones de texto ficam em botões `btn-ghost`: fundo transparente, borda transparente de 1px, cor `#c7d5ea`, `border-radius: 9px`, `padding: 7px 10px`; no hover, fundo `#16233c`. A variante `small` usa `padding: 4px 8px` e fonte de 12px. Botão desabilitado fica com `opacity: .35`.

## O que não fazer

- Não instalar nem importar biblioteca de ícones.
- Não usar emoji (🔍, ⚙️ com seletor de variação, 📅, 👤 etc.) no lugar dos caracteres acima. Repare: a engrenagem é `⚙` puro, sem o seletor de variação de emoji.
- Não desenhar avatar com inicial, ícone de calendário, lupa de busca ou qualquer outro ícone que não esteja nesta lista: a busca é só o campo com o placeholder, a data do card é só texto e o responsável é o SVG de pessoa + nome.
- Não trocar `Mover` e `Detalhes` (botões de texto no card, no celular) por ícones.
