<div align="center">

<p align="center">
    <img src="https://raw.githubusercontent.com/idelfrides/portfolio-assets/main/spec3kit_assets/S3K_CC_OP_Guide_Logo.png" alt="Spec Kit + Claude Code + OpenRouter Guide Logon" width="200" height="200" title="Spec Kit + Claude Code + OpenRouter Guide" />
</p>

# Spec Kit + Claude Code + OpenRouter Guide 
  ```Desenvolvimento Orientado a Especificações com IA```

***Guia prático para desenvolvedores e entusiastas criarem software de forma rápida, profissional, eficiente e com o menor custo possível usando Spec Kit, Claude Code e OpenRouter (:free).***

[![release](https://img.shields.io/badge/release-v1.0.0-blue)](https://github.com/idelfrides/speckit-with-claudecode-openrouter/releases/tag/v1.0.0)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-blue)](https://idelfrides.github.io/speckit-with-claudecode-openrouter/)
[![stack](https://img.shields.io/badge/stack-HTML5%20%C2%B7%20CSS3%20%C2%B7%20JS%20Vanilla-cyan)](https://github.com/idelfrides/speckit-with-claudecode-openrouter)

🇧🇷 **Português do Brasil (pt-BR)**

</div>

---

## 📑 Sumário

- 📖 [Sobre o Guia](#-sobre-o-guia)
  - 🚀 [Principais Recursos da Aplicação](#principais-recursos-da-aplicação)
- 🛠️ [Stack Técnica e Arquitetura](#️-stack-técnica-e-arquitetura)
- 📁 [Estrutura do Repositório](#-estrutura-do-repositório)
- ⚙️ [Como Configurar e Executar Localmente](#️-como-configurar-e-executar-localmente)
- 🔄 [Fluxo de Trabalho com Spec Kit](#-fluxo-de-trabalho-com-spec-kit-executado-nesta-release-v100)
- 🔄 [Convenção de Branches e Pull Requests](#-convenção-de-branches-e-pull-requests)
- 🚀 [Deploy no GitHub Pages](#-deploy-no-github-pages)
- 🗺️ [Melhorias Futuras (Roadmap v1.1.0)](#️-melhorias-futuras-roadmap-v110)
- 🔗 [Referências Oficiais](#-referências-oficiais)
- 📄 [Licença](#-licença)

---

## 📖 Sobre o Guia

O **Spec Kit + Claude Code + OpenRouter Guide** é um portal interativo em português (`pt-BR`) dedicado ao **Spec-Driven Development (SDD)**, mostrando na prática como estruturar ideias e requisitos em especificações claras, planos técnicos e código auditável utilizando o **GitHub Spec Kit**, o **Claude Code CLI** e modelos gratuitos (`:free`) da **OpenRouter** — democratizando a engenharia de software assistida por IA sem custos de assinatura de API.

---

### Principais Recursos da Aplicação
- **Diagrama Interativo do Fluxo SDD:** Visualização completa da pipeline de comandos slash (`/speckit-*`).
- **Guia de Instalação e Dependências:** Passo a passo com snippets copiáveis para configurar Python (`uv`), Git, Node.js, Claude Code CLI e GitHub Spec Kit.
- **Setup Gratuito no Brasil (2026):** Configuração detalhada de variáveis de ambiente para conectar o Claude Code aos modelos `:free` do OpenRouter.
- **Laboratório de Comandos `/speckit-*`:** Explorador interativo que mostra os artefatos gerados em `.specify/`, exemplos de prompts e checklist de progresso salvo no `localStorage`.
- **Matriz de Tecnologias:** Documentação completa das ferramentas, versões e links oficiais utilizados no projeto.

---

## 🛠️ Stack Técnica e Arquitetura

A aplicação foi projetada sob o princípio de **simplicidade e deploy estático**, dispensando servidores backend, bundlers ou bancos de dados:

| Tecnologia | Papel no Projeto | Observações |
| :--- | :--- | :--- |
| **HTML5** | Estrutura semântica | Foco em acessibilidade e SEO |
| **CSS3** | Estilização e layout | Grid, Flexbox, Custom Properties e abordagem **Mobile-First** (`360px` a `1920px+`) |
| **JavaScript (ES6+)** | Interatividade e estado | Vanilla JS puro + persistência via `localStorage` |
| **GitHub Spec Kit** | Orquestração SDD | Gestão de `constitution.md`, `spec.md`, `plan.md` e `tasks.md` |
| **Claude Code CLI** | Agente de engenharia | Leitura de contexto (`CLAUDE.md`), skills locais e geração de código |
| **OpenRouter API** | Gateway de LLMs | Roteamento gratuito via endpoint compatível com Anthropic (`/api/v1/messages`) |

---

## 📁 Estrutura do Repositório

```text
speckit-with-claudecode-openrouter/
├── .claude/
│   ├── settings.json           # Placeholders e modelos :free versionados (OpenRouter)
│   └── skills/                 # Skills locais (ex.: design-system-cyber-dark-electric-neon)
├── .specify/
│   ├── memory/
│   │   └── constitution.md     # Constituição do projeto (Princípios I–VI)
│   ├── scripts/                # Automação interna do Spec Kit
│   └── templates/              # Templates de especificação, plano e tarefas
├── assets/                     # Recursos estáticos do portal (imagens, ícones)
├── css/
│   ├── styles.css              # Design system Cyber Dark Electric Neon + componentes
│   └── autor_style.css         # Estilos específicos de autor.html
├── js/
│   ├── app.js                  # Lógica interativa, clipboard, matriz, localStorage e scroll-spy
│   └── data.js                 # Fonte única de verdade: comandos, matriz, variáveis OpenRouter
├── specs/
│   └── 001-spec-drive-portal/
│       ├── spec.md
│       ├── plan.md
│       ├── tasks.md
│       ├── data-model.md
│       └── ISSUES-RELEASE_V100.md
├── autor.html                  # Página "Sobre o Autor" (coluna única centralizada)
├── CLAUDE.md                   # Memória persistente do projeto para o Claude Code
├── favicon.ico                 # Ícone do site
├── index.html                  # Página principal (Hero, Instalação, OpenRouter, Laboratório, Matriz)
├── LICENSE                     # Licença MIT
├── README.md                   # Este arquivo (documentação principal)
└── WORKFLOW.md                 # Fluxo de branches, Pull Requests e releases
```

*(Nota: `.claude/settings.local.json`, a pasta `EXPERIMENTS/` e outros arquivos locais com dados sensíveis estão protegidos pelo `.gitignore` e nunca são versionados.)*

---

## ⚙️ Como Configurar e Executar Localmente

### 1. Pré-requisitos

Certifique-se de ter instalados em seu ambiente (Linux/WSL, macOS ou Windows):

* **Git** (`>= 2.40`)
* **Python** (`>= 3.11`) e gerenciador **uv**
* **Node.js** (`>= 20 LTS`) e **npm**
* **Claude Code CLI** (`npm install -g @anthropic-ai/claude-code`)
* **Specify CLI** (`uv tool install specify-cli --from git+https://github.com/github/spec-kit.git`)

### 2. Clonar o Repositório

```bash
git clone [https://github.com/SEU-USUARIO/speckit-with-claudecode-openrouter.git](https://github.com/SEU-USUARIO/speckit-with-claudecode-openrouter.git)
cd speckit-with-claudecode-openrouter

```

### 3. Configurar o Claude Code com OpenRouter (Gratuito)

1. Crie uma conta em [OpenRouter](https://openrouter.ai/) e gere uma API Key.
2. Em **Settings > Privacy**, ative a opção *"Enable free endpoints that may publish prompts"* (exigida para contas sem saldo).
3. Configure o arquivo `.claude/settings.json` na raiz do projeto:

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "[https://openrouter.ai/api](https://openrouter.ai/api)",
    "ANTHROPIC_AUTH_TOKEN": "SUA_CHAVE_OPENROUTER_AQUI",
    "ANTHROPIC_API_KEY": "",
    "ANTHROPIC_MODEL": "nvidia/nemotron-3.5-super-vl:free",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "nvidia/nemotron-3.5-super-vl:free",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "nvidia/nemotron-3-ultra:free",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "scaledown/toolcall:free",
    "ANTHROPIC_SMALL_FAST_MODEL": "scaledown/toolcall:free",
    "CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY": "1"
  }
}

```

> **Dica de Operação:** No painel do Claude Code, utilize o modo **`Accept edits`** e mantenha o controle **`Effort`** no nível mínimo para evitar chamadas extras de classificação e otimizar o uso da cota gratuita.

### 4. Visualizar o Site

Como o projeto utiliza apenas arquivos estáticos, basta abrir o `index.html` diretamente no navegador ou iniciar um servidor local simples:

```bash
python3 -m http.server 8080
# Acesse: http://localhost:8080

```

## 🚀 Deploy no GitHub Pages

O portal é 100% estático (HTML, CSS e JavaScript Vanilla), sem backend, sem banco de dados e sem step de build, estando pronto para publicação direta no **GitHub Pages**:

1. Faça push do código para o branch `main` do repositório [idelfrides/speckit-with-claudecode-openrouter](https://github.com/idelfrides/speckit-with-claudecode-openrouter).
2. No GitHub, acesse **Settings > Pages** e selecione o branch de origem (ex.: `main`, pasta `/root`).
3. O site fica disponível em: https://idelfrides.github.io/speckit-with-claudecode-openrouter/

Não é necessário instalar dependências no servidor; basta servir o `index.html` da raiz do repositório.

---

## 🔄 Fluxo de Trabalho com Spec Kit Executado nesta Release v1.0.0

A construção do código segue rigorosamente a sequência de comandos slash do GitHub Spec Kit:

1. **`/speckit-constitution`** — Define as regras arquiteturais e vincula a skill de design em `.claude/skills/`.
2. **`/speckit-specify`** — Especifica os requisitos funcionais e seções interativas do portal.
3. **`/speckit-clarify`** — Identifica e resolve ambiguidades antes do desenho técnico.
4. **`/speckit-plan`** — Estrutura os arquivos (`index.html`, `css/styles.css`, `js/data.js`, `js/app.js`) e mapeia os tokens visuais.
5. **`/speckit-checklist`** — Valida aderência à skill de design, responsividade Mobile-First e rigor documental.
6. **`/speckit-tasks`** — Quebra o plano em tarefas atômicas e sequenciais.
7. **`/speckit-analyze`** — Audita a consistência cruzada entre todos os documentos gerados.
8. **`/speckit-converge`** — Consolida ajustes finais antes da codificação.
9. **`/speckit-implement`** — Gera o código-fonte fase por fase respeitando a constituição e a skill local.

---

## 🔄 Convenção de Branches e Pull Requests

O projeto adota o fluxo de branches documentado em [`WORKFLOW.md`](./WORKFLOW.md):

- **Funcionalidades:** branches `feature/[nome]` partem de `feature/develop`, com Pull Request com destino `feature/develop` e merge obrigatório **Squash and merge**; a promoção para `main` se faz via `cherry-pick` dos commits consolidados, atualização do `CHANGELOG.md` e tag semântica `vX.Y.Z`.
- **Correções:** branches `fix/[nome]`, `hotfix/[nome]` ou `docs/[nome]` partem de `main`, com Pull Request com destino `main` e merge **Squash and merge**; após o merge, atualizar o `CHANGELOG.md`, criar a tag na `main` e fazer `cherry-pick` do commit de correção de volta para `feature/develop`.

Consulte [`WORKFLOW.md`](./WORKFLOW.md) para o diagrama oficial, a tabela resumo comparativa entre os dois fluxos e exemplos práticos de comandos Git.

---

## 🚀 Entregas da Release v1.1.0

Todas as melhorias e correções da Release v1.1.0 já foram aplicadas e validadas na branch `feature/melhorias_v1`, estando prontas para lançamento oficial na release `v1.1.0`. O detalhamento completo, critérios de aceite e status de cada item estão no backlog técnico do projeto:

| ID | Tipo | Entrega | Status |
| :--- | :--- | :--- | :--- |
| **`BUG-01` / `FEAT-09`** | Correção | Reativação e correção definitiva dos botões **"Copiar comando"** e **"Copiar configuração"** em 100% dos cards | ✅ Aplicado (v1.1.0) |
| **`FEAT-10`** | Melhoria | Botão dinâmico **"Marcar Tudo / Desmarcar Tudo"** no cabeçalho da **Checklist de Progresso** | ✅ Aplicado (v1.1.0) |
| **`FEAT-11`** | Correção | Destaque visual ativo nos filtros da **Matriz de Tecnologias** ao alternar categorias | ✅ Aplicado (v1.1.0) |
| **`FEAT-13`** | UI / Design | Tipografia fluida e ajuste responsivo das badges de cabeçalho de seção | ✅ Aplicado (v1.1.0) |
| **`FEAT-14`** | UI / Design | Acabamento visual e tipografia da **Checklist de Progresso** | ✅ Aplicado (v1.1.0) |
| **`BUG-02`** | Correção | Indicador de expansão do card **"Requisitos do Sistema"** | ✅ Aplicado (v1.1.0) |
| **`BUG-03`** | Correção | Navbar fixa no topo em viewports mobile | ✅ Aplicado (v1.1.0) |

> 📋 **Acompanhe o detalhamento completo, critérios de aceite e status de cada item em [`specs/001-spec-drive-portal/ISSUES_RELEASE_v110.md`](./specs/001-spec-drive-portal/ISSUES_RELEASE_v110.md).**


## 🔗 Referências Oficiais


* [GitHub Spec Kit](https://github.com/github/spec-kit)
* [Claude Code Documentation](https://docs.anthropic.com/en/docs/claude-code)
* [OpenRouter Models & API](https://openrouter.ai/models)
* [uv — Python Package & Project Manager](https://docs.astral.sh/uv/)


## 📄 Licença


Este projeto está licenciado sob a **Licença MIT**. Veja o arquivo [MIT LICENSE](./LICENSE) para os termos completos.
