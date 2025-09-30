document.addEventListener('DOMContentLoaded', function() {
    
    // --- SISTEMA DE LOGIN E EDIÇÃO (SIMULADO COM LOCALSTORAGE) ---
    
    function checkAdminLogin() {
        if (localStorage.getItem('isAdminLoggedIn') === 'true') {
            document.body.classList.add('admin-view');
            addLogoutButton();
            loadEditableContent();
            initEditButtons();
        }
    }

    function addLogoutButton() {
        const navUl = document.querySelector('.main-nav ul');
        if (navUl && !document.getElementById('logout-li')) {
            const logoutLi = document.createElement('li');
            logoutLi.id = 'logout-li';
            const logoutButton = document.createElement('a');
            logoutButton.href = '#';
            logoutButton.textContent = 'Logout';
            logoutButton.style.color = 'var(--primary-red)';
            logoutButton.style.fontWeight = '600';
            logoutButton.onclick = (e) => {
                e.preventDefault();
                localStorage.removeItem('isAdminLoggedIn');
                window.location.href = 'index.html';
            };
            logoutLi.appendChild(logoutButton);
            navUl.appendChild(logoutLi);
        }
    }

    function loadEditableContent() {
        const editableElements = document.querySelectorAll('[data-editable-id]');
        editableElements.forEach(el => {
            const id = el.dataset.editableId;
            const savedContent = localStorage.getItem(id);
            if (savedContent) {
                if (el.tagName === 'IMG') {
                    el.src = savedContent;
                } else {
                    el.innerHTML = savedContent;
                }
            }
        });
    }

    function initEditButtons() {
        const containers = document.querySelectorAll('.editable-container');
        containers.forEach(container => {
            if(container.querySelector('.edit-btn')) return; // Evita adicionar botão duplicado
            
            const editBtn = document.createElement('button');
            editBtn.className = 'edit-btn';
            editBtn.innerHTML = '<i class="fas fa-pencil-alt"></i>';
            editBtn.setAttribute('aria-label', 'Editar conteúdo');
            container.appendChild(editBtn);

            editBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const elementsToEdit = container.querySelectorAll('[data-editable-id]');
                elementsToEdit.forEach(el => {
                    const id = el.dataset.editableId;
                    let newValue;

                    if (el.tagName === 'IMG') {
                        newValue = prompt(`Novo URL da Imagem para "${id}":`, el.src);
                        if (newValue) {
                            el.src = newValue;
                            localStorage.setItem(id, newValue);
                        }
                    } else {
                        const currentText = el.innerHTML.replace(/<br\s*[\/]?>/gi, "\n");
                        newValue = prompt(`Novo texto para "${id}":`, currentText);
                        if (newValue !== null) { // Permite salvar texto em branco
                            const newText = newValue.replace(/\n/g, "<br>");
                            el.innerHTML = newText;
                            localStorage.setItem(id, newText);
                        }
                    }
                });
            });
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            if (email === 'admin@radson.com.br') {
                localStorage.setItem('isAdminLoggedIn', 'true');
                window.location.href = 'index.html';
            } else {
                alert('Email ou senha inválidos. (Tente: admin@radson.com.br)');
            }
        });
    }

    checkAdminLogin(); // RODA A VERIFICAÇÃO PRINCIPAL

    // --- LÓGICA DO MENU MOBILE ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }

    // --- LÓGICA DO CARROSSEL HERO ---
    const carousel = document.getElementById('heroCarousel');
    if (carousel) {
        const slides = document.querySelectorAll('.carousel-slide');
        const indicators = document.querySelectorAll('.indicator');
        const prevButton = document.querySelector('.carousel-control.prev');
        const nextButton = document.querySelector('.carousel-control.next');
        let currentSlide = 0;
        const slideCount = slides.length;
        let slideInterval;

        function goToSlide(n) {
            if(slides.length === 0) return;
            slides[currentSlide].classList.remove('active');
            if(indicators.length > 0) indicators[currentSlide].classList.remove('active');
            currentSlide = (n + slideCount) % slideCount;
            slides[currentSlide].classList.add('active');
            if(indicators.length > 0) indicators[currentSlide].classList.add('active');
        }

        function nextSlide() { goToSlide(currentSlide + 1); }
        function prevSlide() { goToSlide(currentSlide - 1); }

        function startCarousel() {
            stopCarousel();
            slideInterval = setInterval(nextSlide, 5000);
        }
        function stopCarousel() { clearInterval(slideInterval); }

        if (nextButton && prevButton) {
            nextButton.addEventListener('click', () => { stopCarousel(); nextSlide(); startCarousel(); });
            prevButton.addEventListener('click', () => { stopCarousel(); prevSlide(); startCarousel(); });
        }
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => { stopCarousel(); goToSlide(index); startCarousel(); });
        });
        if(slideCount > 1) startCarousel();
    }

    // --- LÓGICA DO BANNER DE COOKIES ---
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptCookiesBtn = document.getElementById('acceptCookies');
    if (cookieBanner && acceptCookiesBtn) {
        if (!localStorage.getItem('cookiesAccepted')) {
            setTimeout(() => { cookieBanner.classList.add('show'); }, 1500);
        }
        acceptCookiesBtn.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            cookieBanner.classList.remove('show');
        });
    }

    // --- LÓGICA DO FORMULÁRIO DE AGENDAMENTO (SIMULAÇÃO) ---
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        const examSelect = document.getElementById('exam');
        const timeSelect = document.getElementById('time');
        const tomographyWarning = document.getElementById('tomographyWarning');

        examSelect.addEventListener('change', () => {
            if (examSelect.value === 'tomografia') {
                if(tomographyWarning) tomographyWarning.style.display = 'block';
                for (let option of timeSelect.options) {
                    const hour = parseInt(option.value.split(':')[0]);
                    option.disabled = hour < 13;
                }
            } else {
                if(tomographyWarning) tomographyWarning.style.display = 'none';
                 for (let option of timeSelect.options) { option.disabled = false; }
            }
        });

        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Solicitação de agendamento enviada! Em um site real, seus dados seriam enviados para o sistema. Obrigado!');
            appointmentForm.reset();
        });
    }

    // --- LÓGICA DINÂMICA DA PÁGINA DE DETALHE DO EXAME ---
    const examDetailContent = document.getElementById('exam-content');
    if (examDetailContent) {
        const examData = {
            ressonancia: {
                title: "Ressonância Magnética",
                content: `<h2>O que é o exame?</h2><p>A ressonância magnética (RM) é um exame de diagnóstico por imagem não invasivo e que não utiliza radiação. Ele usa um poderoso campo magnético, ondas de rádio e um computador para criar imagens detalhadas de alta resolução dos órgãos, tecidos moles, ossos e praticamente todas as outras estruturas internas do corpo. É um dos métodos mais precisos para diagnosticar uma vasta gama de condições.</p><h3>Como funciona?</h3><p>O paciente deita-se em uma mesa motorizada que desliza para dentro do equipamento, que se assemelha a um túnel. Durante o exame, o aparelho produz um campo magnético e emite pulsos de ondas de rádio. É fundamental que o paciente permaneça o mais imóvel possível, pois qualquer movimento pode comprometer a qualidade das imagens. O exame é indolor, mas o equipamento produz ruídos altos e repetitivos, por isso fornecemos protetores auriculares.</p><h3>Cuidados RADSON / Preparo Obrigatório</h3><ul><li><strong>Jejum:</strong> Para a maioria dos exames, é necessário um jejum de 4 horas. Casos específicos serão orientados no agendamento.</li><li><strong>Metais:</strong> É PROIBIDA a entrada na sala de exames com qualquer objeto metálico, como anéis, brincos, relógios, piercings, celulares e cartões de crédito. Informe na recepção caso possua marcapasso, clipes de aneurisma, implantes metálicos ou aparelho ortodôntico.</li><li><strong>Cabelo e Maquiagem:</strong> Compareça com os cabelos completamente secos, sem gel ou spray. Não utilize maquiagem, especialmente rímel e sombra, pois podem conter partículas metálicas.</li><li><strong>Vestimenta:</strong> Use roupas leves e confortáveis, sem zíperes, botões ou detalhes metálicos. Forneceremos uma vestimenta apropriada se necessário.</li></ul>`
            },
            tomografia: {
                title: "Tomografia Computadorizada",
                content: `<h2>O que é o exame?</h2><p>A Tomografia Computadorizada (TC) é um exame de imagem que utiliza raios-x e computadores para criar imagens transversais detalhadas do corpo. Ela permite visualizar ossos, órgãos e tecidos moles com muito mais clareza do que um raio-x convencional.</p><h3>Como funciona?</h3><p>O paciente deita-se em uma mesa que se move através de um anel (chamado gantry). Dentro deste anel, um tubo de raios-x gira ao redor do paciente, emitindo feixes de radiação que são captados por detectores. O computador processa essas informações para montar imagens em fatias do corpo.</p><h3>Cuidados RADSON / Preparo Obrigatório</h3><ul><li><strong>Contraste:</strong> Muitos exames de TC requerem o uso de um contraste iodado (oral ou intravenoso) para realçar certas estruturas. Informe-nos sobre qualquer alergia a iodo ou problemas renais.</li><li><strong>Jejum:</strong> Caso seu exame utilize contraste, será necessário um jejum de 4 a 6 horas.</li><li><strong>Hidratação:</strong> Beba bastante água antes e depois do exame, especialmente se usar contraste, para ajudar a eliminar o meio do seu organismo.</li><li><strong>Vestimenta:</strong> Roupas confortáveis e sem objetos metálicos na área a ser examinada.</li></ul>`
            },
            mamografia: {
                title: "Mamografia Digital (Tomossíntese)",
                content: `<h2>O que é o exame?</h2><p>A mamografia é um tipo especializado de radiografia das mamas, fundamental para a detecção precoce do câncer de mama. Utilizamos a Tomossíntese, também conhecida como mamografia 3D, que captura múltiplas imagens de diferentes ângulos, oferecendo uma visão mais clara e reduzindo a sobreposição de tecidos, o que aumenta a precisão do diagnóstico.</p><h3>Como funciona?</h3><p>A paciente posiciona a mama em uma plataforma do mamógrafo. A mama é então gentilmente comprimida por alguns segundos para espalhar o tecido e garantir uma imagem nítida com a menor dose de radiação possível. O procedimento é rápido, e o desconforto da compressão é momentâneo, mas essencial para um bom resultado.</p><h3>Cuidados RADSON / Preparo Obrigatório</h3><ul><li><strong>Período Ideal:</strong> Se possível, agende o exame para a semana seguinte ao período menstrual, quando as mamas estão menos sensíveis.</li><li><strong>Higiene:</strong> No dia do exame, não utilize desodorante, talco, cremes ou perfumes na região das mamas e axilas, pois podem interferir na qualidade da imagem.</li><li><strong>Vestimenta:</strong> Prefira usar duas peças (blusa e calça/saia), pois você precisará remover apenas a parte de cima.</li><li><strong>Exames Anteriores:</strong> É muito importante trazer seus exames de mamografia anteriores para comparação.</li></ul>`
            }
            // Adicione aqui os dados para os outros exames...
        };

        const params = new URLSearchParams(window.location.search);
        const examKey = params.get('exame') || 'ressonancia'; // Padrão
        
        const exam = examData[examKey];

        if (exam) {
            document.getElementById('exam-title').textContent = exam.title;
            examDetailContent.innerHTML = exam.content;
        } else {
            examDetailContent.innerHTML = "<h2>Exame não encontrado</h2><p>Por favor, selecione um exame válido na página anterior.</p>";
        }
    }
});