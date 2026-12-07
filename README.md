
# 🚀 POC: Spec-Driven Development com GitHub Spec Kit + Claude Code + Open Router AI

> Portal web moderno, responsivo (Mobile-First) e interativo desenvolvido como Prova de Conceito (POC) para demonstrar na prática como utilizar o **GitHub Spec Kit** integrado ao **Claude Code CLI** no desenvolvimento de sistemas — rodando **100% gratuitamente no Brasil em 2026** via **OpenRouter**.

---

## 📋 Sobre o Projeto

Esta POC valida o fluxo completo de **Spec-Driven Development (SDD)**, onde especificações estruturadas guiam a geração de código por agentes de IA, eliminando alucinações e garantindo aderência estrita a regras de arquitetura e design.

Além de aplicar o fluxo na prática, a aplicação resultante é um **guia didático e interativo** que ensina outros desenvolvedores a replicarem esse ambiente com custo zero.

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
poc-speckit-with-claudecode/
├── .claude/
│   ├── settings.json           # Configuração de modelos gratuitos via OpenRouter
│   └── skills/
│       └── design-system-neon-cyan/
│           └── SKILL.md        # Skill local com regras visuais e tokens de UI/UX
├── .specify/
│   ├── memory/
│   │   └── constitution.md     # Princípios inegociáveis do projeto
│   ├── scripts/                # Automação interna do Spec Kit
│   └── templates/              # Templates de especificação, plano e tarefas
├── css/
│   └── styles.css              # Estilos Mobile-First baseados na skill de design
├── js/
│   ├── data.js                 # Dados estruturados dos comandos, ferramentas e links
│   └── app.js                  # Lógica interativa, cópia de snippets e localStorage
├── CLAUDE.md                   # Memória persistente global do projeto para o Claude Code
├── index.html                  # Página principal da aplicação
└── README.md                   # Documentação principal do repositório

```

*(Nota: O diretório local `EXPERIMENTS/` está listado no `.gitignore` para testes isolados de rascunho).*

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
git clone [https://github.com/SEU-USUARIO/poc-speckit-with-claudecode.git](https://github.com/SEU-USUARIO/poc-speckit-with-claudecode.git)
cd poc-speckit-with-claudecode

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

---

## 🔄 Fluxo de Trabalho com Spec Kit Executado nesta POC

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

## 🔗 Referências Oficiais

* [GitHub Spec Kit](https://github.com/github/spec-kit)
* [Claude Code Documentation](https://docs.anthropic.com/en/docs/claude-code)
* [OpenRouter Models & API](https://openrouter.ai/models)
* [uv — Python Package & Project Manager](https://docs.astral.sh/uv/)

```

```