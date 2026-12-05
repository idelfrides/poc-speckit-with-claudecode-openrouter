<!-- Sync Impact Report (temporary scratch material — remove before commit)
Version change: none → 1.0.0 (initial ratification)
Modified principles: none (all 5 principles newly defined from user input)
Added sections: none
Removed sections: none
Follow-up TODOs: none
-->
# POC Spec Kit + Claude Code + Open Router Constitution

## Core Principles

### I. Stack Técnica Exclusiva

Toda interface do portal POC deve ser construída exclusivamente com HTML5 semântico, CSS3 moderno (Grid, Flexbox, Custom Properties) e JavaScript Vanilla (ES6+). É proibido o uso de frameworks frontend (React, Vue, Tailwind, etc.), bundlers, Node.js em runtime ou bancos de dados. Toda persistência de estado (checklists, progresso de leitura) deve usar exclusivamente `localStorage` no cliente.
Cada tecnologia deve ser mantida em um arquivo específico.

**Rationale:** garante um portal estático, leve, portável e pronto para GitHub Pages, sem dependências de servidor ou runtime.

### II. Design System Obrigatório

Toda interface, paleta de cores, tipografia, animações e micro-interações deve seguir estritamente a skill local de design system em `.claude/skills/design-system` (ler o `SKILL.md` antes de escrever qualquer código visual). Nunca criar estilos genéricos que contrariem a skill.

**Rationale:** mantém consistência visual e experiência premium (dark mode neon, glassmorphism, contraste, micro-interações) em todo o portal.

### III. Responsividade Mobile-First

O layout deve ser fluido e legível de 360px até 1920px+, com abordagem mobile-first obrigatória.

**Rationale:** garante acessibilidade e usabilidade em qualquer dispositivo, do celular ao desktop.

### IV. Documentação Técnica Rigorosa

Todo comando, ferramenta, dependência (Python/uv, Git, Node.js, Claude Code CLI, Spec Kit) e modelo de IA citado no site deve incluir versão explícita, botão/snippet copiável e link oficial.

**Rationale:** permite reprodução exata dos passos por qualquer desenvolvedor, com rastreabilidade de versões e fontes oficiais.

### V. Escopo de Conteúdo

O portal ensina Spec-Driven Development com GitHub Spec Kit + Claude Code, incluindo instalação, dependências e alternativas gratuitas no Brasil em 2026 via OpenRouter. Documentar claramente a configuração das variáveis de ambiente (`ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL`) para uso gratuito com modelos `:free`.

**Rationale:** oferece um guia prático, didático e acessível (sem custo) para adoção do Spec-Driven Development no contexto brasileiro.

## Conteúdo e Idioma

Todo o conteúdo visível do site, comentários de código e documentação deve estar em Português do Brasil (pt-BR). O conteúdo foca no ensino de Spec-Driven Development, alternativas gratuitas no Brasil em 2026 via OpenRouter e configuração rigorosa de ambiente.

## Fluxo de Trabalho com Spec Kit e Deploy

Respeitar sempre os artefatos gerados em `.specify/` (`constitution.md`, `spec.md`, `plan.md`, `tasks.md`). Ao implementar, avançar de forma incremental (uma fase/tarefa por vez) para preservar o limite de tokens e manter a qualidade do código. O deploy é uma estrutura estática na raiz (`index.html`, `css/`, `js/`) pronta para GitHub Pages.

## Governance

A constituição supreende todas as outras práticas do projeto. Alterações exigem documentação, aprovação e plano de migração. Toda revisão de código ou pull request deve verificar a conformidade com a constituição. A complexidade introduzida deve ser justificada. O versionamento segue semântica: MAJOR para remoções ou redefinições incompatíveis, MINOR para novos princípios ou expansões materiais, PATCH para esclarecimentos e ajustes de texto.

**Version**: 1.0.0 | **Ratified**: 2026-12-05 | **Last Amended**: 2026-12-05
