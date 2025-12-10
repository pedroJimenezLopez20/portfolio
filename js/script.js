document.addEventListener('DOMContentLoaded', function() {
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Botón de volver arriba
    const botonVolverArriba = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', function() {
        // Mostrar/ocultar botón de volver arriba
        if (window.pageYOffset > 300) {
            botonVolverArriba.classList.add('visible');
        } else {
            botonVolverArriba.classList.remove('visible');
        }
        
        // Resaltar enlace de navegación activo
        const secciones = document.querySelectorAll('section');
        const enlacesNavegacion = document.querySelectorAll('nav a');
        
        let actual = '';
        secciones.forEach(seccion => {
            const inicioSeccion = seccion.offsetTop;
            const alturaSeccion = seccion.clientHeight;
            if (pageYOffset >= (inicioSeccion - 200)) {
                actual = seccion.getAttribute('id');
            }
        });

        enlacesNavegacion.forEach(enlace => {
            enlace.classList.remove('active');
            if (enlace.getAttribute('href') === `#${actual}`) {
                enlace.classList.add('active');
            }
        });
    });

    // Manejo del formulario de contacto
    const formularioContacto = document.getElementById('contact-form');
    if (formularioContacto) {
        formularioContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí iría la lógica para enviar el formulario
            const datosFormulario = new FormData(formularioContacto);
            const valoresFormulario = Object.fromEntries(datosFormulario.entries());
            
            // Simulación de envío
            console.log('Datos del formulario:', valoresFormulario);
            
            // Mostrar mensaje de éxito
            alert('¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.');
            formularioContacto.reset();
        });
    }

    // Animación de carga suave
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });

    // Efecto de carga para las secciones al hacer scroll
    const opcionesObservador = {
        threshold: 0.1
    };

    const observador = new IntersectionObserver(function(entradas, observador) {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.style.opacity = '1';
                entrada.target.style.transform = 'translateY(0)';
            }
        });
    }, opcionesObservador);

    // Aplicar observador a las secciones
    const secciones = document.querySelectorAll('section');
    secciones.forEach(seccion => {
        seccion.style.opacity = '0';
        seccion.style.transform = 'translateY(20px)';
        seccion.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observador.observe(seccion);
    });

    // Inicializar la primera sección
    if (secciones.length > 0) {
        secciones[0].style.opacity = '1';
        secciones[0].style.transform = 'translateY(0)';
    }
});
