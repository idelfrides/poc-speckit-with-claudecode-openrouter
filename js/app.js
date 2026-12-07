// ============================================================================
// js/app.js — Lógica de interatividade do portal Spec-Driven Development
// Stack: JavaScript Vanilla ES6+ — zero frameworks, zero bundlers
// Persistência: localStorage (chave speckit_checklist_progress)
// Alimentado por: js/data.js (SPECKIT_DATA)
// ============================================================================

(function () {
  'use strict';

  // ---------- Constantes ----------
  const STORAGE_KEY = 'speckit_checklist_progress';
  const TEMA_STORAGE_KEY = 'speckit-design-system';
  const TEMA_PADRAO = 'neon-dark-mode';
  const FALLBACK_MSG = 'Em breve — conteúdo deste comando será adicionado em uma próxima atualização.';

  const TEMAS = [
    { id: 'neon-dark-mode', rotulo: 'Neon Dark Mode' },
    { id: 'cyber-emerald-neon', rotulo: 'Cyber Emerald Neon' },
    { id: 'neon-cyan', rotulo: 'Neon Cyan' },
    { id: 'cyber-salmon-ocean', rotulo: 'Cyber Salmon Ocean' },
    { id: 'cyber-dark-electric-neon', rotulo: 'Cyber Dark Electric Neon' }
  ];

  // ---------- Estado ----------
  let estado = {
    comandosConcluidos: new Set() // IDs de comandos marcados no checklist
  };

  // ---------- Referências DOM ----------
  const els = {
    hamburger: document.getElementById('hamburger'),
    navMenu: document.getElementById('navMenu'),
    navOverlay: document.getElementById('navOverlay'),
    navClose: document.getElementById('navClose'),
    readingProgress: document.getElementById('readingProgress'),
    flowTrack: document.getElementById('flowTrack'),
    labControls: document.getElementById('labControls'),
    labDetail: document.getElementById('labDetail'),
    labEmpty: document.querySelector('.lab-empty'),
    checklistContainer: document.getElementById('checklistContainer'),
    rateLimitMsg: document.getElementById('rateLimitMsg'),
    rateLimitRetry: document.getElementById('rateLimitRetry'),
    techFilters: document.getElementById('techFilters'),
    techGrid: document.getElementById('techGrid'),
    themeBtnDesktop: document.getElementById('themeBtnDesktop'),
    themeMenuDesktop: document.getElementById('themeMenuDesktop'),
    themeLabelDesktop: document.getElementById('themeLabelDesktop'),
    themeBtnDrawer: document.getElementById('themeBtnDrawer'),
    themeMenuDrawer: document.getElementById('themeMenuDrawer'),
    themeLabelDrawer: document.getElementById('themeLabelDrawer')
  };

  // ---------- Inicialização ----------
  function init() {
    carregarProgresso();
    renderizarFluxo();
    renderizarControlesLaboratorio();
    renderizarChecklist();
    renderizarTecnologias();
    configurarNavegacao();
    configurarBarraProgresso();
    configurarRolagemSuave();
    configurarBtnTopo();
    configurarBotoesCopiar();
    configurarRetryRateLimit();
    configurarSeletorTema();
    renderizarPaginaAutor();
  }

  // ---------- Navegação Mobile-First (menu drawer) ----------
  function configurarNavegacao() {
    if (!els.hamburger || !els.navMenu) return;

    const overlay = els.navOverlay;
    const fechar = els.navClose;

    function abrirMenu() {
      els.navMenu.classList.add('open');
      if (overlay) overlay.classList.add('open');
      els.hamburger.setAttribute('aria-expanded', 'true');
    }

    function fecharMenu() {
      els.navMenu.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
      els.hamburger.setAttribute('aria-expanded', 'false');
      fecharDropdowns();
    }

    // Abre/fecha o drawer ao clicar no hamburger
    els.hamburger.addEventListener('click', () => {
      const aberto = els.navMenu.classList.contains('open');
      if (aberto) fecharMenu(); else abrirMenu();
    });

    // Fecha ao clicar no botão de fechar (×)
    if (fechar) {
      fechar.addEventListener('click', fecharMenu);
    }

    // Fecha ao clicar no overlay
    if (overlay) {
      overlay.addEventListener('click', fecharMenu);
    }

    // Fecha ao selecionar um link de navegação
    els.navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', fecharMenu);
    });

    // Fecha ao pressionar Esc
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && els.navMenu.classList.contains('open')) {
        fecharMenu();
        els.hamburger.focus();
      }
    });

    // Fecha ao clicar fora da área do drawer (conteúdo da página)
    document.addEventListener('click', (event) => {
      if (
        els.navMenu.classList.contains('open') &&
        !els.navMenu.contains(event.target) &&
        !els.hamburger.contains(event.target) &&
        !overlay?.contains(event.target)
      ) {
        fecharMenu();
      }
    });
  }

  // ---------- Barra de progresso de leitura ----------
  function configurarBarraProgresso() {
    if (!els.readingProgress) return;
    const atualizar = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const altura = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const porcentagem = altura ? (winScroll / altura) * 100 : 0;
      els.readingProgress.style.width = porcentagem + '%';
    };
    window.addEventListener('scroll', atualizar, { passive: true });
    atualizar();
  }

  // ---------- Botões "Copiar comando" com feedback visual ----------
  function configurarBotoesCopiar() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const texto = btn.getAttribute('data-copy');
        if (!texto) return;

        navigator.clipboard
          .writeText(texto)
          .then(() => {
            mostrarFeedbackCopia(btn);
          })
          .catch(() => {
            // Fallback silencioso: contexto não seguro (sem HTTPS), não quebra a interface
            mostrarFeedbackCopia(btn, true);
          });
      });
    });
  }

  function mostrarFeedbackCopia(btn, fallback = false) {
    const textoOriginal = btn.textContent;
    btn.textContent = fallback ? 'Sem acesso à área de transferência' : 'Copiado!';
    btn.classList.add('copied');

    setTimeout(() => {
      btn.textContent = textoOriginal;
      btn.classList.remove('copied');
    }, fallback ? 3500 : 2000);
  }

  // ---------- Seletor dinâmico de Design System (Multi-Theme) ----------

  function aplicarTema(id) {
    if (!id || !TEMAS.some(t => t.id === id)) return;
    document.documentElement.setAttribute('data-theme', id);
    try {
      localStorage.setItem(TEMA_STORAGE_KEY, id);
    } catch (e) {
      // localStorage indisponível: ignora persistência, mas aplica o tema na sessão
    }
    atualizarUITema();
  }

  function atualizarUITema() {
    const ativo = document.documentElement.getAttribute('data-theme') || TEMA_PADRAO;
    const tema = TEMAS.find(t => t.id === ativo) || TEMAS[0];

    [els.themeLabelDesktop, els.themeLabelDrawer].forEach(label => {
      if (label) label.textContent = tema.rotulo;
    });
    [els.themeBtnDesktop, els.themeBtnDrawer].forEach(btn => {
      if (!btn) return;
    });

    [els.themeMenuDesktop, els.themeMenuDrawer].forEach(menu => {
      if (!menu) return;
      menu.querySelectorAll('.theme-option').forEach(opt => {
        const isAtivo = opt.getAttribute('data-theme') === ativo;
        opt.classList.toggle('active', isAtivo);
        const check = opt.querySelector('.check');
        if (check) check.style.opacity = isAtivo ? '1' : '0';
      });
    });
  }

  function abrirDropdown(btn, menu) {
    const aberto = menu.classList.contains('open');
    [els.themeMenuDesktop, els.themeMenuDrawer].forEach(m => {
      if (m && m !== menu) m.classList.remove('open');
    });
    if (aberto) {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    } else {
      menu.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      posicionarMenu(btn, menu);
    }
  }

  function posicionarMenu(btn, menu) {
    if (!btn || !menu) return;
    const rect = btn.getBoundingClientRect();
    menu.style.top = (rect.bottom + 6) + 'px';
    menu.style.left = rect.left + 'px';
    menu.style.right = 'auto';
    const maxRight = window.innerWidth - 12;
    if (rect.left + menu.offsetWidth > maxRight) {
      menu.style.left = (maxRight - menu.offsetWidth) + 'px';
    }
  }

  function fecharDropdowns() {
    [els.themeMenuDesktop, els.themeMenuDrawer].forEach(m => {
      if (m) m.classList.remove('open');
    });
    [els.themeBtnDesktop, els.themeBtnDrawer].forEach(b => {
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }

  function configurarSeletorTema() {
    const botoes = [
      { btn: els.themeBtnDesktop, menu: els.themeMenuDesktop },
      { btn: els.themeBtnDrawer, menu: els.themeMenuDrawer }
    ];

    botoes.forEach(({ btn, menu }) => {
      if (!btn || !menu) return;
      btn.addEventListener('click', (event) => {
        event.stopPropagation();
        abrirDropdown(btn, menu);
      });
      menu.querySelectorAll('.theme-option').forEach(opt => {
        opt.addEventListener('click', (event) => {
          event.stopPropagation();
          const temaId = opt.getAttribute('data-theme');
          aplicarTema(temaId);
          fecharDropdowns();
        });
      });
    });

    document.addEventListener('click', (event) => {
      if (botoes.some(b => b.btn && b.btn.contains(event.target))) return;
      fecharDropdowns();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') fecharDropdowns();
    });

    try {
      const salvo = localStorage.getItem(TEMA_STORAGE_KEY) || TEMA_PADRAO;
      aplicarTema(salvo);
    } catch (e) {
      aplicarTema(TEMA_PADRAO);
    }
  }

  // ---------- Renderizar fluxo de 9 comandos ----------
  function renderizarFluxo() {
    if (!els.flowTrack) return;
    const comandos = SPECKIT_DATA.COMANDOS_SPECKIT;

    els.flowTrack.innerHTML = comandos
      .map((cmd, index) => {
        const ativo = index === 0 ? 'active' : '';
        const conector = index < comandos.length - 1 ? '<div class="flow-connector">→</div>' : '';
        return `
          <div class="flow-step ${ativo}" data-command="${cmd.id}" title="${cmd.nome}">
            <span class="step-number">${cmd.ordem}</span>
            <span class="step-name">${cmd.nome.replace('/', '')}</span>
          </div>
          ${conector}
        `;
      })
      .join('');

    // Clique em um passo do fluxo destaca o comando e abre o laboratório
    els.flowTrack.querySelectorAll('.flow-step').forEach(step => {
      step.addEventListener('click', () => {
        const cmdId = step.getAttribute('data-command');
        destacarPassoFluxo(cmdId);
        abrirComandoNoLaboratorio(cmdId);
        // Rola para o laboratório (melhor UX em mobile)
        const secaoLab = document.getElementById('laboratorio');
        if (secaoLab) secaoLab.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function destacarPassoFluxo(cmdId) {
    els.flowTrack.querySelectorAll('.flow-step').forEach(step => {
      if (step.getAttribute('data-command') === cmdId) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
  }

  // ---------- Laboratório Interativo ----------
  function renderizarControlesLaboratorio() {
    if (!els.labControls) return;
    const comandos = SPECKIT_DATA.COMANDOS_SPECKIT;

    els.labControls.innerHTML = comandos
      .map(
        cmd =>
          `<button class="lab-btn" data-command="${cmd.id}" title="${cmd.nome}">${cmd.nome.replace(
            '/',
            ''
          )}</button>`
      )
      .join('');

    els.labControls.querySelectorAll('.lab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cmdId = btn.getAttribute('data-command');
        selecionarComandoLaboratorio(cmdId);
      });
    });
  }

  function selecionarComandoLaboratorio(cmdId) {
    // Atualiza botões ativos
    els.labControls.querySelectorAll('.lab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-command') === cmdId);
    });
    destacarPassoFluxo(cmdId);

    const comando = SPECKIT_DATA.COMANDOS_SPECKIT.find(c => c.id === cmdId);
    if (!comando) return;

    // Renderiza detalhes
    const concluido = estado.comandosConcluidos.has(cmdId);
    const checkboxChecked = concluido ? 'checked' : '';

    els.labDetail.innerHTML = `
      <h4>${comando.nome}</h4>
      <p>${comando.descricao}</p>
      <div class="lab-files">
        ${comando.arquivosEnvolvidos.map(arq => `<span class="lab-file">${arq}</span>`).join('')}
      </div>
      <div style="margin-top:1rem;">
        <strong>Exemplo de prompt:</strong>
        <div class="lab-prompt">${escapeHtml(comando.exemploPrompt)}</div>
      </div>
      <div class="checklist-item" style="margin-top:1.5rem; padding-top:1rem; border-top:1px solid var(--border-divider);">
        <input type="checkbox" id="chk-${cmdId}" ${checkboxChecked}>
        <label for="chk-${cmdId}" class="${concluido ? 'checked' : ''}">
          Marcar como explorado
        </label>
      </div>
    `;

    // Wire do checkbox
    const chk = els.labDetail.querySelector(`#chk-${cmdId}`);
    if (chk) {
      chk.addEventListener('change', () => {
        alternarChecklist(cmdId, chk.checked);
      });
    }
  }

  function abrirComandoNoLaboratorio(cmdId) {
    selecionarComandoLaboratorio(cmdId);
  }

  // ---------- Checklist de progresso (localStorage) ----------
  function carregarProgresso() {
    try {
      const bruto = localStorage.getItem(STORAGE_KEY);
      if (bruto) {
        const arr = JSON.parse(bruto);
        if (Array.isArray(arr)) {
          estado.comandosConcluidos = new Set(arr.map(item => item.id));
        }
      }
    } catch (e) {
      // Falha silenciosa: localStorage indisponível ou corrompido
      estado.comandosConcluidos = new Set();
    }
  }

  function salvarProgresso() {
    try {
      const arr = Array.from(estado.comandosConcluidos).map(id => ({
        id,
        concluido: true,
        dataConclusao: new Date().toISOString()
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (e) {
      // Falha silenciosa
    }
  }

  function alternarChecklist(cmdId, concluido) {
    if (concluido) {
      estado.comandosConcluidos.add(cmdId);
    } else {
      estado.comandosConcluidos.delete(cmdId);
    }
    salvarProgresso();
    renderizarChecklist();
    // Re-renderiza detalhe se estiver visível
    const chk = document.querySelector(`#chk-${cmdId}`);
    if (chk) {
      const label = chk.nextElementSibling;
      if (label) label.classList.toggle('checked', concluido);
    }
  }

  function renderizarChecklist() {
    if (!els.checklistContainer) return;
    const comandos = SPECKIT_DATA.COMANDOS_SPECKIT;
    const total = comandos.length;
    const concluidos = estado.comandosConcluidos.size;
    const percentual = total ? Math.round((concluidos / total) * 100) : 0;

    els.checklistContainer.innerHTML = `
      <div style="margin-bottom:0.5rem; font-size:0.875rem; color:var(--text-muted);">
        Progresso: ${concluidos}/${total} comandos explorados (<span id="pct-progresso">${percentual}%</span>)
      </div>
      <div style="background:var(--bg-surface); border:1px solid var(--border-divider); border-radius:var(--radius-card); padding:0.75rem;">
        ${comandos
          .map(
            cmd => `
            <div class="checklist-item">
              <input type="checkbox" id="lst-${cmd.id}" ${
                estado.comandosConcluidos.has(cmd.id) ? 'checked' : ''
              }>
              <label for="lst-${cmd.id}" class="${estado.comandosConcluidos.has(cmd.id) ? 'checked' : ''}">
                ${cmd.nome.replace('/', '')}
              </label>
            </div>
          `
          )
          .join('')}
      </div>
    `;

    // Wire dos checkboxes da lista
    els.checklistContainer.querySelectorAll('input[type="checkbox"]').forEach(chk => {
      chk.addEventListener('change', () => {
        const cmdId = chk.getAttribute('id').replace('lst-', '');
        alternarChecklist(cmdId, chk.checked);
      });
    });
  }

  // ---------- Fallback: limpeza de localStorage ----------
  // Se o usuário limpar o localStorage, o progresso é reiniciado automaticamente
  // (carregarProgresso lê vazio e estado começa zerado). Isso já está coberto.

  // ---------- Fallback: rate limit 429 ----------
  function configurarRetryRateLimit() {
    if (!els.rateLimitRetry) return;
    els.rateLimitRetry.addEventListener('click', () => {
      els.rateLimitMsg.classList.add('hidden');
      // Em um cenário real, aqui se tentaria a operação novamente
    });
  }

  function mostrarRateLimit() {
    if (els.rateLimitMsg) els.rateLimitMsg.classList.remove('hidden');
  }

  // Exposta globalmente para uso em casos de erro 429 durante interações futuras
  window.mostrarRateLimit = mostrarRateLimit;

  // ---------- Rolagem suave personalizada: easeInOutCubic, ~900ms, com offset do header fixo ----------

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const PREFERE_MOVIMENTO_REDUZIDO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function rolarParaY(alvoY, duracao = 900, callback) {
  if (PREFERE_MOVIMENTO_REDUZIDO) {
    window.scrollTo(0, Math.max(0, alvoY));
    if (callback) callback();
    return;
  }
  const inicio = window.pageYOffset || document.documentElement.scrollTop;
  const delta = alvoY - inicio;
  if (delta === 0) {
    if (callback) callback();
    return;
  }
  let inicioTempo = null;
  function animar(timestamp) {
    if (!inicioTempo) inicioTempo = timestamp;
    const progresso = Math.min((timestamp - inicioTempo) / duracao, 1);
    const easing = easeInOutCubic(progresso);
    window.scrollTo(0, inicio + delta * easing);
    if (progresso < 1) {
      requestAnimationFrame(animar);
    } else if (callback) {
      callback();
    }
  }
  requestAnimationFrame(animar);
}

function alturaHeaderFixa() {
  const header = document.querySelector('header');
  return header ? header.offsetHeight : 0;
}

function rolarParaElemento(elemento, duracao = 900) {
  if (!elemento) return;
  const topoPagina = window.pageYOffset || document.documentElement.scrollTop;
  const topoElemento = elemento.getBoundingClientRect().top + topoPagina;
  // Desconta a altura do header fixo para o título da seção não ficar encoberto
  const alvo = topoElemento - alturaHeaderFixa() - 16;
  rolarParaY(Math.max(0, alvo), duracao);
}

function rolarParaTopo(duracao = 900) {
  rolarParaY(0, duracao);
}

// Intercepta cliques em links âncora da navbar (#id) para rolagem suave customizada
function configurarRolagemSuave() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const alvo = document.getElementById(href.slice(1));
    if (!alvo) return;
    event.preventDefault();
    rolarParaElemento(alvo, 900);
    history.pushState(null, '', href);
  });
}

// ---------- Botão flutuante "Voltar ao Topo" ----------

function configurarBtnTopo() {
  const btn = document.getElementById('btnTopo');
  if (!btn) return;

  const atualizarVisibilidade = () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', atualizarVisibilidade, { passive: true });
  atualizarVisibilidade();

  btn.addEventListener('click', () => {
    rolarParaTopo(900);
  });
}

// ---------- Página "Sobre o Autor" (renderiza AUTOR de js/data.js) ----------

const ICONES_SOCIAIS = {
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M19 0h-14C6.678 0 5 1.678 5 3.5v17c0 1.822 1.678 3.5 3.5 3.5h14c1.822 0 3.5-1.678 3.5-3.5v-17C22.5 1.678 20.822 0 19 0zm-9.26 13.68c0 1.05-.84 1.9-1.89 1.9s-1.9-.85-1.9-1.9v-4.9h2.79v-.01c0-.95.63-1.73 1.48-1.73 1.16 0 1.35.78 1.35 1.66v1.54h2.77v-4.9c0-.37-.05-.7-.14-1.02-.42-1.51-1.42-2.67-3.07-2.67-2.31 0-3.66 1.58-3.66 4.16v4.9h-2.77V8.3h2.77v1.98c0 .74.01 1.46.15 2.04.25.99.99 1.7 2.12 1.7 1.25 0 1.81-.84 1.81-1.87v-1.89h-2.84z"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.797 24 17.3 24 12.282c0-6.627-5.373-12-12-12"/></svg>',
  lattes:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M10 7h4v2h-4zM10 13h4v6h-4zM14 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="currentColor"/></svg>'
};

function renderizarPaginaAutor() {
  const dados = (window.SPECKIT_DATA && window.SPECKIT_DATA.AUTOR) || window.AUTOR;
  if (!dados) return;

  const ge = (id) => document.getElementById(id);
  const texto = (id, valor) => {
    const el = ge(id);
    if (el) el.textContent = valor;
  };
  const html = (id, valor) => {
    const el = ge(id);
    if (el) el.innerHTML = valor;
  };

  texto('autor-nome', dados.nome);
  texto('autor-cargo', `${dados.cargo} — ${dados.empresa}`);
  if (dados.bio) {
    html('autor-bio', dados.bio.map((paragrafo) => `<p>${escapeHtml(paragrafo)}</p>`).join(''));
  }

  const meta = [];
  if (dados.formacao) {
    meta.push(
      `<strong>Formação:</strong> ${escapeHtml(dados.formacao.curso)} — ${escapeHtml(dados.formacao.instituicao)}`
    );
  }
  if (dados.atuacao) {
    meta.push(`<strong>Atuação:</strong> ${escapeHtml(dados.atuacao)}`);
  }
  html('autor-meta', meta.map((item) => `<span>${item}</span>`).join(''));

  const foto = ge('autor-foto');
  if (foto) {
    foto.src = dados.foto;
    foto.alt = dados.fotoAlt || `Foto profissional de ${dados.nome}`;
  }

  const socials = ge('autor-socials');
  if (socials && Array.isArray(dados.links)) {
    socials.innerHTML = dados.links
      .map(
        (link) =>
          `<a href="${escapeHtml(link.url)}" class="btn-social" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(
            link.rotulo
          )}">
            ${ICONES_SOCIAIS[link.icone] || ''}
            <span>${escapeHtml(link.rotulo)}</span>
          </a>`
      )
      .join('');
  }

  const stack = ge('autor-stack');
  if (stack && Array.isArray(dados.stack)) {
    stack.innerHTML = dados.stack.map((item) => `<span class="tech-filter">${escapeHtml(item)}</span>`).join('');
  }
}

// ---------- Matriz de Tecnologias (filtrável) ----------
  function renderizarTecnologias(filtro = '') {
    if (!els.techFilters || !els.techGrid) return;
    const tecnologias = SPECKIT_DATA.TECNOLOGIAS;
    const categorias = [...new Set(tecnologias.map(t => t.categoria))];

    // Filtros de categoria
    els.techFilters.innerHTML = `
      <button class="tech-filter active" data-categoria="todos">Todos</button>
      ${categorias
        .map(
          cat =>
            `<button class="tech-filter" data-categoria="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
        )
        .join('')
      }
    `;

    els.techFilters.querySelectorAll('.tech-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        els.techFilters.querySelectorAll('.tech-filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderizarTecnologias(btn.getAttribute('data-categoria'));
      });
    });

    // Renderiza cards
    const filtradas = filtro === 'todos' ? tecnologias : tecnologias.filter(t => t.categoria === filtro);
    els.techGrid.innerHTML = filtradas
      .map(
        t => `
        <a href="${t.linkOficial}" target="_blank" rel="noopener noreferrer" class="link-card">
          <span class="link-title">${escapeHtml(t.nome)}</span>
          <span>Versão: ${escapeHtml(t.versao)}</span>
          <span class="link-url">${escapeHtml(t.linkOficial)}</span>
        </a>
      `
      )
      .join('');
  }

  // ---------- Utilitário: escape HTML ----------
  function escapeHtml(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  // ---------- Inicia quando o DOM estiver pronto ----------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
