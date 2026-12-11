# Contexto Global do Projeto — POC Spec Kit + Claude Code + Open Router (Release v1.0.0)

## Visão Geral e Stack
Este repositório contém uma Prova de Conceito (POC) de um portal web moderno, interativo e didático que ensina como utilizar o **GitHub Spec Kit** com o **Claude Code** para desenvolver sistemas (Spec-Driven Development), incluindo alternativas gratuitas no Brasil em 2026 via **OpenRouter**.

O portal é 100% estático, construído exclusivamente com **HTML5 semântico**, **CSS3 modular** (Grid, Flexbox, Custom Properties) e **JavaScript Vanilla (ES6+)**, com persistência de estado via **`localStorage`**. Não há backend, não há banco de dados, não há frameworks frontend (React, Vue, Tailwind, etc.), não há bundlers e não há Node.js em runtime. Todo o conteúdo visível, comentários de código e documentação está em **Português do Brasil (pt-BR)**. Estrutura estática na raiz do repositório, pronta para **GitHub Pages**.

## Estrutura de Ficheiros (Release v1.0.0)

| Caminho | Descrição |
|---------|-----------|
| `index.html` | Página principal com as 5 seções: Hero, Guia de Instalação, OpenRouter Brasil 2026, Laboratório Interativo e Matriz de Tecnologias |
| `autor.html` | Página dedicada "Sobre o Autor", layout em coluna única centralizada |
| `css/styles.css` | Estilos globais, design system Cyber Dark Electric Neon e componentes de `index.html` (incluindo o accordion de Requisitos do Sistema com classes `.sys-req-*`) |
| `css/autor_style.css` | Estilos isolados e específicos de `autor.html`, consumindo exclusivamente os tokens `:root` de `css/styles.css` |
| `js/data.js` | Fonte única de verdade: comandos `/speckit-*`, matriz tecnológica, entidade `AUTOR` e as **8 variáveis/modelos gratuitos OpenRouter** (`VARIAVEIS_AMBIENTE_OPENROUTER`) |
| `js/app.js` | Lógica Vanilla ES6+: renderização dinâmica, cópia para área de transferência (`navigator.clipboard`), filtros da matriz, persistência de progresso em `localStorage` (chave `speckit_checklist_progress`) e **scroll-spy persistente** (`configurarEstadoAtivoNavbar` com `IntersectionObserver`, sincronização simultânea entre links desktop e drawer mobile) |
| `specs/001-spec-drive-portal/` | Artefatos do Spec Kit: `spec.md`, `plan.md`, `tasks.md`, `data-model.md`, `ISSUES-RELEASE_V100.md` (backlog v1.0.0) e `ISSUES_RELEASE_v110.md` (backlog futuro) |
| `.specify/memory/constitution.md` | Constituição do projeto (Princípios I–VI, regras consolidadas a)–e) |

## Design System Obrigatório
O portal utiliza exclusivamente o design system **Cyber Dark Electric Neon** (`.claude/skills/design-system-cyber-dark-electric-neon/SKILL.md`), sem alternância de temas em tempo de execução.

- **Canvas:** Cyber Dark Ambient (`#050811`) com malha animada de gradiente (`-45deg`, 18s).
- **Acento primário:** Electric Cyan (`#00F0FF`) — focal points, estados ativos, focus rings.
- **Acento secundário:** Emerald (`#10B981`) — estados de sucesso/online.
- **Acesso crítico:** Alert Red (`#E30613`) — CTAs destrutivos, alertas urgentes.
- **Todo estilo visual reside exclusivamente em `css/styles.css`.** Nunca insira CSS inline em `index.html` ou `autor.html`.
- **Accordion de Requisitos do Sistema:** componente nativo `<details>`/`<summary>` com classes `.sys-req-*`, inserido na seção `#instalacao` de `index.html`, estilizado isoladamente em `css/styles.css`.
- **Idioma:** Todo o conteúdo visível do site, comentários de código e documentação deve estar em **Português do Brasil (pt-BR)**.
- **Rigor Técnico:** Todo comando, ferramenta, dependência (Python/uv, Git, Node.js, Claude Code CLI, Spec Kit) ou modelo de IA citado no site deve incluir versão explícita, botão/snippet copiável e link oficial.

## Configuração OpenRouter e Segurança
- `.claude/settings.json`: contém apenas **placeholders** e modelos `:free` versionados (ex.: `sk-or-v1-...` como placeholder do token). Este arquivo é versionado no repositório.
- `.claude/settings.local.json`: contém **chaves reais da API** e nunca deve ser commitado — estritamente protegido pelo `.gitignore`.
- `EXPERIMENTS/AUTHOR_INFO.md`: contém **dados pessoais** do autor e nunca deve ser commitado — estritamente protegido pelo `.gitignore` (pasta `EXPERIMENTS/`).
- Sempre incrementar as query strings de cache-busting (`?v=...`) em `index.html` ao alterar qualquer arquivo em `css/*` ou `js/*` (ex.: `css/styles.css?v=36`, `js/data.js?v=1`), para evitar que o navegador use versões em cache.

## Regras de Segurança e .gitignore
O `.gitignore` na raiz protege: `EXPERIMENTS/`, `.gitignore` (local), `.claude/settings.local.json`, `*.local.json` e `.env`. Chaves reais, credenciais e dados pessoais nunca entram no histórico do git.

## Fluxo de Trabalho com Spec Kit
- Respeite sempre os artefatos gerados em `.specify/` (`constitution.md`, `spec.md`, `plan.md`, `tasks.md`).
- Ao executar `/speckit-implement`, avance de forma incremental (uma fase/tarefa por vez) para preservar o limite de tokens e manter a qualidade do código.

## Convenção de Branches e Pull Requests

O projeto adota o fluxo de branches documentado em [`WORKFLOW.md`](./WORKFLOW.md):

- **Funcionalidades:** branches `feature/[nome]` partem de `feature/develop`, com Pull Request com destino `feature/develop` e merge obrigatório **Squash and merge**; a promoção para `main` se faz via `cherry-pick` dos commits consolidados, atualização do `CHANGELOG.md` e tag semântica `vX.Y.Z`.
- **Correções:** branches `fix/[nome]`, `hotfix/[nome]` ou `docs/[nome]` partem de `main`, com Pull Request com destino `main` e merge **Squash and merge**; após o merge, atualizar o `CHANGELOG.md`, criar a tag na `main` e fazer `cherry-pick` do commit de correção de volta para `feature/develop`.

## Regras Consolidadas e Correções Invioláveis (Não Regredir)

As regras abaixo são permanentes e não devem ser revertidas sob qualquer hipótese:

a) **Nunca inserir CSS inline** em `index.html` ou `autor.html`. Todo estilo (cores, tamanhos de fonte, bordas, brilhos, estados `:hover`/`.active`, temas) reside exclusivamente em `css/styles.css`, mapeado aos tokens de cada Design System.

b) **`<header>` sempre com `z-index: 2000`**, acima de qualquer elemento de `<main>`, `.hero`, `.card`, `section` e elementos da página do autor (que usam `position: relative; z-index: 1;`), impedindo sobreposição durante a rolagem.

c) **Alto contraste obrigatório** em botões `:hover` e itens `.active`: texto `#FFFFFF` sobre fundos néon escuros/roxos, ou `#0B0E14` sobre fundos cyan/esmeralda claros; nunca texto invisível ou de baixo contraste.

d) **Página `autor.html` sempre com layout em coluna única centralizada**, imagem alinhada à largura do texto, fundo limpo sem orbs/gradientes brilhantes atrás da biografia, e logotipos padronizados (LinkedIn, GitHub, Lattes).

e) **Responsividade Mobile-First estrita (360px a 1920px+)** com `overflow-x: clip` e menu drawer desacoplado do contexto de empilhamento do `<header>`.
