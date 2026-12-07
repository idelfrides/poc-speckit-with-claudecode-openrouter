# Backlog & Issues — Multi-Theme (Branch `feature/multiTheme`)

**Branch**: `feature/multiTheme`
**Data**: 2026-12-07
**Status**: Backlog formal para a próxima iteração (pré-commit)
**Contexto**: Este documento registra as 5 issues abertas e 5 aprimoramentos futuros identificados na auditoria de consistência multi-tema do portal POC Spec Kit + Claude Code + OpenRouter. Nenhuma alteração de lógica visual deve ser aplicada nesta iteração; este arquivo serve exclusivamente como registro de backlog para revisão antes do commit e da preparação da versão final de tema único para o GitHub Pages.

---

## Hierarquia de Z-Index adotada (referência para BUG-01)

`--z-content: 1` < `--z-header: 2000` < `--z-theme-dropdown: 2100` < `--z-drawer: 2200`

---

## Issues Abertas (Bugs)

### BUG-01 — Crítico — Conteúdo de `<main>` sobrepondo o `<header>` durante a rolagem

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`
- **Causa Raiz Técnica:** O drawer mobile (`.nav-menu`) utiliza `z-index: 2200`, enquanto o dropdown de temas utiliza `z-index: 2100` e o `<header>` utiliza `z-index: 2000`. Durante a rolagem, o contexto de empilhamento do drawer pode colocar o conteúdo de `<main>` (ou o próprio drawer) acima do header, quebrando a hierarquia estabelecida na regra b da `constitution.md`. Além disso, elementos de `<main>` usam `position: relative; z-index: 1` mas não há garantia de que o header se mantenha sempre acima durante o scroll em todos os viewports.
- **Critério de Aceite:** Durante a rolagem da página, em qualquer tema ativo e em qualquer viewport (360px a 1920px+), o `<header>` deve permanecer estritamente acima de todo conteúdo de `<main>`, `.hero`, `.card` e `section`; o dropdown de temas deve permanecer acima do header; e o drawer mobile, quando aberto, não deve cobrir parcialmente o dropdown de temas.

### BUG-02 — Crítico — Tema `cyber-emerald-neon` carregando sem CSS (tela branca com fonte serifada)

- **Arquivos Afetados:** `css/styles.css`, `js/app.js`, `index.html`, `autor.html`
- **Causa Raiz Técnica:** Suspeita de manipulação indevida de `<link rel="stylesheet">` ou de seletor quebrado em `css/styles.css` que impede a aplicação das variáveis CSS do tema `cyber-emerald-neon` (`:root[data-theme="cyber-emerald-neon"]`). Isso resulta em tela branca com fallback de fonte serifada do navegador ao selecionar esse tema.
- **Critério de Aceite:** Ao selecionar `cyber-emerald-neon` no seletor de temas (desktop ou drawer mobile), todas as variáveis CSS definidas em `:root[data-theme="cyber-emerald-neon"]` devem ser aplicadas corretamente, sem tela branca e com a fonte sans-serif do design system.

### BUG-03 — Médio — Cards e blocos de conteúdo colados, sem `border-radius` e sem borda visível em estado neutro

- **Arquivos Afetados:** `css/styles.css`
- **Causa Raiz Técnica:** Ausência ou sobrescrita de `gap`/`margin-bottom` entre cards, falta de `border-radius` aplicado consistentemente, e ausência de `1px solid var(--border-subtle)` no estado neutro dos blocos, que só aparecem no `:hover`.
- **Critério de Aceite:** Todos os cards (`.card`), blocos de código (`.code-block`), painéis de laboratório (`.lab-detail`) e matriz de tecnologias (`.link-card`) devem exibir `border-radius`, borda neutra de `1px solid var(--border-subtle)` e espaçamento vertical adequado (`gap`/`margin-bottom`) entre si, antes de qualquer estado `:hover`.

### BUG-04 — Médio — Barra superior de progresso de leitura/tema removida do topo do `<header>`

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`
- **Causa Raiz Técnica:** A barra fixa de progresso de leitura (`.reading-progress`) não está mais posicionada no topo do `<header>` nem exibe a barra de `3px` com `var(--accent-primary)` como indicador visual do tema ativo.
- **Critério de Aceite:** Uma barra fixa de `3px` de altura, com gradiente ou cor sólida `var(--accent-primary)`, deve estar visível no topo do `<header>` em todos os temas e viewports, atualizada conforme o scroll da página.

### BUG-05 — Alto — Estouro horizontal no viewport mobile (`360px`) causado por largura mínima de containers internos e botão flutuante de voltar ao topo

- **Arquivos Afetados:** `css/styles.css`, `index.html`
- **Causa Raiz Técnica:** Containers internos da Matriz de Tecnologias e tabelas não respeitam `max-width: 100%; min-width: 0` em todos os níveis de aninhamento, e o botão flutuante de voltar ao topo (`.btn-topo`) utiliza posicionamento fixo que pode estourar a largura do viewport em `360px`.
- **Critério de Aceite:** Em viewports de `360px` a `1920px+`, não deve haver rolagem horizontal indesejada; todos os containers internos (Matriz, tabelas, blocos de código) devem aplicar `max-width: 100%; min-width: 0; overflow-x: clip;` e o botão flutuante deve permanecer contido dentro da largura do viewport.

---

## Aprimoramentos Futuros (Features)

### FEAT-01 — Envolver a imagem de capa de `autor.html` em um link para o LinkedIn

- **Arquivos Afetados:** `autor.html`, `css/styles.css`
- **Descrição:** A imagem de capa da página do autor (`#autor-foto`) deve ser envolvida em um `<a href="https://www.linkedin.com/in/engidelfridesjorge" target="_blank" rel="noopener noreferrer">` com feedback sutil de hover.
- **Critério de Aceite:** Clicar na imagem de capa abre o LinkedIn do autor em nova aba, com efeito de hover visível (ex.: leve escala ou mudança de borda).

### FEAT-02 — Adicionar borda inferior na navbar dinâmica conforme o tema ativo

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`
- **Descrição:** A navbar (`.header`) deve receber uma borda inferior (`border-bottom: 1px solid var(--accent-primary)`) que varia conforme o tema ativo.
- **Critério de Aceite:** O `<header>` exibe `border-bottom` na cor de acento do tema selecionado, atualizada dinamicamente ao trocar de tema.

### FEAT-03 — Adicionar borda superior no footer dinâmica conforme o tema ativo

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`
- **Descrição:** O `<footer>` deve receber uma borda superior (`border-top: 1px solid var(--accent-primary)`) que varia conforme o tema ativo.
- **Critério de Aceite:** O `<footer>` exibe `border-top` na cor de acento do tema selecionado, atualizada dinamicamente ao trocar de tema.

### FEAT-04 — Aplicar cor secundária de cada tema como fundo oficial do `<footer>`

- **Arquivos Afetados:** `css/styles.css`
- **Descrição:** O `<footer>` deve utilizar a cor secundária de cada tema (ex.: `var(--bg-footer)` ou `var(--bg-surface-secondary)`) como fundo oficial, em vez de `var(--bg-surface)` genérico.
- **Critério de Aceite:** Cada tema exibe o `<footer>` com fundo distinto conforme sua paleta secundária, mantendo contraste adequado com o texto do rodapé.

### FEAT-05 — Estado Ativo Persistente nos Links da Navbar (Click + Scroll-Spy)

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`, `js/app.js`
- **Descrição:** Ao clicar em qualquer item da barra de navegação (`Home`, `Instalação`, `OpenRouter`, `Laboratório`, `Matriz` e `Sobre o Autor`) — ou ao rolar até a respectiva seção na página — o link correspondente deve manter permanentemente o estilo de destaque do tema ativo (`color: var(--accent-primary);` e borda/sublinhado inferior `border-bottom: 2px solid var(--accent-primary);`), removendo o destaque do item anterior.
- **Escopo Técnico:** Aplicar a classe `.active` (e `aria-current="page"` / `aria-current="true"`) tanto na navbar desktop quanto no menu drawer mobile, sincronizando o clique em âncoras (`#instalacao`, `#openrouter`, `#laboratorio`, `#matriz`), o observador de rolagem (`IntersectionObserver`) em `index.html` e a página dedicada `autor.html`.
- **Critério de Aceite:** O destaque visual da fonte e da borda inferior acompanha dinamicamente a cor de destaque (`--accent-primary`) de qualquer tema selecionado e permanece fixo no item da seção atual até que outro link seja selecionado.

---

## Observações

- Este documento é um **backlog formal** e não deve ser implementado nesta iteração sem aprovação explícita.
- Não há alterações de lógica visual pendentes para aplicar agora.
- Após revisão deste backlog, a branch `feature/multiTheme` poderá ser submetida para commit e a versão final de tema único poderá ser preparada para o GitHub Pages.
