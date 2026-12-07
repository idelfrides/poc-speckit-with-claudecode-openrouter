# Research: Portal de Aprendizagem Spec-Driven Development com GitHub Spec Kit e Claude Code

**Feature**: `001-spec-drive-portal`  
**Created**: 2026-12-05  
**Purpose**: Consolidar decisões técnicas e de design tomadas com base na `constitution.md`, `spec.md` e `CLAUDE.md`. Não há marcadores `[NEEDS CLARIFICATION]` pendentes na spec.

---

## Decisão 1 — Stack técnica exclusiva

**Decision**: HTML5 semântico, CSS3 moderno (Grid, Flexbox, Custom Properties) e JavaScript Vanilla (ES6+). Zero frameworks frontend (React, Vue, Tailwind, etc.), zero bundlers, zero Node.js em runtime, zero banco de dados. Persistência exclusivamente via `localStorage` no cliente.

**Rationale**: Obrigatório pela `constitution.md` (Princípio I) e `CLAUDE.md` (Stack Exclusiva). Garante um portal estático, leve, portável e pronto para GitHub Pages, sem dependências de servidor ou runtime.

**Alternatives considered**:
- React/Vue + bundler: rejeitado — viola o Princípio I e CLAUDE.md (Zero Backend / Zero Banco de Dados).
- PHP/Python backend: rejeitado — viola CLAUDE.md (Zero Backend).
- IndexedDB/Firebase: rejeitado — viola CLAUDE.md (persistência exclusivamente `localStorage`).

---

## Decisão 2 — Design system (Neon Cyan)

**Decision**: Seguir estritamente a skill local `.claude/skills/design-system-neon-cyan/SKILL.md`. Mapeamento para CSS:

| Token CSS | Valor | Origem (SKILL.md) |
|-----------|-------|-------------------|
| `--bg-primary` | `#0B0E14` | Primary Background — Grafite Dark (canvas principal) |
| `--bg-surface` | `#1F428C` | Superfície de cards (Deep Navy) para contraste sobre bg primário |
| `--accent-primary` | `#00FEFC` | Neon Accent — Cyan Elétrico / Neon Cyan |
| `--accent-secondary` | `#00F0FF` | Neon Accent — Azul Elétrico / Vivid Cyan |
| `--accent-tertiary` | `#00F0FF` | Variação de destaque (Vivid Cyan) |
| `--accent-success` | `#00FEFC` | Cyan para estados de sucesso (texto escuro por cima) |
| `--text-primary` | `#F4F6FB` | Texto em destaque — Branco Off-White |
| `--text-secondary` | `#C9D6EA` | Texto secundário (Off-White desaturado) |
| `--text-muted` | `#8FA8C4` | Texto mudo/legenda (cinza azulado suave) |
| `--border` | `rgba(0, 254, 252, 0.3)` | Borda com neon accent |
| `--shadow-neon` | `0 0 20px rgba(0, 254, 252, 0.35)` | Sombra brilhante (glowing shadow cyan) |
| `--shadow-neon-purple` | `0 0 20px rgba(0, 240, 255, 0.45)` | Sombra brilhante secundária cyan |
| `--transition` | `all 0.3s ease` | Transições suaves em todas as mudanças de estado |
| `--hover-scale` | `scale(1.02)` | Efeito de destaque pronunciado no hover |
| `--radius` | `0.75rem` | Bordas arredondadas de cards |
| `--glass` | `rgba(31, 66, 140, 0.7)` + `backdrop-filter: blur(12px)` | Glassmorphism (frosted glass) para header/footer |
| `--bg-animation` | Gradiente animado com glowing orbs em movimento contínuo em `#1F428C` e `#00FEFC` | Background não estático, "vivo" |

**Regras de interação**:
- Hover em qualquer elemento interativo (cards, botões, links): `transform: scale(1.02)` + mudança de cor da borda para `#00FEFC` / `#00F0FF` + `box-shadow` neon intenso.
- Transições: `transition: all 0.3s ease`.
- Entrada de elementos: fade-in + slide-up ao carregar ou ao rolar até a viewport.
- Sombras: coloridas/glowing (`#00FEFC` / `#00F0FF`), nunca drop shadow preto básico.
- Contraste: texto `#F4F6FB` sobre fundo `#0B0E14` / `#1F428C`, garantindo alta legibilidade.
- Não usar mais de um par coerente de acentos neon por seção.

**Rationale**: Obrigatório pela `constitution.md` (Princípio II) e `CLAUDE.md` (Design System Obrigatório — ler SKILL.md antes de escrever código visual; nunca criar estilos genéricos contrários à skill).

**Alternatives considered**:
- Paleta neutra/cinza: rejeitado — contrário ao requisito "glowing accents" e "neon" do design system.
- Múltiplas cores neon competindo: rejeitado — evitado pelo Gotaz do SKILL.md (não sobrecarregar com cores concorrentes).

---

## Decisão 3 — Responsividade mobile-first

**Decision**: Abordagem mobile-first obrigatória (360px a 1920px+). CSS escrito com media queries a partir de 360px (base mobile) e breakpoints para telas maiores. Navegação menu responsivo (hamburger em mobile, expansível em desktop) e barra de progresso de leitura.

**Rationale**: Obrigatório pela `constitution.md` (Princípio III) e `CLAUDE.md` (Responsividade Mobile-First).

**Alternatives considered**:
- Desktop-first: rejeitado — viola mobile-first obrigatório.
- Breakpoint único em 768px: rejeitado — não cobre 360px (dispositivos móveis menores).

---

## Decisão 4 — Arquitetura de arquivos estáticos

**Decision**: Estrutura limpa na raiz do repositório:
- `index.html` — página única semântica com as 5 seções
- `css/styles.css` — todo o estilo (design system)
- `js/data.js` — dados estáticos (comandos /speckit-*, matriz de tecnologias, variáveis de ambiente, exemplos de prompts)
- `js/app.js` — lógica Vanilla ES6+ (navegação, barra de progresso, botões copiar, laboratório interativo, localStorage)

**Rationale**: Obrigatório pela `constitution.md` (Fluxo de Trabalho e Deploy) e `CLAUDE.md` (Deploy: estrutura estática na raiz pronta para GitHub Pages). Cada tecnologia mantida em arquivo específico (Princípio I, item adicional da constitution).

**Alternatives considered**:
- Múltiplos arquivos HTML (um por seção): rejeitado — single-page estático é mais simples e atende o escopo; evita múltiplos pontos de deploy.
- Inline CSS/JS no HTML: rejeitado — viola separação de preocupações e dificulta manutenção; cada tecnologia/arquivo específico (constitution).

---

## Decisão 5 — Componentes JavaScript Vanilla (ES6+)

**Decision**: Quatro componentes implementados em `js/app.js`, alimentados por `js/data.js`:

1. **Navegação Mobile-First**: menu responsivo (hamburger toggle em mobile, lista horizontal em desktop) + barra de progresso de leitura (atualizada no scroll).
2. **Botões "Copiar"**: feedback visual instantâneo (ex.: texto muda para "Copiado!" com cor de sucesso, retorna ao estado original após ~2s) em todos os blocos de comando e variáveis de ambiente. Usa `navigator.clipboard.writeText`.
3. **Laboratório Interativo**: explorador clicável dos 9 comandos `/speckit-*`. Para cada comando exibe arquivos `.specify/` envolvidos, exemplo real de prompt e permite marcar item de checklist de progresso. Progresso persistido em `localStorage` (chave `speckit_checklist_progress`); restaurado ao recarregar; reiniciado ao limpar `localStorage`.
4. **Matriz de Tecnologias**: tabela/cards filtráveis com nome, versão de referência e link oficial para cada ferramenta (GitHub Spec Kit, Claude Code CLI, OpenRouter API, Python/uv, Node.js, HTML5, CSS3, JS ES6+, GitHub), incluindo configuração gratuita do Claude Code via OpenRouter no Brasil em 2026.

**Rationale**: Atende aos requisitos funcionais FR-002 a FR-006 e FR-008 da spec. Stack Vanilla ES6+ sem frameworks (constitution Princípio I). Persistência `localStorage` (constitution Princípio I).

**Alternatives considered**:
- Biblioteca de UI (Alpine.js, HTMX, etc.): rejeitado — viola zero frameworks (constitution Princípio I).
- Persistência em backend/API: rejeitado — viola zero backend/banco de dados (CLAUDE.md).

---

## Decisão 6 — Conteúdo e idioma

**Decision**: Todo o conteúdo visível do site, comentários de código e documentação em Português do Brasil (pt-BR). Todo comando, ferramenta, dependência e modelo de IA citado inclui versão explícita, botão/snippet copiável e link oficial.

**Rationale**: Obrigatório pela `constitution.md` (Conteúdo e Idioma + Documentação Técnica Rigorosa) e `CLAUDE.md`.

**Alternatives considered**:
- Conteúdo bilíngue (pt-BR/en): rejeitado — escopo definido como pt-BR apenas (constitution).

---

## Decisão 7 — OpenRouter / alternativas gratuitas no Brasil 2026

**Decision**: Seção dedicada mostrando como rodar Claude Code CLI gratuitamente no Brasil em 2026 redirecionando `ANTHROPIC_BASE_URL` para o OpenRouter, usando modelos `:free`, com exemplo real de `ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL` e boas práticas para rate limits.

**Rationale**: Obrigatório pela `constitution.md` (Princípio V e Documentação Técnica Rigorosa) e `CLAUDE.md` (Foco OpenRouter Brasil 2026).

**Alternatives considered**:
- Apenas listar modelos pagos da Anthropic: rejeitado — contradiz o foco em alternativas gratuitas via OpenRouter.

---

## Resumo de gate (Constitution Check)

Todos os gates do Plano (`plan.md`, seção Constitution Check) PASS. Nenhuma violação. O plano está coerente com a `constitution.md` v1.0.0, a `spec.md` e o `CLAUDE.md`.
