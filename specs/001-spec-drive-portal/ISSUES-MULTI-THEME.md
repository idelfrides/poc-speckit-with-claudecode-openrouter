# Backlog & Issues — Multi-Theme (Branch `feature/multiTheme`)

**Branch**: `feature/single-theme-release`
**Data**: 2026-12-07
**Status**: Todos os 7 bugs resolvidos. 5 features resolvidas (FEAT-01 a FEAT-05), 3 features em validação (FEAT-06, FEAT-07 e FEAT-08).
**Contexto**: Este documento registra os 7 bugs e 8 aprimoramentos futuros identificados na auditoria de consistência multi-tema do portal POC Spec Kit + Claude Code + OpenRouter. Todos os 7 bugs estão **RESOLVIDOS** na branch `feature/single-theme-release`; os 5 aprimoramentos futuros (FEAT-01 a FEAT-05) estão **RESOLVIDOS**; o 6º (FEAT-06), 7º (FEAT-07) e 8º (FEAT-08) aprimoramentos estão **[EM VALIDAÇÃO]**.

---

## ⚠️ Lição Aprendida — CSS (Tela Branca / `var(--...)` Vazio)

**Causa Raiz:** Comentários extensos ou blocos contendo a palavra `:root` antes do seletor `:root` real no `css/styles.css` podem quebrar o parser CSS do navegador, fazendo `var(--bg-canvas)` e demais tokens retornarem vazio (`""`), resultando em fundo branco e fonte serifada. Isso foi descoberto ao converter o portal para tema único `cyber-dark-electric-neon` na branch `feature/single-theme-release`.

**Regra para a branch `feature/multiTheme`:**
- `:root` (default) deve ser sempre o **primeiro bloco de regra não-comentário** do CSS.
- Não deve haver comentários contendo a palavra `:root` acima do seletor `:root` real.
- Cada seletor `:root[data-theme="..."]` (incluindo `cyber-emerald-neon`) deve definir **exatamente os mesmos 44 tokens**, sem variáveis órfãs.
- Sempre usar *cache-busting* (`?v=...`) no `<link rel="stylesheet">` ao alterar o CSS, para evitar que o navegador use uma versão em cache.

---

## Hierarquia de Z-Index adotada (referência para BUG-01)

`--z-content: 1` < `--z-header: 2000` < `--z-theme-dropdown: 2100` < `--z-drawer: 2200`

---

## Issues Abertas (Bugs)

### BUG-01 — Crítico — Conteúdo de `<main>` sobrepondo o `<header>` durante a rolagem — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`
- **Status:** RESOLVIDO na conversão para tema único `cyber-dark-electric-neon` (branch `feature/single-theme-release`). O dropdown de temas foi removido, eliminando o conflito de `z-index` entre drawer (2200) e dropdown (2100). O `<header>` mantém `z-index: 2000` acima de todo o conteúdo.
- **Causa Raiz Técnica (original):** O drawer mobile (`.nav-menu`) utilizava `z-index: 2200`, enquanto o dropdown de temas utilizava `z-index: 2100` e o `<header>` utilizava `z-index: 2000`.
- **Critério de Aceite:** Durante a rolagem da página, em qualquer viewport (360px a 1920px+), o `<header>` permanece estritamente acima de todo conteúdo de `<main>`, `.hero`, `.card` e `section`.

### BUG-02 — Crítico — Tema `cyber-emerald-neon` carregando sem CSS (tela branca com fonte serifada) — [NÃO APLICÁVEL na branch feature/single-theme-release]

- **Arquivos Afetados:** `css/styles.css`, `js/app.js`, `index.html`, `autor.html`
- **Status:** NÃO APLICÁVEL na release de tema único `cyber-dark-electric-neon`. A infraestrutura de alternância multi-tema (incluindo `:root[data-theme="cyber-emerald-neon"]`) foi removida completamente. O portal usa exclusivamente o tema `cyber-dark-electric-neon` definido diretamente em `:root`.
- **Causa Raiz Técnica (original):** Comentários ou blocos contendo a palavra `:root` antes do seletor `:root[data-theme="cyber-emerald-neon"]` real no `css/styles.css` quebram o parser CSS do navegador, fazendo `var(--bg-canvas)` e demais tokens retornarem vazio (`""`).
- **Regra para evitar regressão:** `:root` deve ser sempre o primeiro bloco de regra não-comentário do CSS. Não deve haver comentários contendo `:root` acima do seletor `:root` real. Usar *cache-busting* (`?v=...`) ao alterar o CSS.

### BUG-03 — Médio — Cards e blocos de conteúdo colados, sem `border-radius` e sem borda visível em estado neutro — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`
- **Status:** RESOLVIDO — correção aplicada em `css/styles.css` para `.card`, `.code-block`, `.lab-detail` e `.link-card`.
- **Causa Raiz Técnica:** Ausência de `margin-bottom` entre cards consecutivos e uso de `var(--border-divider)` (branco com 8% de opacidade) como borda neutra, que era praticamente invisível no fundo escuro.
- **Correção aplicada:**
  - `.card`: `margin-bottom: 1.25rem` (exceto último filho), `border: 1px solid rgba(0, 240, 255, 0.22)` (ciano elétrico com 22% de opacidade), `border-radius: var(--radius-card)`, transição suave para `:hover` com `border-color: var(--accent-primary)` e `box-shadow: 0 0 18px var(--shadow-glow)`
  - `.code-block`: `margin: 1.25rem 0`, `border: 1px solid rgba(0, 240, 255, 0.22)`
  - `.lab-detail`: `border: 1px solid rgba(0, 240, 255, 0.22)`
  - `.link-card`: `border: 1px solid rgba(0, 240, 255, 0.22)`
- **Critério de Aceite:** Todos os cards, blocos de código, painéis de laboratório e matriz de tecnologias exibem `border-radius`, borda neutra visível em ciano elétrico (`rgba(0, 240, 255, 0.22)`) e espaçamento vertical de `1.25rem` entre si, antes de qualquer estado `:hover`.

### BUG-04 — Médio — Barra superior de progresso de leitura/tema removida do topo do `<header>` — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`, `js/app.js`, `index.html`, `autor.html`
- **Status:** RESOLVIDO — correção aplicada em `css/styles.css` e `js/app.js`.
- **Causa Raiz Técnica:** A barra fixa de progresso de leitura (`.reading-progress`) não estava posicionada corretamente no topo do `<header>` nem exibia a barra de `3px` com `var(--accent-primary)` como indicador visual do tema ativo. O `z-index` estava abaixo do header, podendo ficar escondida.
- **Correção aplicada:**
  - `css/styles.css`: `.reading-progress` agora usa `position: fixed; top: 0; left: 0; height: 3px; z-index: 2050; background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary)); box-shadow: 0 0 8px var(--accent-primary);`
  - `js/app.js`: função `configurarBarraProgresso` reescrita com cálculo correto de percentagem (`scrollTop / docHeight * 100`, limitado a 0–100) e listeners de `scroll` e `resize`.
- **Critério de Aceite:** Uma barra fixa de `3px` de altura, com gradiente em `var(--accent-primary)` → `var(--accent-secondary)`, deve estar visível no topo do `<header>` em todos os temas e viewports, atualizada conforme o scroll da página, com `z-index: 2050` acima do `<header>` (`2000`).

### BUG-05 — Alto — Estouro horizontal no viewport mobile (`360px`) causado por largura mínima de containers internos e botão flutuante de voltar ao topo — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`, `index.html`
- **Status:** RESOLVIDO — correção aplicada em `css/styles.css` para orbs, flow-track, code-block, btn-topo e filhos diretos de main/section.
- **Causa Raiz Técnica:** Containers internos da Matriz de Tecnologias e tabelas não respeitam `max-width: 100%; min-width: 0` em todos os níveis de aninhamento, e o botão flutuante de voltar ao topo (`.btn-topo`) utiliza posicionamento fixo que pode estourar a largura do viewport em `360px`.
- **Correção aplicada:**
  - `.orb`, `.orb-1`, `.orb-2`, `.orb-3`: `pointer-events: none` e `max-width: 100vw`
  - `.flow-track`: `min-width: 0`, `max-width: 100%`, `overflow-x: auto`
  - `.code-block`: `min-width: 0`, `max-width: 100%`
  - `.btn-topo`: `bottom: 16px`, `right: 16px`, `max-width: calc(100vw - 32px)`
  - Filhos diretos de `main > *` e `section > *`: `min-width: 0; max-width: 100%`
- **Critério de Aceite:** Em viewports de `360px` a `1920px+`, não deve haver rolagem horizontal indesejada; todos os containers internos (Matriz, tabelas, blocos de código) devem aplicar `max-width: 100%; min-width: 0; overflow-x: clip;` e o botão flutuante deve permanecer contido dentro da largura do viewport.

### BUG-06 — Médio — Seção "Fluxo Completo dos Comandos /speckit-*" colada ao card principal (Hero) — [RESOLVIDO]

- **Arquivos Afetados:** `index.html`, `css/styles.css` (seletor `.hero` e container da seção de fluxo).
- **Status:** RESOLVIDO — correção aplicada em `css/styles.css` para `.hero`.
- **Causa Raiz Técnica:** O bloco de título/seção `FLUXO COMPLETO DOS COMANDOS /SPECKIT-*` (com o badge `FLUXO SPEC KIT`) está encostado na borda inferior do card principal da seção Hero, sem margem superior de separação visual.
- **Correção aplicada:**
  - `.hero`: `margin-bottom: 3rem` para criar separação entre o card principal da Hero e o título da seção do fluxo de comandos.
- **Critério de Aceite:** Garantir espaçamento vertical consistente (`margin-top` / `padding-top` de `2.5rem` a `3.5rem`) separando claramente o card principal da Hero do título da seção do fluxo de comandos, tanto no desktop quanto no mobile (`360px`).

### BUG-07 — Médio — Card "Por que Spec Kit + Claude Code reduz alucinações?" colado ao container das 9 etapas — [RESOLVIDO]

- **Arquivos Afetados:** `index.html`, `css/styles.css` (container `.flow-track` e card explicativo subsequente).
- **Status:** RESOLVIDO — correção aplicada em `css/styles.css` para `.flow-track`.
- **Causa Raiz Técnica:** O card informativo `Por que Spec Kit + Claude Code reduz alucinações?` está colado diretamente na borda inferior / barra de rolagem horizontal do diagrama das 9 etapas do fluxo `/speckit-*`.
- **Correção aplicada:**
  - `.flow-track`: `margin-bottom: 1.75rem` para criar separação entre o diagrama de 9 etapas e o card explicativo abaixo.
- **Critério de Aceite:** Aplicar espaçamento vertical explícito (`margin-bottom: 1.75rem` no container do fluxo ou `margin-top: 1.5rem`/`2rem` no card explicativo) entre o diagrama das 9 etapas e o card explicativo abaixo dele, evitando que a barra de rolagem encoste na borda superior do card, tanto no desktop quanto no mobile (`360px`).

---


## Aprimoramentos Futuros (Features)

### FEAT-01 — Envolver a imagem de capa de `autor.html` em um link para o LinkedIn com tratamento visual de hero e card — [RESOLVIDO]

- **Arquivos Afetados:** `autor.html`, `css/styles.css`
- **Status:** [EM VALIDAÇÃO] — refatoração aplicada separando `.autor-capa` (capa com background animado) e `.autor-dados` (card sólido neutro) como blocos irmãos, com acabamento tipográfico final no título `#autor-nome`.
- **Descrição:** A imagem de capa da página do autor (`#autor-foto`) está envolvida em um `<a href="https://www.linkedin.com/in/engidelfridesjorge" target="_blank" rel="noopener noreferrer">` com feedback de hover. A estrutura HTML separa a capa (`.autor-capa`) dos dados profissionais (`.autor-dados`) como blocos irmãos independentes dentro de `<section id="perfil">`.
- **Estrutura HTML:**
  - **Bloco 1 — Capa (`.autor-capa`):** Contém EXCLUSIVAMENTE o link `<a>` com a imagem `<img id="autor-foto">`. Possui background animado com gradiente e efeito de brilho (ciano e esmeralda), idêntico ao `.hero` de `index.html`.
  - **Bloco 2 — Dados Profissionais (`.autor-dados`):** Bloco irmão logo abaixo da capa, com `margin-top` claro de separação. Contém `#autor-nome`, `#autor-cargo`, `#autor-bio` e `#autor-meta` como card sólido neutro, sem animação de fundo.
- **Tratamento Visual:**
  - `.autor-capa`: fundo transparente, `border: none`, `border-radius: 0`, `box-shadow: none`, `padding: 0`, `overflow: visible`. Pseudo-elemento `::before` removido. Contém `.orb-1`, `.orb-2`, `.orb-3` (ciano `#00F0FF` e esmeralda `#10B981`) posicionados atrás da imagem (`z-index: 0`), com `opacity: 0.35`, `display: block !important`, animação contínua. O `.orb-2` fica em `bottom: -40px; right: 20%;` e o `.orb-3` em `top: 65%; left: 15%;`.
  - `.autor-foto-link`: `border: 1px solid rgba(0, 240, 255, 0.22)`, `border-radius: var(--radius-card)`, `overflow: hidden`, `transition: var(--transition)`, `box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.02)`, `padding: 0`. Hover: `border-color: var(--accent-primary)`, `box-shadow: 0 0 18px var(--shadow-glow)`.
  - `.autor-foto`: `display: block; width: 100%; height: auto; margin: 0; border-radius: var(--radius-card);`. Sem sobra de espaço entre a imagem e a borda inferior do link.
  - `.autor-dados`: `background: var(--bg-surface)`, `border: var(--border-divider)`, `border-radius: var(--radius-card)`, `box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.02)`, `padding: 2rem`. Sem animação de fundo.
  - `#autor-nome`: `color: var(--accent-primary)` (ciano elétrico `#00F0FF`), `text-shadow: 0 0 10px rgba(0, 240, 255, 0.45), 0 0 24px rgba(0, 240, 255, 0.2)`, mantendo alto contraste e leitura nítida sem ofuscar os contornos das letras.
- **Critério de Aceite:** Clicar na imagem de capa abre o LinkedIn do autor em nova aba, com efeito de hover visível idêntico ao dos cards (borda ciano, glow). A seção da capa (`.autor-capa`) exibe background animado com gradiente ciano/esmeralda e orbs iluminados atrás da imagem, enquanto a seção de dados profissionais (`.autor-dados`) mantém layout de card sólido neutro sem animação, com espaçamento vertical claro entre os dois blocos. O título `#autor-nome` exibe cor ciano elétrico com brilho controlado, sem ofuscar os contornos das letras.

### FEAT-02 — Borda inferior estática e luminosa na navbar conforme o tema ativo — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`
- **Status:** [EM VALIDAÇÃO] — correção aplicada em `css/styles.css` via pseudo-elemento `header::after`.
- **Descrição:** A navbar (`.header`) recebe uma borda inferior estática, fixa em 100% da largura e luminosa, composta por um gradiente horizontal de três cores (#00F0FF ciano, #10B981 esmeralda e #E30613 alerta vermelho) com brilho neon controlado via `box-shadow`. Não há animação nem variação por scroll.
- **Implementação:** Via pseudo-elemento `header::after` com `content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px;` e `background: linear-gradient(90deg, #00F0FF 0%, #10B981 50%, #E30613 100%);` mais `box-shadow: 0 0 10px rgba(0, 240, 255, 0.4), 0 0 14px rgba(16, 185, 129, 0.3), 0 0 16px rgba(227, 6, 19, 0.3);`.
- **Critério de Aceite:** O `<header>` exibe `border-bottom` estática em 100% da largura, com gradiente de três cores e brilho neon sutil, sem animação nem variação por scroll. A barra superior `.reading-progress` (`top: 0`) permanece intacta e não há estouro horizontal no mobile (`360px`) em `index.html` e `autor.html`.

### FEAT-03 — Borda superior estática e luminosa no footer — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`
- **Status:** [EM VALIDAÇÃO] — correção aplicada em `css/styles.css` via pseudo-elemento `footer::after`.
- **Descrição:** O `<footer>` recebe uma borda superior estática, contínua em 100% da largura e luminosa, composta por um gradiente horizontal de quatro cores (#00F0FF ciano, #10B981 esmeralda, #F59E0B âmbar e #E30613 vermelho alerta) com brilho neon controlado via `box-shadow`. Não há animação nem variação por scroll.
- **Implementação:** Via pseudo-elemento `footer::after` com `content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px; pointer-events: none;` e `background: linear-gradient(90deg, #00F0FF 0%, #10B981 33%, #F59E0B 66%, #E30613 100%);` mais `box-shadow: 0 0 10px rgba(0, 240, 255, 0.35), 0 0 14px rgba(16, 185, 129, 0.25), 0 0 14px rgba(245, 158, 11, 0.25), 0 0 16px rgba(227, 6, 19, 0.25);`.
- **Critério de Aceite:** O `<footer>` exibe `border-top` estática em 100% da largura, com gradiente de quatro cores e brilho neon sutil, sem animação nem variação por scroll. O comportamento é idêntico em `index.html` e `autor.html` (desktop e mobile `360px`, sem provocar estouro horizontal).

### FEAT-04 — Fundo preto profundo no rodapé do footer — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`
- **Status:** [EM VALIDAÇÃO] — correção aplicada em `css/styles.css` no seletor `footer`.
- **Descrição:** O `<footer>` deve utilizar o fundo preto profundo (`#030508`) como fundo oficial, garantindo alto contraste com os textos, links e a borda superior luminosa da FEAT-03.
- **Implementação:** Via seletor `footer` com `background: #030508;` (removendo qualquer fundo `#10B981` ou transparência que deixe os orbs vazarem no rodapé).
- **Critério de Aceite:** O `<footer>` exibe fundo preto profundo (`#030508`) em 100% da largura, com contraste máximo para textos, links e a borda superior luminosa da FEAT-03. O comportamento é idêntico em `index.html` e `autor.html` (desktop e mobile `360px`, sem provocar estouro horizontal).

### FEAT-05 — Estado Ativo Persistente nos Links da Navbar (Click + Scroll-Spy) — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`, `index.html`, `autor.html`, `js/app.js`
- **Status:** [EM VALIDAÇÃO] — implementação aplicada com classe `.active` e `aria-current="page"` na navbar desktop e drawer mobile, sincronizada com clique em âncoras e `IntersectionObserver` para scroll-spy.
- **Descrição:** Ao clicar em qualquer item da barra de navegação (`Home`, `Instalação`, `OpenRouter`, `Laboratório`, `Matriz` e `Sobre o Autor`) — ou ao rolar até a respectiva seção na página — o link correspondente deve manter permanentemente o estilo de destaque do tema ativo (`color: var(--accent-primary);` e borda/sublinhado inferior `border-bottom: 2px solid var(--accent-primary);`), removendo o destaque do item anterior.
- **Escopo Técnico:** Aplicar a classe `.active` (e `aria-current="page"` / `aria-current="true"`) tanto na navbar desktop quanto no menu drawer mobile, sincronizando o clique em âncoras (`#instalacao`, `#openrouter`, `#laboratorio`, `#matriz`), o observador de rolagem (`IntersectionObserver`) em `index.html` e a página dedicada `autor.html`.
- **Critério de Aceite:** O destaque visual da fonte e da borda inferior acompanha dinamicamente a cor de destaque (`--accent-primary`) de qualquer tema selecionado e permanece fixo no item da seção atual até que outro link seja selecionado.

### FEAT-06 — Padronização de borda neutra e efeito hover na Hero e no painel do Laboratório — [RESOLVIDO]

- **Arquivos Afetados:** `css/styles.css`, `index.html`
- **Status:** [RESOLVIDO] — correção aplicada em `css/styles.css` para `.hero` e `.lab-detail`.
- **Descrição:** O container `.hero` e o card `.lab-detail` recebem a mesma borda neutra (`border: 1px solid rgba(0, 240, 255, 0.22)`), `border-radius: var(--radius-card)`, `transition: var(--transition)` e efeito de `:hover` com `border-color: var(--accent-primary)` e `box-shadow: 0 0 18px var(--shadow-glow)`, idêntico aos cards da seção Guia de Instalação e Dependências.
- **Critério de Aceite:** Ambos os contêineres exibem borda neutra visível em ciano elétrico (`rgba(0, 240, 255, 0.22)`) e respondem ao `:hover` com realce luminoso dos cards, sem deslocar elementos internos, sem interferir nos botões/checkboxes internos e sem causar estouro horizontal no mobile (`360px`).

### FEAT-07 — Atualizar variáveis de ambiente OpenRouter e padronizar card de configuração — [EM VALIDAÇÃO]

- **Arquivos Afetados:** `js/data.js`, `index.html`, `css/styles.css`, `specs/001-spec-drive-portal/ISSUES-MULTI-THEME.md`
- **Status:** [EM VALIDAÇÃO] — `VARIAVEIS_AMBIENTE_OPENROUTER` sincronizada com `.claude/settings.json`; card `#openrouter` com cabeçalho padronizado (título à esquerda, botão "Copiar configuração" alinhado ao topo direito) e DOM listando todas as 8 variáveis/modelos com `.var-name`, `.var-value` e `.var-desc`.
- **Descrição:** A seção **3. OpenRouter Brasil 2026** (`#openrouter` em `index.html`) e os dados em `js/data.js` foram atualizados para incluir todas as variáveis e modelos configurados em `.claude/settings.json` (`ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL`, `ANTHROPIC_DEFAULT_SONNET_MODEL`, `ANTHROPIC_DEFAULT_OPUS_MODEL`, `ANTHROPIC_DEFAULT_HAIKU_MODEL`, `ANTHROPIC_SMALL_FAST_MODEL`, `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY`), com descrições claras em português e placeholder `sk-or-v1-...` no token. O botão **Copiar configuração** agora expõe no `data-copy` todos os `export ...` completos, copiáveis de uma só vez. O cabeçalho do card segue o mesmo padrão dos cards de instalação (ex.: `1. Python/uv`).
- **Critério de Aceite:** Todas as 8 variáveis/modelos de `.claude/settings.json` listadas em `VARIAVEIS_AMBIENTE_OPENROUTER` e renderizadas no card `#openrouter`; o botão copia todos os `export ...` de uma vez; sem estouro horizontal em `360px` (`.card-header` em coluna no mobile, `.env-var` empilhado); versões de cache-busting incrementadas em `index.html` (`css/styles.css?v=35`, `js/data.js?v=1`).
- **FEAT-01 a FEAT-07:** mantidas intactas, sem alterações em `js/app.js` (incluindo `configurarEstadoAtivoNavbar`).

### FEAT-08 — Accordion de Requisitos do Sistema na seção de instalação — [EM VALIDAÇÃO]

- **Arquivos Afetados:** `index.html`, `css/styles.css`, `specs/001-spec-drive-portal/ISSUES-MULTI-THEME.md`
- **Status:** [EM VALIDAÇÃO] — bloco colapsável `<details class="card sys-req-accordion">` inserido em `#instalacao`, imediatamente após o `<div class="section-title">` e antes do parágrafo introdutório, iniciando fechado (sem atributo `open`).
- **Descrição:** Novo componente de accordion "Requisitos do Sistema" com `<summary class="sys-req-summary">` contendo `<h3>Requisitos do Sistema</h3>`, chevron `▾` que rotaciona ao abrir (`details[open]`) e dica "Clique para expandir". O corpo expansível `<div class="sys-req-body">` organiza uma grade responsiva de 3 colunas no desktop (`repeat(3, 1fr)`) e 1 coluna no mobile (`360px`), com colunas `Required` (#EF4444), `Recommended` (#10B981) e `Optional` (#F59E0B), itens com badges ✅ (verde esmeralda) e 🟣 (lilás suave). Estilização isolada exclusivamente com novas regras prefixadas `.sys-req-*` ao final de `css/styles.css`, sem alterar regras das FEAT-01 a FEAT-07, sem JavaScript e sem estouro horizontal em `360px`.
- **Critério de Aceite:** Accordion fechado por padrão, chevron rotaciona ao expandir, grade de 3 colunas no desktop e 1 coluna no mobile, cores e badges conforme especificado, sem estouro horizontal em `360px`, e cache-busting do CSS incrementado (`css/styles.css?v=36`).

---

## Observações

## Observações

- Este documento é um **backlog formal**. Todos os 7 bugs (BUG-01 a BUG-07) estão **RESOLVIDOS** na branch `feature/single-theme-release`.
- Os 8 aprimoramentos futuros (FEAT-01 a FEAT-08): **5 resolvidos** (FEAT-01, FEAT-02, FEAT-03, FEAT-04, FEAT-05) e **3 em validação** (FEAT-06, FEAT-07, FEAT-08) para a próxima iteração.
- Após revisão deste backlog, a branch `feature/single-theme-release` poderá ser submetida para commit e a versão final de tema único poderá ser preparada para o GitHub Pages.

## Modularização de CSS — Página `autor.html`

- Os estilos específicos da página `autor.html` foram extraídos de `css/styles.css` para o novo arquivo `css/autor_style.css`.
- Todos os seletores exclusivos do autor (`.autor-page`, `.autor-capa`, `.autor-foto-link`, `.autor-foto`, `.autor-dados`, `#autor-nome`, `.autor-cargo`, `.autor-bio`, `.autor-meta`, `.socials`, `.tech-tags`, `.autor-volta`, `footer .copyright`, `.btn-social`, e media queries associadas) foram movidos para `css/autor_style.css`.
- O arquivo `css/autor_style.css` consome exclusivamente os tokens `:root` definidos em `css/styles.css` (não duplica variáveis).
- `index.html` carrega apenas `css/styles.css?v=22`.
- `autor.html` carrega `css/styles.css?v=22` primeiro, seguido de `css/autor_style.css?v=1`.
- Zero variáveis CSS órfãs; layout e responsividade mobile (360px) validados.
