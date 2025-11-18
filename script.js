// Smooth Scroll con offset para navegación fija
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar con efecto al hacer scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(45, 95, 63, 0.08)';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.boxShadow = '0 1px 0 rgba(45, 95, 63, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer para animaciones al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            
            // Animar elementos hijos con delay
            const children = entry.target.querySelectorAll('.feature-card, .benefit-item, .step, .team-member');
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.style.opacity = '1';
                    child.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }
    });
}, observerOptions);

// Observar secciones
document.querySelectorAll('.features, .benefits, .how-it-works, .team, .download').forEach(section => {
    observer.observe(section);
});

// Inicializar opacidad para elementos animados
document.querySelectorAll('.feature-card, .benefit-item, .step, .team-member').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
});

// Sistema de Tabs para Beneficios
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remover clase active de todos
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Añadir clase active al seleccionado
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
        
        // Efecto de vibración suave
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    });
});

// Animación de números (contador)
function animateNumbers() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const text = stat.textContent;
        const number = parseInt(text.replace(/\D/g, ''));
        
        if (!isNaN(number)) {
            let current = 0;
            const increment = number / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= number) {
                    stat.textContent = text;
                    clearInterval(timer);
                } else {
                    const formattedNumber = Math.floor(current).toLocaleString();
                    stat.textContent = text.includes('+') ? formattedNumber + '+' : formattedNumber;
                }
            }, 30);
        }
    });
}

// Activar animación de números cuando el hero sea visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

heroObserver.observe(document.querySelector('.hero-stats'));

// Efecto parallax suave en el hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    const heroBg = document.querySelector('.hero-bg');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    if (heroBg && scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Animación de la barra de progreso en la sección de descarga
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.animationPlayState = 'running';
            }
        }
    });
}, { threshold: 0.5 });

const downloadSection = document.querySelector('.download-animation');
if (downloadSection) {
    progressObserver.observe(downloadSection);
}

// Manejo del botón de descarga APK
const downloadBtn = document.getElementById('downloadApk');
if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Animación de click
        downloadBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            downloadBtn.style.transform = 'scale(1)';
        }, 100);
        
        // Mostrar mensaje de descarga
        showNotification('Preparando descarga...', 'info');
        
        // Iniciar descarga del APK
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = 'downloads/app-release.apk';
            link.download = 'DinnerLock.apk';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            showNotification('¡Descarga iniciada! Revisa tu carpeta de descargas.', 'success');
        }, 1000);
    });
}

// Sistema de notificaciones
function showNotification(message, type = 'info') {
    // Remover notificación existente si hay
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Estilos inline para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Agregar estilos de animación para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .notification-icon {
        font-size: 1.5rem;
        font-weight: bold;
    }
    
    .notification-message {
        font-size: 1rem;
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Easter egg: Efecto de confetti al hacer hover sobre el logo por 3 segundos
let logoHoverTimeout;
const logo = document.querySelector('.logo');

if (logo) {
    logo.addEventListener('mouseenter', () => {
        logoHoverTimeout = setTimeout(() => {
            createConfetti();
        }, 3000);
    });
    
    logo.addEventListener('mouseleave', () => {
        clearTimeout(logoHoverTimeout);
    });
}

function createConfetti() {
    const colors = ['#4CAF50', '#81C784', '#66BB6A', '#A5D6A7'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: 0;
            left: ${logo.offsetLeft + logo.offsetWidth / 2}px;
            z-index: 9999;
            border-radius: 50%;
            pointer-events: none;
        `;
        
        document.body.appendChild(confetti);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = 15 + Math.random() * 10;
        const gravity = 0.5;
        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity;
        let x = logo.offsetLeft + logo.offsetWidth / 2;
        let y = 60;
        
        function animate() {
            vy += gravity;
            x += vx;
            y += vy;
            
            confetti.style.left = x + 'px';
            confetti.style.top = y + 'px';
            confetti.style.opacity = Math.max(0, 1 - y / window.innerHeight);
            
            if (y < window.innerHeight) {
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        }
        
        animate();
    }
}

// Preloader opcional (descomenta si quieres usarlo)
/*
window.addEventListener('load', () => {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = '<div class="loader"></div>';
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;
    
    document.body.appendChild(preloader);
    
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }, 1000);
});
*/

// Log de bienvenida en consola
console.log('%c🍽️ DinnerLock', 'font-size: 24px; color: #4CAF50; font-weight: bold;');
console.log('%c¡Gracias por visitar nuestra página!', 'font-size: 14px; color: #666;');
console.log('%cSi encuentras algún bug, por favor repórtalo.', 'font-size: 12px; color: #999;');
