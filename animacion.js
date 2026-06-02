/* ==========================================================================
   INTERACCIONES Y ANIMACIONES PARA EL CUMPLEAÑOS DE KARLA IVETTE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ELEMENTOS DEL DOM
    const introOverlay = document.getElementById('intro-overlay');
    const btnComenzar = document.getElementById('btn-comenzar');
    const bgAudio = document.getElementById('bg-audio');
    const btnPlayPause = document.getElementById('btn-play-pause');
    const musicIcon = document.getElementById('music-icon');
    const btnAbrazo = document.getElementById('btn-abrazo');
    const hugMessage = document.getElementById('hug-message');
    const particlesContainer = document.getElementById('particles-container');

    // Ajustar volumen inicial de la música ambiental de fondo
    bgAudio.volume = 0.3;

    /* ==========================================================================
       1. PANTALLA DE BIENVENIDA & REPRODUCTOR DE AUDIO
       ========================================================================== */
    btnComenzar.addEventListener('click', () => {
        // Desvanecer la pantalla de introducción de forma elegante
        introOverlay.classList.add('hidden');
        
        // Iniciar la música de ambiente tras la interacción del usuario (evita bloqueos del navegador)
        playMusic();
        
        // Iniciar la lluvia constante de zorritos y detalles en segundo plano
        startParticleRain();
    });

    // Control manual de Play / Pause para la música flotante
    btnPlayPause.addEventListener('click', () => {
        if (bgAudio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    });

    function playMusic() {
        bgAudio.play().then(() => {
            musicIcon.className = 'fa-solid fa-compact-disc fa-spin'; // El ícono gira como un disco
            btnPlayPause.style.background = '#2ec4b6'; // Cambia al color turquesa vibrante
        }).catch(error => {
            console.log("Interacción requerida para reproducir audio ambiental:", error);
        });
    }

    function pauseMusic() {
        bgAudio.pause();
        musicIcon.className = 'fa-solid fa-music'; // Ícono vuelve a ser nota estática
        btnPlayPause.style.background = '#1b4d3e'; // Regresa al verde esmeralda profundo
    }

    /* ==========================================================================
       2. DINÁMICA DEL ABRAZO VIRTUAL (DÍA COMPLICADO)
       ========================================================================== */
    btnAbrazo.addEventListener('click', () => {
        // Revelar el mensaje sorpresa oculto
        hugMessage.classList.remove('hidden');
        
        // Lanzar una ráfaga masiva y festiva de corazones y chocolates por toda la pantalla
        for (let i = 0; i < 35; i++) {
            setTimeout(() => {
                createSingleParticle(true); // true activa el set de dulces y abrazos
            }, i * 45);
        }

        // Transformación estética del botón tras ser pulsado
        btnAbrazo.innerHTML = '¡Abrazo e inspiración enviados! 🥰🍫';
        btnAbrazo.style.background = '#2ec4b6';
        btnAbrazo.style.transform = 'scale(0.95)';
        btnAbrazo.style.pointerEvents = 'none'; // Deshabilita clics extras
    });

    /* ==========================================================================
       3. SISTEMA DE PARTÍCULAS FLOTANTES (Zorritos 🦊 y Detalles)
       ========================================================================== */
    const particlePool = ['🦊', '💚', '✨', '🍀', '🦊', '🌸'];

    function createSingleParticle(isHugBurst = false) {
        if (!particlesContainer) return;

        const particle = document.createElement('span');
        particle.classList.add('particle');
        
        // Si la animación proviene de la caja de abrazos, prioriza dulces y emociones
        if (isHugBurst) {
            const hugPool = ['💚', '🥰', '🍫', '✨', '🍪', '🥞'];
            particle.innerText = hugPool[Math.floor(Math.random() * hugPool.length)];
        } else {
            // De lo contrario, mantiene la lluvia ambiental con su obsesión por los zorritos
            particle.innerText = particlePool[Math.floor(Math.random() * particlePool.length)];
        }

        // Parámetros de aleatoriedad para un efecto orgánico y dinámico
        const randomLeft = Math.random() * 100; // Posición horizontal aleatoria (0% a 100% del ancho)
        const randomScale = Math.random() * (1.6 - 0.7) + 0.7; // Tamaños variados para dar profundidad
        const randomDuration = Math.random() * (8 - 4.5) + 4.5; // Velocidades de subida asíncronas

        particle.style.left = `${randomLeft}vw`;
        particle.style.fontSize = `${randomScale}rem`;
        particle.style.animationDuration = `${randomDuration}s`;

        // Insertar el elemento al contenedor
        particlesContainer.appendChild(particle);

        // Limpieza automática del DOM para optimizar memoria en celulares
        setTimeout(() => {
            particle.remove();
        }, randomDuration * 1000);
    }

    // Intervalo de renderizado para la lluvia ambiental de fondo
    function startParticleRain() {
        setInterval(() => {
            createSingleParticle(false);
        }, 650); // Genera un nuevo elemento cada 650ms
    }

    /* ==========================================================================
       4. EFECTO SCROLL REVEAL (Aparición fluida de elementos al deslizar)
       ========================================================================== */
    const animatedElements = document.querySelectorAll('.transition-up');

    const checkScrollReveal = () => {
        // Punto de activación óptimo calculado para pantallas móviles y de escritorio
        const triggerBottom = (window.innerHeight / 5) * 4.6;

        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                element.classList.add('appear'); // Inyecta la clase que dispara la transición CSS
            }
        });
    };

    // Escuchar el evento de desplazamiento en el navegador
    window.addEventListener('scroll', checkScrollReveal);
    
    // Ejecución preventiva inicial para cargar elementos que ya estén en el tope de pantalla
    setTimeout(checkScrollReveal, 400);
});