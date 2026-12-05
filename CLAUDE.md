# Contexto Global do Projeto — POC Spec Kit + Claude Code + Open Router

## Visão Geral
Este repositório contém uma Prova de Conceito (POC) de um portal web moderno, interativo e didático que ensina como utilizar o **GitHub Spec Kit** com o **Claude Code** para desenvolver sistemas (Spec-Driven Development), incluindo alternativas gratuitas no Brasil em 2026 via **OpenRouter**.

## Regras Inegociáveis de Arquitetura e Stack
- **Stack Exclusiva:** HTML5 semântico, CSS3 moderno (Grid, Flexbox, Custom Properties) e JavaScript Vanilla (ES6+).
- **Zero Backend / Zero Banco de Dados:** Não utilize Node.js em runtime, frameworks frontend (React, Vue, Tailwind, etc.), bundlers ou bancos de dados. Toda persistência de estado (checklists, progresso de leitura) deve usar exclusivamente `localStorage`.
- **Responsividade:** Abordagem **Mobile-First** obrigatória (360px a 1920px+).
- **Deploy:** Estrutura estática na raiz (`index.html`, `css/`, `js/`) pronta para GitHub Pages.

## Design System Obrigatório (Skill Local)
- Antes de criar ou modificar qualquer arquivo `.html` ou `.css`, leia obrigatoriamente o arquivo `.claude/skills/design-system/SKILL.md` (ajuste o nome da subpasta caso tenha extraído com outro nome).
- Siga fielmente a paleta de cores, tipografia, efeitos visuais, glassmorphism/contraste e micro-interações definidos nessa skill. Nunca crie estilos genéricos que contrariem a skill.

## Diretrizes de Conteúdo e Documentação
- **Idioma:** Todo o conteúdo visível do site, comentários de código e documentação deve estar em **Português do Brasil (pt-BR)**.
- **Rigor Técnico:** Todo comando, ferramenta, dependência (Python/uv, Git, Node.js, Claude Code CLI, Spec Kit) ou modelo de IA citado no site deve incluir versão explícita, botão/snippet copiável e link oficial.
- **Foco OpenRouter (Brasil 2026):** Documentar claramente a configuração das variáveis de ambiente (`ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL`) para uso gratuito com modelos `:free`.

## Fluxo de Trabalho com Spec Kit
- Respeite sempre os artefatos gerados em `.specify/` (`constitution.md`, `spec.md`, `plan.md`, `tasks.md`).
- Ao executar `/speckit-implement`, avance de forma incremental (uma fase/tarefa por vez) para preservar o limite de tokens e manter a qualidade do código.