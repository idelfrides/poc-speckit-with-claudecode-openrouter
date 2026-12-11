# Workflow de Desenvolvimento — Branches, Pull Requests e Releases

Guia oficial de fluxo de branches, Pull Requests (Squash and merge), cherry-pick e releases do repositório.

## Diagrama do Fluxo de Desenvolvimento

![Workflow de Desenvolvimento — Spec Kit Guide](https://raw.githubusercontent.com/idelfrides/portfolio-assets/main/spec3kit_assets/workflow_dev_portal_spec3kit.png)

Diagrama oficial hospedado no repositório de ativos externos `portfolio-assets`.

## Fluxo 1 — Novas Funcionalidades (`feature/*`)

- **Branch base de origem:** `feature/develop`
- **Padrão de nomenclatura:** `feature/[NOME_DA_BRANCH]` (ex.: `feature/melhorias_v1`)
- **Destino da Pull Request:** `feature/develop`
- **Tipo de Merge obrigatório na PR:** **Squash and merge**
- **Promoção para produção (`main`):** realizar `cherry-pick` dos commits consolidados para a `main`, atualizar o `CHANGELOG.md` e criar a tag semântica da release (`vX.Y.Z`).

## Fluxo 2 — Correções e Ajustes em Produção (`fix/*`, `hotfix/*`, `docs/*`)

- **Branch base de origem:** `main`
- **Padrão de nomenclatura:** `fix/[NOME_DA_BRANCH]`, `hotfix/[NOME_DA_BRANCH]` ou `docs/[NOME_DA_BRANCH]`
- **Destino da Pull Request:** `main`
- **Tipo de Merge obrigatório na PR:** **Squash and merge**
- **Pós-merge em produção:** atualizar o `CHANGELOG.md`, criar a tag da release na `main` e realizar `cherry-pick` do commit de correção de volta para `feature/develop` para manter os ambientes sincronizados.

## Tabela Resumo Comparativa

| Item | Fluxo 1 — Funcionalidades (`feature/*`) | Fluxo 2 — Correções (`fix/*`, `hotfix/*`, `docs/*`) |
| :--- | :--- | :--- |
| **Branch base de origem** | `feature/develop` | `main` |
| **Padrão de branch** | `feature/[nome]` | `fix/[nome]`, `hotfix/[nome]` ou `docs/[nome]` |
| **Destino da Pull Request** | `feature/develop` | `main` |
| **Tipo de Merge obrigatório** | Squash and merge | Squash and merge |
| **Tag / Changelog** | Tag `vX.Y.Z` + `CHANGELOG.md` na promoção para `main` | Tag de release + `CHANGELOG.md` após merge em `main` |
| **Sincronização via cherry-pick** | Commits consolidados → `main` | Commit de correção → `feature/develop` |

## Exemplos Práticos de Comandos Git

### Fluxo 1 — Nova funcionalidade

```bash
# 1. Partir da base de desenvolvimento
git checkout feature/develop
git pull origin feature/develop

# 2. Criar a branch da funcionalidade
git checkout -b feature/melhoria-dashboard

# 3. Desenvolver e commitar (commit de feature, antes do squash da PR)
git add .
git commit -m "feat: adicionar dashboard de métricas"

# 4. Abrir Pull Request contra feature/develop com merge "Squash and merge"

# 5. Após o merge, promover para produção (main)
git checkout main
git pull origin main
git cherry-pick <hash-do-commit-consolidado>
git push origin main

# 6. Atualizar CHANGELOG.md e criar tag semântica
git tag v1.1.0
git push origin v1.1.0
```

### Fluxo 2 — Correção em produção

```bash
# 1. Partir da produção
git checkout main
git pull origin main

# 2. Criar a branch de correção
git checkout -b fix/correcao-botao-copiar

# 3. Corrigir e commitar
git add .
git commit -m "fix: corrigir botão copiar comando"

# 4. Abrir Pull Request contra main com merge "Squash and merge"

# 5. Após o merge em main, atualizar CHANGELOG.md, tag e sincronizar com develop
git cherry-pick <hash-do-commit-de-correcao>
git checkout feature/develop
git pull origin feature/develop
git cherry-pick <hash-do-commit-de-correcao>
git push origin feature/develop
```

## Regras Gerais

- Todas as Pull Requests usam **Squash and merge**; nenhum merge direto (merge commit) ou rebase and merge nas branches protegidas.
- Nunca commitar diretamente em `main` nem em `feature/develop`; todo código passa por Pull Request.
- Tags semânticas seguem o formato `vX.Y.Z` (versionamento semântico).

## Referência Rápida

Consulte também [`CLAUDE.md`](./CLAUDE.md) — seção **"Convenção de Branches e Pull Requests"**.
