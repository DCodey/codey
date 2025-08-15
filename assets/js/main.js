// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
  // Inicializar el año actual en el footer
  initCurrentYear();
  
  // Configurar la animación de aparición al hacer scroll
  initScrollReveal();
  
  // Configurar el manejo del formulario
  const contactForm = document.querySelector('form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }
  
  // Configurar smooth scroll para enlaces internos
  initSmoothScroll();
  
  // Inicializar menú móvil
  initMobileMenu();
  
  // Cerrar menú al hacer clic en un enlace
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        document.querySelector('nav').classList.remove('active');
        document.querySelector('.nav-toggle').setAttribute('aria-expanded', 'false');
      }
    });
  });
  
  // Mejorar la experiencia táctil en móviles
  improveTouchExperience();
});

/**
 * Inicializa el año actual en el footer
 */
function initCurrentYear() {
  const yearElement = document.getElementById('y');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/**
 * Configura la animación de aparición de elementos al hacer scroll
 */
function initScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.18 });
  
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/**
 * Maneja el envío del formulario de contacto
 * @param {Event} e - El evento de envío del formulario
 */
function handleFormSubmit(e) {
  e.preventDefault();
  
  // Obtener los datos del formulario
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());
  
  // Aquí iría la lógica para enviar el formulario
  console.log('Formulario enviado:', data);
  
  // Mostrar mensaje de éxito
  const msgElement = document.getElementById('formMsg');
  if (msgElement) {
    msgElement.textContent = '¡Gracias! Tu mensaje ha sido enviado correctamente.';
    msgElement.style.color = 'var(--ok)';
    
    // Resetear el formulario
    e.target.reset();
    
    // Ocultar el mensaje después de 5 segundos
    setTimeout(() => {
      msgElement.textContent = '';
    }, 5000);
  }
}

/**
 * Configura el smooth scroll para enlaces internos
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Desplazamiento suave
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Ajuste para el header fijo
          behavior: 'smooth'
        });
        
        // Actualizar la URL sin recargar la página
        if (history.pushState) {
          history.pushState(null, null, targetId);
        } else {
          location.hash = targetId;
        }
      }
    });
  });
}

// Mobile menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const header = document.getElementById('main-header');

// Toggle mobile menu
function toggleMobileMenu() {
  const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
  mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
  mobileMenu.classList.toggle('hidden');
  document.body.style.overflow = isExpanded ? '' : 'hidden';
}

// Close mobile menu when clicking outside
function handleClickOutside(event) {
  if (!mobileMenu.contains(event.target) && !mobileMenuButton.contains(event.target)) {
    mobileMenuButton.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Add header background on scroll
function handleScroll() {
  if (window.scrollY > 20) {
    header.classList.add('bg-dark/95', 'shadow-lg');
    header.classList.remove('bg-transparent');
  } else {
    header.classList.remove('bg-dark/95', 'shadow-lg');
    header.classList.add('bg-transparent');
  }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      if (!mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu();
      }
    }
  });
});

// Initialize event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', toggleMobileMenu);
    document.addEventListener('click', handleClickOutside);
  }
  
  // Header scroll effect
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initialize header state
  
  // Close menu on window resize (if resized to desktop)
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      mobileMenuButton.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });
});
  /**
   * Navegación principal
   */
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav-primary');
    const navLinks = document.querySelectorAll('.nav-primary a');
    const body = document.body;
    let lastScroll = 0;
    let ticking = false;

    // Efecto de header al hacer scroll
    function updateHeaderOnScroll() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      
      // Cerrar menú móvil al hacer scroll
      if (window.innerWidth <= 992 && nav?.classList.contains('active')) {
        closeMobileMenu();
      }
      
      // Actualizar enlace activo basado en la posición de desplazamiento
      updateActiveLink();
      
      ticking = false;
    }

    // Actualizar enlace activo en la navegación
    function updateActiveLink() {
      const scrollPosition = window.scrollY + 100;
      
      document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-primary a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }

    // Abrir/cerrar menú móvil
    function toggleMobileMenu() {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      nav.classList.toggle('active');
      body.classList.toggle('nav-open');
      
      // Bloquear scroll cuando el menú está abierto
      if (!isExpanded) {
        body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
        document.documentElement.style.overflow = '';
      }
    }
    
    function closeMobileMenu() {
      navToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('active');
      body.classList.remove('nav-open');
      body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    // Event Listeners
    if (navToggle) {
      navToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        // Solo cerrar si es un enlace de la misma página
        if (link.getAttribute('href').startsWith('#')) {
          e.preventDefault();
          const targetId = link.getAttribute('href');
          const targetElement = document.querySelector(targetId);
          
          if (targetElement) {
            // Cerrar menú móvil si está abierto
            if (window.innerWidth <= 992) {
              closeMobileMenu();
            }
            
            // Scroll suave al elemento
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: 'smooth'
            });
            
            // Actualizar URL sin recargar la página
            history.pushState(null, '', targetId);
          }
        }
      });
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 992 && 
          !e.target.closest('.nav-primary') && 
          !e.target.closest('.nav-toggle') &&
          nav?.classList.contains('active')) {
        closeMobileMenu();
      }
    });
    
    // Manejar evento de scroll con throttling
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderOnScroll);
        ticking = true;
      }
    }, { passive: true });
    
    // Inicialización
    updateHeaderOnScroll();
    
    // Manejar el cambio de tamaño de la ventana
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > 992) {
          closeMobileMenu();
        }
      }, 250);
    });
    
    // Manejar la tecla Escape para cerrar el menú
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav?.classList.contains('active')) {
        closeMobileMenu();
        navToggle.focus();
      }
    });
  });


/**
 * Mejora la experiencia táctil en dispositivos móviles
 */
function improveTouchExperience() {
  // Agregar clase 'touchevents' al body para estilos específicos
  if ('ontouchstart' in window || navigator.maxTouchPoints) {
    document.body.classList.add('touchevents');
  }
  
  // Mejorar feedback táctil en botones y enlaces
  const interactiveElements = document.querySelectorAll('a, button, .cta, .chip, .card');
  
  interactiveElements.forEach(element => {
    // Prevenir el efecto de resaltado azul en iOS
    element.style.webkitTapHighlightColor = 'transparent';
    
    // Agregar clase activa al tocar
    element.addEventListener('touchstart', function() {
      this.classList.add('active-touch');
    }, { passive: true });
    
    // Remover clase activa al terminar el toque
    element.addEventListener('touchend', function() {
      this.classList.remove('active-touch');
    }, { passive: true });
    
    // Asegurar que se quite la clase si el toque se cancela
    element.addEventListener('touchcancel', function() {
      this.classList.remove('active-touch');
    }, { passive: true });
  });
  
  // Mejorar el desplazamiento suave en iOS
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Corregir el viewport en iOS al abrir/cerrar teclado
  let viewport = document.querySelector('meta[name="viewport"]');
  
  window.addEventListener('orientationchange', function() {
    viewport.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
  });
}

// Exportar funciones para uso en la consola si es necesario
window.CodeyApp = {
  initCurrentYear,
  initScrollReveal,
  handleFormSubmit,
  initSmoothScroll
};
