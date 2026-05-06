/* ================================================
   NEXWASH — Premium Car Wash & Detailing
   main.js — Complete JavaScript
   ================================================ */

'use strict';

// ================================================
// 1. PAGE LOADER
// ================================================
window.addEventListener('load', () => {
    const loader = document.getElementById('page-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1800);
    }
});

// ================================================
// 2. AOS (ANIMATE ON SCROLL) INIT
// ================================================
AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
});

// ================================================
// 3. SWIPER — HERO SLIDER
// ================================================
const heroSwiper = new Swiper('.hero-swiper', {
    loop: true,
    autoplay: {
        delay: 5500,
        disableOnInteraction: false,
    },
    effect: 'fade',
    fadeEffect: { crossFade: true },
    speed: 1000,
    pagination: {
        el: '.hero-swiper .swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.hero-swiper .swiper-button-next',
        prevEl: '.hero-swiper .swiper-button-prev',
    },
});

// ================================================
// 4. SWIPER — TESTIMONIALS
// ================================================
const testimonialSwiper = new Swiper('.testimonial-swiper', {
    loop: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    slidesPerView: 1,
    spaceBetween: 24,
    speed: 700,
    pagination: {
        el: '.testimonial-swiper .swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1100: { slidesPerView: 3 },
    },
});

// ================================================
// 5. STICKY HEADER
// ================================================
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ================================================
// 6. MOBILE HAMBURGER MENU
// ================================================
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
});

// Close on link click
mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
    });
});

// ================================================
// 7. SCROLL TO TOP BUTTON
// ================================================
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ================================================
// 8. ANIMATED COUNTER (HERO STATS)
// ================================================
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
    }
    requestAnimationFrame(update);
}

// Trigger counters when hero stats are visible
const statNums = document.querySelectorAll('.stat-num');
let countersStarted = false;
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            statNums.forEach(el => animateCounter(el));
        }
    });
}, { threshold: 0.3 });

const statsBar = document.querySelector('.hero-stats');
if (statsBar) statsObserver.observe(statsBar);

// ================================================
// 9. PROMO COUNTDOWN TIMER
// ================================================
function startCountdown() {
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 23);
    endTime.setMinutes(endTime.getMinutes() + 45);
    endTime.setSeconds(endTime.getSeconds() + 30);

    const timerEl = document.getElementById('countdown-timer');
    if (!timerEl) return;

    function update() {
        const now = new Date();
        const diff = endTime - now;

        if (diff <= 0) {
            timerEl.textContent = '00:00:00';
            return;
        }

        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);

        timerEl.textContent =
            String(h).padStart(2, '0') + ':' +
            String(m).padStart(2, '0') + ':' +
            String(s).padStart(2, '0');

        requestAnimationFrame(update);
    }
    update();
}
startCountdown();

// ================================================
// 10. BOOKING FORM — VALIDATION & SUBMISSION
// ================================================
const form = document.getElementById('nexwash-form');
const feedbackEl = document.getElementById('form-message');

if (form) {
    // Set min date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Clear previous errors
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        feedbackEl.classList.add('hidden');
        feedbackEl.className = 'form-feedback hidden';

        // Validation
        let valid = true;
        const fields = ['name', 'email', 'phone', 'car-model', 'date', 'service'];

        fields.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            if (!el.value.trim()) {
                el.classList.add('error');
                valid = false;
            }
        });

        // Email format validation
        const email = document.getElementById('email');
        if (email && email.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                email.classList.add('error');
                valid = false;
            }
        }

        // Phone format validation
        const phone = document.getElementById('phone');
        if (phone && phone.value.trim()) {
            const phoneVal = phone.value.trim().replace(/\s/g, '');
            const phoneRegex = /^(\+92|0)?3[0-9]{9}$/;
            if (!phoneRegex.test(phoneVal)) {
                phone.classList.add('error');
                valid = false;
            }
        }

        if (!valid) {
            feedbackEl.classList.remove('hidden');
            feedbackEl.classList.add('error');
            feedbackEl.textContent = '⚠️ Please fill in all required fields correctly.';
            return;
        }

        // Simulate submission
        const submitBtn = form.querySelector('.btn-submit');
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Submitting...';

        setTimeout(() => {
            form.reset();
            submitBtn.disabled = false;
            submitBtn.querySelector('span').textContent = 'Confirm Booking';

            feedbackEl.classList.remove('hidden');
            feedbackEl.classList.add('success');
            feedbackEl.textContent = '✅ Booking confirmed! We\'ve received your email and will contact you within 1 hour to confirm your appointment.';

            feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1200);
    });

    // Remove error on input
    form.querySelectorAll('input, select, textarea').forEach(el => {
        el.addEventListener('input', () => el.classList.remove('error'));
    });
}

// ================================================
// 11. ACTIVE NAV LINK (SCROLL SPY)
// ================================================
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.main-nav a');

const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { threshold: 0.35 });

sections.forEach(section => scrollSpyObserver.observe(section));

// ================================================
// 12. PACKAGE CARD INTERACTION
// ================================================
document.querySelectorAll('.package-card .btn-outline, .package-card .btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const tier = btn.closest('.package-card').querySelector('.package-tier');
        const serviceSel = document.getElementById('service');
        if (tier && serviceSel) {
            const tierText = tier.textContent.trim().toLowerCase();
            const optionMap = {
                'basic':   'basic-wash',
                'premium': 'premium-detailing',
                'elite':   'elite-package',
            };
            if (optionMap[tierText]) {
                serviceSel.value = optionMap[tierText];
            }
        }
    });
});

// ================================================
// 13. SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ================================================
// 14. GALLERY ITEM LIGHTBOX (SIMPLE)
// ================================================
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const overlay = item.querySelector('.gallery-overlay span');
        if (!img) return;

        const lightbox = document.createElement('div');
        lightbox.style.cssText = `
            position:fixed;inset:0;z-index:9000;
            background:rgba(0,0,0,0.92);
            display:flex;flex-direction:column;
            align-items:center;justify-content:center;
            cursor:pointer;padding:24px;
            animation:fadeIn 0.3s ease;
        `;

        const style = document.createElement('style');
        style.textContent = '@keyframes fadeIn{from{opacity:0}to{opacity:1}}';
        document.head.appendChild(style);

        const lightboxImg = document.createElement('img');
        lightboxImg.src = img.src;
        lightboxImg.style.cssText = `
            max-width:90vw;max-height:80vh;
            object-fit:contain;border-radius:12px;
            box-shadow:0 20px 60px rgba(0,0,0,0.6);
        `;

        const caption = document.createElement('p');
        caption.textContent = overlay ? overlay.textContent : '';
        caption.style.cssText = `
            color:#00BFFF;font-family:'Rajdhani',sans-serif;
            font-size:1.1rem;font-weight:700;letter-spacing:2px;
            margin-top:20px;text-transform:uppercase;
        `;

        lightbox.appendChild(lightboxImg);
        lightbox.appendChild(caption);
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        lightbox.addEventListener('click', () => {
            document.body.removeChild(lightbox);
            document.body.style.overflow = '';
            style.remove();
        });
    });
});

// ================================================
// 15. SERVICE CARD TILT EFFECT (DESKTOP)
// ================================================
if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `
                translateY(-8px)
                rotateY(${x * 8}deg)
                rotateX(${-y * 8}deg)
            `;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}
