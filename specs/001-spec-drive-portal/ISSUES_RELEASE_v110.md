# Backlog & Melhorias — Release v1.1.0

**Branch**: `feature/single-theme-release`
**Data**: 2026-12-09
**Status**: Planejado — backlog de melhorias e correções para a Release v1.1.0, após a conclusão da v1.0.0.
**Contexto**: Este documento registra as 4 melhorias e correções levantadas durante a validação final da Release v1.0.0 do portal Spec Kit + Claude Code + OpenRouter Guide. Nenhum arquivo de código é alterado por este documento; ele serve apenas como registro de backlog para implementação posterior.

---

## Resumo de Fechamento — Release v1.0.0 (Entregue)

A Release v1.0.0 foi finalizada na branch `feature/single-theme-release` com:

- **8 features entregues** (FEAT-01 a FEAT-08): todas **[RESOLVIDAS]**, incluindo accordion de Requisitos do Sistema, estado ativo persistente na navbar, bordas luminosas no header/footer, configuração OpenRouter com 8 variáveis `:free` e componentes isolados da página do autor.
- **Documentação finalizada**: `README.md`, `CLAUDE.md` e `LICENSE` (MIT) revisados e concluídos para a Release v1.0.0.
- **Conformidade com `constitution.md`**: tema único `cyber-dark-electric-neon`, alto contraste obrigatório em botões `:hover` e itens `.active`, `<header>` com `z-index: 2000` acima de todo o conteúdo, página `autor.html` em coluna única centralizada e responsividade mobile-first (360px a 1920px+).
- **Deploy preparado**: portal 100% estático (HTML5 semântico, CSS3 modular, JavaScript Vanilla), sem backend, sem banco de dados e sem bundlers, pronto para GitHub Pages em `https://idelfrides.github.io/speckit-with-claudecode-openrouter/`.

---

## Melhorias e Correções Planejadas (FEAT-09 a FEAT-12)

### FEAT-09 — Correção definitiva e reativação dos botões "Copiar comando" e "Copiar configuração" — [CONCLUÍDO na branch `feature/melhorias_v1`]

- **Prioridade:** Alta
- **Arquivos Afetados:** `index.html`, `js/app.js`
- **Contexto / Problema Observado:** Os botões **"Copiar comando"** e **"Copiar configuração"** foram comentados no código-fonte na Release v1.0.0 por apresentarem falhas de funcionamento em parte dos cards (registrado como `BUG-01`). Eles precisam ser restaurados e corrigidos definitivamente.
- **Especificação da Solução:** Restaurar os botões comentados em `index.html` e `js/app.js`, corrigir o binding de eventos e a leitura do conteúdo alvo para `navigator.clipboard.writeText(...)` em 100% dos cards (instalação, comandos `/speckit-*` e variáveis OpenRouter), com feedback visual de confirmação.
- **Critérios de Aceitação:**
  - Todos os botões "Copiar comando" e "Copiar configuração" reativados e visíveis na interface;
  - Cópia funcional via `navigator.clipboard.writeText(...)` em todos os cards (instalação, comandos `/speckit-*` e variáveis OpenRouter);
  - Feedback visual de confirmação exibido após cada cópia bem-sucedida;
  - Nenhum erro de JavaScript no console ao carregar `index.html`;
  - Interface responsiva mantida (360px a 1920px+).

### FEAT-10 — Botão "Marcar Tudo / Desmarcar Tudo" na Checklist de Progresso — [CONCLUÍDO na branch `feature/melhorias_v1`]

- **Prioridade:** Média
- **Arquivos Afetados:** `index.html`, `css/styles.css`, `js/app.js`
- **Contexto / Problema Observado:** Na seção **Checklist de Progresso** (`Progresso: X/9 comandos explorados`), o usuário precisa marcar ou desmarcar os 9 itens um a um, sem opção de alternar todos de uma vez.
- **Especificação da Solução:** Adicionar um botão no **canto superior direito** do cabeçalho da Checklist de Progresso, alternando dinamicamente o rótulo e o estado com paletas distintas do tema *Cyber Dark Electric Neon*:
  - Quando nenhum ou apenas alguns itens estiverem marcados -> exibir **"Marcar Tudo"** (ciano neon `#00F0FF`, fundo `rgba(0, 240, 255, 0.08)`, borda `rgba(0, 240, 255, 0.35)`) e marcar todos os 9 checkboxes ao clicar;
  - Quando todos os 9 itens estiverem marcados -> exibir **"Desmarcar Tudo"** (âmbar neon `#F59E0B` / `#FBBF24`, fundo `rgba(245, 158, 11, 0.10)`, borda `rgba(245, 158, 11, 0.4)`) e desmarcar todos os checkboxes ao clicar;
  - Sincronizar o texto do botão, o contador/percentual e o `localStorage` (chave `speckit_checklist_progress`) também quando o usuário marcar ou desmarcar itens individualmente.
- **Critérios de Aceitação:**
  - Botão visível no canto superior direito do cabeçalho da Checklist de Progresso;
  - Rótulo alterna entre "Marcar Tudo" e "Desmarcar Tudo" conforme o estado dos 9 itens;
  - Clicar no botão marca ou desmarca todos os 9 checkboxes de uma vez;
  - Contador/percentual e `localStorage` são atualizados ao usar o botão e ao marcar/desmarcar itens individualmente;
  - Layout mantém-se responsivo em mobile (360px), sem estouro horizontal.

### FEAT-11 — Correção do estado ativo nos filtros da Matriz de Tecnologias — [CONCLUÍDO na branch `feature/melhorias_v1`]

- **Prioridade:** Média
- **Arquivos Afetados:** `js/app.js`, `css/styles.css`
- **Contexto / Problema Observado:** Na seção **Matriz de Tecnologias, Versões e Links Oficiais**, ao clicar em uma categoria (ex.: *"Spec-Driven Development"*), os cards são filtrados corretamente, mas o destaque visual ativo (pílula ciano `#00F0FF`) permanece preso no botão **"Todos"**.
- **Especificação da Solução:** Corrigir a lógica de seleção para remover a classe ativa do botão anterior (incluindo *"Todos"*) e aplicá-la exclusivamente ao filtro selecionado, mantendo o mesmo estilo visual ativo (pílula ciano com texto em alto contraste).
- **Critérios de Aceitação:**
  - Ao clicar em qualquer categoria, o destaque ativo (pílula ciano `#00F0FF`) move-se para o botão selecionado;
  - O botão *"Todos"* perde o destaque ativo quando outra categoria é selecionada;
  - O filtro aplicado corresponde à categoria selecionada (cards filtrados corretamente);
  - Estilo visual ativo mantido consistente com o design system (alto contraste, texto `#0B0E14` sobre fundo ciano).

### FEAT-12 — Atualização da Família de Fontes / Tipografia — [PLANEJADO]

- **Prioridade:** Baixa
- **Arquivos Afetados:** `index.html`, `autor.html`, `css/styles.css`, `css/autor_style.css`
- **Contexto / Problema Observado:** A combinação atual (`'Inter'` em `--font-display` e `--font-sans`) precisa ser substituída por uma tipografia mais alinhada à identidade técnica do portal.
- **Especificação da Solução:** Avaliar e aplicar uma combinação moderna do Google Fonts (ex.: `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`, ou `IBM Plex Sans` + `IBM Plex Mono`, ou `Outfit` + `DM Sans` + `Fira Code`), atualizando as variáveis `:root` (`--font-display`, `--font-sans`, `--font-mono`) em `css/styles.css` e importando as fontes via `<link>` no `<head>` de `index.html` e `autor.html`, incrementando as query strings de cache-busting (`?v=`) em HTML/CSS.
- **Critérios de Aceitação:**
  - Novas fontes importadas exclusivamente via Google Fonts nos dois HTMLs;
  - Variáveis `:root` atualizadas em `css/styles.css` (consumidas por `css/autor_style.css`);
  - Query strings de cache-busting incrementadas (`?v=`) em `index.html` e `autor.html` para CSS alterados;
  - Alto contraste mantido em todos os estados de texto sobre fundo escuro;
  - Responsividade mobile-first preservada (360px a 1920px+).

### FEAT-13 — Tipografia fluida e ajuste responsivo das badges de cabeçalho de seção — [CONCLUÍDO na branch `feature/melhorias_v1`]

- **Prioridade:** Baixa
- **Arquivos Afetados:** `index.html`, `css/styles.css`
- **Contexto / Problema Observado:** As badges (pílulas) que acompanham os títulos das seções (ex.: `"Fluxo Spec Kit"`, `"Relevância da Combinação"`, `"P2"`, `"P3"`) usavam `font-size` fixo (`0.75rem`), o que provocava quebra excessiva de linhas e distorção visual em telas mobile (ex.: `360px`), além de um erro de grafia ("Relavância da Combinação").
- **Especificação da Solução:** Aplicar tipografia fluida com `font-size: clamp(0.62rem, 2.2vw, 0.85rem)`, `line-height: 1.2`, `letter-spacing` reduzido e `padding` proporcional nas badges, garantindo `flex-shrink: 0` e `white-space: nowrap` para evitar estouro das bordas arredondadas. Alinhar verticalmente a badge com o título `<h2>` da seção (`align-items: center`) em resoluções de `360px` a `1440px+`. Corrigir a grafia "Relavância da Combinação" para "Relevância da Combinação".
- **Critérios de Aceitação:**
  - Texto da badge reduz suavemente conforme a largura da tela sem estourar as bordas arredondadas;
  - Badge e título `<h2>` alinhados verticalmente (`align-items: center`) em desktop e mobile;
  - Grafia corrigida para "Relevância da Combinação";
  - Identidade visual *Cyber Dark Electric Neon* mantida (borda e texto ciano `#00F0FF`);
  - Nenhuma quebra nas funcionalidades já validadas (FEAT-09 a FEAT-11, BUG-02 e BUG-03).

### FEAT-14 — Acabamento visual e tipografia da Checklist de Progresso — [CONCLUÍDO na branch `feature/melhorias_v1`]

- **Prioridade:** Baixa
- **Arquivos Afetados:** `index.html`, `css/styles.css`
- **Contexto / Problema Observado:** O card da Checklist de Progresso tinha o mesmo acabamento dos cards técnicos comuns, com itens de pequeno tamanho (`0.85rem`) e estado concluído destacado em vermelho (`--accent-alert`) de baixo contraste sobre o fundo escuro, prejudicando a legibilidade e a identidade de painel de acompanhamento.
- **Especificação da Solução:** Envolver a Checklist de Progresso em um card glassmórfico (`rgba(10, 17, 32, 0.85)`, `border-radius`, `padding` confortável, `box-shadow` ambiente suave), diferenciado com acento duplo Ciano Neon (`#00F0FF`) + Verde Esmeralda Neon (`#10B981`), borda sutil em gradiente ciano/esmeralda translúcido, destaque no cabeçalho com título e contador, e micro-interação `:hover` nas linhas de item. Aumentar a tipografia dos rótulos dos comandos para `1rem` em desktop e `0.95rem` em mobile (`font-weight: 500`, espaçamento entre checkbox e texto). O estado marcado (`checked`) usa destaque claro em verde esmeralda neon (`#10B981`), substituindo o vermelho de baixo contraste por esmeralda/ciano-esmeralda legível sobre fundo escuro.
- **Critérios de Aceitação:**
  - Checklist de Progresso envolvida em card glassmórfico diferenciado dos cards técnicos comuns;
  - Rótulos dos comandos em `1rem` (desktop) e `0.95rem` (mobile), `font-weight: 500`, espaçamento confortável entre checkbox e texto;
  - Linhas de item com `padding`, separação sutil, transição suave e `:hover` com destaque de fundo translúcido;
  - Estado `checked` destacado em verde esmeralda neon (`#10B981`), legível sobre fundo escuro, sem vermelho de baixo contraste;
  - Cabeçalho com título, contador `Progresso: X/9` e botão `Marcar Tudo / Desmarcar Tudo` com destaque visual;
  - Responsividade limpa entre `360px` e `1440px+`;
  - Nenhuma quebra nas funcionalidades já validadas (FEAT-09 a FEAT-13, BUG-02 e BUG-03).

---

## 🐛 Bugs Registrados (v1.1.0)

### BUG-01 — Falha intermitente nos botões "Copiar comando" e "Copiar configuração" nos cards — [RESOLVIDO via FEAT-09 na branch `feature/melhorias_v1`]

- **Severidade:** Média (UI / Usabilidade)
- **Contexto:** Os botões de cópia não funcionam de forma consistente em todos os cards do portal. Como mitigação imediata na `v1.0.0`, os botões foram comentados no código-fonte (`index.html` e `js/app.js`) para não serem exibidos ao usuário, preservando a implementação original para reativação posterior.
- **Vínculo de Resolução:** Será corrigido definitivamente na entrega da **`FEAT-09`** (restauração dos botões comentados e correção do binding de eventos com `navigator.clipboard.writeText(...)`).

### BUG-02 — Indicador de expansão estático e sem contraste no card "Requisitos do Sistema" — [CORRIGIDO na branch `feature/melhorias_v1`]

- **Severidade:** Baixa (UI / Usabilidade)
- **Contexto:** O card colapsável "Requisitos do Sistema" (seção Guia de Instalação) exibia o texto "Clique para expandir" de forma estática, com tamanho pequeno (`0.7rem`), cor apagada (`--text-muted`) e sem alteração visual ao expandir ou fechar o card, deixando o usuário sem feedback claro do estado atual.
- **Solução:** Refatorar o indicador em um componente toggle badge (chevron SVG + rótulo lado a lado) com cores distintas por estado: fechado em Ciano Neon (`#00F0FF`, fundo `rgba(0, 240, 255, 0.08)`, borda `rgba(0, 240, 255, 0.35)`) e aberto em Âmbar Neon (`#F59E0B`, fundo `rgba(245, 158, 11, 0.10)`, borda `rgba(245, 158, 11, 0.4)`), texto em `0.95rem` / `font-weight: 600`, rotação suave da seta e elevação/brilho no `:hover`. O texto alterna dinamicamente entre "Clique para expandir" (fechado) e "Clique para encolher" (aberto), sincronizado com o atributo `aria-expanded` via evento `toggle` do `<details>`.

### BUG-03 — Navbar perde fixação no topo em viewports mobile — [CORRIGIDO na branch `feature/melhorias_v1`]

- **Severidade:** Média (UI / Usabilidade)
- **Contexto:** Em resoluções mobile, a barra de navegação superior (`header`) utilizava `position: sticky`, o que fazia com que ela deixasse de ficar fixa no topo da viewport e acompanhasse a rolagem da página em determinados tamanhos de tela, prejudicando a navegação constante.
- **Solução:** Alterar o `header` de `position: sticky` para `position: fixed; top: 0; left: 0; right: 0; width: 100%;` com `z-index: 1000` (reaproveitando `var(--z-header)`, 2000), fundo escuro translúcido e `backdrop-filter: blur(16px)` do tema *Cyber Dark Electric Neon*, mantendo a fixação em 100% das resoluções (`360px` a `1440px+`). Adicionar `scroll-margin-top: 88px` às seções-âncora (`section[id]`) para compensar a altura exata da navbar (72px) e evitar que títulos de seção fiquem encobertos atrás da barra fixa ao navegar via links âncora, inclusive em `360px`. Ajustar `padding-top` do `<main>` para manter o conteúdo abaixo da navbar fixa.

---

## Bugs & Ajustes Conhecidos

**Nenhum bug crítico pendente na entrega da v1.0.0.**

Todos os bugs críticos (BUG-01 a BUG-07) registrados em `ISSUES-RELEASE_V100.md` estão **[RESOLVIDOS]** na branch `feature/single-theme-release`. A Release v1.0.0 entra para a v1.1.0 sem bugs críticos abertos.

---

## Observações

- Este documento é um **backlog formal** para a Release v1.1.0. As features FEAT-09 a FEAT-12 estão com status **[PLANEJADO]** e aguardam definição de cronograma pelo autor.
- Os botões "Copiar comando" e "Copiar configuração" foram comentados temporariamente em `index.html` e `js/app.js` na Release v1.0.0 (mitigação do `BUG-01`); a correção definitiva está registrada como `FEAT-09`.
- Nenhum arquivo da Release v1.0.0 foi **apagado** — todo o código dos botões foi preservado dentro de comentários HTML/JS.
- `specs/001-spec-drive-portal/ISSUES-RELEASE_V100.md` foi mantido 100% intacto.
- Após revisão deste backlog, as melhorias e correções planejadas poderão ser implementadas incrementalmente, respeitando a constituição e o design system do projeto.
