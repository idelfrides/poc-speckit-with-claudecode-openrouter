# Data Model: Portal de Aprendizagem Spec-Driven Development com GitHub Spec Kit e Claude Code

**Feature**: `001-spec-drive-portal`  
**Created**: 2026-12-05  
**Source**: `specs/001-spec-drive-portal/spec.md` (seção Key Entities)

---

## Entities

### 1. Comando /speckit-*

Representa cada comando slash do fluxo Spec-Driven Development. Não há persistência própria; os dados são estáticos (definidos em `js/data.js`) e exibidos no Laboratório Interativo.

| Campo | Tipo | Obrigatório | Descrição | Exemplo |
|-------|------|-------------|-----------|---------|
| `id` | string | Sim | Identificador único do comando | `speckit-specify` |
| `nome` | string | Sim | Nome legível do comando | `/speckit-specify` |
| `descricao` | string | Sim | O que o comando faz nos bastidores | "Cria ou atualiza a especificação funcional da feature" |
| `ordem` | integer | Sim | Posição no fluxo (1 a 9) | `2` |
| `arquivosEnvolvidos` | string[] | Sim | Arquivos `.md` criados/lidos em `.specify/` | `[".specify/memory/spec.md"]` |
| `exemploPrompt` | string | Sim | Exemplo real de prompt para o comando | "/speckit-specify Crie o portal..." |
| `status` | string | Sim | Estado de disponibilidade no laboratório | `"disponível"` ou `"em-breve"` |

**Relacionamentos**: Pertence ao fluxo ordenado de 9 comandos (`/speckit-constitution` → `/speckit-implement`).

**Regras de validação**:
- `id` único entre todos os comandos.
- `ordem` inteiro entre 1 e 9, sem repetições.
- `arquivosEnvolvidos` não vazio (pelo menos um arquivo `.md`).
- `status` deve ser `"disponível"` ou `"em-breve"`.

---

### 2. ChecklistItem (Checklist de Progresso)

Item de progresso do usuário no Laboratório Interativo. Estado persistido em `localStorage`.

| Campo | Tipo | Obrigatório | Descrição | Exemplo |
|-------|------|-------------|-----------|---------|
| `id` | string | Sim | Identificador único do item | `chk-speckit-specify` |
| `comandoId` | string | Sim | Referência ao comando /speckit-* | `speckit-specify` |
| `descricao` | string | Sim | O que o usuário marcou como concluído | "Explorou o comando /speckit-specify" |
| `concluido` | boolean | Sim | Estado marcado/desmarcado | `true` |
| `dataConclusao` | string (ISO) | Não | Data/hora da marcação como concluído | `"2026-12-05T20:00:00-03:00"` |

**Relacionamentos**: `comandoId` referencia `Comando.id`. Um comando pode ter zero ou mais itens de checklist.

**Regras de validação**:
- `id` único no escopo do `localStorage`.
- `comandoId` deve referenciar um comando existente (quando informado).
- `concluido` é booleano.

**Estado (localStorage)**:
- Chave: `speckit_checklist_progress`
- Valor: array serializado em JSON de objetos `ChecklistItem`.

---

### 3. VariavelAmbiente

Configuração para execução gratuita do Claude Code CLI via OpenRouter.

| Campo | Tipo | Obrigatório | Descrição | Exemplo |
|-------|------|-------------|-----------|---------|
| `nome` | string | Sim | Nome da variável de ambiente | `ANTHROPIC_BASE_URL` |
| `valorExemplo` | string | Sim | Valor de exemplo preenchível | `https://openrouter.ai/api/v1` |
| `descricao` | string | Sim | Para que serve a variável | "Base URL da API redirecionada para o OpenRouter" |
| `linkOficial` | string | Sim | Link oficial da documentação | `https://openrouter.ai/docs` |

**Regras de validação**:
- `nome` único entre as variáveis listadas.
- `linkOficial` deve ser uma URL válida (http/https).

### Instâncias de VariavelAmbiente implementadas (OpenRouter)

| nome | valorExemplo | descricao | linkOficial |
|------|-------------|-----------|-------------|
| `ANTHROPIC_BASE_URL` | `https://openrouter.ai/api` | URL base da API do Claude Code CLI redirecionada para a OpenRouter | `https://openrouter.ai/docs` |
| `ANTHROPIC_AUTH_TOKEN` | `sk-or-v1-...` | Token de autenticação da OpenRouter | `https://openrouter.ai/docs` |
| `ANTHROPIC_MODEL` | `nvidia/nemotron-3.5-super-vl:free` | Modelo principal gratuito (:free) | `https://openrouter.ai/models` |
| `ANTHROPIC_DEFAULT_SONNET_MODEL` | `nvidia/nemotron-3.5-super-vl:free` | Modelo padrão mapeado para o tier Sonnet (:free) | `https://openrouter.ai/models` |
| `ANTHROPIC_DEFAULT_OPUS_MODEL` | `nvidia/nemotron-3-ultra-550b-a55b:free` | Modelo de alta capacidade mapeado para o tier Opus (:free) | `https://openrouter.ai/models` |
| `ANTHROPIC_DEFAULT_HAIKU_MODEL` | `scaledown/toolcall:free` | Modelo rápido otimizado para tool calls no tier Haiku (:free) | `https://openrouter.ai/models` |
| `ANTHROPIC_SMALL_FAST_MODEL` | `scaledown/toolcall:free` | Modelo auxiliar leve para tarefas rápidas em segundo plano (:free) | `https://openrouter.ai/models` |
| `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY` | `1` | Habilita descoberta automática de modelos no gateway da OpenRouter | `https://docs.anthropic.com/claude-code` |

---

### 4. Tecnologia

Item da Matriz de Tecnologias, Versões e Links.

| Campo | Tipo | Obrigatório | Descrição | Exemplo |
|-------|------|-------------|-----------|---------|
| `nome` | string | Sim | Nome da ferramenta | `Claude Code CLI` |
| `versao` | string | Sim | Versão de referência | `1.0.x` (consultar link oficial) |
| `linkOficial` | string | Sim | Link oficial da ferramenta | `https://claude.com/claude-code` |
| `categoria` | string | Sim | Categoria da ferramenta | `CLI de IA` |

**Regras de validação**:
- `nome` único na matriz.
- `versao` não vazio.
- `linkOficial` deve ser uma URL válida.

---

## Relacionamentos entre entidades

```
Comando 1:N ChecklistItem (um comando tem zero ou mais itens de progresso)
Tecnologia: entidade independente (lista plana na matriz)
VariavelAmbiente: entidade independente (lista plana na seção OpenRouter)
```

---

## Transições de estado

### ChecklistItem
- `concluido: false` → `concluido: true`: usuário marca o item no Laboratório Interativo. `dataConclusao` é preenchida com timestamp ISO atual. Persistido imediatamente em `localStorage`.
- `concluido: true` → `concluido: false`: usuário desmarca o item. `dataConclusao` é removida (null). Persistido imediatamente em `localStorage`.
- Limpeza de `localStorage`: todos os itens voltam para `concluido: false` (reinício do progresso).

### Comando /speckit-*
- Não há transição de estado dinâmica; os dados são estáticos. Um comando marcado como `"em-breve"` exibe mensagem placeholder no laboratório sem quebrar a interface.

---

## Regras de validação globais (data)

- Todo dado exibido no site deve estar em Português do Brasil (pt-BR).
- Cada comando, ferramenta, dependência e modelo de IA citado deve ter versão explícita e link oficial (constitution Princípio IV).
- Não há backend; toda validação ocorre no cliente (JavaScript Vanilla).
- Persistência exclusivamente via `localStorage` (constitution Princípio I).
