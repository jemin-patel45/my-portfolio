/* =============================================
   JEMIN VAGHASIYA — PORTFOLIO SCRIPT
   ============================================= */

/* ----- Fix: scroll to top on every refresh ----- */
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

/* ----- Register GSAP plugins immediately ----- */
gsap.registerPlugin(ScrollTrigger);

/* =============================================
   PRELOADER
   ============================================= */
const preloader = document.getElementById('preloader');
const bar = document.querySelector('.preloader-bar');

/* Smooth deterministic fill — no random stalls, total ~1.3s */
gsap.to(bar, {
    width: '100%',
    duration: 0.55,
    ease: 'power2.inOut',
    onComplete: () => {
        gsap.to(preloader, {
            yPercent: -100,
            duration: 0.7,
            ease: 'expo.inOut',
            onComplete: () => {
                preloader.style.display = 'none';
                initAnimations();
            }
        });
    }
});

/* =============================================
   SCROLL PROGRESS BAR
   ============================================= */
const progressEl = document.createElement('div');
progressEl.id = 'scroll-progress';
document.body.appendChild(progressEl);

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressEl.style.width = ((scrolled / total) * 100) + '%';
}, { passive: true });

/* =============================================
   CUSTOM CURSOR
   ============================================= */
const dot = document.querySelector('#cursor-dot');
const circle = document.querySelector('#cursor-circle');
let mouseX = 0, mouseY = 0, circleX = 0, circleY = 0;
let cursorVisible = false;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
    if (!cursorVisible) {
        cursorVisible = true;
        dot.style.opacity = '1';
        circle.style.opacity = '1';
    }
}, { passive: true });

/* Hide cursor on initial load until mouse moves */
dot.style.opacity = '0';
circle.style.opacity = '0';

function animateCircle() {
    circleX += (mouseX - circleX) * 0.14;
    circleY += (mouseY - circleY) * 0.14;
    circle.style.left = circleX + 'px';
    circle.style.top = circleY + 'px';
    requestAnimationFrame(animateCircle);
}
animateCircle();

document.addEventListener('mouseover', (e) => {
    if (e.target && e.target.style) e.target.style.cursor = 'none';
});

function addHoverCursor(selector) {
    document.querySelectorAll(selector).forEach(el => {
        el.addEventListener('mouseenter', () => { dot.classList.add('hover'); circle.classList.add('hover'); });
        el.addEventListener('mouseleave', () => { dot.classList.remove('hover'); circle.classList.remove('hover'); });
    });
}
addHoverCursor('a, button, .project-card, .skill-pill, .about-card, .about-cta');

/* =============================================
   SNOW
   ============================================= */
function createSnowflakes() {
    const container = document.querySelector('.snow');
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 45; i++) {
        const f = document.createElement('div');
        f.className = 'snowflake';
        f.innerHTML = '❄';
        f.style.left = Math.random() * 100 + 'vw';
        f.style.animationDuration = (Math.random() * 9 + 5) + 's';
        f.style.animationDelay = (Math.random() * 12) + 's';
        f.style.fontSize = (Math.random() * 0.6 + 0.5) + 'em';
        fragment.appendChild(f);
    }
    container.appendChild(fragment);
}
createSnowflakes();

/* =============================================
   PAGE 1 — INTRO (runs after preloader)
   ============================================= */
function revealToSpan() {
    document.querySelectorAll('.reveal').forEach(elem => {
        const spanParent = document.createElement('span');
        const spanChild = document.createElement('span');
        spanParent.classList.add('parent');
        spanChild.classList.add('child');
        spanChild.innerHTML = elem.innerHTML;
        spanParent.appendChild(spanChild);
        elem.innerHTML = '';
        elem.appendChild(spanParent);
    });
}

function initPage1() {
    revealToSpan();

    const tl = gsap.timeline({ defaults: { ease: 'expo.inOut' } });

    /* 1. Text slides in right→left */
    tl.from('.parent .child span', {
        x: '100%',
        stagger: 0.18,
        duration: 0.9
    })
        /* 2. Text immediately exits upward — no extra delay */
        .to('.parent .child', {
            y: '-100%',
            duration: 0.75
        }, '-=0.1')
        /* 3. Dark overlay wipes up — starts as text begins exiting */
        .to('#fs', {
            height: 0,
            duration: 1.4
        }, '-=0.6')
        /* 4. Green bar sweeps up in sync with #fs */
        .to('#elem', {
            height: '100%',
            duration: 1.4
        }, '<')
        /* 5. Hero rises — overlaps the tail of the wipe */
        .to('#home', {
            height: '100%',
            duration: 1.3
        }, '-=0.9');
}

/* Nav and hero content fade in — timed to match the new faster timeline (~2.6s total) */
function initNav() {
    gsap.from('#nav a', {
        opacity: 0, y: -14,
        stagger: 0.08, duration: 0.5,
        ease: 'power3.out',
        delay: 2.6
    });
    gsap.from('.left', {
        opacity: 0, y: 24,
        duration: 0.7,
        ease: 'power3.out',
        delay: 2.75
    });
}

/* Home bg darkens on scroll */
function initHomeDarken() {
    gsap.to('#home', {
        backgroundColor: '#000',
        scrollTrigger: {
            trigger: 'body',
            start: 'top -25%',
            end: 'top -90%',
            scrub: 1.5
        }
    });
}

/* =============================================
   SECTION HEADER ANIMATION (reusable)
   ============================================= */
function animateSectionHeader(trigger) {
    gsap.from(trigger + ' .section-label', {
        opacity: 0, y: 20, duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger, start: 'top 82%', toggleActions: 'play none none none' }
    });
    gsap.from(trigger + ' .section-title', {
        opacity: 0, y: 28, duration: 0.8,
        ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger, start: 'top 82%', toggleActions: 'play none none none' }
    });

    /* Animated underline */
    ScrollTrigger.create({
        trigger,
        start: 'top 78%',
        onEnter: () => {
            const line = document.querySelector(trigger + ' .title-line');
            if (line) line.classList.add('active');
        }
    });
}

/* =============================================
   PAGE 2 — PROJECTS
   ============================================= */
function initPage2() {
    animateSectionHeader('#page2');

    /* Set initial state via JS (prevents flash on refresh) */
    gsap.set('.project-card', { opacity: 0, y: 50, scale: 0.97 });

    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.to(card, {
            opacity: 1, y: 0, scale: 1,
            duration: 0.85,
            delay: i * 0.12,
            ease: 'power3.out',
            clearProps: 'scale',   /* remove scale after animation completes */
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none'
            }
        });
    });

    /* Parallax image on featured card */
    gsap.to('.project-featured .project-img', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
            trigger: '.project-featured',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2
        }
    });
}

/* =============================================
   PAGE 3 — SKILLS
   ============================================= */
function initPage3() {
    animateSectionHeader('#page3');

    /* Set initial state via JS */
    gsap.set('.skill-pill', { opacity: 0, x: -28 });

    gsap.utils.toArray('.skill-pill').forEach((pill, i) => {
        gsap.to(pill, {
            opacity: 1, x: 0,
            duration: 0.65,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#page3',
                start: 'top 78%',
                toggleActions: 'play none none none'
            }
        });
    });

    /* Category labels */
    gsap.from('.skills-cat-label', {
        opacity: 0, x: -16, stagger: 0.12, duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#page3', start: 'top 80%' }
    });

    /* Skill bars */
    ScrollTrigger.create({
        trigger: '.skill-levels',
        start: 'top 82%',
        onEnter: () => {
            document.querySelectorAll('.level-fill').forEach(bar => {
                const w = bar.getAttribute('data-width');
                bar.style.width = w + '%';
                setTimeout(() => bar.classList.add('animated'), 900);
            });
        }
    });

    /* Stagger bar labels */
    gsap.from('.level-item', {
        opacity: 0, x: 20, stagger: 0.1, duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.skill-levels', start: 'top 84%' }
    });
}

/* =============================================
   PAGE 4 — ABOUT
   ============================================= */
function initPage4() {
    /* Set initial states via JS */
    gsap.set('.about-left', { opacity: 0, x: -50 });
    gsap.set('.about-right', { opacity: 0, x: 50 });

    gsap.to('.about-left', {
        opacity: 1, x: 0, duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#page4', start: 'top 78%' }
    });

    gsap.to('.about-right', {
        opacity: 1, x: 0, duration: 1,
        ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: '#page4', start: 'top 78%' }
    });

    /* About cards stagger */
    gsap.set('.about-card', { opacity: 0, y: 24 });
    gsap.to('.about-card', {
        opacity: 1, y: 0, stagger: 0.14, duration: 0.7,
        ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: '.about-right', start: 'top 82%' }
    });

    /* Counter animation */
    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-count'), 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 28));
        const iv = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = current;
            if (current >= target) clearInterval(iv);
        }, 45);
    }

    ScrollTrigger.create({
        trigger: '.about-stats',
        start: 'top 86%',
        once: true,
        onEnter: () => {
            document.querySelectorAll('.stat-number').forEach(animateCounter);
        }
    });
}

/* =============================================
   FOOTER
   ============================================= */
function initFooter() {
    gsap.set('#footer .footer-inner', { opacity: 0, y: 30 });
    gsap.to('#footer .footer-inner', {
        opacity: 1, y: 0, duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#footer', start: 'top 88%' }
    });
}

/* =============================================
   SMOOTH SECTION REVEAL (scrub parallax on section headings)
   ============================================= */
function initParallaxOrbs() {
    /* Gentle parallax on ambient orbs */
    gsap.utils.toArray('.orb').forEach(orb => {
        gsap.to(orb, {
            yPercent: -25,
            ease: 'none',
            scrollTrigger: {
                trigger: orb.closest('section') || orb.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 2
            }
        });
    });
}

/* =============================================
   MASTER INIT (called after preloader)
   ============================================= */
function initAnimations() {
    initPage1();
    initNav();
    initHomeDarken();
    initPage2();
    initPage3();
    initPage4();
    initFooter();
    initParallaxOrbs();

    /* Refresh ScrollTrigger after all animations set */
    ScrollTrigger.refresh();
}

/* =============================================
   FALLBACK: if page loads with preloader already done
   (e.g. bfcache) ensure animations still run
   ============================================= */
window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
        window.scrollTo(0, 0);
        ScrollTrigger.refresh();
    }
});