// Dados padrão (fallback se IA não responder)
let cursos = [];
let noticias = [];
let documentarios = [];

// Função será chamada no final do arquivo após todas as definições

// CARREGAR CONTEÚDO DA IA
async function carregarConteudoIA() {
    try {
        console.log('🤖 Iniciando geração de conteúdo com IA...');
        
        // Determinar URL base
        const baseURL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            ? 'http://localhost:3000'
            : window.location.origin;
        
        // Carregar cursos
        try {
            const resCursos = await fetch(`${baseURL}/api/gerar-cursos`);
            if (resCursos.ok) {
                const cursosIA = await resCursos.json();
                cursos = cursosIA.map((c, i) => ({ ...c, id: i + 1 }));
                console.log('✅ Cursos carregados:', cursos.length);
            }
        } catch (e) {
            console.log('⚠️ Erro ao carregar cursos:', e.message);
            cursos = carregarCursosLocal();
        }
        
        // Carregar notícias
        try {
            const resNoticias = await fetch(`${baseURL}/api/gerar-noticias`);
            if (resNoticias.ok) {
                const noticiasIA = await resNoticias.json();
                noticias = noticiasIA.map((n, i) => ({ ...n, id: i + 1 }));
                console.log('✅ Notícias carregadas:', noticias.length);
            }
        } catch (e) {
            console.log('⚠️ Erro ao carregar notícias:', e.message);
            noticias = carregarNoticiasLocal();
        }
        
        // Carregar documentários
        try {
            const resDocs = await fetch(`${baseURL}/api/gerar-documentarios`);
            if (resDocs.ok) {
                const docsIA = await resDocs.json();
                documentarios = docsIA.map((d, i) => ({ ...d, id: i + 1 }));
                console.log('✅ Documentários carregados:', documentarios.length);
            }
        } catch (e) {
            console.log('⚠️ Erro ao carregar documentários:', e.message);
            documentarios = carregarDocumentariosLocal();
        }
    } catch (error) {
        console.error('❌ Erro geral ao carregar IA:', error);
        cursos = carregarCursosLocal();
        noticias = carregarNoticiasLocal();
        documentarios = carregarDocumentariosLocal();
    }
}

// DADOS LOCAIS (FALLBACK)
function carregarCursosLocal() {
    return [
        {
            id: 1,
            titulo: "Python Fundamentos (Google)",
            descricao: "Aprenda Python com certificação do Google",
            nivel: "principiante",
            duracao: "3 meses",
            emoji: "🐍",
            instrutor: "Google",
            url: "https://www.coursera.org/learn/python-basics-google",
            fonte: "Coursera"
        },
        {
            id: 2,
            titulo: "Data Analytics (Google)",
            descricao: "Análise de dados com ferramentas do Google",
            nivel: "intermediario",
            duracao: "6 meses",
            emoji: "📊",
            instrutor: "Google",
            url: "https://www.coursera.org/learn/data-analytics-google",
            fonte: "Coursera"
        },
        {
            id: 3,
            titulo: "Desenvolvimento Web Completo",
            descricao: "HTML, CSS, JavaScript e React do zero ao avançado",
            nivel: "principiante",
            duracao: "4 meses",
            emoji: "🌐",
            instrutor: "FreeCodeCamp",
            url: "https://www.freecodecamp.org/learn",
            fonte: "FreeCodeCamp"
        },
        {
            id: 4,
            titulo: "Machine Learning (Stanford)",
            descricao: "Inteligência Artificial e ML com Andrew Ng",
            nivel: "avancado",
            duracao: "11 semanas",
            emoji: "🤖",
            instrutor: "Andrew Ng",
            url: "https://www.coursera.org/learn/machine-learning",
            fonte: "Coursera"
        },
        {
            id: 5,
            titulo: "Cibersegurança Essencial",
            descricao: "Proteção de sistemas e redes",
            nivel: "intermediario",
            duracao: "8 semanas",
            emoji: "🛡️",
            instrutor: "IBM",
            url: "https://www.coursera.org/learn/cybersecurity-basics",
            fonte: "Coursera"
        },
        {
            id: 6,
            titulo: "Git e GitHub Completo",
            descricao: "Controle de versão para desenvolvedores",
            nivel: "principiante",
            duracao: "2 semanas",
            emoji: "📚",
            instrutor: "GitHub",
            url: "https://lab.github.com/",
            fonte: "GitHub Learning Lab"
        },
        {
            id: 7,
            titulo: "Cloud Computing AWS",
            descricao: "Fundamentos de computação em nuvem",
            nivel: "intermediario",
            duracao: "3 meses",
            emoji: "☁️",
            instrutor: "AWS",
            url: "https://aws.amazon.com/training/",
            fonte: "AWS Training"
        },
        {
            id: 8,
            titulo: "Design UI/UX",
            descricao: "Design de interfaces e experiência do usuário",
            nivel: "intermediario",
            duracao: "6 semanas",
            emoji: "🎨",
            instrutor: "Google",
            url: "https://www.coursera.org/learn/ui-ux-design",
            fonte: "Coursera"
        },
        {
            id: 9,
            titulo: "Node.js Backend",
            descricao: "Desenvolvimento backend com JavaScript",
            nivel: "intermediario",
            duracao: "10 semanas",
            emoji: "⚡",
            instrutor: "The Odin Project",
            url: "https://www.theodinproject.com/",
            fonte: "The Odin Project"
        },
        {
            id: 10,
            titulo: "SQL e Banco de Dados",
            descricao: "Gerenciamento de banco de dados relacionais",
            nivel: "principiante",
            duracao: "4 semanas",
            emoji: "🗄️",
            instrutor: "Khan Academy",
            url: "https://www.khanacademy.org/computing/computer-programming/sql",
            fonte: "Khan Academy"
        },
        {
            id: 11,
            titulo: "Docker e Kubernetes",
            descricao: "Containerização e orquestração",
            nivel: "avancado",
            duracao: "8 semanas",
            emoji: "🐳",
            instrutor: "Docker",
            url: "https://www.docker.com/resources/",
            fonte: "Docker Resources"
        },
        {
            id: 12,
            titulo: "Inteligência Artificial Aplicada",
            descricao: "IA generativa, ChatGPT e automação",
            nivel: "intermediario",
            duracao: "5 semanas",
            emoji: "🧠",
            instrutor: "DeepLearning.AI",
            url: "https://www.deeplearning.ai/",
            fonte: "DeepLearning.AI"
        }
    ];
}

function carregarNoticiasLocal() {
    return [
        {
            id: 1,
            titulo: "IA Revoluciona Mercado Brasileiro",
            descricao: "Empresas brasileiras adotam IA em larga escala",
            categoria: "IA",
            data: "2024-12-12",
            conteudo: "O mercado de IA no Brasil cresce exponencialmente com novas startups e investimentos de grandes empresas. A tecnologia está sendo aplicada em diversos setores, desde saúde até agricultura.",
            fonte: "TechNews Brasil"
        },
        {
            id: 2,
            titulo: "Segurança Cibernética em Foco",
            descricao: "Brasil reforça proteção de dados com novas leis",
            categoria: "Segurança",
            data: "2024-12-11",
            conteudo: "Novas regulamentações são implementadas para proteger dados de cidadãos. A LGPD é reforçada com mais fiscalização e punições para empresas que não cumprirem as normas.",
            fonte: "Gov.br Tech"
        },
        {
            id: 3,
            titulo: "ChatGPT-5 em Desenvolvimento",
            descricao: "OpenAI anuncia próxima versão do ChatGPT",
            categoria: "IA",
            data: "2024-12-10",
            conteudo: "A OpenAI confirmou que está trabalhando na próxima geração de seu modelo de linguagem, prometendo ainda mais capacidades e precisão.",
            fonte: "AI Weekly"
        },
        {
            id: 4,
            titulo: "Novo Processador Intel 15ª Geração",
            descricao: "Intel lança chips com arquitetura revolucionária",
            categoria: "Hardware",
            data: "2024-12-09",
            conteudo: "Os novos processadores prometem 40% mais desempenho com 30% menos consumo de energia, revolucionando o mercado de PCs.",
            fonte: "Hardware Zone"
        },
        {
            id: 5,
            titulo: "Python 3.13 Lançado",
            descricao: "Nova versão traz melhorias significativas de performance",
            categoria: "Software",
            data: "2024-12-08",
            conteudo: "A linguagem Python recebe atualização com interpreter mais rápido, novos recursos de type hints e melhorias no gerenciamento de memória.",
            fonte: "Python.org"
        },
        {
            id: 6,
            titulo: "Vazamento de Dados Afeta Milhões",
            descricao: "Grande empresa tech sofre ataque hacker",
            categoria: "Segurança",
            data: "2024-12-07",
            conteudo: "Hackers conseguiram acesso a dados de usuários, incluindo emails e senhas. Especialistas alertam para mudança imediata de credenciais.",
            fonte: "Security Today"
        },
        {
            id: 7,
            titulo: "IA Detecta Câncer com 99% de Precisão",
            descricao: "Pesquisadores desenvolvem sistema de diagnóstico",
            categoria: "IA",
            data: "2024-12-06",
            conteudo: "Inteligência artificial consegue detectar câncer em estágios iniciais com precisão superior a médicos humanos, revolucionando diagnósticos.",
            fonte: "MedTech News"
        },
        {
            id: 8,
            titulo: "5G+ Chegando ao Brasil",
            descricao: "Novas antenas prometem velocidades ultrarrápidas",
            categoria: "Hardware",
            data: "2024-12-05",
            conteudo: "A próxima geração de 5G está sendo instalada em grandes cidades, prometendo velocidades de até 10 Gbps e latência inferior a 1ms.",
            fonte: "Telecom Brasil"
        },
        {
            id: 9,
            titulo: "Linux Supera 4% de Market Share Desktop",
            descricao: "Sistema operacional de código aberto ganha popularidade",
            categoria: "Software",
            data: "2024-12-04",
            conteudo: "Linux continua crescendo no mercado desktop, impulsionado por distribuições como Ubuntu, Fedora e Linux Mint, além do Steam Deck.",
            fonte: "Open Source Daily"
        },
        {
            id: 10,
            titulo: "Quantum Computing Atinge Novo Marco",
            descricao: "IBM anuncia computador quântico de 1000 qubits",
            categoria: "Hardware",
            data: "2024-12-03",
            conteudo: "A computação quântica dá um salto gigante com o novo processador da IBM, capaz de resolver problemas impossíveis para computadores clássicos.",
            fonte: "Quantum Tech"
        },
        {
            id: 11,
            titulo: "GitHub Copilot Agora é Grátis para Estudantes",
            descricao: "Microsoft democratiza acesso à IA de programação",
            categoria: "Software",
            data: "2024-12-02",
            conteudo: "Estudantes agora têm acesso gratuito ao GitHub Copilot, ferramenta de IA que auxilia na escrita de código.",
            fonte: "Dev News"
        },
        {
            id: 12,
            titulo: "Ransomware Ataca Hospitais",
            descricao: "Setor de saúde alvo de cibercriminosos",
            categoria: "Segurança",
            data: "2024-12-01",
            conteudo: "Ataques ransomware contra hospitais aumentam 150% este ano, colocando vidas em risco e demandando reforço na segurança digital.",
            fonte: "Cyber Security News"
        },
        {
            id: 13,
            titulo: "Meta Lança Llama 3 Open Source",
            descricao: "Modelo de IA gratuito compete com GPT-4",
            categoria: "IA",
            data: "2024-11-30",
            conteudo: "Meta disponibiliza gratuitamente seu modelo de linguagem Llama 3, democratizando acesso à IA de última geração.",
            fonte: "AI Open Source"
        },
        {
            id: 14,
            titulo: "Apple Vision Pro Chega ao Brasil",
            descricao: "Headset de realidade mista finalmente disponível",
            categoria: "Hardware",
            data: "2024-11-29",
            conteudo: "O esperado Vision Pro da Apple chega ao mercado brasileiro, prometendo revolucionar a forma como interagimos com tecnologia.",
            fonte: "Apple News BR"
        },
        {
            id: 15,
            titulo: "React 19 Beta Disponível",
            descricao: "Framework JavaScript recebe grande atualização",
            categoria: "Software",
            data: "2024-11-28",
            conteudo: "Nova versão do React traz Server Components, melhorias de performance e novos hooks, facilitando desenvolvimento de aplicações web.",
            fonte: "React Community"
        }
    ];
}

function carregarDocumentariosLocal() {
    return [
        {
            id: 1,
            titulo: "História da Computação",
            descricao: "Do ENIAC aos computadores modernos",
            categoria: "historia",
            duracao: "1h 45min",
            emoji: "💻",
            diretor: "Documentários Brasil",
            youtubeId: "5KoKCjb6ZWE",
            fonte: "YouTube"
        },
        {
            id: 2,
            titulo: "Futuro da IA",
            descricao: "Como IA vai transformar a sociedade",
            categoria: "inovacao",
            duracao: "1h 30min",
            emoji: "🤖",
            diretor: "Tech Docs",
            youtubeId: "GdKjnVE5U1o",
            fonte: "YouTube"
        },
        {
            id: 3,
            titulo: "A História da Internet",
            descricao: "Como a web mudou o mundo",
            categoria: "historia",
            duracao: "2h 10min",
            emoji: "🌐",
            diretor: "Net Docs",
            youtubeId: "21eFwbb48sE",
            fonte: "YouTube"
        },
        {
            id: 4,
            titulo: "O Código que Mudou o Mundo",
            descricao: "A revolução do software livre",
            categoria: "impacto",
            duracao: "1h 50min",
            emoji: "🔓",
            diretor: "Open Source Films",
            youtubeId: "XMm0HsmOTFI",
            fonte: "YouTube"
        },
        {
            id: 5,
            titulo: "Segurança Digital na Era Moderna",
            descricao: "Proteção de dados e privacidade",
            categoria: "impacto",
            duracao: "1h 25min",
            emoji: "🔒",
            diretor: "Cyber Docs",
            youtubeId: "inWWhr5tnEA",
            fonte: "YouTube"
        },
        {
            id: 6,
            titulo: "Steve Jobs: O Visionário",
            descricao: "A vida do fundador da Apple",
            categoria: "historia",
            duracao: "2h 15min",
            emoji: "🍎",
            diretor: "Biography Channel",
            youtubeId: "oeqPrUmVz-o",
            fonte: "YouTube"
        },
        {
            id: 7,
            titulo: "AlphaGo: A IA que Venceu",
            descricao: "IA da Google vence campeão mundial de Go",
            categoria: "inovacao",
            duracao: "1h 40min",
            emoji: "🎮",
            diretor: "DeepMind",
            youtubeId: "WXuK6gekU1Y",
            fonte: "YouTube"
        },
        {
            id: 8,
            titulo: "A Revolução da Blockchain",
            descricao: "Como a tecnologia blockchain funciona",
            categoria: "inovacao",
            duracao: "1h 35min",
            emoji: "⛓️",
            diretor: "Crypto Docs",
            youtubeId: "SSo_EIwHSd4",
            fonte: "YouTube"
        },
        {
            id: 9,
            titulo: "O Dilema das Redes Sociais",
            descricao: "O impacto das redes na sociedade",
            categoria: "impacto",
            duracao: "1h 34min",
            emoji: "📱",
            diretor: "Netflix",
            youtubeId: "uaaC57tcci0",
            fonte: "Netflix/YouTube"
        },
        {
            id: 10,
            titulo: "Linux: O Sistema que Domina",
            descricao: "A história do kernel Linux",
            categoria: "historia",
            duracao: "1h 55min",
            emoji: "🐧",
            diretor: "Linux Foundation",
            youtubeId: "yVpbFMhOAwE",
            fonte: "YouTube"
        },
        {
            id: 11,
            titulo: "Computação Quântica Explicada",
            descricao: "O futuro dos computadores",
            categoria: "inovacao",
            duracao: "1h 20min",
            emoji: "⚛️",
            diretor: "Quantum Tech",
            youtubeId: "JhHMJCUmq28",
            fonte: "YouTube"
        },
        {
            id: 12,
            titulo: "Hackers: Heróis ou Vilões?",
            descricao: "O mundo da segurança cibernética",
            categoria: "impacto",
            duracao: "1h 45min",
            emoji: "👨‍💻",
            diretor: "Hacker Docs",
            youtubeId: "SBh4f8bPuRc",
            fonte: "YouTube"
        }
    ];
}

// STATUS DE ATUALIZAÇÃO
function mostrarStatusAtualizacao(mensagem = '✅ Conteúdo gerado por IA') {
    let statusDiv = document.getElementById('status-atualizacao');
    
    if (!statusDiv) {
        const header = document.querySelector('header');
        statusDiv = document.createElement('div');
        statusDiv.id = 'status-atualizacao';
        statusDiv.style.cssText = `
            background: rgba(0, 212, 255, 0.1);
            color: #00d4ff;
            padding: 8px 15px;
            text-align: center;
            font-size: 0.9em;
            border-bottom: 1px solid rgba(0, 212, 255, 0.2);
        `;
        header.parentElement.insertBefore(statusDiv, header.nextSibling);
    }
    
    statusDiv.textContent = `🤖 ${mensagem}`;
}

// RENDERIZAR CURSOS
function renderizarCursos(listaCursos) {
    const container = document.getElementById('cursos-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (listaCursos.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #888;">Carregando cursos...</p>';
        return;
    }
    
    listaCursos.forEach(curso => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-nivel', curso.nivel || 'principiante');
        card.innerHTML = `
            <div class="card-image">${curso.emoji || '📚'}</div>
            <div class="card-content">
                <h3 class="card-title">${curso.titulo}</h3>
                <p class="card-description">${curso.descricao}</p>
                <div class="card-meta">
                    <span>⏱️ ${curso.duracao || '4 semanas'}</span> | <span>👨‍🏫 ${curso.instrutor || 'Online'}</span>
                </div>
                <button class="card-button" data-curso-id="${curso.id}">Saiba Mais</button>
            </div>
        `;
        
        const btn = card.querySelector('.card-button');
        btn.addEventListener('click', () => abrirDetalheCurso(curso));
        container.appendChild(card);
    });
}

// RENDERIZAR NOTÍCIAS
function renderizarNoticias(listaNoticias) {
    const container = document.getElementById('noticias-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (listaNoticias.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #888;">Carregando notícias...</p>';
        return;
    }
    
    listaNoticias.forEach(noticia => {
        const card = document.createElement('div');
        card.className = 'noticia-card';
        card.setAttribute('data-categoria', noticia.categoria || 'Geral');
        
        const dataFormatada = new Date(noticia.data).toLocaleDateString('pt-BR');
        
        card.innerHTML = `
            <div class="noticia-header">
                <span class="noticia-category">${noticia.categoria || 'News'}</span>
                <h3 class="noticia-title">${noticia.titulo}</h3>
            </div>
            <div class="noticia-content">
                <p class="noticia-description">${noticia.descricao}</p>
                <p class="noticia-date">📅 ${dataFormatada}</p>
                <button class="card-button" data-noticia-id="${noticia.id}">Ler Mais</button>
            </div>
        `;
        
        const btn = card.querySelector('.card-button');
        btn.addEventListener('click', () => abrirDetalheNoticia(noticia));
        container.appendChild(card);
    });
}

// RENDERIZAR DOCUMENTÁRIOS
function renderizarDocumentarios(listaDocumentarios) {
    const container = document.getElementById('documentarios-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (listaDocumentarios.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #888;">Carregando documentários...</p>';
        return;
    }
    
    listaDocumentarios.forEach(doc => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-categoria', doc.categoria || 'geral');
        card.innerHTML = `
            <div class="card-image">${doc.emoji || '📺'}</div>
            <div class="card-content">
                <h3 class="card-title">${doc.titulo}</h3>
                <p class="card-description">${doc.descricao}</p>
                <div class="card-meta">
                    <span>⏱️ ${doc.duracao || '1h'}</span> | <span>🎬 ${doc.diretor || 'Doc'}</span>
                </div>
                <button class="card-button" data-doc-id="${doc.id}">Assistir</button>
            </div>
        `;
        
        const btn = card.querySelector('.card-button');
        btn.addEventListener('click', () => abrirDetalheDocumentario(doc));
        container.appendChild(card);
    });
}

// INICIALIZAR FILTROS
function inicializarFiltros() {
    const filtrosCursos = document.querySelectorAll('#cursos .filter-btn');
    const filtrosNoticias = document.querySelectorAll('#noticias .filter-btn');
    const filtrosDocumentarios = document.querySelectorAll('#documentarios .filter-btn');
    
    filtrosCursos.forEach(btn => {
        btn.addEventListener('click', () => filtrarSecao(btn, 'cursos', cursos, 'nivel'));
    });
    
    filtrosNoticias.forEach(btn => {
        btn.addEventListener('click', () => filtrarSecao(btn, 'noticias', noticias, 'categoria'));
    });
    
    filtrosDocumentarios.forEach(btn => {
        btn.addEventListener('click', () => filtrarSecao(btn, 'documentarios', documentarios, 'categoria'));
    });
}

// FUNÇÃO DE FILTRO
function filtrarSecao(btn, secao, dados, propriedade) {
    const botoes = btn.parentElement.querySelectorAll('.filter-btn');
    botoes.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filtro = btn.getAttribute('data-filter');
    
    let filtrados = dados;
    if (filtro !== 'todos' && filtro !== 'todas') {
        filtrados = dados.filter(item => (item[propriedade] || '').toString() === filtro);
    }
    
    if (secao === 'cursos') {
        renderizarCursos(filtrados);
    } else if (secao === 'noticias') {
        renderizarNoticias(filtrados);
    } else if (secao === 'documentarios') {
        renderizarDocumentarios(filtrados);
    }
}

// MODAIS - CURSOS
function abrirDetalheCurso(curso) {
    mostrarModal(`
        <h2>${curso.titulo}</h2>
        <p><strong>📚 Descrição:</strong> ${curso.descricao}</p>
        <p><strong>⏱️ Duração:</strong> ${curso.duracao || '4 semanas'}</p>
        <p><strong>👨‍🏫 Instrutor:</strong> ${curso.instrutor || 'Online'}</p>
        <p><strong>📌 Plataforma:</strong> ${curso.fonte || 'Online'}</p>
        <p style="margin-top: 20px; color: var(--secondary-color);">
            <strong>Conteúdo do Curso:</strong><br>
            1. Fundamentos e conceitos básicos<br>
            2. Prática hands-on com projetos<br>
            3. Estudos de caso do mundo real<br>
            4. Certificado de conclusão (gratuito)<br>
            5. Suporte da comunidade
        </p>
        <div style="margin-top: 20px; display: flex; gap: 10px;">
            <button class="card-button" style="background-color: #4CAF50; flex: 1;" onclick="window.open('${curso.url || '#'}', '_blank'); return false;">🔗 Acessar Curso</button>
        </div>
    `, 'curso');
}

// MODAIS - NOTÍCIAS
function abrirDetalheNoticia(noticia) {
    mostrarModal(`
        <h2>${noticia.titulo}</h2>
        <span class="noticia-category" style="display: inline-block; padding: 5px 10px; background: rgba(0,212,255,0.2); border-radius: 5px; color: #00d4ff; margin-bottom: 15px;">${noticia.categoria || 'News'}</span>
        <p style="margin-top: 15px; font-size: 0.9em; color: #888;">📅 ${new Date(noticia.data || new Date()).toLocaleDateString('pt-BR')} | Fonte: <strong>${noticia.fonte || 'TechNews'}</strong></p>
        <div style="margin-top: 20px; background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px; line-height: 1.6;">
            <h3 style="margin-top: 0;">📰 Conteúdo</h3>
            <p>${noticia.descricao}</p>
            <p>${noticia.conteudo}</p>
        </div>
    `, 'noticia');
}

// MODAIS - DOCUMENTÁRIOS
function abrirDetalheDocumentario(doc) {
    const youtubeEmbed = `
        <div style="position: relative; width: 100%; padding-bottom: 56.25%; margin-bottom: 20px; background: #000;">
            <iframe 
                style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 8px; border: none;"
                src="https://www.youtube.com/embed/${doc.youtubeId || 'dQw4w9WgXcQ'}?autoplay=0&controls=1&modestbranding=1&rel=0&cc_load_policy=1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                loading="lazy">
            </iframe>
        </div>
    `;
    
    mostrarModal(`
        <h2>${doc.titulo}</h2>
        <p><strong>📺 Descrição:</strong> ${doc.descricao}</p>
        <p><strong>⏱️ Duração:</strong> ${doc.duracao || '1h'} | <strong>🎬 Canal:</strong> ${doc.diretor || 'Doc'}</p>
        ${youtubeEmbed}
        <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px;">
            <h3 style="margin-top: 0;">ℹ️ Informações</h3>
            <p>✓ Conteúdo em português</p>
            <p>✓ Reprodutor completo com controles</p>
            <p>✓ Assistindo 100% dentro do site MGM-TEC GB</p>
        </div>
    `, 'documentario');
}

// FUNÇÃO MODAL GENÉRICA
function mostrarModal(conteudo, tipo = 'padrao') {
    let modal = document.getElementById('detalheModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'detalheModal';
        modal.className = 'modal';
        document.body.appendChild(modal);
    }
    
    const modalStyle = tipo === 'documentario' ? 'max-height: 95vh; overflow-y: auto;' : '';
    
    modal.innerHTML = `
        <div class="modal-content" style="${modalStyle}">
            <div class="modal-header">
                <button class="close-btn" onclick="fecharModal()">&times;</button>
            </div>
            <div style="padding: 20px;">${conteudo}</div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// FECHAR MODAL
function fecharModal() {
    const modal = document.getElementById('detalheModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// FECHAR MODAL AO CLICAR FORA
window.onclick = function(event) {
    const modal = document.getElementById('detalheModal');
    if (modal && event.target === modal) {
        modal.style.display = 'none';
    }
};

// NAVEGAÇÃO SUAVE
function inicializarNavegacao() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            const elemento = document.querySelector(target);
            
            if (elemento) {
                elemento.scrollIntoView({ behavior: 'smooth' });
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
}

// BUSCA GLOBAL
function buscarConteudo(termo) {
    const resultado = [];
    
    cursos.forEach(c => {
        if ((c.titulo || '').toLowerCase().includes(termo.toLowerCase()) || 
            (c.descricao || '').toLowerCase().includes(termo.toLowerCase())) {
            resultado.push({ tipo: 'Curso', ...c });
        }
    });
    
    noticias.forEach(n => {
        if ((n.titulo || '').toLowerCase().includes(termo.toLowerCase()) || 
            (n.descricao || '').toLowerCase().includes(termo.toLowerCase())) {
            resultado.push({ tipo: 'Notícia', ...n });
        }
    });
    
    documentarios.forEach(d => {
        if ((d.titulo || '').toLowerCase().includes(termo.toLowerCase()) || 
            (d.descricao || '').toLowerCase().includes(termo.toLowerCase())) {
            resultado.push({ tipo: 'Documentário', ...d });
        }
    });
    
    return resultado;
}

// INICIALIZAR SISTEMA DE BUSCA
function inicializarBusca() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    
    if (!searchInput || !searchResults) return;
    
    searchInput.addEventListener('input', (e) => {
        const termo = e.target.value.trim();
        
        if (termo.length < 2) {
            searchResults.style.display = 'none';
            return;
        }
        
        const resultados = buscarConteudo(termo);
        
        if (resultados.length === 0) {
            searchResults.innerHTML = '<div class="search-item">Nenhum resultado encontrado</div>';
        } else {
            searchResults.innerHTML = resultados.slice(0, 5).map(r => `
                <div class="search-item" onclick="scrollToItem('${r.tipo.toLowerCase()}', ${r.id})">
                    <strong>${r.tipo}:</strong> ${r.titulo}
                </div>
            `).join('');
        }
        
        searchResults.style.display = 'block';
    });
    
    // Fechar ao clicar fora
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
}

function scrollToItem(tipo, id) {
    const searchResults = document.getElementById('search-results');
    if (searchResults) searchResults.style.display = 'none';
    
    let secao = '';
    if (tipo === 'curso') secao = 'cursos';
    else if (tipo === 'notícia') secao = 'noticias';
    else if (tipo === 'documentário') secao = 'documentarios';
    
    const elemento = document.getElementById(secao);
    if (elemento) {
        elemento.scrollIntoView({ behavior: 'smooth' });
        
        // Destacar item encontrado
        setTimeout(() => {
            const card = document.querySelector(`[data-${tipo}-id="${id}"], [data-noticia-id="${id}"], [data-doc-id="${id}"], [data-curso-id="${id}"]`);
            if (card) {
                card.closest('.card, .noticia-card').style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.8)';
                setTimeout(() => {
                    card.closest('.card, .noticia-card').style.boxShadow = '';
                }, 2000);
            }
        }, 500);
    }
}

// MODO ESCURO/CLARO
function inicializarTema() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    
    // Verificar preferência salva
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
        themeToggle.title = theme === 'dark' ? 'Modo claro' : 'Modo escuro';
    }
}

// SCROLL TO TOP
function inicializarScrollToTop() {
    const scrollBtn = document.getElementById('scroll-to-top');
    if (!scrollBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// LOADING OVERLAY
function hideLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 300);
        }, 1000);
    }
}

// ANIMAÇÕES DE ENTRADA
function inicializarAnimacoes() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.card, .noticia-card, .section').forEach(el => {
        observer.observe(el);
    });
}

// ATUALIZAR INICIALIZAÇÃO PRINCIPAL
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 MGM-TEC GB carregado com sucesso!');
    
    mostrarStatusAtualizacao('Carregando conteúdo com IA...');
    
    // Carregar conteúdo da IA
    await carregarConteudoIA();
    
    renderizarCursos(cursos);
    renderizarNoticias(noticias);
    renderizarDocumentarios(documentarios);
    
    inicializarFiltros();
    inicializarNavegacao();
    inicializarBusca();
    inicializarTema();
    inicializarScrollToTop();
    inicializarAnimacoes();
    
    hideLoading();
    
    mostrarStatusAtualizacao('✅ Conteúdo gerado por IA com sucesso!');
    
    // Remover mensagem de status após 3 segundos
    setTimeout(() => {
        const statusDiv = document.getElementById('status-atualizacao');
        if (statusDiv) {
            statusDiv.style.opacity = '0';
            setTimeout(() => statusDiv.remove(), 300);
        }
    }, 3000);
});
