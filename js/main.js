// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    
    // Menú hamburguesa para móvil
    const menuBtn = document.querySelector('.menu-btn');
    const nav = document.querySelector('.nav');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            if (nav.style.display === 'flex') {
                nav.style.display = 'none';
            } else {
                nav.style.display = 'flex';
            }
        });
    }
    
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Formulario de newsletter
    const newsletterForm = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('emailInput');
    const formMessage = document.getElementById('formMessage');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            
            if (email === '') {
                showMessage('Por favor, introduce tu email', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showMessage('Por favor, introduce un email válido', 'error');
                return;
            }
            
            // Simular envío exitoso
            showMessage('¡Gracias por suscribirte! Te avisaremos cuando lancemos 🚀', 'success');
            emailInput.value = '';
            
            // Aquí iría la llamada real al backend
            console.log('Email suscrito:', email);
        });
    }
    
    // Función para validar email
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Función para mostrar mensajes
    function showMessage(msg, type) {
        formMessage.textContent = msg;
        formMessage.style.color = type === 'success' ? '#4CAF50' : '#ff6b6b';
        
        setTimeout(() => {
            formMessage.textContent = '';
        }, 5000);
    }
    
    // Efecto de aparición al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Aplicar efecto a las tarjetas
    document.querySelectorAll('.feature-card, .team-card, .category-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Contador animado (simulado)
    const stats = document.querySelectorAll('.stat-number');
    let animated = false;
    
    function animateNumbers() {
        if (animated) return;
        
        stats.forEach(stat => {
            const target = parseInt(stat.innerText);
            if (isNaN(target)) return;
            
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.innerText = target;
                    clearInterval(timer);
                } else {
                    stat.innerText = Math.floor(current);
                }
            }, 20);
        });
        
        animated = true;
    }
    
    // Detectar cuando los stats son visibles
    const statsObserver = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting) {
            animateNumbers();
        }
    });
    
    const statsContainer = document.querySelector('.hero-stats');
    if (statsContainer) {
        statsObserver.observe(statsContainer);
    }
    
    // Cambiar header al hacer scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 1)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
    });
    
    // Clic en categorías (demo)
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.querySelector('span').innerText;
            alert(`🔍 Explorando productos de "${category}"\n(Próximamente disponible)`);
        });
    });
    
    // Clic en botones de descarga
    document.querySelectorAll('.hero-buttons .btn').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('📱 La aplicación estará disponible muy pronto. ¡Déjanos tu email para avisarte!');
        });
    });
});