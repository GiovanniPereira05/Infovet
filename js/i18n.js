(function () {
    const translations = {
        pt: {
            datasets: 'Datasets', models: 'Modelos', search: 'Pesquisar', login: 'Entrar', register: 'Cadastrar',
            home: 'Início', plans: 'Planos', api: 'API', docs: 'Documentação', myDatasets: 'Meus Datasets',
            popularDatasets: 'Datasets Populares', categoryDatasets: 'Datasets por categoria', speciesDatasets: 'Datasets por espécie',
            featured: 'Em destaque', inBrazil: 'No Brasil', featuredSubtitle: 'Datasets em destaque no momento', brazilSubtitle: 'Os principais datasets no Brasil', seeMore: 'Ver Mais...', datasetsSubtitle: 'Explore os principais datasets da área veterinária',
            hero: 'O info.vet é a sua plataforma central para acesso a conjuntos de dados abrangentes e prontos para uso.',
            darkMode: 'Alternar modo escuro', username: 'Usuário', email: 'Email', password: 'Senha',
            loginPlaceholder: 'Entre com seu usuário ou email', passwordPlaceholder: 'Entre com sua senha',
            forgotPassword: 'Esqueceu sua senha?', usernamePlaceholder: 'Escreva seu usuário',
            emailPlaceholder: 'Escreva seu email', registerPasswordPlaceholder: 'Escreva sua senha',
            public: 'Público', download: 'Download', addFile: 'Adicionar Arquivo', fileName: 'Nome do arquivo',
            file: 'Arquivo', edit: 'Editar', files: 'Arquivos', addFileLink: '+ Adicionar Arquivo',
            name: 'nome', type: 'tipo', size: 'tamanho', modified: 'data de modificação', delete: 'excluir',
            cryptococosis: 'Criptococose no Brasil em 2025',
            cryptococosisDescription: 'Este conjunto de dados consolida as informações de casos de criptococose notificados em todo o território brasileiro durante o ano de 2025. O dataset foi compilado a partir do Sistema de Informação de Agravos de Notificação (SINAN), enriquecido com dados do Sistema de Informações sobre Mortalidade (SIM) e da Rede Nacional de Laboratórios de Saúde Pública (LACEN). O objetivo é fornecer um panorama detalhado sobre a epidemiologia da doença, incluindo perfil demográfico e clínico dos pacientes, distribuição geográfica dos casos, métodos diagnósticos, espécies de Cryptococcus envolvidas, e desfechos clínicos. Os dados são anonimizados para garantir a privacidade dos pacientes.',
            parvovirus: 'Canine Parvovírus em São Paulo - 2023',
            otitis: 'Otite em gatos no Brasil em 2019',
            depression: 'Casos de depressão em gatos - 2023',
            distemper: 'Cinomose em cavalos - Brasil',
            distemperDesc: 'Cinomose em cavalos - BrA',
            myDatasetsLower: 'Meus datasets',
            createDataset: '+ Criar',
            create: 'Criar',
            createdBy: 'Criado por Matheus, Marcos, Giovanni'
        },
        en: {
            datasets: 'Datasets', models: 'Models', search: 'Search', login: 'Log in', register: 'Sign up',
            home: 'Home', plans: 'Plans', api: 'API', docs: 'Documentation', myDatasets: 'My Datasets',
            popularDatasets: 'Popular Datasets', categoryDatasets: 'Datasets by category', speciesDatasets: 'Datasets by species',
            featured: 'Featured', inBrazil: 'In Brazil', featuredSubtitle: 'Featured datasets right now', brazilSubtitle: 'Top datasets in Brazil', seeMore: 'See More...', datasetsSubtitle: 'Explore the main datasets in veterinary care',
            hero: 'info.vet is your central platform for accessing comprehensive, ready-to-use datasets.',
            darkMode: 'Toggle dark mode', username: 'Username', email: 'Email', password: 'Password',
            loginPlaceholder: 'Enter your username or email', passwordPlaceholder: 'Enter your password',
            forgotPassword: 'Forgot your password?', usernamePlaceholder: 'Enter your username',
            emailPlaceholder: 'Enter your email', registerPasswordPlaceholder: 'Enter your password',
            public: 'Public', download: 'Download', addFile: 'Add File', fileName: 'File name',
            file: 'File', edit: 'Edit', files: 'Files', addFileLink: '+ Add File',
            name: 'name', type: 'type', size: 'size', modified: 'modified date', delete: 'delete',
            cryptococosis: 'Cryptococcosis in Brazil in 2025',
            cryptococosisDescription: 'This dataset consolidates information on cryptococcosis cases reported throughout Brazil during 2025. The dataset was compiled from the Notifiable Diseases Information System (SINAN), enriched with data from the Mortality Information System (SIM) and the National Network of Public Health Laboratories (LACEN). Its objective is to provide a detailed overview of the epidemiology of the disease, including patients demographic and clinical profiles, the geographic distribution of cases, diagnostic methods, Cryptococcus species involved, and clinical outcomes. The data are anonymized to protect patient privacy.',
            parvovirus: 'Canine Parvovirus in São Paulo - 2023',
            otitis: 'Otitis in cats in Brazil in 2019',
            depression: 'Depression cases in cats - 2023',
            distemper: 'Equine distemper in Brazil',
            distemperDesc: 'Equine distemper in Brazil',
            myDatasetsLower: 'My datasets',
            createDataset: '+ Create',
            create: 'Create',
            createdBy: 'Created by Matheus, Marcos, Giovanni'
        },
        es: {
            datasets: 'Conjuntos de datos', models: 'Modelos', search: 'Buscar', login: 'Iniciar sesión', register: 'Registrarse',
            home: 'Inicio', plans: 'Planes', api: 'API', docs: 'Documentación', myDatasets: 'Mis conjuntos',
            popularDatasets: 'Conjuntos populares', categoryDatasets: 'Conjuntos por categoría', speciesDatasets: 'Conjuntos por especie',
            featured: 'Destacados', inBrazil: 'En Brasil', featuredSubtitle: 'Conjuntos destacados en este momento', brazilSubtitle: 'Los principales conjuntos de datos en Brasil', seeMore: 'Ver más...', datasetsSubtitle: 'Explora los principales conjuntos de datos del área veterinaria',
            hero: 'info.vet es tu plataforma central para acceder a conjuntos de datos completos y listos para usar.',
            darkMode: 'Cambiar modo oscuro', username: 'Usuario', email: 'Correo electrónico', password: 'Contraseña',
            loginPlaceholder: 'Ingresa tu usuario o correo', passwordPlaceholder: 'Ingresa tu contraseña',
            forgotPassword: '¿Olvidaste tu contraseña?', usernamePlaceholder: 'Escribe tu usuario',
            emailPlaceholder: 'Escribe tu correo', registerPasswordPlaceholder: 'Escribe tu contraseña',
            public: 'Público', download: 'Descargar', addFile: 'Añadir archivo', fileName: 'Nombre del archivo',
            file: 'Archivo', edit: 'Editar', files: 'Archivos', addFileLink: '+ Añadir archivo',
            name: 'nombre', type: 'tipo', size: 'tamaño', modified: 'fecha de modificación', delete: 'eliminar',
            cryptococosis: 'Criptococosis en Brasil en 2025',
            cryptococosisDescription: 'Este conjunto de datos consolida la información de casos de criptococosis notificados en todo el territorio brasileño durante 2025. El conjunto fue compilado a partir del Sistema de Información de Agravos de Notificación (SINAN), enriquecido con datos del Sistema de Información sobre Mortalidad (SIM) y de la Red Nacional de Laboratorios de Salud Pública (LACEN). El objetivo es ofrecer una visión detallada de la epidemiología de la enfermedad, incluyendo el perfil demográfico y clínico de los pacientes, la distribución geográfica de los casos, los métodos diagnósticos, las especies de Cryptococcus involucradas y los resultados clínicos. Los datos están anonimizados para garantizar la privacidad de los pacientes.',
            parvovirus: 'Parvovirus canino en São Paulo - 2023',
            otitis: 'Otitis en gatos en Brasil en 2019',
            depression: 'Casos de depresión en gatos - 2023',
            distemper: 'Moquillo en caballos - Brasil',
            distemperDesc: 'Moquillo en caballos - Brasil',
            myDatasetsLower: 'Mis conjuntos de datos',
            createDataset: '+ Crear',
            create: 'Crear',
            createdBy: 'Creado por Matheus, Marcos, Giovanni'
        },
        zh: {
            datasets: '数据集', models: '模型', search: '搜索', login: '登录', register: '注册',
            home: '首页', plans: '方案', api: 'API', docs: '文档', myDatasets: '我的数据集',
            popularDatasets: '热门数据集', categoryDatasets: '按类别查看数据集', speciesDatasets: '按物种查看数据集',
            featured: '精选推荐', inBrazil: '巴西数据集', featuredSubtitle: '当前重点推荐的数据集', brazilSubtitle: '巴西的主要数据集', seeMore: '查看更多...', datasetsSubtitle: '探索兽医领域的主要数据集',
            hero: 'info.vet 是您访问全面且可直接使用的数据集的中央平台。',
            darkMode: '切换深色模式', username: '用户名', email: '电子邮箱', password: '密码',
            loginPlaceholder: '输入用户名或电子邮箱', passwordPlaceholder: '输入密码',
            forgotPassword: '忘记密码？', usernamePlaceholder: '输入用户名',
            emailPlaceholder: '输入电子邮箱', registerPasswordPlaceholder: '输入密码',
            public: '公开', download: '下载', addFile: '添加文件', fileName: '文件名',
            file: '文件', edit: '编辑', files: '文件', addFileLink: '+ 添加文件',
            name: '名称', type: '类型', size: '大小', modified: '修改日期', delete: '删除',
            cryptococosis: '2025年巴西隐球菌病',
            cryptococosisDescription: '该数据集整合了2025年巴西境内报告的隐球菌病病例信息。数据集根据疾病通报信息系统（SINAN）进行整理，并结合死亡信息系统（SIM）和国家公共卫生实验室网络（LACEN）的数据进行补充。其目标是详细呈现该疾病的流行病学概况，包括患者的人口统计学和临床特征、病例地理分布、诊断方法、涉及的隐球菌种类及临床结局。所有数据均已匿名处理，以保护患者隐私。',
            parvovirus: '2023年圣保罗犬细小病毒',
            otitis: '2019年巴西猫中耳炎',
            depression: '2023年猫抑郁症病例',
            distemper: '巴西马犬瘟热',
            distemperDesc: '巴西马犬瘟热',
            myDatasetsLower: '我的数据集',
            createDataset: '+ 创建',
            create: '创建',
            createdBy: '由 Matheus、Marcos、Giovanni 创建'
        }
    };

    const exactText = {
        'Datasets': 'datasets', 'Modelos': 'models', 'Pesquisar': 'search', 'Entrar': 'login', 'Cadastrar': 'register',
        'Meus Datasets': 'myDatasets', 'Meus datasets': 'myDatasetsLower', '+ Criar': 'createDataset', 'Criar': 'create',
        'Início': 'home', 'Planos': 'plans', 'API': 'api', 'Documentação': 'docs',
        'Datasets Populares': 'popularDatasets', 'Datasets por categoria': 'categoryDatasets', 'Datasets por espécie': 'speciesDatasets',
        'Em destaque': 'featured', 'No Brasil': 'inBrazil', 'Datasets em destaque no momento': 'featuredSubtitle', 'Os principais datasets no Brasil': 'brazilSubtitle', 'Ver Mais...': 'seeMore',
        'Explore os principais datasets da área veterinária': 'datasetsSubtitle',
        'Login': 'login',
        'O info.vet é a sua plataforma central para acesso a conjuntos de dados abrangentes e prontos para uso.': 'hero',
        'Usuário': 'username', 'Email': 'email', 'Senha': 'password', 'Esqueceu sua senha?': 'forgotPassword',
        'Público': 'public', 'Download': 'download', 'Adicionar Arquivo': 'addFile', 'Nome do arquivo': 'fileName',
        'Arquivo': 'file', 'Editar': 'edit', 'Arquivos': 'files', '+ Adicionar Arquivo': 'addFileLink',
        'nome': 'name', 'tipo': 'type', 'tamanho': 'size', 'data de modificação': 'modified', 'editar': 'edit', 'excluir': 'delete',
        'Created by Matheus, Marcos, Giovanni': 'createdBy',
        'Criptococose no Brasil em 2025': 'cryptococosis',
        'Este conjunto de dados consolida as informações de casos de criptococose notificados em todo o território brasileiro durante o ano de 2025. O dataset foi compilado a partir do Sistema de Informação de Agravos de Notificação (SINAN), enriquecido com dados do Sistema de Informações sobre Mortalidade (SIM) e da Rede Nacional de Laboratórios de Saúde Pública (LACEN). O objetivo é fornecer um panorama detalhado sobre a epidemiologia da doença, incluindo perfil demográfico e clínico dos pacientes, distribuição geográfica dos casos, métodos diagnósticos, espécies de Cryptococcus envolvidas, e desfechos clínicos. Os dados são anonimizados para garantir a privacidade dos pacientes.': 'cryptococosisDescription',
        'Canine Parvovírus em São Paulo - 2023': 'parvovirus',
        'Otite em gatos no Brasil em 2019': 'otitis',
        'Casos de depressão em gatos - 2023': 'depression',
        'Cinomose em cavalos - Brasil': 'distemper',
        'Cinomose em cavalos - BrA': 'distemperDesc'
    };

    const placeholderKeys = {
        'Pesquisar': 'search', 'Entre com seu usuário ou email': 'loginPlaceholder', 'Entre com sua senha': 'passwordPlaceholder',
        'Escreva seu usuário': 'usernamePlaceholder', 'Escreva seu email': 'emailPlaceholder', 'Escreva sua senha': 'registerPasswordPlaceholder'
    };

    const originalText = new WeakMap();
    const originalPlaceholder = new WeakMap();

    function getLanguage() {
        try {
            return localStorage.getItem('language') || 'pt';
        } catch (error) {
            return 'pt';
        }
    }

    function normalizeSidebar() {
        const path = window.location.pathname.replace(/\\/g, '/');
        const inUserArea = path.includes('/pages/user/');
        const inPagesArea = path.includes('/pages/');
        const base = inUserArea ? '../../' : inPagesArea ? '../' : '';

        let sidebar = document.getElementById('sidebar');
        if (!sidebar) {
            sidebar = document.createElement('div');
            sidebar.id = 'sidebar';
            const header = document.querySelector('header');
            if (header) header.insertAdjacentElement('afterend', sidebar);
            else document.body.insertBefore(sidebar, document.body.firstChild);
        }

        sidebar.setAttribute('role', 'navigation');
        sidebar.setAttribute('aria-label', 'Menu lateral');
        sidebar.setAttribute('aria-hidden', 'true');
        sidebar.innerHTML =
            '<button id="button_close_sidebar" type="button" aria-label="Fechar menu"><span aria-hidden="true">X</span></button>' +
            '<ul>' +
                '<li><a href="' + base + 'index.html">Início</a></li>' +
                '<li><a href="' + base + 'pages/datasets.html">Datasets</a></li>' +
                '<li><a href="' + base + 'pages/registros.html">Modelos</a></li>' +
                '<li><a href="' + base + 'pages/planos.html">Planos</a></li>' +
                '<li><a href="' + base + 'pages/login.html">Entrar</a></li>' +
                '<li><a href="' + base + 'pages/cadastro.html">Cadastrar</a></li>' +
            '</ul>';

        const hamburger = document.getElementById('hamburguer');
        const closeButton = document.getElementById('button_close_sidebar');
        if (hamburger) {
            hamburger.setAttribute('role', 'button');
            hamburger.setAttribute('tabindex', '0');
            hamburger.setAttribute('aria-label', 'Abrir menu');
            hamburger.setAttribute('aria-controls', 'sidebar');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.onclick = function () {
                sidebar.classList.add('show_sidebar');
                sidebar.setAttribute('aria-hidden', 'false');
                hamburger.setAttribute('aria-expanded', 'true');
            };
            hamburger.onkeydown = function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    hamburger.onclick();
                }
            };
        }
        if (closeButton) closeButton.onclick = function () {
            sidebar.classList.remove('show_sidebar');
            sidebar.setAttribute('aria-hidden', 'true');
            if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
        };

        document.onkeydown = function (event) {
            if (event.key === 'Escape' && sidebar.classList.contains('show_sidebar')) {
                sidebar.classList.remove('show_sidebar');
                sidebar.setAttribute('aria-hidden', 'true');
                if (hamburger) {
                    hamburger.setAttribute('aria-expanded', 'false');
                    hamburger.focus();
                }
            }
        };
    }

    function normalizeHeader() {
        const header = document.querySelector('body > .container > header') || document.querySelector('body > header') || document.querySelector('header');
        if (!header) return;

        const path = window.location.pathname.replace(/\\/g, '/');
        const inUserArea = path.includes('/pages/user/');
        const inPagesArea = path.includes('/pages/');
        const base = inUserArea ? '../../' : inPagesArea ? '../' : '';

        header.innerHTML = '<nav aria-label="Navegação principal"><ul>' +
            '<div class="link-hover">' +
                '<div id="hamburguer" class="hamburguer"><span>☰</span></div>' +
                '<li><a href="' + base + 'index.html" aria-label="Página inicial"><img src="' + base + 'img/infovet_img.png" alt="InfoVet" class="logo-infomed"></a></li>' +
                '<li class="nav-datasets"><a href="' + base + 'pages/datasets.html">Datasets</a></li>' +
                '<li class="nav-models"><a href="' + base + 'pages/registros.html">Modelos</a></li>' +
            '</div>' +
            '<div>' +
                '<form id="form_search" role="search"><label for="input_search" class="sr-only">Pesquisar</label><input type="text" placeholder="Pesquisar" id="input_search"></form>' +
                '<li class="nav-my-datasets"><a href="' + base + 'pages/user/dataset.html" class="btn-header" id="btn-meus-datasets">Meus Datasets</a></li>' +
                '<li class="nav-login"><a href="' + base + 'pages/login.html" class="btn-header" id="btn-entrar">Entrar</a></li>' +
                '<li class="nav-register" id="cadastro"><a href="' + base + 'pages/cadastro.html" class="btn-header" id="btn-cadastrar">Cadastrar</a></li>' +
                '<li><button id="theme-toggle" aria-label="Alternar modo escuro">🌙</button></li>' +
            '</div>' +
        '</ul></nav>';

        const sidebar = document.getElementById('sidebar');
        const hamburger = document.getElementById('hamburguer');
        if (hamburger && sidebar) {
            hamburger.setAttribute('role', 'button');
            hamburger.setAttribute('tabindex', '0');
            hamburger.setAttribute('aria-label', 'Abrir menu');
            hamburger.setAttribute('aria-controls', 'sidebar');
            hamburger.setAttribute('aria-expanded', 'false');

            hamburger.addEventListener('click', function () {
                sidebar.classList.add('show_sidebar');
                sidebar.setAttribute('aria-hidden', 'false');
                hamburger.setAttribute('aria-expanded', 'true');
            });
            hamburger.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    hamburger.click();
                }
            });

            document.onkeydown = function (event) {
                if (event.key === 'Escape' && sidebar.classList.contains('show_sidebar')) {
                    sidebar.classList.remove('show_sidebar');
                    sidebar.setAttribute('aria-hidden', 'true');
                    hamburger.setAttribute('aria-expanded', 'false');
                    hamburger.focus();
                }
            };

            const closeButton = document.getElementById('button_close_sidebar');
            if (closeButton) {
                closeButton.addEventListener('click', function () {
                    sidebar.classList.remove('show_sidebar');
                    sidebar.setAttribute('aria-hidden', 'true');
                    hamburger.setAttribute('aria-expanded', 'false');
                    hamburger.focus();
                });
            }
        }
    }

    function addSelector() {
        const navList = document.querySelector('nav ul');
        if (!navList || document.querySelector('#language-select')) return;

        const item = document.createElement('li');
        item.className = 'language-switcher';
        const select = document.createElement('select');
        select.id = 'language-select';
        select.setAttribute('aria-label', 'Idioma');

        ['pt', 'en', 'es', 'zh'].forEach(function (code) {
            const option = document.createElement('option');
            option.value = code;
            option.textContent = { pt: 'Português', en: 'English', es: 'Español', zh: '中文' }[code];
            select.appendChild(option);
        });

        select.value = getLanguage();
        select.addEventListener('change', function () {
            try { localStorage.setItem('language', select.value); } catch (error) {}
            applyLanguage(select.value);
        });
        item.appendChild(select);

        const rightSide = navList.querySelector(':scope > div:last-child');
        if (rightSide) rightSide.appendChild(item);
        else navList.appendChild(item);
    }

    function applyLanguage(language) {
        const dictionary = translations[language] || translations.pt;
        document.documentElement.lang = language === 'pt' ? 'pt-BR' : language === 'zh' ? 'zh-CN' : language;

        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            const key = element.getAttribute('data-i18n');
            if (dictionary[key]) element.textContent = dictionary[key];
        });

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) textNodes.push(node);
        textNodes.forEach(function (textNode) {
            if (!originalText.has(textNode)) originalText.set(textNode, textNode.textContent);

            const original = originalText.get(textNode);
            const text = original.trim();
            const key = exactText[text];
            textNode.textContent = key && dictionary[key]
                ? original.replace(text, dictionary[key])
                : original;
        });

        document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (element) {
            if (!originalPlaceholder.has(element)) originalPlaceholder.set(element, element.placeholder);
            const original = originalPlaceholder.get(element);
            const key = placeholderKeys[original];
            element.placeholder = key && dictionary[key] ? dictionary[key] : original;
        });

        document.querySelectorAll('input[type="submit"]').forEach(function (input) {
            if (!originalPlaceholder.has(input)) originalPlaceholder.set(input, input.value);
            const original = originalPlaceholder.get(input);
            const key = exactText[original];
            input.value = key && dictionary[key] ? dictionary[key] : original;
        });

        document.querySelectorAll('#theme-toggle').forEach(function (button) {
            button.setAttribute('aria-label', dictionary.darkMode);
        });

        const selector = document.querySelector('#language-select');
        if (selector) selector.value = language;
    }

    function initialize() {
        if (!document.querySelector('.skip-link')) {
            const skipLink = document.createElement('a');
            skipLink.className = 'skip-link';
            skipLink.href = '#conteudo-principal';
            skipLink.textContent = 'Pular para o conteúdo';
            document.body.insertBefore(skipLink, document.body.firstChild);
        }

        const main = document.querySelector('main');
        if (main) {
            if (!main.id) main.id = 'conteudo-principal';
            if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
        }

        normalizeSidebar();
        normalizeHeader();
        addSelector();
        applyLanguage(getLanguage());

        const observer = new MutationObserver(function () {
            observer.disconnect();
            applyLanguage(getLanguage());
            observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        });
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();
