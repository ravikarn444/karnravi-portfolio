function init() {
  const root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const syncMeta = () => {
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        root.getAttribute('data-theme') === 'dark' ? '#0b0b0d' : '#fafafa'
      );
    }
  };
  syncMeta();
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
      syncMeta();
    });
  }

  /* ---------- Nav: scrolled state + mobile menu ---------- */
  const nav = document.querySelector('.site-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach((el, i) => {
      if (!el.style.transitionDelay) {
        el.style.transitionDelay = (i % 6) * 0.06 + 's';
      }
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Work tabs ---------- */
  const segBtns = document.querySelectorAll('.seg-btn');
  const panels = document.querySelectorAll('.tab-panel');
  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      segBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      panels.forEach((p) => {
        p.hidden = p.dataset.panel !== tab;
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('.lb-img');
    const lbLink = lightbox.querySelector('.lb-open');
    const lbTitle = lightbox.querySelector('.lb-title');
    const cards = document.querySelectorAll('[data-img]');

    const close = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const src = card.dataset.img;
        const link = card.dataset.link;
        const title = card.dataset.title || 'Design preview';
        if (lbImg) {
          lbImg.src = src;
          lbImg.alt = title;
        }
        if (lbTitle) lbTitle.textContent = title;
        if (lbLink) {
          if (link && link !== '' && link !== '#') {
            lbLink.href = link;
            lbLink.style.display = 'inline-flex';
          } else {
            lbLink.style.display = 'none';
          }
        }
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    lightbox.querySelectorAll('[data-lb-close]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        close();
      });
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) close();
    });
  }

  /* ---------- Copy email ---------- */
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
        } catch (err) {}
        ta.remove();
      }
      const label = btn.querySelector('.copy-label');
      btn.classList.add('copied');
      if (label) label.textContent = 'Copied!';
      setTimeout(() => {
        btn.classList.remove('copied');
        if (label) label.textContent = 'Copy email';
      }, 1800);
    });
  });

  /* ---------- Close mobile menu on Escape ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
