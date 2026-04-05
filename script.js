/* ═══════════════════════════════════════════
   SCROLL REVEAL — re-animates every time
═══════════════════════════════════════════ */
(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        } else {
          // Remove so it re-animates next time it scrolls into view
          entry.target.classList.remove('in-view');
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -20px 0px',
    }
  );

  document.querySelectorAll('.sr').forEach((el) => observer.observe(el));
})();


/* ═══════════════════════════════════════════
   SKILL BAR — re-fills on every scroll in
═══════════════════════════════════════════ */
(function () {
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const fill = entry.target.querySelector('.skill-fill');
        if (!fill) return;
        if (entry.isIntersecting) {
          fill.style.width = entry.target.dataset.level + '%';
        } else {
          // Reset so bar re-fills when scrolled back
          fill.style.width = '0%';
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('.skill-card[data-level]').forEach((el) =>
    skillObserver.observe(el)
  );
})();


/* ═══════════════════════════════════════════
   NAV — glass effect on scroll
═══════════════════════════════════════════ */
(function () {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.style.background =
      window.scrollY > 60
        ? 'rgba(10,10,15,0.96)'
        : 'rgba(10,10,15,0.7)';
  }, { passive: true });
})();


/* ═══════════════════════════════════════════
   ACTIVE NAV LINK on scroll
═══════════════════════════════════════════ */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => (link.style.color = ''));
          const active = document.querySelector(
            `.nav-links a[href="#${entry.target.id}"]`
          );
          if (active && !active.classList.contains('nav-cta')) {
            active.style.color = 'var(--text)';
          }
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((s) => sectionObserver.observe(s));
})();
