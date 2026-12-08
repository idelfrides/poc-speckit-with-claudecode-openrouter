# Contexto Global do Projeto — POC Spec Kit + Claude Code + Open Router

## Visão Geral
Este repositório contém uma Prova de Conceito (POC) de um portal web moderno, interativo e didático que ensina como utilizar o **GitHub Spec Kit** com o **Claude Code** para desenvolver sistemas (Spec-Driven Development), incluindo alternativas gratuitas no Brasil em 2026 via **OpenRouter**.

## Regras Inegociáveis de Arquitetura e Stack
- **Stack Exclusiva:** HTML5 semântico, CSS3 moderno (Grid, Flexbox, Custom Properties) e JavaScript Vanilla (ES6+).
- **Zero Backend / Zero Banco de Dados:** Não utilize Node.js em runtime, frameworks frontend (React, Vue, Tailwind, etc.), bundlers ou bancos de dados. Toda persistência de estado (checklists, progresso de leitura) deve usar exclusivamente `localStorage`.
- **Responsividade:** Abordagem **Mobile-First** obrigatória (360px a 1920px+).
- **Deploy:** Estrutura estática na raiz (`index.html`, `css/`, `js/`) pronta para GitHub Pages.

## Design System Obrigatório (Skill Local)
- Antes de criar ou modificar qualquer arquivo `.html` ou `.css`, leia obrigatoriamente o arquivo `.claude/skills/design-system-neon-cyan/SKILL.md` (ajuste o nome da subpasta caso tenha extraído com outro nome).
- Siga fielmente a paleta de cores, tipografia, efeitos visuais, glassmorphism/contraste e micro-interações definidos nessa skill. Nunca crie estilos genéricos que contrariem a skill.

## Design System Único — Cyber Dark Electric Neon
O portal utiliza exclusivamente o design system **Cyber Dark Electric Neon** (`.claude/skills/design-system-cyber-dark-electric-neon/SKILL.md`), sem alternância de temas em tempo de execução.

- **Canvas:** Cyber Dark Ambient (`#050811`) com malha animada de gradiente (`-45deg`, 18s).
- **Acento primário:** Electric Cyan (`#00F0FF`) — focal points, estados ativos, focus rings.
- **Acento secundário:** Emerald (`#10B981`) — estados de sucesso/online.
- **Acesso crítico:** Alert Red (`#E30613`) — CTAs destrutivos, alertas urgentes.
- **Todo estilo visual reside exclusivamente em `css/styles.css`.**
- **Idioma:** Todo o conteúdo visível do site, comentários de código e documentação deve estar em **Português do Brasil (pt-BR)**.
- **Rigor Técnico:** Todo comando, ferramenta, dependência (Python/uv, Git, Node.js, Claude Code CLI, Spec Kit) ou modelo de IA citado no site deve incluir versão explícita, botão/snippet copiável e link oficial.
- **Foco OpenRouter (Brasil 2026):** Documentar claramente a configuração das variáveis de ambiente (`ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL`) para uso gratuito com modelos `:free`.

## Fluxo de Trabalho com Spec Kit
- Respeite sempre os artefatos gerados em `.specify/` (`constitution.md`, `spec.md`, `plan.md`, `tasks.md`).
- Ao executar `/speckit-implement`, avance de forma incremental (uma fase/tarefa por vez) para preservar o limite de tokens e manter a qualidade do código.

## Regras Consolidadas e Correções Invioláveis (Não Regredir)

As regras abaixo são permanentes e não devem ser revertidas sob qualquer hipótese:

a) **Nunca inserir CSS inline** em `index.html` ou `autor.html`. Todo estilo (cores, tamanhos de fonte, bordas, brilhos, estados `:hover`/`.active`, temas) reside exclusivamente em `css/styles.css`, mapeado aos tokens de cada Design System.

b) **`<header>` sempre com `z-index: 2000`** e dropdown de temas com **`z-index: 2100`**, acima de qualquer elemento de `<main>`, `.hero`, `.card`, `section` e elementos da página do autor (que usam `position: relative; z-index: 1;`), impedindo sobreposição durante a rolagem.

c) **Alto contraste obrigatório** em botões `:hover` e itens `.active`: texto `#FFFFFF` sobre fundos néon escuros/roxos, ou `#0B0E14` sobre fundos cyan/esmeralda claros; nunca texto invisível ou de baixo contraste.

d) **Página `autor.html` sempre com layout em coluna única centralizada**, imagem alinhada à largura do texto, fundo limpo sem orbs/gradientes brilhantes atrás da biografia, e logotipos padronizados (LinkedIn, GitHub, Lattes).

e) **Responsividade Mobile-First estrita (360px a 1920px+)** com `overflow-x: clip` e menu drawer desacoplado do contexto de empilhamento do `<header>`.
