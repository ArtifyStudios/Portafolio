// Custom JavaScript for ArteCube 3D Portfolio

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
    
    // Project filtering
    const filterButtons = document.querySelectorAll('[data-filter]');
    const projectItems = document.querySelectorAll('.project-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            projectItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.classList.add('fade-in');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('fade-in');
                }
            });
        });
    });
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    const updateNavbar = function() {
        if (!navbar) { return; }
        navbar.classList.toggle('is-scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();
    
    // Add scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Contacto: entrada animada y envío real con Netlify Forms
    (function () {
        const sec = document.getElementById('contact');
        const form = sec && sec.querySelector('.ct-form');
        if (!form) { return; }
        const T = (s) => (window.ArtifyI18n ? ArtifyI18n.t(s) : s);
        const card = sec.querySelector('.ct-card');
        const done = sec.querySelector('.ct-done');
        const err = form.querySelector('.ct-err');
        const btn = form.querySelector('.ct-send');
        const btnTxt = btn.querySelector('.ct-send-txt');

        if ('IntersectionObserver' in window) {
            sec.classList.add('ct-ready');
            const io = new IntersectionObserver((en) => {
                if (en[0].isIntersecting) { sec.classList.add('ct-in'); io.disconnect(); }
            }, { threshold: 0.2 });
            io.observe(sec);
        }

        function fail(msg, field) {
            err.textContent = T(msg); err.hidden = false;
            if (field) { field.classList.add('is-bad'); field.focus(); }
        }
        form.addEventListener('input', (ev) => { ev.target.classList && ev.target.classList.remove('is-bad'); err.hidden = true; });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = form.querySelector('#name'), email = form.querySelector('#email'), msg = form.querySelector('#message');
            if (!name.value.trim()) { return fail('Escribe tu nombre.', name); }
            if (!isValidEmail(email.value.trim())) { return fail('Escribe un email válido.', email); }
            if (msg.value.trim().length < 10) { return fail('Cuéntame un poco sobre tu proyecto.', msg); }

            const data = new URLSearchParams(new FormData(form));
            btn.disabled = true; btn.classList.add('is-busy'); btnTxt.textContent = T('Enviando…');
            fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString() })
                .then((r) => { if (!r.ok) { throw new Error(r.status); } })
                .then(() => {
                    form.reset(); form.hidden = true; done.hidden = false; done.focus();
                })
                .catch(() => fail('No se pudo enviar. Revisa tu conexión o escríbeme por WhatsApp.'))
                .finally(() => { btn.disabled = false; btn.classList.remove('is-busy'); btnTxt.textContent = T('Enviar Mensaje'); });
        });

        sec.querySelector('.ct-again').addEventListener('click', () => {
            done.hidden = true; form.hidden = false; form.querySelector('#name').focus();
        });
    })();

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // (Se quitó el parallax que desplazaba todo el hero más rápido que el scroll: dejaba huecos y se sentía brusco.)
    
    // Instagram posts hover effect enhancement
    const instagramPosts = document.querySelectorAll('.instagram-post');
    instagramPosts.forEach(post => {
        post.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        post.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Project cards hover effect enhancement
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add loading animation to images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('fade-in');
        });
    });
    
    // (Se quitó la máquina de escribir del titular: movía los botones mientras escribía y solo afectaba al primer slide.
    //  Ahora el titular entra con una animación CSS al activarse cada slide.)
    
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    console.log('ArteCube 3D Portfolio loaded successfully!');
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

document.addEventListener('DOMContentLoaded', function() {
    const downloadBtn = document.querySelector('a[download="CV_Juan_Esteban_Piedrahita.pdf"]');
    
    if(downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            // Registrar la descarga en analytics (si tienes)
            // Ejemplo con Google Analytics:
            if(typeof gtag !== 'undefined') {
                gtag('event', 'download', {
                    'event_category': 'CV',
                    'event_label': 'CV descargado desde portafolio'
                });
            }
            
            // Opcional: abrir en nueva pestaña en lugar de descargar
            // e.preventDefault();
            // window.open(this.href, '_blank');
        });
    }
});

/* Clientes: carrusel de dos filas, interactivo */
(function () {
    const marquee = document.getElementById('clMarquee');
    if (!marquee) return;

    const originals = Array.from(marquee.querySelectorAll('.cl-card'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rows = [];
    let hover = false, focus = false, drag = null, justDragged = false;
    let speedFactor = 1, last = 0, raf = 0, visible = true, lastWidth = 0;

    function makeClone(node) {
        const c = node.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        c.tabIndex = -1;
        return c;
    }

    function apply(o) {
        o.x = ((o.x % o.w) + o.w) % o.w;
        o.track.style.transform = 'translate3d(' + (-o.x) + 'px,0,0)';
    }

    function build() {
        marquee.classList.add('cl-live');
        marquee.textContent = '';
        lastWidth = marquee.clientWidth;

        const wrap = document.createElement('div');
        wrap.className = 'cl-rows';

        // Reparte las marcas en dos filas (si hay pocas, una sola)
        const groups = originals.length > 3
            ? [originals.filter((_, i) => i % 2 === 0), originals.filter((_, i) => i % 2 === 1)]
            : [originals];

        rows = groups.map((items, r) => {
            const row = document.createElement('div');
            row.className = 'cl-row';
            const track = document.createElement('div');
            track.className = 'cl-track';
            items.forEach(n => track.appendChild(n));
            row.appendChild(track);
            wrap.appendChild(row);
            return { row, track, items, dir: r % 2 === 0 ? 1 : -1, speed: r % 2 === 0 ? 38 : 32, x: 0, w: 1 };
        });
        marquee.appendChild(wrap);

        if (reduce) return; // movimiento reducido: la fila se desliza a mano

        rows.forEach(o => {
            // Rellena hasta cubrir el ancho visible
            let guard = 0;
            while (o.track.offsetWidth < lastWidth + 60 && guard++ < 20) {
                o.items.forEach(n => o.track.appendChild(makeClone(n)));
            }
            // Segunda mitad idéntica = bucle perfecto
            Array.from(o.track.children).forEach(k => o.track.appendChild(makeClone(k)));
            o.w = o.track.offsetWidth / 2 || 1;
            o.x = o.dir > 0 ? 0 : o.w / 2;
            apply(o);
        });
    }

    function tick(t) {
        const dt = Math.min((t - last) / 1000, 0.05);
        last = t;
        const target = (hover || focus || drag) ? 0 : 1;
        speedFactor += (target - speedFactor) * Math.min(1, dt * 5);
        rows.forEach(o => {
            if (drag && drag.o === o && drag.moved) return;
            o.x += o.dir * o.speed * speedFactor * dt;
            apply(o);
        });
        raf = requestAnimationFrame(tick);
    }

    function start() {
        if (reduce || raf || !visible) return;
        last = performance.now();
        raf = requestAnimationFrame(tick);
    }
    function stop() {
        cancelAnimationFrame(raf);
        raf = 0;
    }

    // Recorta el espacio vacío de cada logo para que la marca se vea grande
    function loadImg(img) {
        return new Promise(res => {
            if (img.complete && img.naturalWidth) return res();
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
        });
    }
    function trim(img) {
        const w = img.naturalWidth, h = img.naturalHeight;
        if (!w || !h) return false;
        img.style.setProperty('--nw', w);
        img.style.setProperty('--nh', h);
        let d;
        try {
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            const ctx = c.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0);
            d = ctx.getImageData(0, 0, w, h).data; // falla si el navegador bloquea la lectura
        } catch (e) { return false; }
        // Fondo opaco solo si las 4 esquinas son del mismo color; si no, se usa la transparencia
        const px4 = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + w - 1) * 4];
        const br = d[0], bg = d[1], bb = d[2];
        const bgOpaque = px4.every(i => d[i + 3] >= 240 &&
            Math.abs(d[i] - br) + Math.abs(d[i + 1] - bg) + Math.abs(d[i + 2] - bb) < 24);
        let x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const i = (y * w + x) * 4;
                const isBg = d[i + 3] < 12 ||
                    (bgOpaque && Math.abs(d[i] - br) + Math.abs(d[i + 1] - bg) + Math.abs(d[i + 2] - bb) < 36);
                if (!isBg) {
                    if (x < x0) x0 = x; if (x > x1) x1 = x;
                    if (y < y0) y0 = y; if (y > y1) y1 = y;
                }
            }
        }
        if (x1 < 0) return true;
        const px = Math.round(w * 0.01), py = Math.round(h * 0.01);
        x0 = Math.max(0, x0 - px); y0 = Math.max(0, y0 - py);
        x1 = Math.min(w - 1, x1 + px); y1 = Math.min(h - 1, y1 + py);
        const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
        if (cw >= w * 0.96 && ch >= h * 0.96) return true; // ya estaba ajustado
        const out = document.createElement('canvas');
        out.width = cw; out.height = ch;
        out.getContext('2d').drawImage(img, x0, y0, cw, ch, 0, 0, cw, ch);
        try { img.src = out.toDataURL('image/png'); } catch (e) { return false; }
        img.style.setProperty('--nw', cw);
        img.style.setProperty('--nh', ch);
        return true;
    }
    function prepare() {
        const jobs = originals.map(card => {
            const img = card.querySelector('img');
            if (!img) return Promise.resolve();
            return loadImg(img).then(() => {
                if (!trim(img)) card.classList.add('cl-zoom');
            });
        });
        return Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 4000))]);
    }

    let ready = false;
    marquee.classList.add('cl-wait');
    prepare().catch(() => {}).then(() => {
        build();
        ready = true;
        marquee.classList.remove('cl-wait');
        start();
    });

    // Solo se anima cuando la sección está en pantalla
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            visible = entries[0].isIntersecting;
            visible ? start() : stop();
        }, { threshold: 0 }).observe(marquee);
    }

    // Hover: el carrusel se frena y la tarjeta tiene un foco de luz que sigue al cursor
    marquee.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
    marquee.addEventListener('pointerleave', () => { hover = false; });
    marquee.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.cl-card');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });

    // Teclado: al enfocar una marca el carrusel se detiene
    marquee.addEventListener('focusin', () => { focus = true; });
    marquee.addEventListener('focusout', e => { focus = marquee.contains(e.relatedTarget); });

    // Arrastrar con el mouse o el dedo para mover la fila a mano
    if (!reduce) {
        marquee.addEventListener('pointerdown', e => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const rowEl = e.target.closest('.cl-row');
            const o = rows.find(r => r.row === rowEl);
            if (!o) return;
            justDragged = false;
            drag = { o, id: e.pointerId, startX: e.clientX, lastX: e.clientX, moved: false };
        });
        window.addEventListener('pointermove', e => {
            if (!drag || e.pointerId !== drag.id) return;
            if (Math.abs(e.clientX - drag.startX) > 6) drag.moved = true;
            if (drag.moved) {
                drag.o.x -= e.clientX - drag.lastX;
                apply(drag.o);
                marquee.classList.add('cl-dragging');
            }
            drag.lastX = e.clientX;
        });
        const endDrag = e => {
            if (!drag || e.pointerId !== drag.id) return;
            justDragged = drag.moved;
            drag = null;
            marquee.classList.remove('cl-dragging');
        };
        window.addEventListener('pointerup', endDrag);
        window.addEventListener('pointercancel', endDrag);
    }

    // Un arrastre no abre el enlace; las marcas con href="#" no saltan al inicio
    marquee.addEventListener('click', e => {
        const a = e.target.closest('a.cl-card');
        if (justDragged || (a && a.getAttribute('href') === '#')) {
            e.preventDefault();
            e.stopPropagation();
        }
        justDragged = false;
    }, true);
    marquee.addEventListener('dragstart', e => e.preventDefault());

    // Recalcula al cambiar el ancho de la ventana
    let rt;
    window.addEventListener('resize', () => {
        clearTimeout(rt);
        rt = setTimeout(() => {
            if (ready && Math.abs(marquee.clientWidth - lastWidth) > 4) build();
        }, 250);
    });
})();
/* Fin clientes */

// hero seccion

// Hero Horizontal Carousel with Animated Text

document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.getElementById('heroCarousel');
    const textElements = document.querySelectorAll('.text-animated');
    
    // Initialize carousel
    const HERO_INTERVAL = 6000; // ms por slide (el mismo valor mueve la línea de tiempo)
    const bsCarousel = new bootstrap.Carousel(carousel, {
        interval: HERO_INTERVAL,
        wrap: true,
        touch: true,
        pause: false // la pausa (mouse, botón, pestaña oculta) la gestiona este script para que la línea de tiempo no se desincronice
    });
    
    // Text animation function
    function animateText(element) {
        const texts = JSON.parse(element.dataset.texts);
        let currentIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = '';
        
        function typeText() {
            const fullText = texts[currentIndex];
            
            if (isDeleting) {
                currentText = fullText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentText = fullText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            element.textContent = currentText;
            
            let typeSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && charIndex === fullText.length) {
                // Pause at end of word
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                currentIndex = (currentIndex + 1) % texts.length;
                typeSpeed = 500;
            }
            
            setTimeout(typeText, typeSpeed);
        }
        
        typeText();
    }
    
    // Initialize text animations for all slides
    function initializeTextAnimations() {
        textElements.forEach((element, index) => {
            // Start animation with a delay for each slide
            setTimeout(() => {
                animateText(element);
            }, index * 1000);
        });
    }
    
    // Start text animations
    initializeTextAnimations();
    
    // Restart text animation when slide changes
    carousel.addEventListener('slid.bs.carousel', function(e) {
        const activeSlide = e.relatedTarget;
        const textElement = activeSlide.querySelector('.text-animated');
        
        if (textElement) {
            // Reset and restart animation for the active slide
            setTimeout(() => {
                animateText(textElement);
            }, 500);
        }
    });
    
    // ---- Controles del hero: línea de tiempo, contador, pausa y teclado ----
    const bars = Array.from(carousel.querySelectorAll('.carousel-indicators [data-bs-slide-to]'));
    const countNow = carousel.querySelector('.hero-count__now');
    const countAll = carousel.querySelector('.hero-count__all');
    const pauseBtn = carousel.querySelector('.hero-pause');
    const pad2 = n => String(n).padStart(2, '0');
    const totalSlides = carousel.querySelectorAll('.carousel-item').length;
    let current = 0;
    let userPaused = false;   // pausa pedida con el botón (o por "reducir movimiento")
    let hovering = false;     // el mouse está encima del hero

    carousel.style.setProperty('--hero-fill', HERO_INTERVAL + 'ms');
    if (countAll) countAll.textContent = '/ ' + pad2(totalSlides);

    function restartFill() {
        const bar = bars[current] && bars[current].querySelector('.hero-ch-bar');
        if (!bar) return;
        bar.classList.remove('run');
        void bar.offsetWidth;        // fuerza reflow para reiniciar la animación
        bar.classList.add('run');
    }
    function holdAuto() {
        bsCarousel.pause();
        carousel.classList.add('is-paused');
    }
    function resumeAuto() {
        if (userPaused || hovering || document.hidden) return;
        bsCarousel.cycle();          // el temporizador de Bootstrap vuelve a empezar desde cero…
        carousel.classList.remove('is-paused');
        restartFill();               // …y la línea de tiempo también
    }
    function syncPauseBtn() {
        if (!pauseBtn) return;
        const icon = pauseBtn.querySelector('i');
        if (icon) icon.className = 'bi ' + (userPaused ? 'bi-play-fill' : 'bi-pause-fill');
        pauseBtn.setAttribute('aria-label', userPaused ? 'Reanudar presentación' : 'Pausar presentación');
    }

    carousel.addEventListener('slide.bs.carousel', function(e) {
        current = e.to;
        bars.forEach(function(b, i) {
            b.classList.toggle('is-done', i < current);
            const bar = b.querySelector('.hero-ch-bar');
            if (bar) bar.classList.remove('run');
        });
        if (countNow) countNow.textContent = pad2(current + 1);
        restartFill();
    });

    // Pausa al pasar el mouse (solo mouse: en táctil un toque no debe dejar el carrusel pegado en pausa)
    carousel.addEventListener('pointerenter', function(e) {
        if (e.pointerType !== 'mouse') return;
        hovering = true;
        holdAuto();
    });
    carousel.addEventListener('pointerleave', function(e) {
        if (e.pointerType !== 'mouse') return;
        hovering = false;
        resumeAuto();
    });

    // Botón de pausa / reanudar
    if (pauseBtn) {
        pauseBtn.addEventListener('click', function() {
            userPaused = !userPaused;
            syncPauseBtn();
            if (userPaused) { holdAuto(); } else { resumeAuto(); }
        });
    }

    // Quien pidió "reducir movimiento" no recibe un carrusel que avanza solo
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        userPaused = true;
        syncPauseBtn();
        holdAuto();
    }

    // Teclado: flechas solo con el hero a la vista y sin escribir en un campo.
    // (Antes la barra espaciadora estaba secuestrada en TODA la página: no dejaba escribir espacios en formularios ni hacer scroll con ella.)
    let heroInView = true;
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function(entries) { heroInView = entries[0].isIntersecting; }, { threshold: 0.35 }).observe(carousel);
    }
    document.addEventListener('keydown', function(e) {
        if (!heroInView || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
        if (e.key === 'ArrowLeft') { bsCarousel.prev(); }
        else if (e.key === 'ArrowRight') { bsCarousel.next(); }
    });
    
    // Touch/swipe support enhancement
    let startX = 0;
    let endX = 0;
    
    carousel.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
    }, { passive: true });
    
    carousel.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                bsCarousel.next();
            } else {
                bsCarousel.prev();
            }
        }
    }
    
    // Pausa cuando la pestaña no está visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) { holdAuto(); } else { resumeAuto(); }
    });
    
    // Smooth scroll for CTA buttons
    const ctaButtons = document.querySelectorAll('.hero-content a[href^="#"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Línea de tiempo: el primer tramo empieza a llenarse (la barra roja fina del borde inferior ya no existe)
    restartFill();
    
    // Performance optimization
    const images = carousel.querySelectorAll('.hero-bg-img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
    
    console.log('Hero horizontal carousel with animated text initialized!');
});

// Export functions for external use
window.HeroCarousel = {
    next: () => {
        const carousel = bootstrap.Carousel.getInstance(document.getElementById('heroCarousel'));
        carousel.next();
    },
    prev: () => {
        const carousel = bootstrap.Carousel.getInstance(document.getElementById('heroCarousel'));
        carousel.prev();
    },
    pause: () => {
        const carousel = bootstrap.Carousel.getInstance(document.getElementById('heroCarousel'));
        carousel.pause();
    },
    cycle: () => {
        const carousel = bootstrap.Carousel.getInstance(document.getElementById('heroCarousel'));
        carousel.cycle();
    }
};

//hero section

//cursos section

// Courses Section Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Course Filtering
    const filterButtons = document.querySelectorAll('.course-categories .btn');
    const courseItems = document.querySelectorAll('.course-item');
    
    // Initialize Isotope/filtering functionality
    function initializeFiltering() {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get filter value
                const filterValue = this.getAttribute('data-filter');
                
                // Filter courses
                courseItems.forEach(item => {
                    if (filterValue === 'all') {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        if (item.getAttribute('data-category') === filterValue) {
                            item.style.display = 'block';
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'translateY(0)';
                            }, 50);
                        } else {
                            item.style.opacity = '0';
                            item.style.transform = 'translateY(20px)';
                            setTimeout(() => {
                                item.style.display = 'none';
                            }, 300);
                        }
                    }
                });
            });
        });
    }
    
    // Initialize filtering
    initializeFiltering();
    
    // Filtro desde la URL (enlaces del footer): cursos.html?software=maya
    const presetFilter = new URLSearchParams(location.search).get('software');
    if (presetFilter && /^[a-z-]+$/.test(presetFilter)) {
        const presetBtn = document.querySelector('.course-categories .btn[data-filter="' + presetFilter + '"]');
        if (presetBtn) presetBtn.click();
    }
    
    // Course Card Hover Effects
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.querySelector('.card-img-top').style.transform = 'scale(1.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.querySelector('.card-img-top').style.transform = 'scale(1)';
        });
    });
    
    // Lazy Loading for Course Images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('.card-img-top').forEach(img => {
            if (img.getAttribute('data-src')) {
                imageObserver.observe(img);
            }
        });
    }
    
    // Course Rating Hover Effect
    const ratingElements = document.querySelectorAll('.course-rating');
    
    ratingElements.forEach(rating => {
        rating.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        rating.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Smooth Scroll for Course Links
    const courseLinks = document.querySelectorAll('.course-card .btn');
    
    courseLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // This would be replaced with actual course link behavior
            // For demo purposes, we're just preventing default
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                
                // Show a demo modal or alert
                alert(window.ArtifyI18n ? ArtifyI18n.t('¡Enlace al curso! Aquí se abriría la página del curso.') : '¡Enlace al curso! Aquí se abriría la página del curso.');
            }
        });
    });
    
    // Animation on Scroll for Benefits
    function animateBenefits() {
        const benefitCards = document.querySelectorAll('.benefit-card');
        
        if ('IntersectionObserver' in window) {
            const benefitObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                        benefitObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            
            benefitCards.forEach(card => {
                benefitObserver.observe(card);
            });
        } else {
            // Fallback for browsers that don't support IntersectionObserver
            benefitCards.forEach(card => {
                card.classList.add('animated');
            });
        }
    }
    
    // Initialize benefit animations
    animateBenefits();
    
    // Add CSS for animated benefits
    const style = document.createElement('style');
    style.textContent = `
        .benefit-card {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .benefit-card.animated {
            opacity: 1;
            transform: translateY(0);
        }
        
        .benefit-card:nth-child(1).animated { transition-delay: 0.1s; }
        .benefit-card:nth-child(2).animated { transition-delay: 0.3s; }
        .benefit-card:nth-child(3).animated { transition-delay: 0.5s; }
    `;
    document.head.appendChild(style);
    
    // Course View All Button Effect
    const viewAllButton = document.querySelector('.courses-section .btn-outline-purple.btn-lg');
    
    if (viewAllButton) {
        viewAllButton.addEventListener('mouseenter', function() {
            this.innerHTML = 'Explorar Catálogo Completo <i class="bi bi-arrow-right ms-2"></i>';
        });
        
        viewAllButton.addEventListener('mouseleave', function() {
            this.innerHTML = 'Ver Todos los Cursos <i class="bi bi-grid-3x3-gap ms-2"></i>';
        });
    }
    
    console.log('Courses section initialized successfully!');
});

// cursos section

// Footer section

// Modern Footer Functionality

document.addEventListener('DOMContentLoaded', function() {
    
    // Back to Top Button
    const backToTopButton = document.getElementById('backToTop');
    
    function toggleBackToTopButton() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    }
    
    // Show/hide back to top button on scroll
    window.addEventListener('scroll', toggleBackToTopButton);
    
    // Smooth scroll to top
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const submitButton = this.querySelector('button[type="submit"]');
            const email = emailInput.value.trim();
            
            if (email) {
                // Disable button and show loading state
                submitButton.disabled = true;
                submitButton.innerHTML = '<i class="bi bi-hourglass-split"></i>';
                
                // Simulate API call
                setTimeout(() => {
                    // Success state
                    submitButton.innerHTML = '<i class="bi bi-check-lg"></i>';
                    submitButton.style.background = '#10b981';
                    emailInput.value = '';
                    
                    // Show success message
                    showNotification('¡Gracias por suscribirte! Te mantendremos informado.', 'success');
                    
                    // Reset button after 2 seconds
                    setTimeout(() => {
                        submitButton.disabled = false;
                        submitButton.innerHTML = '<i class="bi bi-send"></i>';
                        submitButton.style.background = '';
                    }, 2000);
                }, 1500);
            }
        });
    }
    
    // Smooth scrolling for footer links
    const footerLinks = document.querySelectorAll('.footer-links a[href^="#"]');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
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
    
    // Contact links functionality
    const contactLinks = document.querySelectorAll('.contact-value[href^="mailto"], .contact-value[href^="tel"]');
    
    contactLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Add a subtle animation when clicked
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Social links tracking (for analytics)
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // For demo purposes, prevent default and show alert
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                
                const platform = this.getAttribute('aria-label');
                showNotification(window.ArtifyI18n ? ArtifyI18n.t('Redirigiendo a {0}...', [platform]) : `Redirigiendo a ${platform}...`, 'info');
                
                // In a real implementation, you would track this event
                // gtag('event', 'social_click', { platform: platform });
            }
        });
    });
    
    // Animate stats on scroll
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalNumber = target.textContent;
                    const number = parseInt(finalNumber.replace(/\D/g, ''));
                    const suffix = finalNumber.replace(/\d/g, '');
                    
                    animateNumber(target, 0, number, suffix, 2000);
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => {
            observer.observe(stat);
        });
    }
    
    function animateNumber(element, start, end, suffix, duration) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 16);
    }
    
    // Initialize stats animation
    animateStats();
    
    // Footer background elements animation
    function initBackgroundAnimation() {
        const bgElements = document.querySelectorAll('.bg-element');
        
        bgElements.forEach((element, index) => {
            // Random movement on mouse move
            document.addEventListener('mousemove', (e) => {
                const x = (e.clientX / window.innerWidth) * 10;
                const y = (e.clientY / window.innerHeight) * 10;
                
                element.style.transform = `translate(${x * (index + 1)}px, ${y * (index + 1)}px) rotate(${x}deg)`;
            });
        });
    }
    
    // Initialize background animation
    initBackgroundAnimation();
    
    // Notification system
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="bi bi-${getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }
    
    function getNotificationIcon(type) {
        switch (type) {
            case 'success': return 'check-circle-fill';
            case 'error': return 'exclamation-triangle-fill';
            case 'warning': return 'exclamation-circle-fill';
            default: return 'info-circle-fill';
        }
    }
    
    function getNotificationColor(type) {
        switch (type) {
            case 'success': return '#10b981';
            case 'error': return '#ef4444';
            case 'warning': return '#f59e0b';
            default: return '#3b82f6';
        }
    }
    
    // Lazy loading for footer images (if any)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Performance optimization: Pause animations when page is not visible
    document.addEventListener('visibilitychange', function() {
        const bgElements = document.querySelectorAll('.bg-element');
        
        if (document.hidden) {
            bgElements.forEach(element => {
                element.style.animationPlayState = 'paused';
            });
        } else {
            bgElements.forEach(element => {
                element.style.animationPlayState = 'running';
            });
        }
    });
    
    console.log('Modern footer initialized successfully!');
});

// Export functions for external use
window.FooterUtils = {
    scrollToTop: () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    subscribeNewsletter: (email) => {
        // This would integrate with your newsletter service
        console.log('Newsletter subscription:', email);
        return Promise.resolve({ success: true });
    }
};

// Footer section

// Project section

// Featured Project Gallery Functionality
// Las imágenes se leen del HTML (.fx-source). Aquí no hay que escribir ninguna ruta.
document.addEventListener('DOMContentLoaded', function () {
    var box = document.querySelector('#featured-project .fx-gallery');
    if (!box) return;
    var shots = [].map.call(box.querySelectorAll('.fx-source img'), function (im) {
        return { src: im.getAttribute('src'), title: im.dataset.title || im.alt, alt: im.alt };
    });
    if (!shots.length) return;
    var cur = 0;

    function el(tag, cls, parent) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (parent) parent.appendChild(n);
        return n;
    }
    function button(cls, label, icon, parent, action) {
        var b = el('button', cls, parent);
        b.type = 'button';
        b.setAttribute('aria-label', label);
        if (icon) el('i', 'bi ' + icon, b);
        b.addEventListener('click', action);
        return b;
    }
    function picture(shot, parent) {
        var im = el('img', '', parent);
        im.src = shot.src;
        im.alt = shot.alt;
        im.loading = 'lazy';
        im.draggable = false;
        return im;
    }
    function strip(parent) {
        var s = el('div', 'fx-strip', parent);
        shots.forEach(function (shot, i) {
            picture(shot, button('fx-thumb', shot.title, '', s, function () { show(i); }));
        });
        return s;
    }
    function swipe(node) {
        var x = null;
        node.addEventListener('touchstart', function (e) { x = e.changedTouches[0].clientX; }, { passive: true });
        node.addEventListener('touchend', function (e) {
            var d = e.changedTouches[0].clientX - x;
            if (Math.abs(d) > 45) show(cur + (d < 0 ? 1 : -1));
        }, { passive: true });
    }

    // ---- Escenario principal ----
    var stage = el('div', 'fx-stage', box);
    var main = picture(shots[0], button('fx-open', 'Galería Completa del Proyecto', '', stage, function () { open(false); }));
    button('fx-nav fx-prev', 'Anterior', 'bi-chevron-left', stage, function () { show(cur - 1); });
    button('fx-nav fx-next', 'Siguiente', 'bi-chevron-right', stage, function () { show(cur + 1); });
    var bar = el('div', 'fx-bar', box);
    var name = el('p', 'fx-name', bar);
    var count = el('span', 'fx-count', bar);
    var all = button('fx-all', 'Galería Completa del Proyecto', 'bi-grid', bar, function () { open(true); });
    el('span', '', all).textContent = 'Galería Completa del Proyecto';
    var mainStrip = strip(box);
    swipe(stage);

    // ---- Galería a pantalla completa ----
    var dlg = el('dialog', 'fx-lightbox', document.body);
    dlg.setAttribute('aria-label', 'Galería Completa del Proyecto');
    var top = el('div', 'fx-lb-top', dlg);
    var lbName = el('p', 'fx-name', top);
    var lbCount = el('span', 'fx-count', top);
    var toggle = button('fx-icon', 'Galería Completa del Proyecto', 'bi-grid', top, function () {
        setGrid(!dlg.classList.contains('is-grid'));
    });
    button('fx-icon', 'Cerrar', 'bi-x-lg', top, function () { dlg.close(); });
    var view = el('div', 'fx-lb-view', dlg);
    var big = picture(shots[0], view);
    button('fx-nav fx-prev', 'Anterior', 'bi-chevron-left', view, function () { show(cur - 1); });
    button('fx-nav fx-next', 'Siguiente', 'bi-chevron-right', view, function () { show(cur + 1); });
    var lbStrip = strip(dlg);
    var grid = el('div', 'fx-grid', dlg);
    shots.forEach(function (shot, i) {
        var card = button('fx-card', shot.title, '', grid, function () { show(i); setGrid(false); });
        picture(shot, card);
        el('span', '', card).textContent = shot.title;
    });
    swipe(view);

    function setGrid(on) {
        dlg.classList.toggle('is-grid', on);
        toggle.setAttribute('aria-pressed', on);
        if (!on) center(lbStrip);
    }
    function open(asGrid) {
        dlg.showModal();
        document.documentElement.style.overflow = 'hidden';
        setGrid(asGrid);
    }
    dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });

    function center(s) {
        var t = s.children[cur];
        s.scrollTo({ left: t.offsetLeft - (s.clientWidth - t.clientWidth) / 2, behavior: 'smooth' });
    }
    function show(i) {
        cur = (i + shots.length) % shots.length;
        var shot = shots[cur];
        [main, big].forEach(function (im) {
            im.src = shot.src;
            im.alt = shot.alt;
            if (im.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
                im.animate([{ opacity: .25 }, { opacity: 1 }], 350);
            }
        });
        name.textContent = lbName.textContent = shot.title;
        count.textContent = lbCount.textContent = (cur + 1) + ' / ' + shots.length;
        [mainStrip, lbStrip].forEach(function (s) {
            [].forEach.call(s.children, function (t, n) { t.setAttribute('aria-current', n === cur); });
            center(s);
        });
    }

    // Flechas del teclado: solo con el foco en la galería
    [box, dlg].forEach(function (node) {
        node.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
            if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
        });
    });
    show(0);
});

document.addEventListener('DOMContentLoaded', function () {
    // Animation on Scroll for Process Steps
    function animateProcessSteps() {
        const processSteps = document.querySelectorAll('.process-step');
        
        if ('IntersectionObserver' in window) {
            const processObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('animated');
                        }, index * 200);
                        processObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            
            processSteps.forEach(step => {
                processObserver.observe(step);
            });
        } else {
            // Fallback for browsers that don't support IntersectionObserver
            processSteps.forEach(step => {
                step.classList.add('animated');
            });
        }
    }
    
    // Initialize process steps animation
    animateProcessSteps();
    
    // Add CSS for animated process steps
    const style = document.createElement('style');
    style.textContent = `
        .process-step {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .process-step.animated {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});

// Project section

// habilidades section

// Skills Section Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Animate skill bars on scroll
    function animateSkillBars() {
        const skillItems = document.querySelectorAll('.skill-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillProgress = entry.target.querySelector('.skill-progress');
                    const targetWidth = skillProgress.getAttribute('data-width');
                    
                    setTimeout(() => {
                        skillProgress.style.width = targetWidth + '%';
                    }, 200);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        skillItems.forEach(item => {
            observer.observe(item);
        });
    }
    
    // Animate overview numbers
    function animateOverviewNumbers() {
        const overviewNumbers = document.querySelectorAll('.overview-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalText = target.textContent;
                    
                    // Extract number and suffix
                    const numberMatch = finalText.match(/[\d.]+/);
                    const number = numberMatch ? parseFloat(numberMatch[0]) : 0;
                    const suffix = finalText.replace(/[\d.]/g, '');
                    
                    animateNumber(target, 0, number, suffix, 2000);
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });
        
        overviewNumbers.forEach(number => {
            observer.observe(number);
        });
    }
    
    function animateNumber(element, start, end, suffix, duration) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                current = end;
                clearInterval(timer);
            }
            
            // Format number based on suffix
            let displayValue;
            if (suffix.includes('+')) {
                displayValue = Math.floor(current) + '+';
            } else if (current % 1 !== 0) {
                displayValue = current.toFixed(1) + suffix;
            } else {
                displayValue = Math.floor(current) + suffix;
            }
            
            element.textContent = displayValue;
        }, 16);
    }
    
    // Animate specialization stats
    function animateSpecializationStats() {
        const statNumbers = document.querySelectorAll('.specialization-stats .stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalText = target.textContent;
                    
                    // Extract number and suffix
                    const numberMatch = finalText.match(/[\d.]+/);
                    const number = numberMatch ? parseFloat(numberMatch[0]) : 0;
                    const suffix = finalText.replace(/[\d.]/g, '');
                    
                    animateNumber(target, 0, number, suffix, 1500);
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => {
            observer.observe(stat);
        });
    }
    
    // Add hover effects to skill items
    function addSkillHoverEffects() {
        const skillItems = document.querySelectorAll('.skill-item');
        
        skillItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                const skillProgress = this.querySelector('.skill-progress');
                skillProgress.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.3)';
            });
            
            item.addEventListener('mouseleave', function() {
                const skillProgress = this.querySelector('.skill-progress');
                skillProgress.style.boxShadow = '';
            });
        });
    }
    
    // Add click effects to creative skill cards
    function addCreativeSkillEffects() {
        const creativeCards = document.querySelectorAll('.creative-skill-card');
        
        creativeCards.forEach(card => {
            card.addEventListener('click', function() {
                // Add a pulse effect
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // Show skill details (could be expanded to show modal)
                const skillName = this.querySelector('h5').textContent;
                console.log(`Clicked on skill: ${skillName}`);
            });
        });
    }
    
    // Add certification hover effects
    function addCertificationEffects() {
        const certItems = document.querySelectorAll('.certification-item');
        
        certItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                const badge = this.querySelector('.cert-badge');
                badge.style.transform = 'scale(1.1) rotate(5deg)';
            });
            
            item.addEventListener('mouseleave', function() {
                const badge = this.querySelector('.cert-badge');
                badge.style.transform = '';
            });
        });
    }
    
    // Smooth scroll for CTA buttons
    function addSmoothScroll() {
        const ctaButtons = document.querySelectorAll('.skills-cta a[href^="#"]');
        
        ctaButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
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
    }
    
    // Add staggered animation to cards
    function addStaggeredAnimation() {
        const animatedElements = document.querySelectorAll('.skill-item, .creative-skill-card, .specialization-card, .certification-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }
    
    // Add skill filtering functionality
    function addSkillFiltering() {
        // This could be expanded to add filtering by skill type, level, etc.
        const skillCategories = document.querySelectorAll('.skills-category');
        
        skillCategories.forEach(category => {
            const header = category.querySelector('.category-header');
            header.style.cursor = 'pointer';
            
            header.addEventListener('click', function() {
                const content = category.querySelector('.skills-list, .creative-skills-grid');
                const isVisible = content.style.display !== 'none';
                
                content.style.display = isVisible ? 'none' : 'block';
                
                // Add rotation to icon
                const icon = this.querySelector('.category-icon');
                icon.style.transform = isVisible ? 'rotate(180deg)' : 'rotate(0deg)';
            });
        });
    }
    
    // Add skill search functionality
    function addSkillSearch() {
        // Create search input (could be added to HTML)
        const searchContainer = document.createElement('div');
        searchContainer.className = 'skill-search-container mb-4';
        searchContainer.innerHTML = `
            <div class="input-group">
                <input type="text" class="form-control" id="skillSearch" placeholder="Buscar habilidades...">
                <span class="input-group-text">
                    <i class="bi bi-search"></i>
                </span>
            </div>
        `;
        
        const skillsSection = document.querySelector('.skills-section .container');
        const mainContent = skillsSection.querySelector('.row.g-5');
        skillsSection.insertBefore(searchContainer, mainContent);
        
        const searchInput = document.getElementById('skillSearch');
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const skillItems = document.querySelectorAll('.skill-item, .creative-skill-card');
            
            skillItems.forEach(item => {
                const skillName = item.querySelector('h5').textContent.toLowerCase();
                const skillTags = Array.from(item.querySelectorAll('.skill-tag, .spec-skill'))
                    .map(tag => tag.textContent.toLowerCase());
                
                const matches = skillName.includes(searchTerm) || 
                    skillTags.some(tag => tag.includes(searchTerm));
                
                item.style.display = matches ? 'block' : 'none';
            });
        });
    }
    
    // Initialize all functions
    animateSkillBars();
    animateOverviewNumbers();
    animateSpecializationStats();
    addSkillHoverEffects();
    addCreativeSkillEffects();
    addCertificationEffects();
    addSmoothScroll();
    addStaggeredAnimation();
    
    // Optional features (uncomment to enable)
    // addSkillFiltering();
    // addSkillSearch();
    
    // Performance optimization for low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        const style = document.createElement('style');
        style.textContent = `
            .skill-progress::after {
                animation: none !important;
            }
            .skill-item,
            .creative-skill-card,
            .specialization-card,
            .certification-item {
                transition: none !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    console.log('Skills section initialized successfully!');
});

// Export utilities for external use
window.SkillsUtils = {
    animateSkillBar: (skillItem) => {
        const skillProgress = skillItem.querySelector('.skill-progress');
        const targetWidth = skillProgress.getAttribute('data-width');
        skillProgress.style.width = targetWidth + '%';
    },
    
    highlightSkill: (skillName) => {
        const skillItems = document.querySelectorAll('.skill-item, .creative-skill-card');
        skillItems.forEach(item => {
            const name = item.querySelector('h5').textContent;
            if (name.toLowerCase().includes(skillName.toLowerCase())) {
                item.style.background = 'rgba(139, 92, 246, 0.1)';
                item.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    },
    
    getSkillLevel: (skillName) => {
        const skillItems = document.querySelectorAll('.skill-item');
        for (let item of skillItems) {
            const name = item.querySelector('h5').textContent;
            if (name.toLowerCase().includes(skillName.toLowerCase())) {
                return item.querySelector('.skill-percentage').textContent;
            }
        }
        return null;
    }
};

// habilidades section

function adjustMobileScroll() {
    if (window.innerWidth <= 768) {
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.style.height = window.innerHeight + 'px';
        }
    }
}
window.addEventListener('resize', adjustMobileScroll);
window.addEventListener('load', adjustMobileScroll);

// Activar los tooltips y popovers
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
  return new bootstrap.Tooltip(tooltipTriggerEl)
});
document.head.appendChild(style);

/* ==========================================================
   TESTIMONIOS — render, marquee, contadores y spotlight
   Para agregar una opinión: súmala al arreglo TESTIMONIALS.
   ========================================================== */
(function () {
    var section = document.getElementById('testimonials');
    var marquee = document.getElementById('tmMarquee');
    if (!section || !marquee) return;
    section.classList.add('tm-js');

    // ⚠️ Las entradas con demo:true son EJEMPLOS para ver el diseño con más tarjetas.
    //    Reemplázalas por opiniones reales de tus clientes (o bórralas) antes de publicar.
    var TESTIMONIALS = [
        { name: 'Marcela Villamil Torres', role: 'Administradora de empresas', tag: 'Branding', rating: 5,
          text: 'Mucha creatividad y seriedad en la entrega de sus trabajos. Si quieres darle una excelente imagen corporativa a tu organización, recomiendo a Artify.' },
        { name: 'Camilo Restrepo', role: 'Fundador de cafetería', tag: 'Branding', rating: 5, demo: true,
          text: 'Necesitábamos un logo y terminamos con una identidad completa. Cada propuesta tenía un porqué detrás y eso se nota en el resultado final.' },
        { name: 'Valentina Ospina', role: 'Diseñadora de producto', tag: 'Render 3D', rating: 5, demo: true,
          text: 'Los renders de nuestro producto parecen sacados de una campaña internacional. Nos ahorraron una sesión de fotos completa.' },
        { name: 'Isabel Cortés Medina', role: 'Consultora en marketing digital', tag: 'Branding', rating: 5, featured: true,
          text: 'Me impresionó el nivel de profesionalismo y creatividad del equipo. Desde el primer contacto mostraron empatía, organización y dominio técnico. El resultado final superó nuestras expectativas y fue clave para lanzar nuestra marca al mercado.' },
        { name: 'Nicolas Barbosa Santana', role: 'Contador', tag: 'Branding', rating: 5,
          text: 'It is a great company, produces good logos and performs a very effective accompaniment. This company not only designs logos, also produce a great high quality brand design, also have other services just like photo montages and a very good 3D design, i recommend this company because helps me to start with my new company.' },
        { name: 'Andrés Mejía', role: 'Gerente de operaciones', tag: 'Proceso', rating: 5, demo: true,
          text: 'Comunicación clara en todo momento, avances constantes y cero sorpresas. Da gusto trabajar con alguien que respeta los tiempos del cliente.' },
        { name: 'Juliana Ríos', role: 'Directora de startup', tag: 'Animación', rating: 5, demo: true,
          text: 'La animación explicó en 40 segundos lo que nos tomaba una reunión entera. Nuestros inversionistas quedaron fascinados.' },
        { name: 'David Herrera Suárez', role: 'Arquitecto, Vértice Constructora', tag: 'Visualización 3D', rating: 5,
          text: 'Artify Studios no solo cumplió con lo prometido, sino que también aportó ideas valiosas que mejoraron mucho nuestro proyecto. El resultado en 3D fue espectacular, con una calidad visual que realmente marca la diferencia.' },
        { name: 'Natalia Rincón Álvarez', role: 'Directora Creativa, Hello Games', tag: 'Animación 3D', rating: 5, featured: true,
          text: 'El nivel de detalle en cada escena animada fue impresionante. Nos entregaron exactamente lo que queríamos, incluso antes del plazo acordado. Altamente recomendados para proyectos que requieren alto nivel técnico y estético.' },
        { name: 'Sebastián Cano', role: 'Ingeniero civil', tag: 'Visualización 3D', rating: 5, demo: true,
          text: 'Pasamos de un plano a poder recorrer el proyecto antes de construirlo. Los clientes lo entienden a la primera.' },
        { name: 'Paola Duque', role: 'Directora de mercadeo', tag: 'Fotomontaje', rating: 5, demo: true,
          text: 'Pedimos un montaje fotográfico para una campaña y el resultado fue tan realista que nadie notó que era digital.' },
        { name: 'Laura Gómez', role: 'Arquitecta, Espacios Futuros', tag: 'Visualización 3D', rating: 5,
          text: 'La capacidad de Artify Studios para convertir ideas abstractas en visualizaciones concretas es asombrosa. Su trabajo fue fundamental para que nuestro proyecto obtuviera visión 3D.' }
    ];

    if (TESTIMONIALS.some(function (t) { return t.demo; }) && window.console) {
        console.warn('[Testimonios] Hay opiniones de EJEMPLO (demo:true). Reemplázalas por reales antes de publicar.');
    }

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }
    function initials(name) {
        var p = name.trim().split(/\s+/);
        return (p[0][0] + (p.length > 1 ? p[1][0] : '')).toUpperCase();
    }
    function card(t) {
        var c = el('article', 'tm-card' + (t.featured ? ' tm-card--featured' : ''));
        var top = el('div', 'tm-top');
        var stars = el('div', 'tm-stars');
        stars.setAttribute('aria-label', t.rating + ' de 5 estrellas');
        for (var i = 0; i < t.rating; i++) stars.appendChild(el('i', 'bi bi-star-fill'));
        top.appendChild(stars);
        if (t.tag) top.appendChild(el('span', 'tm-tag', t.tag));
        c.appendChild(top);

        c.appendChild(el('p', 'tm-text', '\u201C' + t.text + '\u201D'));

        var a = el('div', 'tm-author');
        var info = el('div');
        info.appendChild(el('div', 'tm-name', t.name));
        info.appendChild(el('div', 'tm-role', t.role));
        a.appendChild(info);
        c.appendChild(a);
        return c;
    }
    function row(items, reverse) {
        var r = el('div', 'tm-row' + (reverse ? ' tm-row--rev' : ''));
        [0, 1].forEach(function (copy) {
            var frag = document.createDocumentFragment();
            items.forEach(function (t) {
                var c = card(t);
                if (copy) c.setAttribute('aria-hidden', 'true');
                frag.appendChild(c);
            });
            r.appendChild(frag);
        });
        // El segundo juego es el duplicado para el bucle infinito
        var kids = r.children, half = kids.length / 2;
        for (var i = half; i < kids.length; i++) kids[i].setAttribute('aria-hidden', 'true');
        r.setAttribute('aria-hidden', 'false');
        return r;
    }

    var r1 = TESTIMONIALS.filter(function (_, i) { return i % 2 === 0; });
    var r2 = TESTIMONIALS.filter(function (_, i) { return i % 2 === 1; });
    var row1 = row(r1, false), row2 = row(r2, true);
    marquee.appendChild(row1);
    marquee.appendChild(row2);

    // Velocidad constante sin importar cuántas tarjetas haya
    function setSpeed() {
        [row1, row2].forEach(function (r) {
            r.style.setProperty('--tm-speed', Math.max(30, (r.scrollWidth / 2) / 45) + 's');
        });
    }
    setSpeed();
    window.addEventListener('load', setSpeed);
    window.addEventListener('resize', setSpeed);

    // Estadísticas calculadas de los datos
    var avg = TESTIMONIALS.reduce(function (s, t) { return s + t.rating; }, 0) / TESTIMONIALS.length;
    var rec = TESTIMONIALS.filter(function (t) { return t.rating >= 4; }).length / TESTIMONIALS.length * 100;
    document.getElementById('tmStatAvg').setAttribute('data-count', avg.toFixed(1));
    document.getElementById('tmStatRec').setAttribute('data-count', Math.round(rec));

    // Spotlight que sigue al cursor
    marquee.addEventListener('pointermove', function (e) {
        var c = e.target.closest && e.target.closest('.tm-card');
        if (!c) return;
        var b = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - b.left) + 'px');
        c.style.setProperty('--my', (e.clientY - b.top) + 'px');
    });

    // Contadores
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function countUp() {
        section.querySelectorAll('[data-count]').forEach(function (n) {
            var end = parseFloat(n.getAttribute('data-count'));
            var dec = parseInt(n.getAttribute('data-decimals') || '0', 10);
            var suf = n.getAttribute('data-suffix') || '';
            if (reduce) { n.textContent = end.toFixed(dec) + suf; return; }
            var t0 = null, dur = 1600;
            (function step(ts) {
                if (!t0) t0 = ts;
                var p = Math.min((ts - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
                n.textContent = (end * eased).toFixed(dec) + suf;
                if (p < 1) requestAnimationFrame(step);
            })(performance.now());
        });
    }

    // Aparición al entrar en pantalla
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) {
                section.classList.add('tm-in');
                countUp();
                io.disconnect();
            }
        }, { threshold: 0.15 });
        io.observe(section);
    } else {
        section.classList.add('tm-in');
        countUp();
    }
})();

// ===== Header: menús desplegables =====
// Escritorio: se abren con CSS (hover / foco de teclado).
// Aquí: flecha en móvil, tecla Esc, clic fuera y filtro de proyectos desde la URL.
document.addEventListener('DOMContentLoaded', function () {
    var subs = document.querySelectorAll('.nav-modern .has-sub');
    if (!subs.length) { return; }

    function closeAll(except) {
        subs.forEach(function (li) {
            if (li === except) { return; }
            li.classList.remove('is-open');
            var b = li.querySelector('.sub-toggle');
            if (b) { b.setAttribute('aria-expanded', 'false'); }
        });
    }

    subs.forEach(function (li) {
        var btn = li.querySelector('.sub-toggle');
        if (!btn) { return; }
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            var open = !li.classList.contains('is-open');
            closeAll(li);
            li.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    });

    document.addEventListener('click', function (e) {
        if (!e.target.closest || !e.target.closest('.has-sub')) { closeAll(); }
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeAll();
            if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.has-sub')) {
                document.activeElement.blur();
            }
        }
    });

    // Filtro desde la URL (menú del header): proyectos.html?categoria=modelado
    var cat = new URLSearchParams(location.search).get('categoria');
    if (cat && /^[a-z0-9-]+$/i.test(cat) && document.querySelector('.project-item')) {
        var presetBtn = document.querySelector('[data-filter="' + cat + '"]');
        if (presetBtn) { presetBtn.click(); }
    }
});
