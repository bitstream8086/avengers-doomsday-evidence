/* DOOMSDAY — THE LEAK ISSUE */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Mobile nav */
  const nav = $('#nav');
  const menuBtn = $('.menu-btn');
  if (nav && menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Menu';
    });
    $$('a', nav).forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.textContent = 'Menu';
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  /* Header state + scroll progress */
  const header = $('.site-head');
  const progress = $('#progress');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 12);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    }
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Reveal on scroll */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* Countdown to US release: 18 Dec 2026 */
  const cd = $('#countdown');
  if (cd) {
    const target = new Date('2026-12-18T00:00:00-05:00').getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        cd.innerHTML = '<b>IN CINEMAS</b>';
        return;
      }
      const d = Math.floor(diff / 864e5);
      const h = Math.floor(diff / 36e5) % 24;
      const m = Math.floor(diff / 6e4) % 60;
      cd.innerHTML = `T–<b>${String(d).padStart(2, '0')}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m</b>`;
    };
    tick();
    setInterval(tick, 30_000);
  }

  /* Redaction gates */
  $$('.redact').forEach(el => {
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', 'Reveal redacted text');
    const open = () => el.classList.add('open');
    el.addEventListener('click', open);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  $$('[data-reveal-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-gate]');
      if (!group) return;
      $$('.redact', group).forEach(el => el.classList.add('open'));
      btn.hidden = true;
    });
  });

  /* Footer year */
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
