function init() {
  const root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const syncMeta = () => {
    const dark = root.getAttribute('data-theme') === 'dark';
    if (metaTheme) {
      metaTheme.setAttribute('content', dark ? '#0b0b0d' : '#fafafa');
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(dark));
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  };
  syncMeta();
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      const applyTheme = () => {
        root.setAttribute('data-theme', next);
        try {
          localStorage.setItem('theme', next);
        } catch (e) {}
        syncMeta();
      };
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Smooth crossfade reveal (reliable in all browsers; no mask/clip that can stall).
      if (!reducedMotion && typeof document.startViewTransition === 'function') {
        try {
          root.classList.add('no-theme-transitions');
          const cleanup = () => root.classList.remove('no-theme-transitions');
          const transition = document.startViewTransition(applyTheme);
          transition.ready
            .then(() => {
              document.documentElement.animate(
                { opacity: ['0', '1'] },
                {
                  duration: 450,
                  easing: 'ease-out',
                  pseudoElement: '::view-transition-new(root)',
                }
              );
            })
            .catch(() => {});
          transition.finished.finally(cleanup);
          setTimeout(cleanup, 900); // safety: never leave transitions disabled
        } catch (err) {
          applyTheme();
          root.classList.remove('no-theme-transitions');
        }
      } else {
        applyTheme();
      }
    });
  }

  /* ---------- Nav: scrolled state + mobile menu ---------- */
  const nav = document.querySelector('.site-nav');
  if (nav) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spreadDistance = 320; // px of scrolling for the gradient to fully spread
    let ticking = false;
    const updateHeader = () => {
      ticking = false;
      nav.classList.toggle('scrolled', window.scrollY > 8);
      const progress = reducedMotion
        ? window.scrollY > 8
          ? 1
          : 0
        : Math.min(Math.max(window.scrollY / spreadDistance, 0), 1);
      nav.style.setProperty('--spread', progress.toFixed(3));
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateHeader);
        }
      },
      { passive: true }
    );
    updateHeader();
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !e.target.closest('.site-nav')) setMenu(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) setMenu(false);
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

  /* ---------- Work tabs (ARIA tab pattern, arrow-key navigation) ---------- */
  const segBtns = [...document.querySelectorAll('.seg-btn')];
  const panels = document.querySelectorAll('.tab-panel');
  const activateTab = (btn, focus = false) => {
    const tab = btn.dataset.tab;
    segBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => {
      p.hidden = p.dataset.panel !== tab;
    });
    if (focus) btn.focus();
  };
  segBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => activateTab(btn));
    btn.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = segBtns[(i + 1) % segBtns.length];
      else if (e.key === 'ArrowLeft') next = segBtns[(i - 1 + segBtns.length) % segBtns.length];
      else if (e.key === 'Home') next = segBtns[0];
      else if (e.key === 'End') next = segBtns[segBtns.length - 1];
      if (next) {
        e.preventDefault();
        activateTab(next, true);
      }
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('.lb-img');
    const lbLink = lightbox.querySelector('.lb-open');
    const lbTitle = lightbox.querySelector('.lb-title');
    const cards = document.querySelectorAll('[data-img]');

    const lbCloseBtn = lightbox.querySelector('.lb-close');
    let lastFocused = null;
    const close = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        lastFocused = document.activeElement;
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
        if (lbCloseBtn) lbCloseBtn.focus({ preventScroll: true });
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

  /* ---------- About photo strip: auto-scroll (same speed as before) + drag/scrub ---------- */
  const strip = document.querySelector('.photo-gallery');
  const stripTrack = document.querySelector('.photo-track');
  if (strip && stripTrack && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const durationSec = parseFloat(stripTrack.dataset.duration) || 55;
    let half = stripTrack.scrollWidth / 2;
    let offset = 0;
    let dragging = false;
    let hovering = false;
    let lastX = 0;
    let lastTime = performance.now();
    let dragVelocity = 0; // px per ms, smoothed
    let momentum = 0; // px per ms after a throw/flick
    let lastMoveTime = 0;

    /* Scrolling sound: little pops triggered every ~70px travelled while dragging/throwing */
    let scrollCtx = null;
    let popAccum = 0;
    const ensureScrollSound = () => {
      try {
        if (scrollCtx) {
          if (scrollCtx.state === 'suspended') scrollCtx.resume();
          return;
        }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        scrollCtx = new AC();
      } catch (err) {}
    };
    const playScrollPop = (speed) => {
      try {
        if (!scrollCtx) return;
        const t = scrollCtx.currentTime;
        const osc = scrollCtx.createOscillator();
        const gain = scrollCtx.createGain();
        const base = 420 + Math.random() * 260;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base, t);
        osc.frequency.exponentialRampToValueAtTime(160, t + 0.06);
        const vol = 0.04 + Math.min(Math.abs(speed) / 2.5, 1) * 0.07;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(vol, t + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
        osc.connect(gain).connect(scrollCtx.destination);
        osc.start(t);
        osc.stop(t + 0.09);
      } catch (err) {}
    };
    const maybePop = (distancePx, speed) => {
      popAccum += Math.abs(distancePx);
      if (popAccum >= 70) {
        popAccum = 0;
        playScrollPop(speed);
      }
    };

    const wrapOffset = () => {
      if (half > 0) offset = ((offset % half) + half) % half;
    };
    const applyStrip = () => {
      if (half > 0) stripTrack.style.transform = `translate3d(${-half + offset}px, 0, 0)`;
    };
    const tickStrip = (now) => {
      const dt = now - lastTime;
      lastTime = now;
      if (!dragging && half > 0) {
        if (momentum !== 0) {
          offset += momentum * dt;
          maybePop(momentum * dt, momentum);
          momentum *= Math.exp(-dt / 420); // glide friction
          if (Math.abs(momentum) < 0.02) momentum = 0;
          wrapOffset();
        } else if (!hovering) {
          offset += (dt / 1000) * (half / durationSec);
          wrapOffset();
        }
      }
      applyStrip();
      requestAnimationFrame(tickStrip);
    };

    strip.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') hovering = true;
    });
    strip.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') hovering = false;
      if (dragging) {
        dragging = false;
        if (Math.abs(dragVelocity) > 0.12) momentum = dragVelocity;
        dragVelocity = 0;
        strip.classList.remove('dragging');
      }
    });
    strip.addEventListener('pointerdown', (e) => {
      dragging = true;
      hovering = false;
      momentum = 0;
      dragVelocity = 0;
      popAccum = 0;
      lastMoveTime = performance.now();
      ensureScrollSound();
      lastX = e.clientX;
      strip.classList.add('dragging');
      try {
        strip.setPointerCapture(e.pointerId);
      } catch (err) {}
    });
    strip.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const now = performance.now();
      const dt = now - lastMoveTime;
      if (dt >= 1) {
        dragVelocity = dragVelocity * 0.65 + (dx / dt) * 0.35;
        lastMoveTime = now;
      }
      offset += dx; // drag right moves photos right, drag left moves them left
      maybePop(dx, dragVelocity);
      wrapOffset();
      applyStrip();
    });
    const endDrag = (e) => {
      dragging = false;
      hovering = e && e.pointerType === 'mouse';
      if (Math.abs(dragVelocity) > 0.12) momentum = dragVelocity; // throw: glide freely
      dragVelocity = 0;
      strip.classList.remove('dragging');
    };
    strip.addEventListener('pointerup', endDrag);
    strip.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', () => {
      half = stripTrack.scrollWidth / 2;
      wrapOffset();
      applyStrip();
    });
    applyStrip();
    requestAnimationFrame((now) => {
      lastTime = now;
      requestAnimationFrame(tickStrip);
    });
  }

  /* ---------- Hero photo tilt on hover (laptop: tilts toward cursor side) ---------- */
  const hoverPhoto = document.querySelector('.hero-photo');
  const hoverMedia = document.querySelector('.hero-media');
  if (
    hoverPhoto &&
    hoverMedia &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    hoverMedia.addEventListener('pointermove', (e) => {
      // Mouse only (works in PC/desktop previews even if they misreport pointer type);
      // touch movement is handled by the phone-tilt effect below instead.
      if (e.pointerType !== 'mouse') return;
      const rect = hoverPhoto.getBoundingClientRect();
      const clampHalf = (v) => Math.min(Math.max(v, -0.5), 0.5);
      const px = clampHalf((e.clientX - rect.left) / rect.width - 0.5);
      const py = clampHalf((e.clientY - rect.top) / rect.height - 0.5);
      const maxTilt = 10;
      hoverPhoto.style.transform = `rotateY(${(px * 2 * maxTilt).toFixed(2)}deg) rotateX(${(-py * 2 * maxTilt).toFixed(2)}deg) scale(1.02)`;
    });
    hoverMedia.addEventListener('pointerleave', () => {
      hoverPhoto.style.transform = '';
    });
  }

  /* ---------- Hero photo lean (mobile only: follows phone tilt) ---------- */
  const heroPhoto = document.querySelector('.hero-photo');
  const heroMedia = document.querySelector('.hero-media');
  if (
    heroPhoto &&
    heroMedia &&
    window.matchMedia('(pointer: coarse)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const clamp01 = (v) => Math.min(Math.max(v, -1), 1);
    let orientationActive = false;
    const onOrientation = (e) => {
      if (e.gamma == null || e.beta == null) return;
      // gamma: left/right lean · beta: forward/back lean (phone held upright ~45°)
      const rotateY = clamp01(e.gamma / 30) * 10;
      const rotateX = clamp01((e.beta - 45) / 25) * 8;
      heroPhoto.style.transform = `rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) scale(1.02)`;
    };
    const startOrientation = async () => {
      if (orientationActive) return;
      try {
        if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
          const permission = await DeviceOrientationEvent.requestPermission();
          if (permission !== 'granted') return;
        }
        window.addEventListener('deviceorientation', onOrientation);
        orientationActive = true;
      } catch (err) {}
    };
    startOrientation();
    // iOS requires a user gesture for sensor permission — first touch on the photo asks.
    heroMedia.addEventListener('pointerdown', startOrientation);
  }

  /* ---------- Click pop sound (laptop/desktop mouse only) ---------- */
  if (window.matchMedia('(pointer: fine)').matches) {
    let audioCtx = null;
    const pop = () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = audioCtx || new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const t = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, t);
        osc.frequency.exponentialRampToValueAtTime(180, t + 0.07);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.08, t + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.1);
      } catch (err) {}
    };
    document.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType === 'mouse') pop();
      },
      { passive: true }
    );
  }

  /* ---------- Wave emoji (click to wave hello, once per click) ---------- */
  let waveCtx = null;
  const playWaveSound = () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      waveCtx = waveCtx || new AC();
      if (waveCtx.state === 'suspended') waveCtx.resume();
      const start = waveCtx.currentTime;
      [660, 880, 990].forEach((freq, i) => {
        const t = start + i * 0.08;
        const osc = waveCtx.createOscillator();
        const gain = waveCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.55, t + 0.09);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.09, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        osc.connect(gain).connect(waveCtx.destination);
        osc.start(t);
        osc.stop(t + 0.13);
      });
    } catch (err) {}
  };
  document.querySelectorAll('[data-wave]').forEach((el) => {
    el.addEventListener('click', () => {
      playWaveSound();
      el.classList.remove('waving');
      void el.offsetWidth; // restart animation on repeated clicks
      el.classList.add('waving');
    });
    el.addEventListener('animationend', () => el.classList.remove('waving'));
  });

  /* ---------- Back to top ---------- */
  document.querySelectorAll('[data-back-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  });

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
      navToggle?.setAttribute('aria-label', 'Open menu');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
