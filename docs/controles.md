# Seletores e inputs exatos do CRM

Use **somente** estes controles, com este estilo exato, iguais aos das imagens de referência. Não use o estilo padrão do navegador, do sistema ou da casca do Muse, não use componente de biblioteca de UI e não clareie, arredonde ou mude a altura por conta própria. Seletor e input diferentes destes valores estão errados, mesmo que pareçam parecidos. Onde este documento e `docs/icones.md` conflitarem com `src/styles.css`/`src/App.tsx`, **valem estes documentos e as imagens de referência**.

## Base de todo input, select e textarea

```css
input, select, textarea {
  font: inherit; color: #e8eef7; background: #0c1830;
  border: 1px solid #2a4066; border-radius: 9px; padding: 10px 12px;
  min-height: 38px; width: 100%; min-width: 0; outline: none;
}
input:focus, select:focus, textarea:focus {
  border-color: #5ea8ff; box-shadow: 0 0 0 3px rgba(94,168,255,.25);
}
::placeholder { color: #5f7699; }
```

- Fundo bem escuro `#0c1830`, mais escuro que o fundo do modal/painel (`#16294d`), borda `1px solid #2a4066`, cantos de `9px`, altura mínima de `38px`, texto `#e8eef7`.
- Foco com borda azul `#5ea8ff` e anel azul translúcido, como no campo Título da imagem 03. Sem outline padrão.
- Placeholder cinza-azulado `#5f7699`.
- No celular (até 768px): `font-size: 16px` (evita zoom do iPhone), altura mínima de `48px`, raio de `14px` e padding `12px 14px`, como nas imagens 06–10.

## Select (seletor)

Seta desenhada em SVG de 16×16px, cor `#9db2d0`, à direita dentro do campo (ver `docs/icones.md`). Nunca a seta nativa.

```css
select {
  appearance: none; padding-right: 36px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239db2d0' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 12px center;
}
```

### Seletor de pipeline no topo

Ocupa a largura restante do topo (não é um seletor curto), com o nome da pipeline em seminegrito e a seta à direita:

```css
.pipeline-select {
  flex: 1 1 auto; min-width: 0; font-weight: 600;
  background-color: #16233c; border-radius: 10px; min-height: 38px;
}
@media (max-width: 768px) {
  .pipeline-select { min-height: 48px; border-radius: 16px; font-size: 17px; font-weight: 700; }
}
```

Ao lado dele, nesta ordem: botão atualizar, botão `+ Nova` (no celular só `+`), botão engrenagem e botão seta da área retrátil — quadrados com fundo `#16233c` e borda `#2a4066`, 36×36px na tela grande e 48×48px no celular, ícones de 18px/22px (ver `docs/icones.md`).

### Selects dos formulários e do filtro

Pipeline, Etapa, Responsável e o filtro de responsável da área retrátil usam a base acima, em largura total da coluna do formulário. O filtro de responsável fica em linha própria, com o botão `Limpar` ao lado, como na imagem 02.

## Busca da área retrátil

Input em largura total, com lupa desenhada de 16×16px dentro do campo, à esquerda:

```css
.search { position: relative; }
.search svg { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #7e95b8; }
.search input { padding-left: 38px; }
```

Placeholder exato: `Buscar cards...`.

## Rótulo e agrupamento dos campos

```css
.field { display: grid; gap: 6px; min-width: 0; }
.field-label { font-size: 12px; font-weight: 600; color: #c7d5ea; }
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 768px) { .field-row { grid-template-columns: 1fr; } }
```

Rótulo em caixa normal (não maiúsculo), 12px, acima do campo — como `Título *`, `Pipeline`, `Etapa`, `Contato (nome)`, `Responsável`, `E-mail do contato`, `Telefone / WhatsApp`, `Labels`, `Valor (R$, opcional)` e `Nota inicial (opcional)` na imagem 03.

## Caixa de labels do formulário

As labels escolhíveis ficam dentro de uma caixa com o mesmo fundo/borda dos inputs, em chips pill com ponto colorido:

```css
.label-box {
  background: #0c1830; border: 1px solid #2a4066; border-radius: 9px;
  padding: 10px; display: flex; flex-wrap: wrap; gap: 8px;
}
.label-chip {
  display: inline-flex; align-items: center; gap: 6px;
  border: 1px solid; border-radius: 999px; padding: 4px 10px; font-size: 12px;
}
.label-chip i { width: 7px; height: 7px; border-radius: 50%; }
```

Abaixo da caixa: input `Nova label... ex.: urgente` e botão fantasma `+ Criar label` ao lado, e a fileira de cores.

## Seletor de cor de label (swatches)

Não é `input[type="color"]`: círculos de 24×24px com a cor de fundo e check desenhado de 12px na escolhida, anel branco em volta da selecionada:

```css
.swatches { display: flex; flex-wrap: wrap; gap: 8px; }
.swatch {
  width: 24px; height: 24px; border-radius: 50%; padding: 0;
  border: 2px solid transparent; display: grid; place-items: center; color: #0b1526;
}
.swatch.selected { border-color: #fff; box-shadow: 0 0 0 2px #16294d, 0 0 0 4px #fff; }
```

## Checkbox e data da tarefa

```css
.task-list input[type="checkbox"] {
  width: 17px; height: 17px; accent-color: #ff6b5e; flex: none;
}
.new-task-row { display: flex; gap: 8px; }
.new-task-row input { flex: 1 1 auto; min-width: 0; }
.new-task-row input[type="date"] { flex: 0 1 150px; }
```

Checkbox nativo coral, sem switch. Data é `input[type="date"]` com a base acima, sem ícone de calendário próprio.

## Abas Geral/Histórico (segmentado)

```css
.segmented {
  display: grid; grid-template-columns: 1fr 1fr; background: #0c1830;
  border: 1px solid #2a4066; border-radius: 11px; padding: 3px;
}
.segmented button {
  background: transparent; border: 0; color: #a9bedd;
  border-radius: 8px; padding: 8px; font-weight: 600;
}
.segmented button.active { background: #1e3460; color: #fff; }
```

## Botões do formulário

```css
.btn-primary {
  background: #ff6b5e; color: #fff; border: 0; border-radius: 10px;
  padding: 12px 16px; font-weight: 700; min-height: 44px;
}
.btn-secondary {
  background: #1b2c49; color: #dbe7f8; border: 1px solid #31497a;
  border-radius: 10px; padding: 10px 14px; min-height: 44px;
}
```

`Criar demanda` coral ocupando a largura restante do rodapé e `Cancelar` ao lado, como na imagem 03. No celular o rodapé fica fixo e o botão continua visível e clicável.

## O que não fazer

- Não deixar input/select com fundo branco, cinza claro, transparente ou igual ao fundo do painel: o campo é `#0c1830`, mais escuro que o painel.
- Não usar seta nativa do select, lupa de emoji/caractere, switch no lugar do checkbox nem `input[type="color"]` no lugar dos swatches.
- Não encolher os controles no celular: altura mínima de 48px e fonte de 16px.
- Não trocar o seletor de pipeline por um seletor curto: ele ocupa a largura restante do topo.
