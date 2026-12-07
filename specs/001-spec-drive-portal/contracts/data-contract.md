# Data Contract: Portal de Aprendizagem Spec-Driven Development com GitHub Spec Kit e Claude Code

**Feature**: `001-spec-drive-portal`  
**Created**: 2026-12-05  
**Source**: `data-model.md`, `spec.md` (Key Entities)

---

## Escopo

Este projeto é um site estático (zero backend, zero banco de dados). Não há API externa exposta nem consumida pelo código do portal (o site é estático e hospedado via GitHub Pages). O "contrato de interface" se limita a:

1. **Contrato de dados internos** (`js/data.js`) — formato dos dados estáticos que alimentam o Laboratório Interativo e a Matriz de Tecnologias.
2. **Contrato de persistência** (`localStorage`) — schema da chave usada para salvar o checklist de progresso.
3. **Contrato de interação UI** — eventos e callbacks dos componentes JavaScript Vanilla.

---

## 1. Contrato de dados internos (`js/data.js`)

O arquivo `js/data.js` exporta (ou declara como constantes globais) os seguintes conjuntos de dados:

### `COMANDOS_SPECKIT` (array de objetos)

```json
[
  {
    "id": "speckit-constitution",
    "nome": "/speckit-constitution",
    "descricao": "Cria ou atualiza a constituição do projeto (.specify/memory/constitution.md)",
    "ordem": 1,
    "arquivosEnvolvidos": [".specify/memory/constitution.md"],
    "exemploPrompt": "/speckit-constitution Preencha o arquivo .specify/memory/constitution.md...",
    "status": "disponível"
  },
  ...
  (9 comandos no total, do /speckit-constitution ao /speckit-implement)
]
```

**Regras do contrato**:
- `id` único, formado por `speckit-` + nome do comando.
- `nome` começa com `/speckit-`.
- `ordem` inteiro de 1 a 9, sem repetições, refletindo a ordem do fluxo Spec Kit.
- `arquivosEnvolvidos` array não vazio de strings terminadas em `.md` sob `.specify/`.
- `exemploPrompt` string não vazia, em pt-BR.
- `status` é `"disponível"` ou `"em-breve"`.

### `TECNOLOGIAS` (array de objetos)

```json
[
  {
    "nome": "GitHub Spec Kit",
    "versao": "1.4.7",
    "linkOficial": "https://github.com/github/spec-kit",
    "categoria": "Spec-Driven Development"
  },
  ...
]
```

**Regras do contrato**:
- `nome` único na matriz.
- `versao` string não vazia (ex.: `"1.4.7"`).
- `linkOficial` URL válida (http/https).
- `categoria` string não vazia.

### `VARIAVEIS_AMBIENTE_OPENROUTER` (array de objetos)

```json
[
  {
    "nome": "ANTHROPIC_BASE_URL",
    "valorExemplo": "https://openrouter.ai/api/v1",
    "descricao": "Base URL da API redirecionada para o OpenRouter",
    "linkOficial": "https://openrouter.ai/docs"
  },
  ...
]
```

**Regras do contrato**:
- `nome` único.
- `valorExemplo` string não vazia.
- `descricao` string não vazia, em pt-BR.
- `linkOficial` URL válida.

---

## 2. Contrato de persistência (`localStorage`)

| Item | Valor |
|------|-------|
| Chave | `speckit_checklist_progress` |
| Formato | JSON serializado de array de `ChecklistItem` |
| Escopo | Por origem (origin) do navegador — mesmo domínio/porta |
| TTL | Persistente (não expira automaticamente) |

### Schema de `ChecklistItem` persistido

```json
[
  {
    "id": "chk-speckit-specify",
    "comandoId": "speckit-specify",
    "descricao": "Explorou o comando /speckit-specify no Laboratório",
    "concluido": true,
    "dataConclusao": "2026-12-05T20:00:00-03:00"
  }
]
```

**Regras do contrato**:
- Leitura e gravação via `localStorage.getItem` / `localStorage.setItem`.
- Na ausência da chave (primeiro acesso), retorna array vazio `[]`.
- Ao limpar `localStorage`, o progresso é reiniciado (todos os itens `concluido: false`).
- Operações são síncronas e imediatas (sem debounce necessário por ser estado pequeno).

---

## 3. Contrato de interação UI (componentes em `js/app.js`)

### Botão "Copiar"
- **Evento**: `click` no elemento com atributo `data-copy` (contém o texto a copiar).
- **Ação**: `navigator.clipboard.writeText(texto)`.
- **Feedback visual**: texto do botão muda para "Copiado!" com cor de sucesso (acento `--accent-success`); retorna ao estado original após 2 segundos.
- **Tratamento de erro**: se `navigator.clipboard` não estiver disponível (contexto não seguro), exibe fallback silencioso sem quebrar a interface.

### Navegação Mobile-First
- **Evento**: `click` no botão hamburger (mobile) → toggle da classe `aberto` no menu de navegação.
- **Barra de progresso de leitura**: atualizada no evento `scroll` da janela; largura proporcional à posição de scroll relativa à altura do documento.

### Laboratório Interativo
- **Evento**: `click` em um item de comando `/speckit-*` → renderiza painel de detalhes (arquivos `.specify/`, exemplo de prompt, status).
- **Evento**: `change`/`click` em checkbox do checklist de progresso → alterna `concluido`, atualiza `dataConclusao`, persiste em `localStorage`, re-renderiza contagem de progresso.

### Matriz de Tecnologias
- **Evento**: `input` no campo de busca/filtro → filtra cards/tabela por nome ou categoria (case-insensitive).
- **Evento**: `click` em link oficial → abre URL em nova aba (`target="_blank"` com `rel="noopener noreferrer"`).

---

## 4. Regras de conformidade (constitution)

- Todos os dados visíveis estão em Português do Brasil (pt-BR).
- Cada tecnologia citada inclui versão explícita e link oficial (contrato `TECNOLOGIAS`).
- Cada comando/ferramenta/dependência/modelo de IA citado inclui versão explícita, botão de cópia e link oficial (Princípio IV).
- Persistência exclusivamente via `localStorage` (Princípio I).
- Sem frameworks, bundlers, banco de dados ou Node.js runtime (Princípio I).
