# Spec Kit + Claude Code + OpenRouter Guide -  Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

---

## [Unreleased]

### Planejado para v1.1.0 (`ISSUES_RELEASE_v110.md`)
- **`BUG-01` / `FEAT-09`:** Reativação e correção definitiva dos botões **"Copiar comando"** e **"Copiar configuração"** em 100% dos cards.
- **`FEAT-10`:** Botão dinâmico **"Marcar Tudo / Desmarcar Tudo"** no cabeçalho da **Checklist de Progresso**.
- **`FIX-01`:** Correção do destaque visual ativo nos filtros da **Matriz de Tecnologias** ao alternar categorias.
- **`FEAT-12`:** Nova combinação tipográfica via Google Fonts para maior contraste e legibilidade técnica.

---

## [1.0.0] - 2026-12-09

### Adicionado
- **Portal Interativo Spec Kit Guide (`index.html`):** Guia prático completo em português (`pt-BR`) sobre *Spec-Driven Development* (SDD) integrando GitHub Spec Kit, Claude Code CLI e OpenRouter (`:free`).
- **Identidade Visual *Cyber Dark Electric Neon* (`css/styles.css`):** Tema escuro dedicado (`#050811`) com acentos em ciano neon (`#00F0FF`), superfícies translúcidas e layout responsivo (`360px` a `1440px+`).
- **Pipeline Interativo SDD (`js/data.js`, `js/app.js`):** Diagrama navegável com os 9 comandos `/speckit-*` (`constitution`, `specify`, `clarify`, `plan`, `checklist`, `tasks`, `analyze`, `converge`, `implement`) e descrições detalhadas.
- **Requisitos do Sistema & Instalação:** Bloco colapsável organizado em *Obrigatórios*, *Recomendados* e *Opcionais*, acompanhado do passo a passo de instalação (`uv`, `specify-cli` e Claude Code CLI).
- **Setup Gratuito OpenRouter:** Guia completo de configuração com as **8 variáveis de ambiente** e seleção de modelos gratuitos (`:free`) sem custos de assinatura de API.
- **Laboratório Prático & Checklist de Progresso:** Exemplos reais de prompts estruturados e checklist interativa com persistência automática no navegador via `localStorage`.
- **Matriz de Tecnologias & Navegação:** Catálogo filtrável das ferramentas do ecossistema, menu superior com *scroll-spy* persistente e página dedicada do autor (`autor.html` + `css/autor_style.css`).
- **Documentação & Governança:** `README.md` global com sumário navegável, especificações técnicas em `specs/001-spec-drive-portal/`, diretrizes de contexto em `CLAUDE.md` e licença MIT (`LICENSE`).

### Corrigido / Mitigado
- **`BUG-01` (Mitigação Temporária):** Comentados os botões *"Copiar comando"* e *"Copiar configuração"* no `index.html` devido a falha intermitente de cópia em parte dos cards, preservando a integridade visual da interface até a correção definitiva na `v1.1.0`.

[Unreleased]: https://github.com/idelfrides/speckit-with-claudecode-openrouter/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/idelfrides/speckit-with-claudecode-openrouter/pull/1