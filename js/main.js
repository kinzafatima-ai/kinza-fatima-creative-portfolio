/* Kinza Fatima — Creative Portfolio
   Small progressive enhancements. The page is fully usable without this file. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------------------------------------------------------------------
     Mobile navigation
     --------------------------------------------------------------------- */
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };

  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !e.target.closest('.topbar')) setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });

  /* ---------------------------------------------------------------------
     Project modal (video player / image lightbox)
     To use YouTube or Vimeo instead of a local file, put the embed URL in the
     project's data-embed attribute in index.html.
     --------------------------------------------------------------------- */
  const modal = document.getElementById('modal');
  const media = document.getElementById('modalMedia');
  const title = document.getElementById('modalTitle');
  const notice = document.getElementById('modalNotice');
  const closeBtn = document.getElementById('modalClose');
  let lastTrigger = null;

  const el = (tag, attrs = {}) => Object.assign(document.createElement(tag), attrs);

  function videoFrame(d) {
    const frame = el('div', { className: 'modal-frame' });
    frame.style.setProperty('--ar', d.ratio || '1.7778');

    if (d.embed) {
      frame.append(el('iframe', {
        src: d.embed,
        title: d.title,
        allow: 'autoplay; fullscreen; picture-in-picture; encrypted-media',
        allowFullscreen: true,
        referrerPolicy: 'strict-origin-when-cross-origin'
      }));
      return frame;
    }

    const video = el('video', { controls: true, playsInline: true, preload: 'metadata', poster: d.poster });
    video.addEventListener('error', () => {
      // The clip is not uploaded yet: keep the poster on screen and say where the file goes.
      video.replaceWith(el('img', { src: d.poster, alt: '' }));
      const file = d.src.split('/').pop();
      notice.innerHTML = 'To play this video on your own hosted website, place the original uploaded video file in <b>assets/videos/</b> using this filename: <b></b>. Video files are kept separate from this lightweight website package.';
      notice.querySelectorAll('b')[1].textContent = file;
      notice.hidden = false;
    }, { once: true });
    video.src = d.src;
    frame.append(video);
    return frame;
  }

  function openModal(trigger) {
    const d = trigger.dataset;
    lastTrigger = trigger;
    notice.hidden = true;
    notice.textContent = '';
    title.textContent = d.title;
    media.replaceChildren(
      d.type === 'video'
        ? videoFrame(d)
        : el('img', { className: 'modal-image', src: d.src, alt: d.title, width: +d.width, height: +d.height })
    );
    modal.classList.add('show');
    document.body.classList.add('modal-open');
    closeBtn.focus();
  }

  function closeModal() {
    if (!modal.classList.contains('show')) return;
    modal.classList.remove('show');
    document.body.classList.remove('modal-open');
    media.replaceChildren(); // stops any playing video
    if (lastTrigger) lastTrigger.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.project-open');
    if (trigger) openModal(trigger);
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    // Keep keyboard focus inside the dialog.
    const focusable = [...modal.querySelectorAll('button, [href], video, iframe, [tabindex]:not([tabindex="-1"])')]
      .filter((n) => n.offsetParent !== null);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ---------------------------------------------------------------------
     Portal transition when entering a room
     --------------------------------------------------------------------- */
  const wipe = document.getElementById('portalWipe');

  document.querySelectorAll('.portal').forEach((portal) => {
    portal.addEventListener('click', (e) => {
      if (reduceMotion.matches) return; // plain anchor jump
      e.preventDefault();
      const target = document.querySelector(portal.getAttribute('href'));
      wipe.classList.add('active');
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'instant' });
        history.replaceState(null, '', portal.getAttribute('href'));
        wipe.classList.remove('active');
      }, 620);
    });
  });

  /* ---------------------------------------------------------------------
     Back to top: only shown once the hero has scrolled away
     --------------------------------------------------------------------- */
  const backTop = document.getElementById('backTop');
  const hero = document.getElementById('home');

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      backTop.classList.toggle('is-visible', !entry.isIntersecting);
    }, { rootMargin: '-40% 0px 0px 0px' }).observe(hero);
  } else {
    backTop.classList.add('is-visible');
  }

  /* ---------------------------------------------------------------------
     Scroll reveal (skipped when the visitor prefers reduced motion)
     --------------------------------------------------------------------- */
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });

    document.querySelectorAll('main > section:not(.hero)').forEach((section) => {
      section.classList.add('reveal');
      revealer.observe(section);
    });
  }

  /* ---------------------------------------------------------------------
     Desktop-only extras: sign parallax and the glowing cursor
     --------------------------------------------------------------------- */
  if (!finePointer.matches) return;

  const root = document.documentElement;
  let frame = 0;

  if (!reduceMotion.matches) {
    window.addEventListener('pointermove', (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        root.style.setProperty('--mouse-x', `${x * 5}deg`);
        root.style.setProperty('--mouse-y', `${y * -4}deg`);
        frame = 0;
      });
    }, { passive: true });
  }

  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;

  window.addEventListener('pointermove', (e) => {
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    cursor.classList.add('is-visible');
  }, { passive: true });

  document.addEventListener('pointerover', (e) => {
    cursor.classList.toggle('is-hover', !!e.target.closest('a, button, .project, .hang-card'));
  });

  document.addEventListener('pointerout', (e) => {
    if (!e.relatedTarget) cursor.classList.remove('is-visible');
  });

  window.addEventListener('blur', () => cursor.classList.remove('is-visible'));
})();
