// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Elementos interactivos
    const interactiveFlowers = document.querySelectorAll('.interactive-flower');
    const messageDisplay = document.getElementById('messageDisplay');
    // (uso global) las flores flotantes se gestionan fuera para evitar duplicados
    const mainPhoto = document.querySelector('.main-photo');
    const photoContainer = document.querySelector('.photo-container');
    
    // Mensajes adicionales románticos
    const extraMessages = [
        "Tu sonrisa es más brillante que mil soles ☀️",
        "Eres mi flor favorita en el jardín del amor 🌻",
        "Cada día contigo es primavera eterna 🌼",
        "Tu amor hace florecer mi corazón 💛",
        "Eres la razón por la que creo en los cuentos de hadas ✨"
    ];
    
    // Efectos especiales para la foto principal
    if (mainPhoto) {
        // Efecto de brillo al hacer clic en la foto
        mainPhoto.addEventListener('click', function() {
            createPhotoSparkles(this);
            showPhotoMessage();
        });
        
        // Efecto de hover mejorado
        mainPhoto.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.15) saturate(1.3) drop-shadow(0 0 20px #f39c12)';
            createMiniFlowers(this);
        });
        
        mainPhoto.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1.1) saturate(1.2)';
        });
    }
    
    // Función para crear destellos en la foto
    function createPhotoSparkles(photo) {
        const rect = photo.getBoundingClientRect();
        const sparkles = ['✨', '💫', '⭐', '🌟'];
        
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'fixed';
            sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
            sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1002';
            sparkle.style.transition = 'all 1.5s ease-out';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.style.transform = `translate(${(Math.random() - 0.5) * 200}px, ${-100 - Math.random() * 100}px) rotate(360deg)`;
                sparkle.style.opacity = '0';
            }, 50);
            
            setTimeout(() => {
                if (document.body.contains(sparkle)) {
                    document.body.removeChild(sparkle);
                }
            }, 1550);
        }
    }
    
    // Función para crear mini flores alrededor de la foto
    function createMiniFlowers(photo) {
        const rect = photo.getBoundingClientRect();
        const flowers = ['🌻', '🌼'];
        
        for (let i = 0; i < 4; i++) {
            const flower = document.createElement('div');
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            flower.style.position = 'fixed';
            flower.style.left = rect.left - 30 + Math.random() * (rect.width + 60) + 'px';
            flower.style.top = rect.top - 30 + Math.random() * (rect.height + 60) + 'px';
            flower.style.fontSize = '1.2rem';
            flower.style.pointerEvents = 'none';
            flower.style.zIndex = '1001';
            flower.style.transition = 'all 2s ease-out';
            flower.style.opacity = '0.8';
            
            document.body.appendChild(flower);
            
            setTimeout(() => {
                flower.style.transform = `translateY(-50px) rotate(360deg)`;
                flower.style.opacity = '0';
            }, 100);
            
            setTimeout(() => {
                if (document.body.contains(flower)) {
                    document.body.removeChild(flower);
                }
            }, 2100);
        }
    }
    
    // Función para mostrar mensaje especial de la foto
    function showPhotoMessage() {
        const photoMessages = [
            "¡Qué hermosa te ves entre las flores! 🌻",
            "Tu sonrisa ilumina más que el sol ☀️",
            "Eres la flor más bella del campo 🌼",
            "Mi corazón florece cada vez que te veo 💛",
            "Perfecta como una flor en primavera 🌸"
        ];
        
        const randomMessage = photoMessages[Math.floor(Math.random() * photoMessages.length)];
        
        const messagePopup = document.createElement('div');
        messagePopup.innerHTML = `<p>${randomMessage}</p>`;
        messagePopup.style.position = 'fixed';
        messagePopup.style.top = '20%';
        messagePopup.style.left = '50%';
        messagePopup.style.transform = 'translate(-50%, -50%)';
        messagePopup.style.background = 'linear-gradient(45deg, #fff9c4, #ffeaa7)';
        messagePopup.style.padding = '20px 30px';
        messagePopup.style.borderRadius = '20px';
        messagePopup.style.border = '3px solid #f39c12';
        messagePopup.style.fontSize = '1.3rem';
        messagePopup.style.fontWeight = 'bold';
        messagePopup.style.color = '#2d3436';
        messagePopup.style.zIndex = '1003';
        messagePopup.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
        messagePopup.style.animation = 'pulse 0.5s ease-in-out';
        messagePopup.style.textAlign = 'center';
        messagePopup.style.maxWidth = '300px';
        
        document.body.appendChild(messagePopup);
        
        setTimeout(() => {
            messagePopup.style.opacity = '0';
            messagePopup.style.transform = 'translate(-50%, -50%) scale(0.8)';
            messagePopup.style.transition = 'all 0.4s ease';
        }, 3000);
        
        setTimeout(() => {
            if (document.body.contains(messagePopup)) {
                document.body.removeChild(messagePopup);
            }
        }, 3400);
    }

    // Función para mostrar mensajes en las flores interactivas
    interactiveFlowers.forEach((flower, index) => {
        flower.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            showMessage(message);
            
            // Efecto visual al hacer clic
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.transition = 'transform 0.5s ease';
            
            setTimeout(() => {
                this.style.transform = '';
            }, 500);
            
            // Crear partículas de flores
            createFlowerParticles(this);
        });
        
        // Efecto hover mejorado
        flower.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.3) drop-shadow(0 0 10px #f39c12)';
        });
        
        flower.addEventListener('mouseleave', function() {
            this.style.filter = '';
        });
    });
    
    // Función para mostrar mensajes con animación
    function showMessage(message) {
        messageDisplay.innerHTML = `<p>${message}</p>`;
        messageDisplay.style.transform = 'scale(0.8)';
        messageDisplay.style.opacity = '0';
        
        setTimeout(() => {
            messageDisplay.style.transform = 'scale(1)';
            messageDisplay.style.opacity = '1';
            messageDisplay.style.transition = 'all 0.3s ease';
        }, 100);
    }
    
    // Función para crear partículas de flores
    function createFlowerParticles(element) {
        const rect = element.getBoundingClientRect();
        const particles = ['🌻', '🌼', '💛', '✨'];
        
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            particle.textContent = particles[Math.floor(Math.random() * particles.length)];
            particle.style.position = 'fixed';
            particle.style.left = rect.left + rect.width / 2 + 'px';
            particle.style.top = rect.top + rect.height / 2 + 'px';
            particle.style.fontSize = '1.5rem';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';
            particle.style.transition = 'all 1s ease-out';
            
            document.body.appendChild(particle);
            
            // Animar partículas
            setTimeout(() => {
                const angle = (i * 60) * Math.PI / 180;
                const distance = 100;
                particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
                particle.style.opacity = '0';
            }, 50);
            
            // Remover partículas después de la animación
            setTimeout(() => {
                document.body.removeChild(particle);
            }, 1050);
        }
    }
    
    // Animación de flores flotantes gestionada globalmente
    function enhanceFloatingFlowers() { /* migrado: ver función global al final del archivo */ }
    // El movimiento se gestiona de forma global para evitar intervalos duplicados.
    floatingFlowers.forEach((flower, index) => {
        // Agregar movimiento aleatorio
        setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            flower.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 360}deg)`;
        }, 3000 + index * 500);
    });
    
    // Efecto de lluvia de flores al hacer scroll
    let flowerRainTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(flowerRainTimeout);
        flowerRainTimeout = setTimeout(createFlowerRain, 100);
    });
    
    function createFlowerRain() {
        const flowers = ['🌻', '🌼'];
        const flower = document.createElement('div');
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.position = 'fixed';
        flower.style.left = Math.random() * window.innerWidth + 'px';
        flower.style.top = '-50px';
        flower.style.fontSize = '2rem';
        flower.style.pointerEvents = 'none';
        flower.style.zIndex = '999';
        flower.style.transition = 'all 3s linear';
        flower.style.opacity = '0.7';
        
        document.body.appendChild(flower);
        
        setTimeout(() => {
            flower.style.top = window.innerHeight + 'px';
            flower.style.transform = 'rotate(360deg)';
        }, 50);
        
        setTimeout(() => {
            if (document.body.contains(flower)) {
                document.body.removeChild(flower);
            }
        }, 3050);
    }
    
    // Efecto de corazones flotantes
    function createFloatingHearts() {
        const heart = document.createElement('div');
        heart.textContent = '💛';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.bottom = '-50px';
        heart.style.fontSize = '1.5rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '998';
        heart.style.transition = 'all 4s ease-out';
        heart.style.opacity = '0.8';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.style.bottom = window.innerHeight + 'px';
            heart.style.transform = 'translateX(' + (Math.random() * 200 - 100) + 'px) rotate(360deg)';
            heart.style.opacity = '0';
        }, 50);
        
        setTimeout(() => {
            if (document.body.contains(heart)) {
                document.body.removeChild(heart);
            }
        }, 4050);
    }
    
    // Mensaje sorpresa al hacer doble clic en el título
    const title = document.querySelector('.title');
    title.addEventListener('dblclick', function() {
        const surpriseMessage = extraMessages[Math.floor(Math.random() * extraMessages.length)];
        
        const popup = document.createElement('div');
        popup.innerHTML = `<p>${surpriseMessage}</p>`;
        popup.style.position = 'fixed';
        popup.style.top = '50%';
        popup.style.left = '50%';
        popup.style.transform = 'translate(-50%, -50%)';
        popup.style.background = 'linear-gradient(45deg, #ffeaa7, #fdcb6e)';
        popup.style.padding = '20px 30px';
        popup.style.borderRadius = '15px';
        popup.style.border = '3px solid #f39c12';
        popup.style.fontSize = '1.2rem';
        popup.style.fontWeight = 'bold';
        popup.style.color = '#2d3436';
        popup.style.zIndex = '1001';
        popup.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        popup.style.animation = 'pulse 0.5s ease-in-out';
        
        document.body.appendChild(popup);
        
        setTimeout(() => {
            popup.style.opacity = '0';
            popup.style.transform = 'translate(-50%, -50%) scale(0.8)';
            popup.style.transition = 'all 0.3s ease';
        }, 2500);
        
        setTimeout(() => {
            if (document.body.contains(popup)) {
                document.body.removeChild(popup);
            }
        }, 2800);
    });
    
    // Inicializar efectos (migrado a ámbito global)
    // La animación se inicializa fuera para evitar duplicar intervalos.
    setInterval(createFloatingHearts, 5000);
    
    // Efecto de entrada suave para las tarjetas de mensaje
    const messageCards = document.querySelectorAll('.message-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    messageCards.forEach(card => {
        observer.observe(card);
    });
    
    // Cambiar el cursor cuando esté sobre elementos interactivos
    const interactiveElements = document.querySelectorAll('.interactive-flower, .title');
    interactiveElements.forEach(element => {
        element.style.cursor = 'pointer';
    });
    
    console.log('💛 Página de flores amarillas cargada con amor 💛');
});

// Elementos de la barra de herramientas y modal
const btnCarta = document.getElementById('btnCarta');
const btnCompartir = document.getElementById('btnCompartir');
const toggleSorpresa = document.getElementById('toggleSorpresa');
const toggleMotion = document.getElementById('toggleMotion');
const modalCarta = document.getElementById('modalCarta');
const cerrarCarta = document.getElementById('cerrarCarta');

// Añadir selección global de flores flotantes (evita ReferenceError)
const floatingFlowers = document.querySelectorAll('.floating-flowers .flower');

// Estado y helpers
let surpriseIntervals = [];

// Preferencias almacenadas
const reducePref = localStorage.getItem('reduceMotion') === 'true';
const surprisePref = localStorage.getItem('surpriseMode') === 'true';

if (reducePref) {
    document.body.classList.add('reduce-motion');
    if (toggleMotion) toggleMotion.checked = true;
}

if (surprisePref) {
    if (toggleSorpresa) toggleSorpresa.checked = true;
    enableSurpriseMode(true);
}

// Rellenar contenido a flores flotantes si están vacías
floatingFlowers.forEach(el => {
    if (!el.textContent || !el.textContent.trim()) {
        el.textContent = Math.random() > 0.5 ? '🌻' : '🌼';
    }
    // Mostrar mensaje al hacer clic
    el.addEventListener('click', (ev) => {
        const msg = el.getAttribute('data-message') || '💛 Eres mi flor favorita';
        showToast(msg, ev.clientX, ev.clientY);
    });
});

// Definir función global para animación de flores flotantes (usada por toolbar)
function enhanceFloatingFlowers() {
    document.querySelectorAll('.floating-flowers .flower').forEach((flower, index) => {
        setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            flower.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 360}deg)`;
        }, 3000 + index * 500);
    });
}

// Activar animación de flores flotantes si no hay reducción de movimiento
if (!document.body.classList.contains('reduce-motion')) {
    enhanceFloatingFlowers();
}

// Eventos toolbar
if (btnCarta) {
    btnCarta.addEventListener('click', openCarta);
}
if (cerrarCarta) {
    cerrarCarta.addEventListener('click', closeCarta);
}
if (modalCarta) {
    modalCarta.addEventListener('click', (e) => {
        if (e.target === modalCarta) closeCarta();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalCarta && !modalCarta.classList.contains('hidden')) {
        closeCarta();
    }
});

if (btnCompartir) {
    btnCompartir.addEventListener('click', async () => {
        const shareData = {
            title: document.title,
            text: 'Te regalo este jardín de flores amarillas 💛',
            url: window.location.href
        };
        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(shareData.url);
                showToast('Enlace copiado al portapapeles ✨');
            } else {
                showToast('Copia este enlace: ' + shareData.url);
            }
        } catch (err) {
            showToast('No se pudo compartir.');
        }
    });
}

if (toggleMotion) {
    toggleMotion.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        document.body.classList.toggle('reduce-motion', enabled);
        localStorage.setItem('reduceMotion', String(enabled));
        if (enabled) {
            // detener animaciones programadas del modo sorpresa
            surpriseIntervals.forEach(id => clearInterval(id));
            surpriseIntervals = [];
        } else {
            // reactivar animaciones básicas
            enhanceFloatingFlowers();
        }
    });
}

if (toggleSorpresa) {
    toggleSorpresa.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        localStorage.setItem('surpriseMode', String(enabled));
        enableSurpriseMode(enabled);
    });
}

// Funciones de UI
function openCarta() {
    if (!modalCarta) return;
    modalCarta.classList.remove('hidden');
    // foco accesible
    if (cerrarCarta) cerrarCarta.focus();
    // efecto al abrir
    spawnSparklesAround(modalCarta);
}

function closeCarta() {
    if (!modalCarta) return;
    modalCarta.classList.add('hidden');
}

function enableSurpriseMode(enable) {
    document.body.classList.toggle('surprise', enable);
    if (enable) {
        if (!document.body.classList.contains('reduce-motion')) {
            spawnConfettiBurst();
            // lluvia de corazones periódica
            const id = setInterval(spawnConfettiBurst, 6000);
            surpriseIntervals.push(id);
        }
    } else {
        surpriseIntervals.forEach(id => clearInterval(id));
        surpriseIntervals = [];
    }
}

function spawnConfettiBurst() {
    const emojis = ['🌻','🌼','💛','✨','🌟'];
    const count = 18;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.35;
    for (let i = 0; i < count; i++) {
        const node = document.createElement('div');
        node.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        Object.assign(node.style, {
            position: 'fixed',
            left: centerX + 'px',
            top: centerY + 'px',
            fontSize: (16 + Math.random()*16) + 'px',
            transition: 'transform 1.2s ease, opacity 1.2s ease',
            zIndex: 1004,
            pointerEvents: 'none'
        });
        document.body.appendChild(node);
        setTimeout(() => {
            const angle = (Math.PI * 2) * (i / count);
            const distance = 160 + Math.random()*80;
            node.style.transform = `translate(${Math.cos(angle)*distance}px, ${Math.sin(angle)*distance}px) rotate(${Math.random()*720-360}deg)`;
            node.style.opacity = '0';
        }, 20);
        setTimeout(() => node.remove(), 1400);
    }
}

function spawnSparklesAround(el) {
    const rect = el.getBoundingClientRect();
    for (let i = 0; i < 8; i++) {
        const s = document.createElement('div');
        s.textContent = '✨';
        Object.assign(s.style, {
            position: 'fixed',
            left: (rect.left + Math.random()*rect.width) + 'px',
            top: (rect.top + Math.random()*rect.height) + 'px',
            fontSize: '14px',
            transition: 'transform 1s ease, opacity 1s ease',
            zIndex: 1005,
            pointerEvents: 'none'
        });
        document.body.appendChild(s);
        setTimeout(() => {
            s.style.transform = `translate(${(Math.random()-0.5)*120}px, ${(Math.random()-0.5)*120}px)`;
            s.style.opacity = '0';
        }, 20);
        setTimeout(() => s.remove(), 1020);
    }
}

function showToast(text, x, y) {
    const toast = document.createElement('div');
    toast.textContent = text;
    Object.assign(toast.style, {
        position: 'fixed',
        left: (x ?? window.innerWidth/2) + 'px',
        top: (y ?? window.innerHeight*0.25) + 'px',
        transform: 'translate(-50%, -50%)',
        background: 'linear-gradient(45deg, #fff9c4, #ffeaa7)',
        border: '2px solid #f39c12',
        padding: '10px 14px',
        borderRadius: '14px',
        color: '#5d4037',
        fontWeight: '700',
        zIndex: 1100,
        boxShadow: '0 10px 25px rgba(0,0,0,.15)',
        maxWidth: '280px',
        textAlign: 'center',
        transition: 'opacity .4s ease, transform .4s ease'
    });
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translate(-50%, -50%) scale(.9)';
    }, 1600);
    setTimeout(() => toast.remove(), 2100);
}