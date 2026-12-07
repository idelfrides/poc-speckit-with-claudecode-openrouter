# Quickstart: Validação End-to-End do Portal

**Feature**: `001-spec-drive-portal`  
**Created**: 2026-12-05  
**Purpose**: Guias runnable que provam que o feature funciona de ponta a ponta, sem duplicar código de implementação.

---

## Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Edge, Safari) com suporte a ES6+, `localStorage` e `navigator.clipboard` (contexto seguro HTTPS ou `localhost`).
- Não é necessário instalar Python/uv, Git, Node.js, Claude Code CLI nem qualquer bundler (portal é estático).
- Arquivos do portal presentes no repositório raiz: `index.html`, `css/styles.css`, `js/data.js`, `js/app.js`.

---

## Como executar (run)

### Opção A — Abrir diretamente no navegador (mais simples)
1. Abra o arquivo `index.html` diretamente no navegador (clique duplo ou `File > Open File`).
2. O portal carrega estaticamente; todas as 5 seções ficam disponíveis.

### Opção B — Servidor estático local (simula GitHub Pages)
Se preferir testar via HTTP (necessário para `navigator.clipboard` em alguns navegadores):

```bash
# Usando Python (se disponível apenas para servir, não como runtime do app)
python3 -m http.server 8000
# Acesse: http://localhost:8000
```

Ou qualquer servidor estático simples (Node `http-server`, PHP `php -S`, etc.). O conteúdo do portal não depende do servidor.

---

## Cenários de validação end-to-end

Cada cenário abaixo mapeia um **Success Criteria (SC)** da `spec.md` e pode ser executado sem conhecimento dos detalhes de implementação.

### SC-001 — Navegar pelo fluxo de 9 comandos /speckit-* no Laboratório em < 5 min

**Pré-requisito**: Portal carregado (`index.html` aberto).

**Passos**:
1. Navegue até a seção "Laboratório Interativo do Fluxo Spec Kit".
2. Selecione cada um dos 9 comandos (`/speckit-constitution`, `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`, `/speckit-checklist`, `/speckit-tasks`, `/speckit-analyze`, `/speckit-converge`, `/speckit-implement`).
3. Para cada comando, confirme que o painel exibe:
   - Os arquivos `.md` envolvidos em `.specify/`.
   - Um exemplo real de prompt.
4. Confirme que o fluxo é exibido na ordem correta (1 a 9).

**Resultado esperado**: O usuário consegue navegar pelos 9 comandos e visualizar arquivos e prompts de cada um em menos de 5 minutos.

---

### SC-002 — Copiar comando de instalação com um clique

**Pré-requisito**: Portal carregado.

**Passos**:
1. Navegue até a seção "Guia de Instalação e Dependências".
2. Clique em qualquer botão "Copiar comando" (ex.: ao lado de `specify init --here --ai claude`).
3. Observe o feedback visual: o texto do botão muda para "Copiado!" com cor de sucesso.
4. Cole em um editor de texto para verificar que o comando foi copiado corretamente.
5. Aguarde ~2 segundos e confirme que o botão retorna ao estado original.

**Resultado esperado**: Cópia funciona com um clique, feedback visual instantâneo, retorno automático ao estado original.

---

### SC-003 — Configurar variáveis de ambiente do OpenRouter em < 3 min

**Pré-requisito**: Portal carregado.

**Passos**:
1. Navegue até a seção "Alternativas Gratuitas para Claude Code no Brasil em 2026".
2. Leia o guia e localize o exemplo real das variáveis:
   - `ANTHROPIC_BASE_URL`
   - `ANTHROPIC_AUTH_TOKEN`
   - `ANTHROPIC_MODEL` (com modelo `:free`)
3. Clique no botão "Copiar" de cada variável para copiar o snippet.
4. Confirme a presença de boas práticas para lidar com rate limits.

**Resultado esperado**: O usuário encontra o exemplo real de configuração e boas práticas de rate limits em menos de 3 minutos.

---

### SC-004 — Checklist de progresso salvo e restaurado ao recarregar

**Pré-requisito**: Portal carregado.

**Passos**:
1. Navegue até o Laboratório Interativo.
2. Marque pelo menos um item do checklist de progresso de um comando `/speckit-*`.
3. Recarregue a página (`F5` ou `Ctrl+R`).
4. Confirme que o item continua marcado (progresso restaurado).
5. (Opcional) Limpe o `localStorage` do navegador (DevTools > Application > Local Storage > limpar) e recarregue.
6. Confirme que o progresso foi reiniciado (todos os itens desmarcados).

**Resultado esperado**: Persistência via `localStorage` funciona entre recarregamentos; limpeza reinicia o progresso.

---

### SC-005 — Portal navegável em telas de 360px a 1920px+

**Pré-requisito**: Portal carregado.

**Passos**:
1. Redimensione a janela do navegador para ~360px de largura (simular celular).
2. Confirme que o menu de navegação se adapta (hamburger) e o conteúdo permanece legível.
3. Aumente para ~1920px (desktop) e confirme que o layout se expande adequadamente.
4. Teste o Laboratório Interativo e os botões "Copiar" por toque (touch) na largura móvel.

**Resultado esperado**: Sem quebra de layout em nenhum breakpoint entre 360px e 1920px+; interações por toque funcionam.

---

### SC-006 — 100% dos comandos/ferramentas/modelos têm versão e link oficial

**Pré-requisito**: Portal carregado.

**Passos**:
1. Navegue até a seção "Matriz de Tecnologias, Versões e Links".
2. Para cada ferramenta listada (GitHub Spec Kit, Claude Code CLI, OpenRouter API, Python/uv, Node.js, HTML5, CSS3, JS ES6+, GitHub), confirme que há:
   - Versão de referência explícita.
   - Link oficial clicável.
3. Navegue pelas demais seções (Instalação, OpenRouter) e confirme que todo comando, ferramenta, dependência e modelo de IA citado possui versão explícita, botão de cópia e link oficial.

**Resultado esperado**: 100% dos itens citados atendem ao requisito de documentação técnica rigorosa.

---

## Critério de aprovação do quickstart

O feature está válido quando todos os 6 cenários acima passam (resultado esperado alcançado em cada um). Qualquer falha deve ser reportada antes de prosseguir para `/speckit-tasks` e `/speckit-implement`.
