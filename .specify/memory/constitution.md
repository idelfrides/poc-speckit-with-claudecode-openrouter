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

Toda interface, paleta de cores, tipografia, animações e micro-interações deve seguir estritamente a skill local de design system em `.claude/skills/design-system-neon-cyan` (ler o `SKILL.md` antes de escrever qualquer código visual). Nunca criar estilos genéricos que contrariem a skill.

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

### VI. Design System Multi-Theme (5 Temas)

O portal suporta alternância dinâmica de Design System entre 5 temas, com **Neon Dark Mode** como tema padrão (`default`):

- `neon-dark-mode` — Padrão/default. Fundo escuro profundo (`#0f172a` / `#000000`) com acentos néon (Electric Blue, Neon Purple, Cyber Pink).
- `cyber-emerald-neon` — Verde Vívido (`#56FF95`) e Spring Green (`#1FFF93`).
- `neon-cyan` — Cyan Elétrico (`#00FEFC`) e Azul Executivo (`#1F428C`).
- `cyber-salmon-ocean` — Abyssal Dark (`#0B0E14`) com ondas oceânicas animadas (`#063A63`) e acentos Salmon vibrantes (`#FF751F`).
- `cyber-dark-electric-neon` — Cyber Dark Ambient (`#050811`) com acentos Electric Cyan (`#00F0FF`), Emerald (`#10B981`) e Alert Red (`#E30613`).

A alternância é persistida em `localStorage` (chave `speckit-design-system`) e aplicada antes do carregamento do CSS para prevenir FOUC. Todo estilo visual reside exclusivamente em `css/styles.css`, mapeado aos tokens de cada tema; nunca há CSS inline em `index.html` ou `autor.html`.

**Rationale:** permite ao usuário escolher a estética visual desejada sem quebrar a consistência de marca, contraste e acessibilidade do portal.


## Conteúdo e Idioma

Todo o conteúdo visível do site, comentários de código e documentação deve estar em Português do Brasil (pt-BR). O conteúdo foca no ensino de Spec-Driven Development, alternativas gratuitas no Brasil em 2026 via OpenRouter e configuração rigorosa de ambiente.

## Fluxo de Trabalho com Spec Kit e Deploy

Respeitar sempre os artefatos gerados em `.specify/` (`constitution.md`, `spec.md`, `plan.md`, `tasks.md`). Ao implementar, avançar de forma incremental (uma fase/tarefa por vez) para preservar o limite de tokens e manter a qualidade do código. O deploy é uma estrutura estática na raiz (`index.html`, `css/`, `js/`) pronta para GitHub Pages.

## Governance

A constituição supreende todas as outras práticas do projeto. Alterações exigem documentação, aprovação e plano de migração. Toda revisão de código ou pull request deve verificar a conformidade com a constituição. A complexidade introduzida deve ser justificada. O versionamento segue semântica: MAJOR para remoções ou redefinições incompatíveis, MINOR para novos princípios ou expansões materiais, PATCH para esclarecimentos e ajustes de texto.

**Version**: 1.0.0 | **Ratified**: 2026-12-05 | **Last Amended**: 2026-12-06

## Regras Consolidadas e Correções Invioláveis (Não Regredir)

As regras abaixo são permanentes e não devem ser revertidas sob qualquer hipótese:

a) **Nunca inserir CSS inline** em `index.html` ou `autor.html`. Todo estilo (cores, tamanhos de fonte, bordas, brilhos, estados `:hover`/`.active`, temas) reside exclusivamente em `css/styles.css`, mapeado aos tokens de cada Design System.

b) **`<header>` sempre com `z-index: 2000`** e dropdown de temas com **`z-index: 2100`**, acima de qualquer elemento de `<main>`, `.hero`, `.card`, `section` e elementos da página do autor (que usam `position: relative; z-index: 1;`), impedindo sobreposição durante a rolagem.

c) **Alto contraste obrigatório** em botões `:hover` e itens `.active`: texto `#FFFFFF` sobre fundos néon escuros/roxos, ou `#0B0E14` sobre fundos cyan/esmeralda claros; nunca texto invisível ou de baixo contraste.

d) **Página `autor.html` sempre com layout em coluna única centralizada**, imagem alinhada à largura do texto, fundo limpo sem orbs/gradientes brilhantes atrás da biografia, e logotipos padronizados (LinkedIn, GitHub, Lattes).

e) **Responsividade Mobile-First estrita (360px a 1920px+)** com `overflow-x: clip` e menu drawer desacoplado do contexto de empilhamento do `<header>`.

