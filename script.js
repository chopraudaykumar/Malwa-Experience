// ══════════════════════════════════════════════
//  MALWA HERITAGE TRAVELS — MAIN SCRIPT
// ══════════════════════════════════════════════

/* ─── Navbar scroll effect ─── */
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
});

/* ─── Hamburger menu ─── */
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
    });
});

/* ─── Active nav link on scroll ─── */
function updateActiveNavLink() {
    const sections = ['home', 'packages', 'destinations', 'services', 'booking'];
    let currentSection = 'home';
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
            currentSection = id;
        }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
}

/* ─── Hero slideshow ─── */
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function startSlideshow() {
    slideInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        goToSlide(parseInt(dot.dataset.index));
        startSlideshow();
    });
});

startSlideshow();

/* ─── Scroll Reveal ─── */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, i * 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

function applyReveal() {
    const targets = document.querySelectorAll(
        '.package-card, .dest-card, .service-card, .testi-card'
    );
    targets.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });
}

/* ─── Booking Form ─── */
const bookingForm = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Sending…';

    // Simulate API call
    setTimeout(() => {
        bookingForm.classList.add('hide');
        formSuccess.classList.add('show');
        // Scroll to form success
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1500);
});

/* ─── Set min date for travel date input ─── */
const travelDateInput = document.getElementById('travel-date');
if (travelDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    travelDateInput.min = `${yyyy}-${mm}-${dd}`;
}

/* ─── Smooth scroll for anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

/* ─── Counter animation for hero stats ─── */
function animateCounter(el, target, suffix = '') {
    const duration = 1800;
    const step = 16;
    const totalSteps = duration / step;
    let count = 0;
    const increment = target / totalSteps;
    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            count = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(count).toLocaleString() + suffix;
    }, step);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(document.querySelectorAll('.stat-num')[0], 5000, '+');
            animateCounter(document.querySelectorAll('.stat-num')[1], 12, '+');
            document.querySelectorAll('.stat-num')[2].textContent = '4.9★';
            statsObserver.disconnect();
        }
    });
}, { threshold: 0.6 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', () => {
    applyReveal();
});
