// ===== BETTER CALL SAUL — main.js =====

document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile nav toggle ──
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px,5px)' : '';
      spans[1].style.opacity   = navLinks.classList.contains('open') ? '0' : '1';
      spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px,-5px)' : '';
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
      });
    });
  }

  // ── Active nav link ──
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  // ── Scroll-reveal (Intersection Observer) ──
  const revealEls = document.querySelectorAll(
    '.timeline-item, .char-card, .gallery-item, .quote-block, .highlight-box, .section-title'
  );

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.7s ease ${i * 0.05}s, transform 0.7s ease ${i * 0.05}s`;
    io.observe(el);
  });

  document.head.insertAdjacentHTML('beforeend', `
    <style>.revealed { opacity: 1 !important; transform: translateY(0) !important; }</style>
  `);

  // ── Parallax hero text ──
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroContent.style.transform = `translateY(${y * 0.3}px)`;
      heroContent.style.opacity   = `${1 - y / 600}`;
    }, { passive: true });
  }

  // ── Sticky nav style on scroll ──
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 50
      ? '0 4px 30px rgba(245,197,24,0.1)'
      : 'none';
  }, { passive: true });

  // ── Typewriter for hero title (index only) ──
  const typeTarget = document.getElementById('type-target');
  if (typeTarget) {
    const phrase = '"Better Call Saul!"';
    let i = 0;
    typeTarget.textContent = '';
    const type = () => {
      if (i < phrase.length) {
        typeTarget.textContent += phrase[i++];
        setTimeout(type, 65);
      }
    };
    setTimeout(type, 800);
  }

  // ── Gallery lightbox ──
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.95);
        display:flex;align-items:center;justify-content:center;
        z-index:9000;cursor:zoom-out;padding:2rem;
      `;
      const big = document.createElement('img');
      big.src = img.src;
      big.style.cssText = `max-width:90vw;max-height:85vh;object-fit:contain;box-shadow:0 0 60px rgba(245,197,24,0.2);`;
      overlay.appendChild(big);
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });

});
