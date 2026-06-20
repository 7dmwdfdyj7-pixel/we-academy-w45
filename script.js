/* ════════════════════════════
   WE ACADEMY — script.js
════════════════════════════ */

/* ── Hero load ── */
window.addEventListener('load', () => {
  document.querySelector('.hero')?.classList.add('hero--loaded');
});

/* ── Nav scroll ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile menu ── */
const burger      = document.getElementById('burger');
const mobileMenu  = document.getElementById('mobileMenu');
const mobileLinks = mobileMenu?.querySelectorAll('.mobile-menu__link');

function toggleMenu(forceOpen) {
  const isOpen = forceOpen ?? burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.classList.toggle('open', isOpen);
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

burger?.addEventListener('click', () => toggleMenu());
mobileLinks?.forEach(link => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu?.classList.contains('open')) toggleMenu(false);
});

/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const idx = parseFloat(el.dataset.revealIdx || 0);
    el.style.transitionDelay = `${idx * 0.06}s`;
    el.classList.add('in-view');
    revealObserver.unobserve(el);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -28px 0px' });

revealEls.forEach(el => {
  const siblings = el.parentElement
    ? [...el.parentElement.querySelectorAll('.reveal')]
    : [];
  el.dataset.revealIdx = siblings.indexOf(el);
  revealObserver.observe(el);
});

/* ── Accordion ── */
document.querySelectorAll('.acc-header').forEach(header => {
  header.addEventListener('click', () => {
    const item   = header.closest('.acc-item');
    const isOpen = header.getAttribute('aria-expanded') === 'true';

    document.querySelectorAll('.acc-header').forEach(h => {
      h.setAttribute('aria-expanded', 'false');
      h.closest('.acc-item')?.classList.remove('open');
    });

    if (!isOpen) {
      header.setAttribute('aria-expanded', 'true');
      item?.classList.add('open');
    }
  });
});

/* ── Smooth anchor scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = nav ? nav.offsetHeight : 68;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    if (mobileMenu?.classList.contains('open')) toggleMenu(false);
  });
});

/* ── Newsletter ── */
const nlForm    = document.getElementById('nlForm');
const nlInput   = document.getElementById('nlEmail');
const nlError   = document.getElementById('nlError');
const nlSuccess = document.getElementById('nlSuccess');

function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

nlInput?.addEventListener('input', () => {
  if (isEmail(nlInput.value.trim())) nlError?.classList.remove('visible');
});

nlForm?.addEventListener('submit', e => {
  e.preventDefault();
  const val = nlInput?.value.trim();
  if (!isEmail(val)) { nlError?.classList.add('visible'); nlInput?.focus(); return; }
  nlError?.classList.remove('visible');
  Object.assign(nlForm.style, { opacity: '0', transition: 'opacity 0.4s ease' });
  setTimeout(() => {
    nlForm.style.display = 'none';
    if (nlSuccess) {
      nlSuccess.style.display = 'block';
      nlSuccess.style.opacity = '0';
      requestAnimationFrame(() => {
        Object.assign(nlSuccess.style, { transition: 'opacity 0.6s ease', opacity: '1' });
      });
    }
  }, 400);
});

/* ── Value items: stagger reveal ── */
document.querySelectorAll('.v-item').forEach((el, i) => {
  el.dataset.revealIdx = i;
});

/* ── Parallax blobs (subtle) ── */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const blobs = document.querySelectorAll('.qs-blob');
  window.addEventListener('scroll', () => {
    const qs = document.querySelector('.quote-section');
    if (!qs) return;
    const rect = qs.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;
    const progress = -rect.top / (window.innerHeight + rect.height);
    blobs.forEach((b, i) => {
      b.style.transform = `translateY(${progress * (i % 2 === 0 ? 24 : -18)}px)`;
    });
  }, { passive: true });
}
