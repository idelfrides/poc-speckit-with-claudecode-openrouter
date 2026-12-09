# Implementation Plan: Portal de Aprendizagem Spec-Driven Development com GitHub Spec Kit e Claude Code

**Branch**: `[001-spec-drive-portal]` | **Date**: 2026-12-05 | **Spec**: `specs/001-spec-drive-portal/spec.md`

**Input**: Feature specification from `specs/001-spec-drive-portal/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Portal web estático, interativo e didático que ensina Spec-Driven Development (SDD) com GitHub Spec Kit + Claude Code, incluindo alternativas gratuitas no Brasil em 2026 via OpenRouter. O portal é construído exclusivamente com HTML5 semântico, CSS3 (Grid, Flexbox, Custom Properties) e JavaScript Vanilla (ES6+), sem frameworks, bundlers, banco de dados ou backend. Toda persistência de estado usa `localStorage`. O design segue a skill local de design system (Cyber Dark Electric Neon) em `.claude/skills/design-system-cyber-dark-electric-neon/`. O deploy é uma estrutura estática na raiz do repositório pronta para GitHub Pages.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES6+

**Primary Dependencies**: Nenhuma (zero frameworks frontend, zero bundlers, zero banco de dados, zero Node.js em runtime). Persistência exclusivamente via `localStorage` no cliente.

**Storage**: `localStorage` (navegador do cliente) — chave `speckit_checklist_progress` para o checklist de progresso do Laboratório Interativo.

**Testing**: Validação manual via navegador (sem framework de teste). Critérios de sucesso mensuráveis definidos em `spec.md` (SC-001 a SC-006).

**Target Platform**: Navegadores web modernos; hospedagem estática via GitHub Pages.

**Project Type**: Site estático educacional / single-page application estática.

**Performance Goals**: Carregamento inicial inferior a 3 segundos; animações a 60 fps; layout responsivo de 360px até 1920px+ (mobile-first).

**Constraints**: Zero backend; zero banco de dados; sem frameworks (React, Vue, Tailwind, etc.); sem bundlers; Node.js apenas como ferramenta de desenvolvimento (não runtime); todo conteúdo visível, comentários de código e documentação em Português do Brasil (pt-BR); contraste de texto alto sobre fundo escuro (acessibilidade); cada tecnologia citada deve ter versão explícita, botão de cópia e link oficial.

**Scale/Scope**: 5 seções (Hero, Instalação, OpenRouter, Laboratório, Matriz); 9 comandos `/speckit-*` no fluxo; matriz de ~9 tecnologias; 1 usuário por sessão (estático, sem concorrência de servidor).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Gates determinados com base em `.specify/memory/constitution.md` (v1.0.0):

| # | Princípio (constitution.md) | Gate | Status | Evidência no plano |
|---|-----------------------------|------|--------|--------------------|
| 1 | Stack Técnica Exclusiva | HTML5 semântico, CSS3 Grid/Flexbox/Custom Properties, JS Vanilla ES6+; proibido frameworks, bundlers, banco de dados, Node.js runtime; `localStorage` para persistência | **PASS** | Arquitetura de arquivos estáticos (index.html, css/styles.css, js/data.js, js/app.js); zero dependências; `localStorage` para checklist |
| 2 | Design System Obrigatório | Seguir estritamente a skill em `.claude/skills/design-system-neon-cyan/` (ler SKILL.md antes de código visual); nenhum estilo genérico contrário à skill | **PASS** | research.md mapeia variáveis de cores, tipografia, efeitos visuais e layout do SKILL.md para CSS; plan.md referencia o mapeamento |
| 3 | Responsividade Mobile-First | Layout fluido e legível de 360px até 1920px+; abordagem mobile-first obrigatória | **PASS** | CSS com media queries mobile-first; navegação menu responsivo + barra de progresso de leitura |
| 4 | Documentação Técnica Rigorosa | Todo comando, ferramenta, dependência e modelo de IA com versão explícita, botão/snippet copiável e link oficial | **PASS** | Matriz de tecnologias com versão + link oficial; botões "Copiar comando" em todos os blocos de comando e variáveis de ambiente |
| 5 | Escopo de Conteúdo | Ensinar SDD com GitHub Spec Kit + Claude Code; instalação, dependências; alternativas gratuitas no Brasil 2026 via OpenRouter; variáveis de ambiente `ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL` com modelos `:free` | **PASS** | Seções de Instalação, OpenBrasil 2026 e Matriz de Tecnologias cobrem esses itens |
| 6 | Conteúdo e Idioma | Todo conteúdo visível, comentários de código e documentação em pt-BR | **PASS** | Todo o conteúdo do site em pt-BR |
| 7 | Fluxo de Trabalho e Deploy | Respeitar artefatos `.specify/` (constitution.md, spec.md, plan.md, tasks.md); implementar incremental (uma tarefa por vez); deploy estático na raiz (`index.html`, `css/`, `js/`) pronto para GitHub Pages | **PASS** | Estrutura estática na raiz; plano segue ordem especificada; implementação será incremental via `/speckit-implement` |

**Resultado**: Todos os gates PASS. Nenhuma violação da constitution. Não há necessidade de seção Complexity Tracking (sem violações a justificar).

## Project Structure

### Documentation (this feature)

```text
specs/001-spec-drive-portal/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/
│   └── data-contract.md # Phase 1 output (/speckit-plan command)
└── checklists/
    └── requirements.md  # Specification quality checklist (/speckit-specify output)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

Estrutura adotada: **Single project (DEFAULT)**, adaptado para site estático educacional. Sem pastas `backend/`/`frontend/` (não há separação cliente/servidor) e sem `src/models/`, `src/services/`, etc. (zero backend). A estrutura é a plana exigida pela constitution e CLAUDE.md.

```text
# Repositório raiz (deploy estático no GitHub Pages)
index.html              # Página única com as 5 seções principais (semântico, pt-BR)
autor.html              # Página dedicada "Sobre o Autor" (perfil profissional)
css/
├── styles.css          # Design system Cyber Dark Electric Neon (variáveis CSS, grid/flexbox, mobile-first)
└── autor_style.css     # Estilos específicos da página do autor (tokens herdados de styles.css)
js/
├── data.js             # Dados estáticos: comandos /speckit-*, matriz de tecnologias, variáveis de ambiente OpenRouter, exemplos de prompts
└── app.js              # Lógica Vanilla ES6+: navegação mobile-first, barra de progresso, botões copiar, laboratório interativo, localStorage, scroll-spy
```

**Structure Decision**: Single project (DEFAULT). A aplicação é um site estático de uma única página (`index.html`) com CSS e JS divididos em dois arquivos (`styles.css`, `data.js`, `app.js`). Não há backend, não há separação frontend/backend, não há mobile nativo. Todas as tecnologias citadas no site são mantidas em arquivos específicos (princípio I da constitution, item "Cada tecnologia deve ser mantida em um arquivo específico").

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

Não aplicável — nenhum gate da constitution foi violado. Não há complexidade a justificar.

---

## Phase 0: Outline & Research

Não há marcadores `[NEEDS CLARIFICATION]` na spec (validado no checklist de qualidade). Todas as decisões técnicas foram tomadas com base na `constitution.md`, `spec.md` e `CLAUDE.md`. As decisões consolidadas estão em `research.md`.

## Phase 1: Design & Contracts

Design artifacts gerados:
- `research.md` — decisões de design e stack
- `data-model.md` — entidades, campos, relacionamentos, validações, estado
- `contracts/data-contract.md` — contrato de dados (`js/data.js`) e schema do `localStorage`
- `quickstart.md` — guia de validação end-to-end

Re-avaliação do Constitution Check pós-design: confirmada na seção acima (todos os gates PASS).

O plano está pronto para a próxima fase (`/speckit-tasks`).
