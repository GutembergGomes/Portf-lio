document.addEventListener('DOMContentLoaded', () => {
    // Atualizar Ano no Footer
    const anoAtual = document.getElementById('ano-atual');
    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }

    // Menu Mobile
    const menuBtn = document.querySelector('.menu-btn');
    const menu = document.querySelector('.menu');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('ativo');
            menu.classList.toggle('ativo');
        });
    }

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', () => {
            if (menuBtn) {
                menuBtn.classList.remove('ativo');
                menu.classList.remove('ativo');
            }
        });
    });

    // Animação de Scroll (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visivel');
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-anime').forEach(element => {
        observer.observe(element);
    });

    // Navbar background on scroll
    const nav = document.querySelector('.navegacao');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Efeito de Digitação (Typing Effect)
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const textArray = ["Web", "Full Stack", "Front-End", "Back-End"];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentText = textArray[textIndex];
            
            if (isDeleting) {
                typingText.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(type, 2000); // Pausa ao completar a palavra
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % textArray.length;
                setTimeout(type, 500); // Pausa antes de começar a próxima
            } else {
                setTimeout(type, isDeleting ? 100 : 200);
            }
        }
        type();
    }

    // Botão Scroll to Top
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.style.opacity = '1';
                scrollTopBtn.style.pointerEvents = 'auto';
            } else {
                scrollTopBtn.style.opacity = '0';
                scrollTopBtn.style.pointerEvents = 'none';
            }
        });

        scrollTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Link Ativo na Navegação ao Rolar
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.menu-link');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Ajuste de offset para o header fixo
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('ativo');
            // Verifica se o href contém o id da seção atual (ex: #inicio)
            if (current && link.getAttribute('href').includes(current)) {
                link.classList.add('ativo');
            }
        });
    });

    // Envio para WhatsApp e Notificação
    const formContato = document.getElementById('form-contato');
    if (formContato) {
        formContato.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Formulário enviado!');

            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const mensagem = document.getElementById('mensagem').value;

            // Envio para WhatsApp
            const numeroWhatsApp = '5564996435078';
            
            // Formatando a mensagem de forma mais limpa e profissional
            const textoFormatado = `
Olá! Vim através do seu portfólio.

*Nome:* ${nome}
*Email:* ${email}

*Mensagem:*
${mensagem}
            `.trim();

            // Usando encodeURIComponent para garantir que a formatação (quebras de linha, espaços) funcione corretamente
            const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(textoFormatado)}`;

            // Mostrar Notificação antes de abrir a janela, para garantir que o usuário veja
            mostrarNotificacao();
            
            // Abrir WhatsApp
            window.open(urlWhatsApp, '_blank');

            // Limpar Formulário
            formContato.reset();
        });
    }

    // Modal de Projetos
    const modal = document.getElementById('projeto-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDesc = document.getElementById('modal-desc');
    const modalTechs = document.getElementById('modal-techs');
    const closeModal = document.querySelector('.close-modal');
    const btnsDetalhes = document.querySelectorAll('.btn-detalhes');

    // Abrir Modal
    btnsDetalhes.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const titulo = btn.getAttribute('data-titulo');
            const img = btn.getAttribute('data-img');
            const desc = btn.getAttribute('data-desc');
            const techs = btn.getAttribute('data-techs').split(',');

            modalTitulo.textContent = titulo;
            modalImg.src = img;
            modalDesc.textContent = desc;
            
            // Limpar e adicionar tags
            modalTechs.innerHTML = '';
            techs.forEach(tech => {
                const span = document.createElement('span');
                span.textContent = tech.trim();
                modalTechs.appendChild(span);
            });

            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Evita scroll no fundo
        });
    });

    // Fechar Modal
    function fecharModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    if (closeModal) {
        closeModal.addEventListener('click', fecharModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            fecharModal();
        }
    });

    function mostrarNotificacao() {
        // Remove notificação anterior se existir
        const oldToast = document.querySelector('.toast-notification');
        if (oldToast) {
            oldToast.remove();
        }

        // Cria a notificação
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <div>
                <h4>Mensagem Enviada!</h4>
                <p>Sua mensagem foi enviada com sucesso em breve entramos em contato</p>
            </div>
        `;

        document.body.appendChild(toast);

        // Animação de entrada
        setTimeout(() => {
            toast.classList.add('mostrar');
        }, 100);

        // Remove após 5 segundos
        setTimeout(() => {
            toast.classList.remove('mostrar');
            setTimeout(() => {
                toast.remove();
            }, 500);
        }, 5000);
    }
});
