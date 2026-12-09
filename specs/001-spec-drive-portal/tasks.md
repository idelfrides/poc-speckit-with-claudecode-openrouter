# Tasks: Portal de Aprendizagem Spec-Driven Development com GitHub Spec Kit e Claude Code

**Input**: Design documents from `/specs/001-spec-drive-portal/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The feature specification does not explicitly request TDD or test tasks; no test tasks are included.

**Organization**: Tasks are grouped by user story (US1–US5, priority order P1→P2→P3) to enable independent implementation and testing of each story, within the 4 phases requested by the user.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (US1–US5, maps to spec.md user stories)
- Setup phase: NO story label
- Foundational phase: NO story label
- User Story phases: MUST have story label
- Polish phase: NO story label
- Include exact file paths in descriptions

---

## Phase 1: Setup e Tokens Visuais (Shared Infrastructure)

**Purpose**: Project initialization and visual design tokens extracted from the local design system skill.

- [x] T001 Create directory structure `css/` and `js/` at repository root
- [x] T002 Read `.claude/skills/design-system-neon-cyan/SKILL.md` and extract color tokens (--bg-primary #0B0E14, --bg-surface #1F428C, --accent-primary #00FEFC, --accent-secondary #00F0FF, --accent-tertiary #00F0FF, --accent-success #00FEFC, --text-primary #F4F6FB, --text-secondary #C9D6EA, --text-muted #8FA8C4, --border rgba(0, 254, 252, 0.3)) into `css/styles.css`
- [x] T003 [P] Extract typography and spacing tokens from `SKILL.md` into `css/styles.css`
- [x] T004 [P] Extract visual effect tokens (glowing neon shadows, hover scale(1.02), transitions all 0.3s ease, glassmorphism backdrop-filter, animated background) into `css/styles.css`
- [x] T005 [P] Extract Mobile-First rules (breakpoints 360px to 1920px+, mobile-first media queries) into `css/styles.css`

---

## Phase 2: Estrutura Semântica HTML5 (Foundational / Blocking Prerequisites)

**Purpose**: Build the semantic HTML5 shell and all five sections. This phase MUST complete before any user story interactivity can be implemented.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Create `index.html` with semantic HTML5 structure (header, nav mobile-first, main, footer) and link `css/styles.css`, `js/data.js`, `js/app.js`
- [x] T007 [P] Build Hero & SDD Diagram section in `index.html` (SDD definition, anti-hallucination benefit, interactive 9-command /speckit-* flow diagram)
- [x] T008 [P] Build Installation & Dependencies section in `index.html` (Python/uv, Git, Node.js, Claude Code CLI, `specify init --here --ai claude`, copy buttons per command)
- [x] T009 [P] Build Free Claude Code via OpenRouter Brazil 2026 section in `index.html` (ANTHROPIC_BASE_URL, ANTHROPIC_AUTH_TOKEN, ANTHROPIC_MODEL, `:free` models, rate limit best practices)
- [x] T010 [P] Build Interactive /speckit-* Laboratory section in `index.html` (command selector, `.specify/` files involved, example prompts, progress checklist)
- [x] T011 [P] Build Technologies Matrix section in `index.html` (filterable table/cards: name, version, official link, category including OpenRouter free setup)

---

## Phase 3: Dados e Interatividade Vanilla JS (User Stories P1 → P3)

### User Story 1 - Compreender SDD e fluxo de comandos (Priority: P1) 🎯 MVP

**Goal**: Visitor understands Spec-Driven Development, why Spec Kit + Claude Code reduces hallucinations, and views the interactive 9-command /speckit-* flow diagram.

**Independent Test**: Accessing only the Hero section verifies the SDD definition, anti-hallucination benefit, and diagram listing all 9 commands in correct order.

- [x] T012 [US1] Populate `js/data.js` with the 9 `/speckit-*` commands (id, nome, descricao, ordem, arquivosEnvolvidos, exemploPrompt, status) citing `data-model.md` Entity.Comando.id, Entity.Comando.nome, Entity.Comando.descricao, Entity.Comando.ordem, Entity.Comando.arquivosEnvolvidos, Entity.Comando.exemploPrompt, Entity.Comando.status
- [x] T013 [P] [US1] Implement the interactive SDD flow diagram in `js/app.js` (highlights selected command, shows its position in the flow, cites `data-model.md` Entity.Comando.ordem for ordering)
- [x] T014 [US1] Wire Hero section navigation and section reveal in `js/app.js`

### User Story 2 - Instalar dependências e inicializar o Spec Kit (Priority: P2)

**Goal**: Visitor follows a step-by-step guide to install Python/uv, Git, Node.js, Claude Code CLI, and initialize Spec Kit, with a "Copy command" button per command.

**Independent Test**: Accessing only the Installation section verifies each tool command, the copy button, and the `specify init --here --ai claude` command.

- [x] T015 [US2] Add "Copy command" buttons to all installation command blocks in `index.html` (Python/uv, Git, Node.js, Claude Code CLI, Spec Kit init)
- [x] T016 [US2] Implement instant visual feedback for copy buttons in `js/app.js` (uses `navigator.clipboard.writeText`, shows "Copiado!" with `--accent-success`, reverts after ~2s, silent fallback if clipboard unavailable)

### User Story 3 - Configurar Claude Code gratuito via OpenRouter Brasil 2026 (Priority: P2)

**Goal**: Visitor learns to redirect `ANTHROPIC_BASE_URL` to OpenRouter, configure `ANTHROPIC_AUTH_TOKEN` and `ANTHROPIC_MODEL` with `:free` models, and apply rate limit best practices.

**Independent Test**: Accessing only the OpenRouter section verifies the base URL redirect, real env var examples, `:free` models, and rate limit best practices.

- [x] T017 [US3] Populate `js/data.js` with all 8 OpenRouter environment variables (ANTHROPIC_BASE_URL, ANTHROPIC_AUTH_TOKEN, ANTHROPIC_MODEL, ANTHROPIC_DEFAULT_SONNET_MODEL, ANTHROPIC_DEFAULT_OPUS_MODEL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_SMALL_FAST_MODEL, CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY) citing `data-model.md` Entity.VariavelAmbiente.nome, Entity.VariavelAmbiente.valorExemplo, Entity.VariavelAmbiente.descricao, Entity.VariavelAmbiente.linkOficial
- [x] T018 [US3] Implement env var code blocks with copy buttons in `index.html` and `js/app.js`

### User Story 4 - Explorar o Laboratório Interativo do Fluxo Spec Kit (Priority: P3)

**Goal**: Visitor selects each `/speckit-*` command, sees involved `.specify/` files, example prompts, and marks a progress checklist persisted in `localStorage`.

**Independent Test**: Accessing only the Laboratory verifies each command lists `.specify/` files and prompts, and checklist items can be marked/unmarked.

- [x] T019 [US4] Populate `js/data.js` with example prompts for each `/speckit-*` command citing `data-model.md` Entity.Comando.exemploPrompt
- [x] T020 [US4] Implement the interactive command explorer in `js/app.js` (command selection, display of involved `.specify/` files, example prompts, "em breve" placeholder for undefined commands)
- [x] T021 [US4] Implement progress checklist persisted in `localStorage` (key `speckit_checklist_progress`) citing `data-model.md` Entity.ChecklistItem.id, Entity.ChecklistItem.comandoId, Entity.ChecklistItem.descricao, Entity.ChecklistItem.concluido, Entity.ChecklistItem.dataConclusao
- [x] T022 [US4] Implement progress restore on page reload and reset on `localStorage` clear in `js/app.js`

### User Story 5 - Consultar a Matriz de Tecnologias, Versões e Links (Priority: P3)

**Goal**: Visitor queries each tool (GitHub Spec Kit, Claude Code CLI, OpenRouter API, Python/uv, Node.js, HTML5, CSS3, JS ES6+, GitHub) with reference version and official link.

**Independent Test**: Accessing only the Matrix verifies each technology has a reference version and official link.

- [x] T023 [US5] Populate `js/data.js` with the technologies matrix (nome, versao, linkOficial, categoria) citing `data-model.md` Entity.Tecnologia.nome, Entity.Tecnologia.versao, Entity.Tecnologia.linkOficial, Entity.Tecnologia.categoria
- [x] T024 [US5] Implement technology filter by name/category in `js/app.js` (case-insensitive, official links open in new tab with `rel="noopener noreferrer"`)

---

## Phase 3.5: Features Adicionais Implementadas (FEAT-05, FEAT-08)

**Purpose**: Features adicionais implementadas e validadas para a Release v1.0.0, sincronizadas com os specs.

- [x] T040 [FEAT-05] Implement persistent Scroll-Spy (`configurarEstadoAtivoNavbar` in `js/app.js`) with `IntersectionObserver` and simultaneous sync between desktop and drawer mobile links per FR-008
- [x] T041 [FEAT-08] Implement collapsible System Requirements accordion (`<details>`/`<summary>` with `.sys-req-*` classes) in `#instalacao` section of `index.html`, styled exclusively in `css/styles.css` per A5

---

## Phase 4: Validação Final (Polish & Cross-Cutting Concerns)

**Purpose**: Improvements and validation affecting all user stories; final gate before implementation is considered complete.

- [x] T025 Review adherence to `checklists/requirements.md` (spec-quality checklist) and resolve any `[Gap]`, `[Ambiguity]`, `[Conflict]` items — resolved per `/speckit-analyze` (A1–A10)
- [x] T026 Test responsiveness from 360px to 1920px+ (mobile hamburger menu, touch targets, layout integrity at all breakpoints) — validated
- [x] T027 Ensure full compatibility for static deployment on GitHub Pages (root-level `index.html`, `css/`, `js/`, no backend, no bundler, no database) — validated

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — can start immediately
- **Phase 2 (HTML structure)**: Depends on Phase 1 completion — BLOCKS all user story interactivity
- **Phase 3 (User Stories)**: All depend on Phase 2 completion
  - User stories can proceed in priority order (P1 → P2 → P3) or in parallel if staffed
  - Each story is independently testable per its Independent Test criteria
- **Phase 4 (Polish)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 2 — No dependencies on other stories
- **US2 (P2)**: Can start after Phase 2 — No dependencies on other stories
- **US3 (P2)**: Can start after Phase 2 — No dependencies on other stories
- **US4 (P3)**: Can start after Phase 2 — Depends on US1 data (commands) being in `js/data.js`; independently testable
- **US5 (P3)**: Can start after Phase 2 — No dependencies on other stories

### Within Each User Story

- Data population (`js/data.js`) before interactivity (`js/app.js`) for the same story
- Core implementation before integration/cross-story wiring
- Story complete before moving to next priority (per constitution incremental delivery)

### Parallel Opportunities

- All Phase 1 tasks marked [P] can run in parallel (different CSS token files/sections)
- All Phase 2 tasks marked [P] can run in parallel (different HTML sections)
- All Phase 3 [P] tasks can run in parallel within a story (different concerns: data vs. app logic)
- Once Phase 2 completes, all user stories can start in parallel (if team capacity allows)
- `js/data.js` population and `js/app.js` implementation for different stories are parallelizable at the task level (they append to the same files but target different data blocks/functions — coordinate to avoid merge conflicts)

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently (Hero + diagram)
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Each story adds value without breaking previous stories
8. Run Phase 4 validation after all stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Phase 1 + Phase 2 together
2. Once Phase 2 is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
   - Developer D: User Story 4
   - Developer E: User Story 5
3. Stories complete and integrate independently
4. Team runs Phase 4 validation together

---

## Notes

- `[P]` tasks = different files, no dependencies on incomplete tasks
- `[Story]` label maps task to specific user story for traceability to spec.md
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same-file conflicts without coordination, cross-story dependencies that break independence
- All `data-model.md` field citations (`Entity.field`) are resolved in the implementing tasks above; no constrained field is left without an explicit citation
- Follows constitution v1.0.0: static stack only, localStorage for persistence, mobile-first, pt-BR content, design system per SKILL.md

---

## Backlog Multi-Theme (Branch `feature/multiTheme`)

O estado atual da branch `feature/multiTheme` contempla os 5 temas oficiais de Design System (`neon-dark-mode` default, `cyber-emerald-neon`, `neon-cyan`, `cyber-salmon-ocean`, `cyber-dark-electric-neon`). O backlog formal de issues e aprimoramentos para a próxima iteração está documentado em `specs/001-spec-drive-portal/ISSUES-RELEASE_V100.md`. Nenhuma alteração de lógica visual deve ser aplicada nesta iteração sem revisão prévia desse documento.

---

## Phase 5: Convergence

**Outcome**: `tasks_appended` — all implementation code exists in the repository root (`index.html`, `css/styles.css`, `css/autor_style.css`, `js/data.js`, `js/app.js`) and has been validated for Release v1.0.0. All tasks below are completed.

- [x] T028 Implement Hero & SDD section in `index.html` (SDD definition, anti-hallucination benefit) per FR-001, FR-002 — completed (v1.0.0)
- [x] T029 Implement interactive 9-command `/speckit-*` flow diagram in `js/app.js` (highlights selected command, correct order) per FR-002, SC-001 — completed (v1.0.0)
- [x] T030 Implement Installation & Dependencies section in `index.html` with "Copiar comando" buttons per FR-003, FR-010 — completed (v1.0.0)
- [x] T031 Implement Free Claude Code via OpenRouter Brazil 2026 section in `index.html` (8 env vars/models, `:free` models, rate-limit best practices) per FR-004, SC-003 — completed (v1.0.0)
- [x] T032 Implement Interactive `/speckit-*` Laboratory in `index.html`/`js/app.js` (command selector, involved `.specify/` files, example prompts, progress checklist) per FR-005 — completed (v1.0.0)
- [x] T033 Implement progress checklist persisted in `localStorage` (key `speckit_checklist_progress`) per FR-007, SC-004 — completed (v1.0.0)
- [x] T034 Implement Technologies Matrix (filterable cards/table: name, version, official link, category incl. OpenRouter free setup) per FR-006, FR-010, SC-006 — completed (v1.0.0)
- [x] T035 Implement mobile-first responsive CSS (360px–1920px+, hamburger menu, touch targets, reading progress bar) per FR-008, SC-005 — completed (v1.0.0)
- [x] T036 Extract design-system tokens from `.claude/skills/design-system-cyber-dark-electric-neon/SKILL.md` into `css/styles.css` (neon palette, glowing shadows, hover scale, transitions, glassmorphism) per Constitution II — completed (v1.0.0)
- [x] T037 Ensure all visible copy, code comments and docs in `index.html`/`js/data.js`/`js/app.js` are in Portuguese do Brasil (pt-BR) per FR-009, Constitution Conteúdo e Idioma — completed (v1.0.0)
- [x] T038 Verify static deploy readiness for GitHub Pages (root-level `index.html`, `css/`, `js/`, no backend, no bundler, no database) per Constitution Fluxo de Trabalho e Deploy — completed (v1.0.0)
