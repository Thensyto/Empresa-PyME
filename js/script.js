// ===================================
// SCRIPT PRINCIPAL - TecnoSoluciones
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initFormValidation();
    initGalleryFilters();
    initScrollAnimations();
});

// ===================================
// MENÚ MÓVIL ADAPTABLE
// ===================================

function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (!menuToggle || !navMenu) return;

    // Toggle del menú
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnToggle = menuToggle.contains(event.target);

        if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });
}

// ===================================
// VALIDACIÓN DE FORMULARIO
// ===================================

function initFormValidation() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Limpiar errores previos
        clearErrors();

        // Validar campos
        if (validateForm()) {
            // Mostrar mensaje de éxito
            showSuccessMessage();

            // Limpiar formulario
            contactForm.reset();

            // Simular envío (en producción sería con un servidor)
            console.log('Formulario enviado:');
            console.log({
                nombre: document.getElementById('nombre').value,
                empresa: document.getElementById('empresa').value,
                correo: document.getElementById('correo').value,
                telefono: document.getElementById('telefono').value,
                asunto: document.getElementById('asunto').value,
                mensaje: document.getElementById('mensaje').value
            });

            // Ocultar mensaje después de 5 segundos
            setTimeout(function() {
                const successMsg = document.getElementById('formSuccess');
                if (successMsg) {
                    successMsg.style.display = 'none';
                }
            }, 5000);
        }
    });
}

function validateForm() {
    let isValid = true;

    // Validar Nombre
    const nombre = document.getElementById('nombre').value.trim();
    if (nombre === '') {
        showError('nombreError', 'El nombre es requerido');
        isValid = false;
    } else if (nombre.length < 3) {
        showError('nombreError', 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
    }

    // Validar Correo
    const correo = document.getElementById('correo').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (correo === '') {
        showError('correoError', 'El correo es requerido');
        isValid = false;
    } else if (!emailRegex.test(correo)) {
        showError('correoError', 'Ingresa un correo válido');
        isValid = false;
    }

    // Validar Asunto
    const asunto = document.getElementById('asunto').value;
    if (asunto === '') {
        showError('asuntoError', 'Selecciona un asunto');
        isValid = false;
    }

    // Validar Mensaje
    const mensaje = document.getElementById('mensaje').value.trim();
    if (mensaje === '') {
        showError('mensajeError', 'El mensaje es requerido');
        isValid = false;
    } else if (mensaje.length < 10) {
        showError('mensajeError', 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    }

    // Validar Términos
    const terminos = document.getElementById('terminos').checked;
    if (!terminos) {
        showError('terminosError', 'Debes aceptar la política de privacidad');
        isValid = false;
    }

    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-msg');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
}

function showSuccessMessage() {
    const successMsg = document.getElementById('formSuccess');
    if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ===================================
// FILTROS DE GALERÍA
// ===================================

function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');

            // Actualizar botón activo
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filtrar items
            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    item.classList.add('fade-in');
                } else {
                    if (item.getAttribute('data-filter') === filterValue) {
                        item.style.display = 'block';
                        item.classList.add('fade-in');
                    } else {
                        item.style.display = 'none';
                        item.classList.remove('fade-in');
                    }
                }
            });
        });
    });
}

// ===================================
// ANIMACIONES AL DESPLAZARSE
// ===================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos que necesitan animación
    const elementsToAnimate = document.querySelectorAll('.product-card, .highlight-item, .team-member, .testimonial-card');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

// ===================================
// UTILIDADES ADICIONALES
// ===================================

// Desplazamiento suave hacia arriba
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Formatear teléfono (opcional)
function formatPhoneNumber(phoneNumber) {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phoneNumber;
}

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Agregar evento para actualizar enlace activo en navegación
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});

// Detector de usuario inactivo (opcional para futuro uso)
let inactivityTimeout;
function resetInactivityTimer() {
    clearTimeout(inactivityTimeout);
    inactivityTimeout = setTimeout(function() {
        // Usuario inactivo por más de 10 minutos
        console.log('Usuario inactivo');
    }, 10 * 60 * 1000);
}

document.addEventListener('mousemove', resetInactivityTimer);
document.addEventListener('keypress', resetInactivityTimer);
document.addEventListener('click', resetInactivityTimer);

// Modo oscuro (opcional para futuro desarrollo)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Cargar preferencia de tema al iniciar
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ===================================
// FUNCIONES PARA INTERACCIÓN CON PRODUCTOS
// ===================================

function addToCart(productId) {
    console.log(`Producto ${productId} agregado al carrito`);
    alert('Producto agregado al carrito (funcionalidad futura)');
}

function shareProduct(productId) {
    const url = window.location.href;
    if (navigator.share) {
        navigator.share({
            title: 'TecnoSoluciones',
            text: 'Mira este producto interesante',
            url: url
        }).catch(err => console.log('Error compartiendo:', err));
    } else {
        // Fallback para navegadores que no soportan Web Share API
        alert('Compartir: ' + url);
    }
}

// ===================================
// SOPORTE PARA GOOGLE ANALYTICS (opcional)
// ===================================

function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// ===================================
// INICIALIZACIÓN AL CARGAR
// ===================================

window.addEventListener('load', function() {
    console.log('Sitio web TecnoSoluciones cargado correctamente');
});

// Detector de cambios en línea/fuera de línea
window.addEventListener('online', function() {
    console.log('Conexión restaurada');
});

window.addEventListener('offline', function() {
    console.log('Conexión perdida');
});
