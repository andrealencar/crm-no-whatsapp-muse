# Ícones exatos do CRM

Use **somente** os ícones desta lista, desenhados em SVG inline, **nestes tamanhos**. Ícone pequeno é erro: confira o tamanho em pixels de cada um contra as imagens de referência antes de entregar. Não use biblioteca de ícones, não use emoji e não use caracteres de texto (`⚙`, `⌄`, `✕` etc.) no lugar dos desenhos. Não acrescente ícone onde a referência não tem e não remova nenhum.

Regra geral de desenho: `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, cor `#dbe7f8` nos botões do topo. Arquivos soltos de cada ícone em [`icones/`](icones/).

## Tamanhos (o ponto que mais desvia)

| Onde | Botão | Ícone |
|---|---|---|
| Topo, tela grande (atualizar, + Nova, engrenagem, seta da área retrátil) | 36×36px, raio 10px, fundo `#16233c`, borda `1px solid #2a4066` | **18×18px** |
| Topo, celular (atualizar, +, engrenagem, seta) | 48×48px, raio 16px, fundo `#16233c`, borda `1px solid #2a4066` | **22×22px** |
| `+` no cabeçalho da coluna | 28×28px, raio 8px, borda `1px solid #2a4066` (celular: 32×32px) | **16×16px** (celular: 18×18px) |
| Fechar modal `×` | 32×32px, raio 9px, borda `1px solid #2a4066` | **16×16px** |
| Lupa dentro da busca | — (dentro do campo, à esquerda) | **16×16px**, cor `#7e95b8` |
| Pessoa ao lado do responsável no card | — | **14×14px** (celular: 16×16px), cor `#93a9c9` |
| Pontinhos de arrastar no card (6 pontos, 2 colunas × 3) | — | **14×14px**, cor `#5f7699` |
| Check da tarefa concluída | círculo de 18×18px coral `#ff6b5e` | **12×12px**, traço branco, largura 3 |
| Seta dos selects (pipeline, responsável, etapa) | — (dentro do campo, à direita) | **16×16px**, cor `#9db2d0` |
| Engrenagem no botão Configurações da área retrátil | botão com texto | **16×16px** |
| Ponto colorido da etapa (cabeçalho da coluna e chip no celular) | — | círculo de **8px** na coluna, **10px** no chip |
| Ponto colorido dentro do chip de label | — | círculo de **7px** na cor da label |
| Ponto vermelho de filtro ativo sobre a seta | — | círculo de **7px**, fundo `#ff6b5e`, canto superior direito do botão |
| Ícone do botão Detalhes no card (celular) | botão de texto em largura total | **16×16px** antes do texto |

## Lista completa, com o desenho de cada um

### Atualizar (topo, primeiro botão depois do seletor de pipeline)
Duas setas curvas formando um círculo. Arquivo: [`icones/icone-atualizar.svg`](icones/icone-atualizar.svg)

```svg
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>
```

No celular, o mesmo desenho com `width="22" height="22"`.

### Mais (topo no celular e cabeçalho da coluna)
Arquivo: [`icones/icone-mais.svg`](icones/icone-mais.svg)

```svg
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
```

Na tela grande o botão do topo é `+ Nova` com texto; no celular é só o `+` desenhado, 22×22px.

### Engrenagem (Configurações, no topo e na área retrátil)
Arquivo: [`icones/icone-engrenagem.svg`](icones/icone-engrenagem.svg)

```svg
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>
```

Engrenagem desenhada, com círculo central e dentes. Nunca o caractere `⚙`.

### Seta da área retrátil (abre/fecha busca, filtros e totais)
Arquivo: [`icones/icone-seta.svg`](icones/icone-seta.svg)

```svg
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
```

Fechada: seta para baixo. Aberta: o mesmo desenho girado 180° (seta para cima). Com filtro ativo, ponto vermelho de 7px no canto superior direito do botão.

### Seta dos selects
Mesmo desenho da seta acima, 16×16px, cor `#9db2d0`, posicionado à direita dentro do campo, com `padding-right: 36px` no select e `appearance: none`. Nunca a seta nativa do navegador.

### Lupa da busca
Arquivo: [`icones/icone-busca.svg`](icones/icone-busca.svg)

```svg
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
```

Dentro do campo de busca, à esquerda, cor `#7e95b8`, com `padding-left: 38px` no input. Placeholder: `Buscar cards...`.

### Pessoa (responsável, no topo do card)
Arquivo: [`icones/icone-responsavel.svg`](icones/icone-responsavel.svg)

```svg
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>
```

Antes do nome do responsável, `gap: 4px`, cor `#93a9c9`. No celular, 16×16px.

### Pontinhos de arrastar (card)
Arquivo: [`icones/icone-arrastar.svg`](icones/icone-arrastar.svg)

```svg
<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="5" r="1.6"/><circle cx="15" cy="5" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="19" r="1.6"/><circle cx="15" cy="19" r="1.6"/></svg>
```

À esquerda do avatar com iniciais do card, cor `#5f7699`.

### Fechar (modal) e excluir tarefa
Arquivo: [`icones/icone-fechar.svg`](icones/icone-fechar.svg)

```svg
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
```

### Check (tarefa concluída e cor de label selecionada)
Arquivo: [`icones/icone-check.svg`](icones/icone-check.svg)

```svg
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
```

Na tarefa: dentro de círculo coral `#ff6b5e` de 18×18px, traço branco. No seletor de cor: dentro do círculo da cor escolhida, cor `#0b1526`.

### Subir/descer etapa (Configurações)
Seta desenhada de 16×16px para cima (`m6 15 6-6 6 6`) e para baixo (`m6 9 6 6 6-6`), em botão de 28×28px com borda. Nunca os caracteres `↑`/`↓`.

### Checkbox de tarefa
Checkbox nativo de 17×17px, `accent-color: #ff6b5e`. Nada de switch.

## O que não fazer

- Não desenhar ícone menor que o tamanho da tabela: ícone de topo com 12–14px está errado, o certo é 18px na tela grande e 22px no celular.
- Não usar caractere de texto nem emoji como ícone (`⚙`, `⌄`, `⌃`, `✕`, `✓`, `↑`, `↓`, 🔍, 📅, 👤).
- Não instalar biblioteca de ícones; são estes SVGs inline.
- Não deixar botão de ícone sem fundo e sem borda: no topo eles são quadrados com fundo `#16233c` e borda `#2a4066`, como nas imagens 01 e 06–10.
