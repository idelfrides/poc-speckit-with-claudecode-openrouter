# Spec Kit + Claude Code + OpenRouter Guide -  Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

---

## [1.1.0] - 2026-12-11

### Added
- **Botões inteligentes de cópia de comandos (`FEAT-09`):** Ícone vetorial no tema *Cyber Dark Electric Neon* com tooltip dinâmico (`Copiar comando` / `Copiar configuração`), feedback visual de confirmação (`Copiado!`) e exibição responsiva habilitada a partir de tablets e notebooks (`>= 768px`), posicionado no topo direito em cards de comando único e na extremidade direita de cada bloco em cards multi-comando.
- **Ação em lote na Checklist de Progresso (`FEAT-10`):** Botão dinâmico **`Marcar Tudo`** (Ciano Neon) e **`Desmarcar Tudo`** (Âmbar Neon) com persistência no `localStorage`.
- **Documentação de fluxo de desenvolvimento (`WORKFLOW.md`):** Formalização do fluxo de branches (`feature/develop` para features, `main` para correções e `release/*`), regras de `Squash and merge`, sincronização via `cherry-pick` e checklist de consolidação da release.

### Changed
- **Visual e tipografia da Checklist de Progresso (`FEAT-14`):** Novo acabamento glassmórfico diferenciado para o painel de progresso e aumento do tamanho da fonte dos itens para facilitar a leitura.
- **Tipografia fluida nas badges de seção (`FEAT-13`):** Ajuste responsivo via `clamp()` nas pílulas identificadoras das seções para evitar quebras excessivas de linha em smartphones, além da correção ortográfica em `"RELEVÂNCIA DA COMBINAÇÃO"`.
- **Refinamentos gerais de interface e ativos (`FEAT-11`):** Ajustes visuais de estilo, atualização do caminho do logotipo, referências de URL da `v1.0.0` e atualização do `README.md` com o status das entregas da `v1.1.0`.

### Fixed
- **Captura e fallback da área de transferência (`BUG-01` / `FEAT-09`):** Correção do clique no ícone SVG e implementação de fallback seguro para garantir que a cópia funcione em 100% dos cards e ambientes (HTTPS e local).
- **Sincronização bidirecional da checklist (`FEAT-10`):** O checkbox *"Marcar como explorado"* dentro do card de comando selecionado agora reflete imediatamente as ações executadas pelo botão **Marcar Tudo / Desmarcar Tudo**.
- **Posicionamento das notificações toast:** Alerta de confirmação reposicionado para a parte superior da tela, evitando sobreposição na área inferior.
- **Alternância de estado nos Requisitos do Sistema (`BUG-02`):** O indicador do acordeão agora alterna texto e cor conforme o estado (`Clique para expandir` em Ciano Neon ↔ `Clique para encolher` em Âmbar Neon).
- **Barra de navegação fixa no mobile (`BUG-03`):** Correção do posicionamento da `navbar` para permanecer sempre fixa no topo da tela em todas as resoluções (`360px` a `1440px+`).

### Removed
- **Limpeza de diretórios e arquivos obsoletos:** Remoção das pastas legadas de *design systems* (`design-system-*`) e de arquivos temporários não utilizados no portal.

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
[1.1.0]: https://github.com/idelfrides/speckit-with-claudecode-openrouter/pull/2
[1.0.0]: https://github.com/idelfrides/speckit-with-claudecode-openrouter/pull/1