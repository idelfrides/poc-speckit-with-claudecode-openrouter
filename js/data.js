// ============================================================================
// js/data.js — Dados estáticos do portal Spec-Driven Development
// Fonte: specs/001-spec-drive-portal/data-model.md (Entidades)
// Organização: Array plano de objetos (esclarecido em Clarifications, Session 2026-12-05)
// Stack: JavaScript Vanilla ES6+ — zero frameworks, zero bundlers
// ============================================================================

// Entidade: Comando /speckit-* (data-model.md §Entidade 1)
// Ordem 1 a 9 refletindo a sequência do fluxo Spec Kit
const COMANDOS_SPECKIT = [
  {
    id: 'speckit-constitution',
    nome: '/speckit-constitution',
    descricao: 'Cria ou atualiza a constituição do projeto em .specify/memory/constitution.md, definindo princípios de governança e stack técnica.',
    ordem: 1,
    arquivosEnvolvidos: ['.specify/memory/constitution.md'],
    exemploPrompt: '/speckit-constitution Preencha o arquivo .specify/memory/constitution.md substituindo todos os placeholders com as diretrizes desta POC.',
    status: 'disponível'
  },
  {
    id: 'speckit-specify',
    nome: '/speckit-specify',
    descricao: 'Cria ou atualiza a especificação funcional da feature em specs/<feature>/spec.md a partir de uma descrição em linguagem natural.',
    ordem: 2,
    arquivosEnvolvidos: ['specs/<feature>/spec.md'],
    exemploPrompt: '/speckit-specify Desenvolva a especificação funcional de um portal que ensina Spec-Driven Development com GitHub Spec Kit e Claude Code.',
    status: 'disponível'
  },
  {
    id: 'speckit-clarify',
    nome: '/speckit-clarify',
    descricao: 'Identifica áreas subespecificadas na especificação por meio de perguntas direcionadas e codifica as respostas de volta no spec.',
    ordem: 3,
    arquivosEnvolvidos: ['specs/<feature>/spec.md'],
    exemploPrompt: '/speckit-clarify Analise o spec.md e identifique ambiguidades sobre o schema de dados estáticos do Laboratório Interativo.',
    status: 'disponível'
  },
  {
    id: 'speckit-plan',
    nome: '/speckit-plan',
    descricao: 'Gera o plano técnico de implementação em specs/<feature>/plan.md, incluindo stack, arquitetura, data model e contratos.',
    ordem: 4,
    arquivosEnvolvidos: ['specs/<feature>/plan.md'],
    exemploPrompt: '/speckit-plan Crie o plano técnico de implementação em plan.md respeitando constitution.md, spec.md e CLAUDE.md.',
    status: 'disponível'
  },
  {
    id: 'speckit-checklist',
    nome: '/speckit-checklist',
    descricao: 'Gera checklists de validação de requisitos e UX para revisão da qualidade da especificação antes da implementação.',
    ordem: 5,
    arquivosEnvolvidos: ['specs/<feature>/checklists/'],
    exemploPrompt: '/speckit-checklist Gere o checklist de validação técnica e de UX em checklist.md cobrindo aderência ao design system e stack estática.',
    status: 'disponível'
  },
  {
    id: 'speckit-tasks',
    nome: '/speckit-tasks',
    descricao: 'Quebra o plano técnico em tarefas pequenas, atômicas e sequenciais em specs/<feature>/tasks.md, agrupadas por fase e user story.',
    ordem: 6,
    arquivosEnvolvidos: ['specs/<feature>/tasks.md'],
    exemploPrompt: '/speckit-tasks Quebre o plano técnico em tasks.md agrupadas nas fases: Setup e Tokens Visuais, Estrutura HTML5, Dados e Interatividade, Validação Final.',
    status: 'disponível'
  },
  {
    id: 'speckit-analyze',
    nome: '/speckit-analyze',
    descricao: 'Executa auditoria de consistência entre constitution.md, spec.md, plan.md e tasks.md, identificando lacunas e divergências.',
    ordem: 7,
    arquivosEnvolvidos: ['specs/<feature>/spec.md', 'specs/<feature>/plan.md', 'specs/<feature>/tasks.md'],
    exemploPrompt: '/speckit-analyze Audite a consistência entre constitution.md, spec.md, plan.md e tasks.md verificando aderência ao design system e stack estática.',
    status: 'disponível'
  },
  {
    id: 'speckit-converge',
    nome: '/speckit-converge',
    descricao: 'Fecha a lacuna entre o especificado e o implementado, appending tarefas remanescentes a tasks.md como uma nova Phase N: Convergence.',
    ordem: 8,
    arquivosEnvolvidos: ['specs/<feature>/tasks.md'],
    exemploPrompt: '/speckit-converge Analise o estado atual do código contra spec.md, plan.md e tasks.md e appenda trabalho remanescente ao tasks.md.',
    status: 'disponível'
  },
  {
    id: 'speckit-implement',
    nome: '/speckit-implement',
    descricao: 'Executa o plano de tarefas em tasks.md de forma incremental (uma tarefa por vez), gerando o código-fonte e artefatos da feature.',
    ordem: 9,
    arquivosEnvolvidos: ['index.html', 'css/styles.css', 'js/data.js', 'js/app.js'],
    exemploPrompt: '/speckit-implement Execute apenas a Fase 1 do tasks.md: crie os diretórios css/ e js/, leia o SKILL.md e implemente css/styles.css com os tokens visuais.',
    status: 'disponível'
  }
];

// Entidade: VariavelAmbiente (data-model.md §Entidade 3)
// Configuração para execução gratuita do Claude Code CLI via OpenRouter
const VARIAVEIS_AMBIENTE_OPENROUTER = [
  {
    nome: 'ANTHROPIC_BASE_URL',
    valorExemplo: 'https://openrouter.ai/api',
    descricao: 'URL base da API do Claude Code CLI redirecionada para a OpenRouter, permitindo uso gratuito com modelos :free.',
    linkOficial: 'https://openrouter.ai/docs'
  },
  {
    nome: 'ANTHROPIC_AUTH_TOKEN',
    valorExemplo: 'sk-or-v1-...',
    descricao: 'Token de autenticação da OpenRouter obtido no painel da plataforma.',
    linkOficial: 'https://openrouter.ai/docs'
  },
  {
    nome: 'ANTHROPIC_MODEL',
    valorExemplo: 'nvidia/nemotron-3.5-super-vl:free',
    descricao: 'Modelo principal gratuito (:free) da OpenRouter. Limite de 50 requisições por dia, com renovação da cota às 00:00 UTC.',
    linkOficial: 'https://openrouter.ai/models'
  },
  {
    nome: 'ANTHROPIC_DEFAULT_SONNET_MODEL',
    valorExemplo: 'nvidia/nemotron-3.5-super-vl:free',
    descricao: 'Modelo padrão mapeado para o tier Sonnet do Claude Code via OpenRouter (:free).',
    linkOficial: 'https://openrouter.ai/models'
  },
  {
    nome: 'ANTHROPIC_DEFAULT_OPUS_MODEL',
    valorExemplo: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    descricao: 'Modelo de alta capacidade mapeado para o tier Opus do Claude Code via OpenRouter (:free).',
    linkOficial: 'https://openrouter.ai/models'
  },
  {
    nome: 'ANTHROPIC_DEFAULT_HAIKU_MODEL',
    valorExemplo: 'scaledown/toolcall:free',
    descricao: 'Modelo rápido otimizado para tool calls no tier Haiku do Claude Code via OpenRouter (:free).',
    linkOficial: 'https://openrouter.ai/models'
  },
  {
    nome: 'ANTHROPIC_SMALL_FAST_MODEL',
    valorExemplo: 'scaledown/toolcall:free',
    descricao: 'Modelo auxiliar leve para tarefas rápidas em segundo plano do Claude Code via OpenRouter (:free).',
    linkOficial: 'https://openrouter.ai/models'
  },
  {
    nome: 'CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY',
    valorExemplo: '1',
    descricao: 'Habilita a descoberta automática de modelos no gateway da OpenRouter pelo Claude Code CLI.',
    linkOficial: 'https://docs.anthropic.com/claude-code'
  }
];

// Entidade: Tecnologia (data-model.md §Entidade 4)
// Matriz de ferramentas com versão de referência e link oficial
const TECNOLOGIAS = [
  {
    nome: 'GitHub Spec Kit',
    versao: '1.4.7',
    linkOficial: 'https://github.com/github/spec-kit',
    categoria: 'Spec-Driven Development'
  },
  {
    nome: 'Claude Code CLI',
    versao: '2.1.335',
    linkOficial: 'https://claude.com/claude-code',
    categoria: 'CLI de IA'
  },
  {
    nome: 'OpenRouter API',
    versao: 'v1',
    linkOficial: 'https://openrouter.ai/docs',
    categoria: 'API de modelos gratuitos de IA'
  },
  {
    nome: 'Python',
    versao: '3.12.13',
    linkOficial: 'https://www.python.org/',
    categoria: 'Linguagem de Programação'
  },
  {
    nome: 'uv (Gerenciador de Pacotes e Projetos Python ultrarrápido)',
    versao: '0.13.12',
    linkOficial: 'https://github.com/astral-sh/uv',
    categoria: 'Gerenciador de Pacotes'
  },
  {
    nome: 'Git',
    versao: '2.34.1',
    linkOficial: 'https://git-scm.com/',
    categoria: 'Controle de Versão'
  },
  // {
  //   nome: 'Node.js',
  //   versao: '20.x',
  //   linkOficial: 'https://nodejs.org/',
  //   categoria: 'Runtime JavaScript'
  // },
  {
    nome: 'HTML5',
    versao: '5.2',
    linkOficial: 'https://html.spec.whatwg.org/',
    categoria: 'Linguagem de Marcação'
  },
  {
    nome: 'CSS3',
    versao: '3',
    linkOficial: 'https://www.w3.org/Style/CSS/',
    categoria: 'Folha de Estilos'
  },
  {
    nome: 'JavaScript ES6+',
    versao: 'ES2024',
    linkOficial: 'https://tc39.es/',
    categoria: 'Linguagem de Programação'
  },
  {
    nome: 'GitHub Pages',
    versao: 'Hospedagem de sites em produção',
    linkOficial: 'https://docs.github.com/pt/pages',
    categoria: 'Hospedagem e deploy'
  },
  {
    nome: 'GitHub',
    versao: 'Hospedagem de código fonte do portal',
    linkOficial: 'https://github.com/',
    categoria: 'Hospedagem e deploy'
  },
  {
    nome: 'Linux Ubuntu (jammy)',
    versao: '22.04.3 LTS',
    linkOficial: 'https://ubuntu.com/',
    categoria: 'Sistema Operacional'
  },
  {
    nome: 'Visual Studio Code (VS Code)',
    versao: '1.149.0 (user setup)',
    linkOficial: 'https://code.visualstudio.com/',
    categoria: 'IDE e Terminal'
  },
  {
    nome: 'Terminator (Ubuntu)',
    versao: '2.1.1',
    linkOficial: 'https://gnome-terminator.org/',
    categoria: 'IDE e Terminal'
  }
];

// Entidade: Autor (dados reais em EXPERIMENTS/AUTHOR_INFO.md — pasta no .gitignore, não comitar)
// Alimenta a página dedicada autor.html (renderizada por js/app.js)
const AUTOR = {
  nome: 'Idelfrides Jorge',
  foto: 'assets/owner/capa_page_sobre_autor02.png',
  fotoAlt: 'Foto profissional de Idelfrides Jorge',
  cargo: 'Engenheiro de Software Backend',
  empresa: 'BTG Pactual',
  atuacao:
    'Desenvolvimento e evolução de sistemas distribuídos, APIs de alta performance e soluções resilientes em ambientes críticos, com foco em alta disponibilidade, confiabilidade, eficiência e impacto real no negócio.',
  bio: [
    'Engenheiro de Software Backend com foco em construção de sistemas distribuídos, APIs de alta performance e soluções resilientes em ambientes críticos.',
    'Atualmente atuo no BTG Pactual, desenvolvendo e evoluindo sistemas que exigem alta disponibilidade, confiabilidade e eficiência. Minha atuação vai além da implementação: participo ativamente das decisões de arquitetura, design e evolução contínua dos sistemas, sempre com foco em escalabilidade e impacto real no negócio.',
    'Minha proposta de valor está na capacidade de transformar requisitos complexos em soluções técnicas sólidas, bem estruturadas e preparadas para crescer. Trabalho com mentalidade orientada a produto, buscando não apenas entregar código, mas resolver problemas de forma eficiente e sustentável.',
    'Tenho experiência no desenvolvimento de aplicações backend completas — do design à produção — com ênfase em APIs REST, integração de serviços, processamento de dados e práticas modernas de engenharia. Prezo por código limpo, boas práticas de arquitetura e uso inteligente de ferramentas que aumentem a confiabilidade e a velocidade de entrega.',
    'Sou formado em Engenharia da Computação pela Universidade Federal do Ceará (UFC) e sigo em constante evolução técnica, com foco em sistemas distribuídos, cloud e engenharia de software em larga escala.',
    'Estou aberto a conexões e oportunidades que envolvam desafios relevantes, engenharia de alto nível e construção de sistemas com impacto real.'
  ],
  formacao: {
    curso: 'Engenharia da Computação',
    instituicao: 'Universidade Federal do Ceará (UFC)'
  },
  links: [
    { rotulo: 'LinkedIn', url: 'https://www.linkedin.com/in/engidelfridesjorge/?locale=pt-BR', icone: 'linkedin' },
    { rotulo: 'GitHub', url: 'https://github.com/idelfrides', icone: 'github' },
    { rotulo: 'Currículo Lattes', url: 'https://busca-cv-lattes.cnpq.br/curriculo/6216477938332199', icone: 'lattes' }
  ],
  stack: ['Backend ( Python, .NET/C# )', 'APIs REST', 'Sistemas distribuídos', 'Cloud', 'Git', 'Spec-Driven Development', 'Claude Code', 'Gen AI', 'OpenRouter']
};

// Dados para exportação/global (usados por js/app.js)
const SPECKIT_DATA = {
  COMANDOS_SPECKIT,
  VARIAVEIS_AMBIENTE_OPENROUTER,
  TECNOLOGIAS,
  AUTOR
};

// Disponibiliza globalmente para scripts inline e manutenção simples (estático, sem módulos)
if (typeof window !== 'undefined') {
  window.SPECKIT_DATA = SPECKIT_DATA;
}
