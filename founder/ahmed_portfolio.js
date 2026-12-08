// ── Ahmed Mukhtar Portfolio — Scripts ──

function toggleMobileMenu() {
    const n = document.getElementById('navLinks');
    const b = document.querySelector('.mobile-menu-btn');
    if (n && b) { n.classList.toggle('active'); b.classList.toggle('active'); }
}

document.addEventListener('click', e => {
    const n = document.getElementById('navLinks');
    const b = document.querySelector('.mobile-menu-btn');
    if (n && n.classList.contains('active') && !n.contains(e.target) && !b.contains(e.target)) {
        n.classList.remove('active');
        if (b) b.classList.remove('active');
    }
});

// Smooth scroll with nav offset
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        e.preventDefault();
        const t = document.querySelector(this.getAttribute('href'));
        if (t) window.scrollTo({ top: t.offsetTop - 64, behavior: 'smooth' });
        const n = document.getElementById('navLinks');
        const b = document.querySelector('.mobile-menu-btn');
        if (n) { n.classList.remove('active'); if (b) b.classList.remove('active'); }
    });
});

// Debounced scroll handler
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
});

function onScroll() {
    const st = document.documentElement.scrollTop;
    const sh = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = sh > 0 ? (st / sh) * 100 : 0;

    const ind = document.querySelector('.scroll-indicator');
    if (ind) ind.style.width = pct + '%';

    const btn = document.querySelector('.scroll-top-btn');
    if (btn) btn.classList.toggle('visible', st > 300);

    ticking = false;
}

// Fade-in on scroll observer
const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in-up').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        obs.observe(el);
    });

    // Number counter animation
    const statsObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { animateNumbers(); statsObs.unobserve(entry.target); }
        });
    }, { threshold: 0.5 });
    const sg = document.querySelector('.stats-grid');
    if (sg) statsObs.observe(sg);

    initGallery();
    initEmailCopy();
});

function animateNumbers() {
    document.querySelectorAll('.stat-card h4').forEach(el => {
        if (el.hasAttribute('data-animated')) return;
        const raw = el.innerText.replace(/\D/g, '');
        const n = parseInt(raw);
        const suffix = el.innerText.replace(raw, '');
        if (isNaN(n)) return;
        el.setAttribute('data-animated', 'true');
        let cur = 0;
        const inc = n / 50;
        const tick = () => {
            cur += inc;
            if (cur < n) { el.innerText = Math.floor(cur) + suffix; requestAnimationFrame(tick); }
            else { el.innerText = n + suffix; }
        };
        tick();
    });
}

// Lightbox
let currentImageIndex = 0;
const galleryImages = [];

function initGallery() {
    document.querySelectorAll('.project-image img, .about-image img').forEach((img, i) => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => openLightbox(i));
        galleryImages.push({ src: img.src, caption: img.alt || 'Image' });
    });
}

function openLightbox(i) {
    currentImageIndex = Math.min(Math.max(0, i), galleryImages.length - 1);
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (lb && img && cap && galleryImages[currentImageIndex]) {
        img.src = galleryImages[currentImageIndex].src;
        cap.textContent = galleryImages[currentImageIndex].caption;
        lb.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (lb) { lb.style.display = 'none'; document.body.style.overflow = ''; }
}

function changeImage(dir) {
    currentImageIndex += dir;
    if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;
    if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (img && cap && galleryImages[currentImageIndex]) {
        img.src = galleryImages[currentImageIndex].src;
        cap.textContent = galleryImages[currentImageIndex].caption;
    }
}

document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (lb && lb.style.display === 'flex') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') changeImage(-1);
        if (e.key === 'ArrowRight') changeImage(1);
    }
});

// Toast notification
function showToast(msg) {
    const t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = [
        'position:fixed', 'bottom:24px', 'left:50%',
        'transform:translateX(-50%) translateY(8px)',
        'background:#0d0d0d', 'color:#faf9f6',
        'padding:10px 22px', 'border-radius:100px',
        'font-size:0.85rem', 'z-index:99999', 'opacity:0',
        'transition:all 0.3s ease',
        'box-shadow:0 4px 16px rgba(0,0,0,0.2)',
        'font-family:var(--font-body)'
    ].join(';');
    document.body.appendChild(t);
    requestAnimationFrame(() => {
        t.style.opacity = '1';
        t.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(() => {
        t.style.opacity = '0';
        setTimeout(() => t.remove(), 300);
    }, 2500);
}

// Email copy
function initEmailCopy() {
    const emailLink = document.querySelector('.contact-item a[href^="mailto"]');
    if (emailLink) {
        emailLink.addEventListener('click', e => {
            e.preventDefault();
            if (navigator.clipboard) {
                navigator.clipboard.writeText('Abuhamamah70@gmail.com')
                    .then(() => showToast('Email copied!'));
            }
        });
    }
}

// Close mobile menu on desktop resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const n = document.getElementById('navLinks');
        const b = document.querySelector('.mobile-menu-btn');
        if (n) { n.classList.remove('active'); if (b) b.classList.remove('active'); }
    }
});

window.addEventListener('load', () => { onScroll(); });
