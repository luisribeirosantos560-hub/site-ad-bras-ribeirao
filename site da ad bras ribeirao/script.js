// Formulário de Contato
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.init();
    }

    init() {
        if (this.form) {
            this.setupFormValidation();
            this.setupPhoneMask();
            this.form.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }

    setupFormValidation() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }

    setupPhoneMask() {
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.length <= 11) {
                    value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
                    if (value.length < 14) {
                        value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
                    }
                }
                
                e.target.value = value;
            });
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';

        // Limpar erro anterior
        this.clearError(field);

        // Validações específicas
        switch (fieldName) {
            case 'name':
                if (!value) {
                    errorMessage = 'Nome é obrigatório';
                    isValid = false;
                } else if (value.length < 2) {
                    errorMessage = 'Nome deve ter pelo menos 2 caracteres';
                    isValid = false;
                }
                break;

            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    errorMessage = 'E-mail é obrigatório';
                    isValid = false;
                } else if (!emailRegex.test(value)) {
                    errorMessage = 'E-mail inválido';
                    isValid = false;
                }
                break;

            case 'subject':
                if (!value) {
                    errorMessage = 'Selecione um assunto';
                    isValid = false;
                }
                break;

            case 'message':
                if (!value) {
                    errorMessage = 'Mensagem é obrigatória';
                    isValid = false;
                } else if (value.length < 10) {
                    errorMessage = 'Mensagem deve ter pelo menos 10 caracteres';
                    isValid = false;
                }
                break;

            case 'privacy':
                if (!field.checked) {
                    errorMessage = 'Você deve concordar com a política de privacidade';
                    isValid = false;
                }
                break;
        }

        if (!isValid) {
            this.showError(field, errorMessage);
        }

        return isValid;
    }

    showError(field, message) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        formGroup.classList.add('error');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    clearError(field) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        formGroup.classList.remove('error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    validateForm() {
        const requiredFields = this.form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    async handleSubmit(e) {
        e.preventDefault();

        if (!this.validateForm()) {
            this.showFormMessage('Por favor, corrija os erros antes de enviar.', 'error');
            return;
        }

        // Mostrar loading
        this.setLoading(true);

        try {
            const formData = new FormData(this.form);
            
            // Enviar para Formspree
            const response = await fetch(this.form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                this.showFormMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                this.form.reset();
            } else {
                throw new Error('Erro no envio');
            }
        } catch (error) {
            console.error('Erro ao enviar formulário:', error);
            this.showFormMessage('Erro ao enviar mensagem. Tente novamente ou entre em contato por telefone.', 'error');
        } finally {
            this.setLoading(false);
        }
    }

    setLoading(loading) {
        const btnText = this.submitBtn.querySelector('.btn-text');
        const btnLoading = this.submitBtn.querySelector('.btn-loading');
        
        if (loading) {
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';
            this.submitBtn.disabled = true;
        } else {
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            this.submitBtn.disabled = false;
        }
    }

    showFormMessage(message, type) {
        const feedback = document.getElementById('formFeedback');
        const successMsg = document.getElementById('successMessage');
        const errorMsg = document.getElementById('errorMessage');
        
        // Limpar mensagens anteriores
        successMsg.style.display = 'none';
        errorMsg.style.display = 'none';
        
        if (type === 'success') {
            successMsg.textContent = message;
            successMsg.style.display = 'block';
        } else {
            errorMsg.textContent = message;
            errorMsg.style.display = 'block';
        }
        
        feedback.style.display = 'block';
        
        // Scroll para a mensagem
        feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Ocultar após 5 segundos
        setTimeout(() => {
            feedback.style.display = 'none';
        }, 5000);
    }
}

// Inicializar formulário de contato
document.addEventListener('DOMContentLoaded', () => {
    new ContactForm();
});

// Animação para links sociais
document.addEventListener('DOMContentLoaded', () => {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1) rotate(5deg)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });
});

// Função para atualizar eventos (pode ser chamada periodicamente)
function refreshEvents() {
    if (window.eventManager) {
        window.eventManager.loadEvents().then(() => {
            window.eventManager.renderEvents();
        });
    }
}

// Atualizar eventos a cada 5 minutos (opcional)
setInterval(refreshEvents, 5 * 60 * 1000);

// Galeria de Mídia e Lightbox
class MediaGallery {
    constructor() {
        this.currentIndex = 0;
        this.mediaItems = [
            {
                type: 'image',
                src: 'https://via.placeholder.com/800x600/001F3F/FFFFFF?text=Culto+Domingo',
                title: 'Culto de Domingo',
                description: 'Momento de adoração e palavra',
                category: 'cultos'
            },
            {
                type: 'image',
                src: 'https://via.placeholder.com/800x600/00C6FF/FFFFFF?text=Evento+Especial',
                title: 'Evento Especial',
                description: 'Celebração da comunidade',
                category: 'eventos'
            },
            {
                type: 'image',
                src: 'https://via.placeholder.com/800x600/001F3F/FFFFFF?text=Batismo',
                title: 'Batismo',
                description: 'Novo nascimento em Cristo',
                category: 'batismos'
            },
            {
                type: 'image',
                src: 'https://via.placeholder.com/800x600/00C6FF/FFFFFF?text=Juventude',
                title: 'Encontro da Juventude',
                description: 'Jovens unidos em Cristo',
                category: 'juventude'
            },
            {
                type: 'image',
                src: 'https://via.placeholder.com/800x600/001F3F/FFFFFF?text=Louvor',
                title: 'Momento de Louvor',
                description: 'Adoração em espírito e verdade',
                category: 'cultos'
            },
            {
                type: 'image',
                src: 'https://via.placeholder.com/800x600/00C6FF/FFFFFF?text=Conferência',
                title: 'Conferência Anual',
                description: 'Palavra e renovação',
                category: 'eventos'
            },
            {
                type: 'video',
                src: 'https://www.w3schools.com/html/mov_bbb.mp4',
                title: 'Culto ao Vivo',
                description: 'Transmissão do culto',
                category: 'cultos'
            },
            {
                type: 'video',
                src: 'https://www.w3schools.com/html/movie.mp4',
                title: 'Testemunho Jovem',
                description: 'Vida transformada',
                category: 'juventude'
            }
        ];
        this.filteredItems = [...this.mediaItems];
        this.init();
    }

    init() {
        this.setupFilters();
        this.setupKeyboardNavigation();
    }

    setupFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                e.target.classList.add('active');
                
                const filter = e.target.dataset.filter;
                this.filterGallery(filter);
            });
        });
    }

    filterGallery(category) {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach((item, index) => {
            const itemCategory = item.dataset.category;
            
            if (category === 'all' || itemCategory === category) {
                item.classList.remove('hidden');
                setTimeout(() => {
                    item.classList.add('fade-in');
                }, index * 100);
            } else {
                item.classList.add('hidden');
                item.classList.remove('fade-in');
            }
        });

        // Update filtered items for lightbox navigation
        if (category === 'all') {
            this.filteredItems = [...this.mediaItems];
        } else {
            this.filteredItems = this.mediaItems.filter(item => item.category === category);
        }
    }

    openLightbox(index) {
        this.currentIndex = index;
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.add('active');
        this.showMedia(index);
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Pause video if playing
        const video = document.getElementById('lightbox-video');
        if (video) {
            video.pause();
        }
    }

    showMedia(index) {
        const item = this.filteredItems[index];
        if (!item) return;

        const image = document.getElementById('lightbox-image');
        const video = document.getElementById('lightbox-video');
        const title = document.getElementById('lightbox-title');
        const description = document.getElementById('lightbox-description');
        const counter = document.getElementById('lightbox-counter');

        // Update content
        title.textContent = item.title;
        description.textContent = item.description;
        counter.textContent = `${index + 1} / ${this.filteredItems.length}`;

        if (item.type === 'image') {
            image.src = item.src;
            image.alt = item.title;
            image.style.display = 'block';
            video.style.display = 'none';
        } else if (item.type === 'video') {
            video.src = item.src;
            video.style.display = 'block';
            image.style.display = 'none';
        }
    }

    nextMedia() {
        this.currentIndex = (this.currentIndex + 1) % this.filteredItems.length;
        this.showMedia(this.currentIndex);
    }

    prevMedia() {
        this.currentIndex = (this.currentIndex - 1 + this.filteredItems.length) % this.filteredItems.length;
        this.showMedia(this.currentIndex);
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            const lightbox = document.getElementById('lightbox');
            if (!lightbox.classList.contains('active')) return;

            switch(e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.prevMedia();
                    break;
                case 'ArrowRight':
                    this.nextMedia();
                    break;
            }
        });
    }
}

// Funções globais para o lightbox (chamadas pelo HTML)
let mediaGallery;

function openLightbox(index) {
    mediaGallery.openLightbox(index);
}

function closeLightbox() {
    mediaGallery.closeLightbox();
}

function nextMedia() {
    mediaGallery.nextMedia();
}

function prevMedia() {
    mediaGallery.prevMedia();
}

// Inicializar galeria quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    mediaGallery = new MediaGallery();
    
    // Fechar lightbox ao clicar fora do conteúdo
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            closeLightbox();
        }
    });
});

// Formulário de Contato
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.init();
    }

    init() {
        if (this.form) {
            this.setupFormValidation();
            this.setupPhoneMask();
            this.form.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }

    setupFormValidation() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }

    setupPhoneMask() {
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.length <= 11) {
                    value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
                    if (value.length < 14) {
                        value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
                    }
                }
                
                e.target.value = value;
            });
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';

        // Limpar erro anterior
        this.clearError(field);

        // Validações específicas
        switch (fieldName) {
            case 'name':
                if (!value) {
                    errorMessage = 'Nome é obrigatório';
                    isValid = false;
                } else if (value.length < 2) {
                    errorMessage = 'Nome deve ter pelo menos 2 caracteres';
                    isValid = false;
                }
                break;

            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    errorMessage = 'E-mail é obrigatório';
                    isValid = false;
                } else if (!emailRegex.test(value)) {
                    errorMessage = 'E-mail inválido';
                    isValid = false;
                }
                break;

            case 'subject':
                if (!value) {
                    errorMessage = 'Selecione um assunto';
                    isValid = false;
                }
                break;

            case 'message':
                if (!value) {
                    errorMessage = 'Mensagem é obrigatória';
                    isValid = false;
                } else if (value.length < 10) {
                    errorMessage = 'Mensagem deve ter pelo menos 10 caracteres';
                    isValid = false;
                }
                break;

            case 'privacy':
                if (!field.checked) {
                    errorMessage = 'Você deve concordar com a política de privacidade';
                    isValid = false;
                }
                break;
        }

        if (!isValid) {
            this.showError(field, errorMessage);
        }

        return isValid;
    }

    showError(field, message) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        formGroup.classList.add('error');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    clearError(field) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        formGroup.classList.remove('error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    validateForm() {
        const requiredFields = this.form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    async handleSubmit(e) {
        e.preventDefault();

        if (!this.validateForm()) {
            this.showFormMessage('Por favor, corrija os erros antes de enviar.', 'error');
            return;
        }

        // Mostrar loading
        this.setLoading(true);

        try {
            const formData = new FormData(this.form);
            
            // Enviar para Formspree
            const response = await fetch(this.form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                this.showFormMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                this.form.reset();
            } else {
                throw new Error('Erro no envio');
            }
        } catch (error) {
            console.error('Erro ao enviar formulário:', error);
            this.showFormMessage('Erro ao enviar mensagem. Tente novamente ou entre em contato por telefone.', 'error');
        } finally {
            this.setLoading(false);
        }
    }

    setLoading(loading) {
        const btnText = this.submitBtn.querySelector('.btn-text');
        const btnLoading = this.submitBtn.querySelector('.btn-loading');
        
        if (loading) {
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';
            this.submitBtn.disabled = true;
        } else {
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            this.submitBtn.disabled = false;
        }
    }

    showFormMessage(message, type) {
        const feedback = document.getElementById('formFeedback');
        const successMsg = document.getElementById('successMessage');
        const errorMsg = document.getElementById('errorMessage');
        
        // Limpar mensagens anteriores
        successMsg.style.display = 'none';
        errorMsg.style.display = 'none';
        
        if (type === 'success') {
            successMsg.textContent = message;
            successMsg.style.display = 'block';
        } else {
            errorMsg.textContent = message;
            errorMsg.style.display = 'block';
        }
        
        feedback.style.display = 'block';
        
        // Scroll para a mensagem
        feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Ocultar após 5 segundos
        setTimeout(() => {
            feedback.style.display = 'none';
        }, 5000);
    }
}

// Inicializar formulário de contato
document.addEventListener('DOMContentLoaded', () => {
    new ContactForm();
});

// Animação para links sociais
document.addEventListener('DOMContentLoaded', () => {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1) rotate(5deg)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });
});

// Menu Mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Toggle do menu mobile
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-menu li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora dele
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Animação ao rolar a página
const sections = document.querySelectorAll('.section, .hero');

window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight * 0.8;

    sections.forEach(section => {
        const boxTop = section.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            section.classList.add('show');
        } else {
            section.classList.remove('show');
        }
    });
});

// Scroll suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Carregar eventos dinâmicos (exemplo com JSON)
function loadDynamicEvents() {
    fetch('events.json')
        .then(res => {
            if (!res.ok) {
                throw new Error('Arquivo events.json não encontrado');
            }
            return res.json();
        })
        .then(data => {
            const eventosContainer = document.querySelector('#eventos .cards');
            if (eventosContainer && data.length > 0) {
                eventosContainer.innerHTML = '';

                data.forEach(evento => {
                    const card = document.createElement('div');
                    card.classList.add('card');
                    card.innerHTML = `
                        <h3>${evento.nome}</h3>
                        <p>${evento.data} - ${evento.hora}</p>
                        <p class="evento-descricao">${evento.descricao || ''}</p>
                    `;
                    eventosContainer.appendChild(card);
                });
            }
        })
        .catch(error => {
            console.log('Eventos dinâmicos não carregados:', error.message);
            // Manter eventos estáticos se o JSON não existir
        });
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    loadDynamicEvents();
});