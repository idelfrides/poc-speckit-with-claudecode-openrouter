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
  const FALLBACK_MSG = 'Em breve — conteúdo deste comando será adicionado em uma próxima atualização.';

  // ---------- Estado ----------
  let estado = {
    comandosConcluidos: new Set(), // IDs de comandos marcados no checklist
    comandoAtivoId: null           // ID do comando aberto no card de detalhes do laboratório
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
    navDesktopLinks: document.querySelectorAll('.nav-desktop a'),
    navMenuLinks: document.querySelectorAll('.nav-menu a')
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
    configurarBotaoChecklistToggle();
    configurarAccordionRequisitos();
    configurarRetryRateLimit();
    configurarEstadoAtivoNavbar();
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
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      els.readingProgress.style.width = `${progress}%`;
    };
    window.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar, { passive: true });
    atualizar();
  }

  // ---------- Botões "Copiar comando" com feedback visual (FEAT-09 / BUG-01) ----------
  function configurarBotoesCopiar() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const texto = btn.getAttribute('data-copy');
        if (!texto) return;

        copiarTextoParaClipboard(texto).then(() => {
          mostrarFeedbackCopia(btn);
          mostrarToastCopia();
        });
      });
    });
  }

  function copiarTextoParaClipboard(texto) {
    // Contexto seguro (HTTPS) e API moderna disponível: usa navigator.clipboard
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto);
    }

    // Fallback para contextos não seguros (HTTP / file://) ou quando a API está indisponível
    return new Promise((resolve) => {
      const textarea = document.createElement('textarea');
      textarea.value = texto;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        textarea.setSelectionRange(0, 99999);
      } catch (e) {
        // setSelectionRange pode falhar em alguns navegadores; não é crítico
      }
      let sucesso = false;
      try {
        sucesso = document.execCommand('copy');
      } catch (e) {
        sucesso = false;
      } finally {
        document.body.removeChild(textarea);
      }
      if (sucesso) {
        resolve();
      } else {
        resolve(); // não rejeita: não quebra a interface nem o feedback visual
      }
    });
  }

  function mostrarFeedbackCopia(btn) {
    const tooltipOriginal = btn.getAttribute('data-tooltip') || 'Copiar comando';
    btn.setAttribute('data-tooltip', 'Copiado!');
    btn.classList.add('copied');

    setTimeout(() => {
      btn.setAttribute('data-tooltip', tooltipOriginal);
      btn.classList.remove('copied');
    }, 2000);
  }

  function mostrarToastCopia() {
    let toast = document.getElementById('toast-copia');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-copia';
      toast.setAttribute('aria-live', 'polite');
      toast.setAttribute('aria-atomic', 'true');
      document.body.appendChild(toast);
    }
    toast.innerHTML = '';
    const msg = document.createElement('span');
    msg.className = 'toast-msg';
    msg.textContent = 'Comando copiado para a área de transferência!';
    toast.appendChild(msg);
    toast.classList.add('show');

    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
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

    // Rastreia o comando ativo no card de detalhes (para sincronização bidirecional)
    estado.comandoAtivoId = cmdId;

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
    // Sincroniza o checkbox do card de detalhes do comando ativo e o diagrama do fluxo
    sincronizarCardAtivo(cmdId);
  }

  function sincronizarCardAtivo(cmdId) {
    const alvo = cmdId || estado.comandoAtivoId;
    if (!alvo) return;

    const concluido = estado.comandosConcluidos.has(alvo);

    // Atualiza o checkbox "Marcar como explorado" do card de detalhes, se estiver visível
    const chkCard = document.querySelector(`#chk-${alvo}`);
    if (chkCard) {
      chkCard.checked = concluido;
      const label = chkCard.nextElementSibling;
      if (label) label.classList.toggle('checked', concluido);
    }

    // Re-destaca o passo correspondente no diagrama do pipeline SDD
    destacarPassoFluxo(alvo);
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

    // Sincroniza o botão Marcar Tudo / Desmarcar Tudo com o estado atual
    const btnToggle = document.getElementById('btn-checklist-toggle');
    if (btnToggle) {
      const todosMarcados = total > 0 && estado.comandosConcluidos.size === total;
      const spanTexto = btnToggle.querySelector('.toggle-texto');
      if (spanTexto) {
        spanTexto.textContent = todosMarcados ? 'Desmarcar Tudo' : 'Marcar Tudo';
      }
      btnToggle.setAttribute('data-estado', todosMarcados ? 'desmarcar' : 'marcar');
      btnToggle.setAttribute(
        'aria-label',
        todosMarcados ? 'Desmarcar todos os itens da checklist' : 'Marcar todos os itens da checklist'
      );
    }
  }

  // ---------- Botão Marcar Tudo / Desmarcar Tudo da Checklist (FEAT-10) ----------
  function configurarBotaoChecklistToggle() {
    const btn = document.getElementById('btn-checklist-toggle');
    if (!btn) return;
    btn.addEventListener('click', alternarTudoChecklist);
  }

  function alternarTudoChecklist() {
    const comandos = SPECKIT_DATA.COMANDOS_SPECKIT;
    const total = comandos.length;
    const todosMarcados = total > 0 && estado.comandosConcluidos.size === total;

    if (todosMarcados) {
      estado.comandosConcluidos = new Set();
    } else {
      comandos.forEach(cmd => estado.comandosConcluidos.add(cmd.id));
    }

    salvarProgresso();
    renderizarChecklist();
    // Sincroniza o card de detalhes do comando ativo e o diagrama do fluxo
    sincronizarCardAtivo();
    mostrarToastChecklist(!todosMarcados);
  }

  function mostrarToastChecklist(marcados) {
    let toast = document.getElementById('toast-copia');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-copia';
      toast.setAttribute('aria-live', 'polite');
      toast.setAttribute('aria-atomic', 'true');
      document.body.appendChild(toast);
    }
    toast.innerHTML = '';
    const msg = document.createElement('span');
    msg.className = 'toast-msg';
    msg.textContent = marcados
      ? 'Todos os itens da checklist foram marcados!'
      : 'Checklist reiniciada!';
    toast.appendChild(msg);
    toast.classList.add('show');

    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  // ---------- Card colapsável "Requisitos do Sistema" — indicador de expansão (BUG-02) ----------
  function configurarAccordionRequisitos() {
    const details = document.querySelector('.sys-req-accordion');
    const hint = document.getElementById('sys-req-hint');
    const summary = details ? details.querySelector('.sys-req-summary') : null;
    if (!details || !hint || !summary) return;

    function atualizarEstado() {
      const aberto = details.open;
      hint.textContent = aberto ? 'Clique para encolher' : 'Clique para expandir';
      const toggle = details.querySelector('.sys-req-toggle');
      if (toggle) toggle.setAttribute('data-estado', aberto ? 'aberto' : 'fechado');
      summary.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    }

    details.addEventListener('toggle', atualizarEstado);
    // Define o estado inicial no carregamento da página
    atualizarEstado();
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

// ---------- FEAT-05: Estado Ativo Persistente nos Links da Navbar (Click + Scroll-Spy) ----------

// function configurarEstadoAtivoNavbar() {
//   const linksDesktop = els.navDesktopLinks || [];
//   const linksDrawer = els.navMenuLinks || [];
//   const todosLinks = [...linksDesktop, ...linksDrawer];

//   if (!todosLinks.length) return;

//   // Mapeia cada link para seu ID de seção alvo
//   const linksPorId = {};
//   todosLinks.forEach(link => {
//     const href = link.getAttribute('href');
//     if (href && href.startsWith('#')) {
//       const id = href.slice(1);
//       linksPorId[id] = link;
//     }
//   });

//   // Remove classe .active de todos os links
//   function removerTodosAtivos() {
//     todosLinks.forEach(link => {
//       link.classList.remove('active');
//       link.removeAttribute('aria-current');
//     });
//   }

//   // Ativa o link correspondente ao id da seção
//   function ativarLinkPorId(id) {
//     removerTodosAtivos();
//     const link = linksPorId[id];
//     if (link) {
//       link.classList.add('active');
//       link.setAttribute('aria-current', 'page');
//     }
//   }

//   // Click nos links da navbar (desktop e drawer mobile)
//   todosLinks.forEach(link => {
//     link.addEventListener('click', (event) => {
//       const href = link.getAttribute('href');
//       if (!href || !href.startsWith('#')) return;
//       event.preventDefault();
//       const id = href.slice(1);
//       ativarLinkPorId(id);

//       // Fecha o drawer mobile se estiver aberto
//       if (els.navMenu.classList.contains('open')) {
//         fecharMenu();
//       }

//       // Rola suavemente para a seção
//       const alvo = document.getElementById(id);
//       if (alvo) {
//         const alvoY = alvo.getBoundingClientRect().top + window.pageYOffset - alturaHeaderFixa() - 16;
//         rolarParaY(Math.max(0, alvoY), 900);
//       }
//     });
//   });

//   // IntersectionObserver para scroll-spy (apenas quando NÃO estamos rolando por clique)
//   let isScrollingByClick = false;
//   let scrollTimeoutId = null;

//   const observer = new IntersectionObserver((entries) => {
//     if (isScrollingByClick) return;

//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         const id = entry.target.getAttribute('id');
//         if (id) {
//           ativarLinkPorId(id);
//         }
//       }
//     });
//   }, {
//     root: null,
//     rootMargin: '-10% 0% -80% 0%',
//     threshold: 0
//   });

//   // Observa cada seção com id
//   document.querySelectorAll('section[id]').forEach(secao => {
//     observer.observe(secao);
//   });

//   // Ativa o primeiro link ao carregar (seção hero)
//   ativarLinkPorId('hero');
// }

function configurarEstadoAtivoNavbar() {
  const linksDesktop = els.navDesktopLinks || [];
  const linksDrawer = els.navMenuLinks || [];
  const todosLinks = [...linksDesktop, ...linksDrawer];

  if (!todosLinks.length) return;

  // Mapeia cada ID de seção para TODOS os links correspondentes (desktop + drawer mobile)
  const linksPorId = {};
  todosLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const id = href.slice(1);
      if (!linksPorId[id]) {
        linksPorId[id] = [];
      }
      linksPorId[id].push(link);
    }
  });

  // Remove classe .active de todos os links
  function removerTodosAtivos() {
    todosLinks.forEach(link => {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    });
  }

  // Ativa simultaneamente os links desktop e mobile do id alvo
  function ativarLinkPorId(id) {
    const listaLinks = linksPorId[id];
    if (!listaLinks || !listaLinks.length) return;
    removerTodosAtivos();
    listaLinks.forEach(link => {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    });
  }

  // Controle de trava para o scroll-spy não atropelar a rolagem por clique
  let isScrollingByClick = false;
  let scrollTimeoutId = null;

  // Click nos links da navbar (desktop e drawer mobile)
  todosLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      event.preventDefault();

      const id = href.slice(1);
      ativarLinkPorId(id);

      // Pausa o IntersectionObserver durante a animação de 900ms de rolarParaY
      isScrollingByClick = true;
      if (scrollTimeoutId) {
        clearTimeout(scrollTimeoutId);
      }
      scrollTimeoutId = setTimeout(() => {
        isScrollingByClick = false;
      }, 1000);

      // Fecha o drawer mobile se estiver aberto
      if (els.navMenu && els.navMenu.classList.contains('open')) {
        fecharMenu();
      }

      // Rola suavemente para a seção
      const alvo = document.getElementById(id);
      if (alvo) {
        const alvoY = alvo.getBoundingClientRect().top + window.pageYOffset - alturaHeaderFixa() - 16;
        rolarParaY(Math.max(0, alvoY), 900);
      }
    });
  });

  // IntersectionObserver para scroll-spy (apenas na rolagem manual)
  const observer = new IntersectionObserver((entries) => {
    if (isScrollingByClick) return;

    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (id && linksPorId[id]) {
          ativarLinkPorId(id);
        }
      }
    });
  }, {
    root: null,
    rootMargin: '-10% 0% -80% 0%',
    threshold: 0
  });

  // Observa todas as seções com id e também #hero (caso seja div/header)
  document.querySelectorAll('section[id], #hero').forEach(secao => {
    if (linksPorId[secao.id]) {
      observer.observe(secao);
    }
  });

  // Ativa o link inicial ao carregar (hero no index.html ou o link ativo já definido no HTML, como em autor.html)
  if (linksPorId['hero']) {
    ativarLinkPorId('hero');
  } else {
    const linkInicial = todosLinks.find(l => l.classList.contains('active'));
    if (linkInicial && linkInicial.getAttribute('href')?.startsWith('#')) {
      ativarLinkPorId(linkInicial.getAttribute('href').slice(1));
    }
  }
}


// ---------- Página "Sobre o Autor" (renderiza AUTOR de js/data.js) ----------

const ICONES_SOCIAIS = {
  linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" aria-hidden="true">
  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 10.16H5.67V18.33H8.34V10.16ZM7 5.88A1.55 1.55 0 1 0 7 8.98A1.55 1.55 0 1 0 7 5.88ZM18.33 13.45C18.33 11.12 17.09 9.95 15.32 9.95C13.93 9.95 13.31 10.71 12.96 11.25V10.16H10.3C10.33 10.91 10.3 18.33 10.3 18.33H12.96V13.77C12.96 13.52 12.98 13.28 13.05 13.1C13.25 12.61 13.7 12.1 14.46 12.1C15.45 12.1 15.85 12.86 15.85 13.96V18.33H18.33V13.45Z"/></svg>`,
  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
  lattes: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
  <path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`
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

    // Renderiza os botões de filtro apenas uma vez (no primeiro carregamento).
    // Isso evita recriar o innerHTML a cada clique — que era a causa do bug:
    // o botão "Todos" voltava a ficar marcado porque o HTML era regenerado
    // com a classe `active` sempre nele.
    if (els.techFilters.querySelectorAll('.tech-filter').length === 0) {
      els.techFilters.innerHTML = `
        <button class="tech-filter active" data-categoria="todos" aria-pressed="true">Todos</button>
        ${categorias
          .map(
            cat =>
              `<button class="tech-filter" data-categoria="${escapeHtml(cat)}" aria-pressed="false">${escapeHtml(cat)}</button>`
          )
          .join('')
        }
      `;
    }

    // Vincula o listener de clique a cada botão de filtro (feito uma única vez).
    els.techFilters.querySelectorAll('.tech-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove o destaque ativo de TODOS os botões (incluindo "Todos")
        els.techFilters.querySelectorAll('.tech-filter').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        // Aplica o destaque exclusivamente ao botão selecionado
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        // Renderiza apenas os cards da categoria selecionada
        renderizarCardsTecnologias(btn.getAttribute('data-categoria'));
      });
    });

    // Renderiza os cards conforme o filtro inicial/requestado
    renderizarCardsTecnologias(filtro);
  }

  function renderizarCardsTecnologias(filtro) {
    const tecnologias = SPECKIT_DATA.TECNOLOGIAS;
    const filtradas =
      filtro === 'todos' || !filtro
        ? tecnologias
        : tecnologias.filter(t => t.categoria === filtro);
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
