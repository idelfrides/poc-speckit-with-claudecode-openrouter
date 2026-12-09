# Feature Specification: Portal de Aprendizagem Spec-Driven Development com GitHub Spec Kit e Claude Code

**Feature Branch**: `[001-spec-drive-portal]`

**Created**: 2026-12-05

**Status**: Released (v1.0.0)

**Input**: User description: "Desenvolva a especificação funcional de um site interativo, moderno e didático cujo tema central é: "Como utilizar o GitHub Spec Kit com Claude Code para desenvolver sistemas". O site deve conter as seguintes seções e funcionalidades interativas: 1. Hero Section & Visão Geral: Explicação clara do paradigma Spec-Driven Development (SDD), por que usar Spec Kit + Claude Code evita alucinações em código e um diagrama visual interativo do fluxo completo (/speckit-constitution -> /speckit-specify -> /speckit-clarify -> /speckit-plan -> /speckit-checklist -> /speckit-tasks -> /speckit-analyze -> /speckit-converge -> /speckit-implement). 2. Guia de Instalação e Dependências: Passo a passo completo com botões de "Copiar comando" para instalar Python/uv, Git, Node.js, Claude Code CLI e inicializar o Spec Kit (`specify init --here --ai claude`). 3. Alternativas Gratuitas para Claude Code no Brasil em 2026: Guia prático mostrando como rodar o Claude Code CLI gratuitamente no Brasil em 2026 redirecionando a base URL da API (`ANTHROPIC_BASE_URL`) para o OpenRouter utilizando modelos gratuitos (`:free`), incluindo exemplo real de configuração de variáveis de ambiente (`ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL`) e boas práticas para lidar com rate limits. 4. Laboratório Interativo do Fluxo Spec Kit: Um explorador clicável onde o usuário seleciona cada comando slash (`/speckit-*`), vê o que acontece nos bastidores (quais arquivos `.md` são criados/lidos em `.specify/`), visualiza exemplos reais de prompts e pode marcar um checklist de progresso salvo no `localStorage`. 5. Matriz de Tecnologias, Versões e Links: Tabela/cards documentando todas as ferramentas abordadas e usadas na própria construção do site (GitHub Spec Kit, Claude Code CLI, OpenRouter API, Python/uv, Node.js, HTML5, CSS3, JS ES6+, GitHub) com versões de referência e links oficiais."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Compreender o Spec-Driven Development e o fluxo de comandos (Priority: P1)

O visitante acessa o portal e, na seção Hero & Visão Geral, lê uma explicação clara do que é Spec-Driven Development (SDD), por que a combinação Spec Kit + Claude Code reduz alucinações em código e visualiza um diagrama interativo que apresenta o fluxo completo dos nove comandos slash (`/speckit-constitution`, `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`, `/speckit-checklist`, `/speckit-tasks`, `/speckit-analyze`, `/speckit-converge`, `/speckit-implement`).

**Why this priority**: É a proposta central do portal e o ponto de entrada de todo usuário; sem compreender o SDD e o fluxo, as demais seções perdem o contexto.

**Independent Test**: Pode ser testado de forma independente acessando apenas a seção Hero e verificando que o texto explica SDD, o benefício contra alucinações e o diagrama lista os nove comandos na ordem correta.

**Acceptance Scenarios**:

1. **Given** que o usuário está na seção Hero & Visão Geral, **When** ele lê o conteúdo, **Then** ele encontra uma definição de Spec-Driven Development, o motivo pelo qual Spec Kit + Claude Code evita alucinações e um diagrama interativo com os nove comandos /speckit-* na ordem correta.
2. **Given** que o usuário interage com o diagrama, **When** ele clica em um comando do fluxo, **Then** o diagrama destaca o comando selecionado e mostra sua posição no fluxo.

---

### User Story 2 - Instalar dependências e inicializar o Spec Kit (Priority: P2)

O visitante acessa a seção Guia de Instalação e Dependências e segue um passo a passo para instalar Python/uv, Git, Node.js e o Claude Code CLI, e inicializar o Spec Kit com `specify init --here --ai claude`. Cada comando possui um botão de "Copiar comando" para copiar o snippet para a área de transferência.

**Why this priority**: É a segunda ação que o usuário realiza depois de compreender o conceito; sem o ambiente configurado, não pode aplicar o SDD na prática.

**Independent Test**: Pode ser testado de forma independente acessando apenas a seção de instalação e verificando que cada passo lista a ferramenta, o comando, o botão de cópia e o comando de inicialização do Spec Kit.

**Acceptance Scenarios**:

1. **Given** que o usuário está na seção Guia de Instalação e Dependências, **When** ele segue o passo a passo, **Then** ele encontra comandos para instalar Python/uv, Git, Node.js, Claude Code CLI e inicializar o Spec Kit, cada um com botão de "Copiar comando".
2. **Given** que o usuário clica em um botão de "Copiar comando", **When** o botão é acionado, **Then** o respectivo comando é copiado para a área de transferência.

---

### User Story 3 - Configurar o Claude Code gratuitamente via OpenRouter no Brasil (Priority: P2)

O visitante acessa a seção Alternativas Gratuitas para Claude Code no Brasil em 2026 e aprende como redirecionar a base URL da API para o OpenRouter (`ANTHROPIC_BASE_URL`), configurar `ANTHROPIC_AUTH_TOKEN` e `ANTHROPIC_MODEL` com modelos gratuitos (`:free`) e aplicar boas práticas para lidar com rate limits.

**Why this priority**: Atende ao foco do projeto em alternativas gratuitas no Brasil em 2026, removendo barreiras de custo para adoção do Claude Code CLI.

**Independent Test**: Pode ser testado de forma independente acessando apenas a seção de alternativas gratuitas e verificando que apresenta o redirecionamento de base URL, exemplo de variáveis de ambiente, modelos `:free` e boas práticas de rate limits.

**Acceptance Scenarios**:

1. **Given** que o usuário está na seção Alternativas Gratuitas, **When** ele lê o guia, **Then** ele encontra um exemplo real de configuração de `ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN` e `ANTHROPIC_MODEL` para OpenRouter com modelos `:free` e boas práticas para rate limits.
2. **Given** que o usuário deseja copiar a configuração, **When** ele interage com os exemplos de variáveis de ambiente, **Then** ele consegue copiar os snippets para a área de transferência.

---

### User Story 4 - Explorar o Laboratório Interativo do Fluxo Spec Kit (Priority: P3)

O visitante acessa o Laboratório Interativo do Fluxo Spec Kit, seleciona cada comando slash `/speckit-*`, vê quais arquivos `.md` são criados/lidos em `.specify/` nos bastinhos, visualiza exemplos reais de prompts e marca um checklist de progresso que é salvo em `localStorage`.

**Why this priority**: É a experiência interativa principal do portal, permitindo aprendizado pratico e rastreamento de progresso.

**Independent Test**: Pode ser testado de forma independente acessando apenas o laboratório e verificando que cada comando /speckit-* lista arquivos `.specify/` envolvidos, exemplos de prompts e permite marcar/desmarcar itens de progresso.

**Acceptance Scenarios**:

1. **Given** que o usuário está no Laboratório Interativo, **When** ele seleciona um comando /speckit-*, **Then** ele vê os arquivos `.md` criados/lidos em `.specify/` e exemplos reais de prompts para esse comando.
2. **Given** que o usuário marca um item do checklist de progresso, **When** ele recarrega a página, **Then** o progresso permanece salvo (persistido em `localStorage`).
3. **Given** que o usuário limpa o `localStorage`, **When** ele recarrega a página, **Then** o checklist de progresso é reiniciado.

---

### User Story 5 - Consultar a Matriz de Tecnologias, Versões e Links (Priority: P3)

O visitante acessa a Matriz de Tecnologias, Versões e Links e consulta, para cada ferramenta abordada (GitHub Spec Kit, Claude Code CLI, OpenRouter API, Python/uv, Node.js, HTML5, CSS3, JS ES6+, GitHub), a versão de referência e o link oficial.

**Why this priority**: Fornece referência rápida e rastreável de todas as tecnologias citadas no portal, alinhada à regra de documentação técnica rigorosa.

**Independent Test**: Pode ser testado de forma independente acessando apenas a matriz e verificando que cada tecnologia listada possui versão de referência e link oficial.

**Acceptance Scenarios**:

1. **Given** que o usuário está na Matriz de Tecnologias, Versões e Links, **When** ele consulta uma ferramenta, **Then** ele encontra a versão de referência e o link oficial dessa ferramenta.

---

### Edge Cases

- O usuário acessa o portal em um dispositivo móvel de 360px de largura: o layout deve permanecer legível e os botões de cópia e o laboratório interativo devem funcionar por toque.
- O usuário abre o menu de navegação em dispositivo móvel (até 768px): o menu é um drawer lateral acionado por ícone hamburger, fecha automaticamente após selecionar uma seção, e a barra de progresso de leitura permanece fixa no topo em todos os tamanhos de tela.
- O usuário acessa o portal sem conexão com a internet após o carregamento inicial: o checklist salvo em `localStorage` deve continuar acessível e os conteúdos estáticos devem permanecer disponíveis.
- O usuário clica rapidamente várias vezes em um botão de "Copiar comando": a cópia deve funcionar sem duplicar ou falhar silenciosamente.
- O usuário seleciona um comando /speckit-* no laboratório que ainda não possui conteúdo definido: o sistema deve exibir uma mensagem clara de "em breve" ou conteúdo placeholder, sem quebrar a interface.
- O usuário enfrenta um erro de rate limit (HTTP 429) ao acessar modelos gratuitos :free da OpenRouter: o portal deve exibir uma mensagem amigável em pt-BR informando o limite excedido, sugerindo aguardar alguns minutos ou tentar outro modelo :free, com um botão "Tentar novamente" para retry.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Usuário MUST compreender o paradigma Spec-Driven Development e por que Spec Kit + Claude Code reduz alucinações em código ao acessar a seção Hero & Visão Geral.
- **FR-002**: Usuário MUST visualizar o fluxo completo dos nove comandos /speckit-* em um diagrama visual interativo, com destaque ao comando selecionado.
- **FR-003**: Usuário MUST seguir um guia passo a passo de instalação de dependências e inicialização do Spec Kit, com botão de "Copiar comando" para cada comando.
- **FR-004**: Usuário MUST configurar o Claude Code gratuitamente via OpenRouter no Brasil em 2026, com exemplo real de variáveis de ambiente e boas práticas para rate limits.
- **FR-005**: Usuário MUST explorar cada comando /speckit-* em um Laboratório Interativo, vendo arquivos `.specify/` envolvidos, exemplos reais de prompts e podendo marcar um checklist de progresso.
- **FR-006**: Usuário MUST consultar uma Matriz de Tecnologias, Versões e Links com versão de referência e link oficial para cada ferramenta.
- **FR-007**: Usuário MUST ter o progresso do checklist de progresso persistido entre sessões.
- **FR-008**: Usuário MUST navegar por todo o portal em dispositivos de 360px a 1920px+ sem quebra de layout.
- **FR-009**: Usuário MUST consumir todo o conteúdo visível em Português do Brasil (pt-BR).
- **FR-010**: Usuário MUST encontrar versão explícita, botão de cópia e link oficial para cada comando, ferramenta, dependência e modelo de IA citado no site.

### Key Entities *(include if feature involves data)*

- **Comando /speckit-***: Cada comando slash do fluxo Spec Kit, representando uma etapa do Spec-Driven Development, com descrição do que faz, arquivos `.md` envolvidos em `.specify/` e exemplo de prompt.
- **Checklist de Progresso**: Conjunto de itens de progresso do usuário no Laboratório Interativo, com estado (marcado/desmarcado) persistido em `localStorage`.
- **Variável de Ambiente**: Configuração para execução gratuita via OpenRouter (ex: `ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL`).
- **Tecnologia**: Item da matriz com nome, versão de referência e link oficial.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Usuário consegue navegar por todo o fluxo de nove comandos /speckit-* no Laboratório Interativo em menos de 5 minutos.
- **SC-002**: Usuário consegue copiar qualquer comando de instalação com um único clique no botão de "Copiar comando".
- **SC-003**: Usuário consegue configurar as variáveis de ambiente do OpenRouter seguindo o guia em menos de 3 minutos.
- **SC-004**: Checklist de progresso é salvo e restaurado corretamente ao recarregar a página (persistência em `localStorage`).
- **SC-005**: Portal carrega e é navegável em telas de 360px a 1920px+ sem quebra de layout.
- **SC-006**: 100% dos comandos, ferramentas, dependências e modelos de IA citados possuem versão explícita e link oficial.

## Assumptions

- O público-alvo são desenvolvedores e times que desejam adotar Spec-Driven Development com GitHub Spec Kit e Claude Code.
- O usuário possui acesso à internet para instalar dependências e acessar a OpenRouter (o conteúdo estático do portal funciona offline após o carregamento inicial).
- O ambiente de instalação suporta Python/uv, Git e Node.js; as versões exatas de cada ferramenta são documentadas na Matriz de Tecnologias.
- A persistência de progresso utiliza exclusivamente `localStorage` do navegador, sem backend.
- Todo o conteúdo do portal está em Português do Brasil (pt-BR).
- O design visual segue a skill local de design system em `.claude/skills/design-system-cyber-dark-electric-neon`.

## Clarifications

### Session 2026-12-05

- Q: Como os 9 comandos /speckit-* devem ser organizados no arquivo js/data.js? → A: Array plano de objetos (nome, ordem, arquivosEnvolvidos, exemploPrompt, status)
- Q: Quando o usuário enfrenta um erro de rate limit (HTTP 429) nos modelos gratuitos :free da OpenRouter, que mensagem o portal deve exibir? → A: Mensagem amigável em pt-BR informando o rate limit, sugerindo aguardar alguns minutos ou tentar outro modelo :free, com botão "Tentar novamente"
- Q: Como o menu de navegação deve se comportar em telas móveis (até 768px de largura)? → A: Menu hamburger drawer lateral, fecha automaticamente ao selecionar uma seção, com barra de progresso de leitura fixa no topo visível em todos os tamanhos de tela

**Aplicação ao schema de dados (Key Entities):** os dados estáticos de comandos são um array plano de objetos em `js/data.js`, cada objeto com os campos `id`, `nome`, `descricao`, `ordem` (inteiro 1 a 9, sem repetições), `arquivosEnvolvidos` (array de strings `.md` sob `.specify/`), `exemploPrompt` (string em pt-BR) e `status` (`"disponível"` ou `"em-breve"`). A ordem do array reflete a sequência do fluxo Spec Kit (do `/speckit-constitution` ao `/speckit-implement`).
