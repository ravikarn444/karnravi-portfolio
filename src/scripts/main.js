function init() {
  // --- 1. Mobile Navigation Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = hamburger.querySelector('i');
      if (!icon) return;
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    document.querySelectorAll('.nav-links a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          const icon = hamburger.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        }
      });
    });
  }

  // --- 2. Sticky Navigation on Scroll ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      if (window.scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- 3. Scroll Animations (Intersection Observer) ---
  const animatedElements = document.querySelectorAll(
    '.fade-in, .fade-in-up, .fade-in-left, .fade-in-right'
  );

  if ('IntersectionObserver' in window && animatedElements.length) {
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.15 }
    );
    animatedElements.forEach((el) => scrollObserver.observe(el));
  } else {
    animatedElements.forEach((el) => el.classList.add('visible'));
  }

  // Trigger initial hero animation for elements already in viewport
  setTimeout(() => {
    document
      .querySelectorAll('.hero-content.fade-in-up')
      .forEach((el) => el.classList.add('visible'));
  }, 100);

  // --- 4. Smooth Scrolling for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  // --- 5. Active Link Highlighting on Scroll ---
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');
  if (sections.length && navItems.length) {
    window.addEventListener(
      'scroll',
      () => {
        let current = '';
        sections.forEach((section) => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.clientHeight;
          if (window.pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
          }
        });
        navItems.forEach((item) => {
          item.classList.remove('active');
          const href = item.getAttribute('href') || '';
          if (current && href.includes(current)) item.classList.add('active');
        });
      },
      { passive: true }
    );
  }

  // --- 6. Modal Logic for Designs ---
  const portfolioItems = document.querySelectorAll(
    '.portfolio-item[data-modal="true"]'
  );
  const modal = document.getElementById('design-modal');

  if (modal && portfolioItems.length) {
    const modalImg = document.getElementById('modal-image');
    const modalLink = document.getElementById('modal-link');
    const closeModal = document.querySelector('.close-modal');
    const imgContainer = document.querySelector('.modal-image-container');

    portfolioItems.forEach((item) => {
      item.addEventListener('click', () => {
        const linkUrl = item.getAttribute('data-link') || '#';
        const cardImg = item.querySelector('img');
        const imgSrc = cardImg ? cardImg.src : item.getAttribute('data-image');

        if (modalLink) modalLink.href = linkUrl;

        if (imgSrc) {
          modalImg.src = imgSrc;
          modalImg.style.display = 'block';
          if (imgContainer) imgContainer.style.background = 'transparent';
        } else {
          modalImg.style.display = 'none';
        }

        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeFunc = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      modal.classList.remove('show');
      document.body.style.overflow = 'auto';
    };

    if (closeModal) closeModal.addEventListener('click', closeFunc);
    window.addEventListener('click', (e) => {
      if (e.target === modal) closeFunc(e);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('show')) closeFunc(e);
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
