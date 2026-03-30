document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const menuOverlay = document.querySelector('.menu-overlay');
  const menuOpeners = document.querySelectorAll('.menu-trigger, [aria-label="Open menu"]');
  const menuCloser = menuOverlay?.querySelector('[aria-label="Close menu"]');

  const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  if (isLocal) {
    document.querySelectorAll('use[href]').forEach((useEl) => {
      const href = useEl.getAttribute('href');
      if (href && href.startsWith('/web/upload/haar/icons/')) {
        useEl.setAttribute('href', href.replace('/web/upload/haar/icons/', '../icons/'));
      }
    });

    document.querySelectorAll('img[data-local-src]').forEach((img) => {
      const localSrc = img.getAttribute('data-local-src');
      if (localSrc) {
        img.setAttribute('src', localSrc);
      }
    });
  }

  const setMenuOpen = (isOpen) => {
    if (!menuOverlay) return;
    menuOverlay.classList.toggle('is-open', isOpen);
    menuOverlay.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    menuOpeners.forEach((button) => button.setAttribute('aria-expanded', String(isOpen)));
    body.classList.toggle('menu-open', isOpen);
  };

  menuOpeners.forEach((button) => {
    button.addEventListener('click', () => setMenuOpen(true));
  });

  if (menuCloser) {
    menuCloser.addEventListener('click', () => setMenuOpen(false));
  }

  const menuLinks = menuOverlay?.querySelectorAll('[data-menu-close]') ?? [];
  menuLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  const filterTrigger = document.querySelector('.filter-trigger');
  const filterModal = document.querySelector('.filter-modal');
  const filterCloser = filterModal?.querySelector('[aria-label="Close filter"]');

  const setFilterOpen = (isOpen) => {
    if (!filterModal) return;
    filterModal.classList.toggle('is-hidden', !isOpen);
    filterModal.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    if (filterTrigger) {
      filterTrigger.setAttribute('aria-expanded', String(isOpen));
    }
  };

  if (filterTrigger) {
    filterTrigger.addEventListener('click', () => setFilterOpen(true));
  }

  if (filterCloser) {
    filterCloser.addEventListener('click', () => setFilterOpen(false));
  }

  if (filterModal) {
    filterModal.addEventListener('click', (event) => {
      if (event.target === filterModal) {
        setFilterOpen(false);
      }
    });
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  const applyDelay = (element) => {
    const delay = element.getAttribute('data-reveal-delay');
    if (delay) {
      element.style.setProperty('--reveal-delay', `${delay}ms`);
    }
  };

  if (revealItems.length) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      revealItems.forEach((item) => {
        applyDelay(item);
        observer.observe(item);
      });
    } else {
      revealItems.forEach((item) => {
        applyDelay(item);
        item.classList.add('is-revealed');
      });
    }
  }

  const gallery = document.querySelector('[data-gallery]');
  const galleryItems = gallery?.querySelectorAll('[data-gallery-item]') ?? [];
  const galleryThumbs = gallery?.querySelectorAll('[data-gallery-thumb]') ?? [];

  if (galleryItems.length && galleryThumbs.length) {
    const setActive = (index) => {
      galleryItems.forEach((item, idx) => {
        item.classList.toggle('is-active', idx === index);
      });
      galleryThumbs.forEach((thumb, idx) => {
        thumb.classList.toggle('is-active', idx === index);
      });
    };

    galleryThumbs.forEach((thumb, idx) => {
      thumb.addEventListener('click', () => setActive(idx));
    });
  }

  const qtyControls = document.querySelectorAll('.qty-control');
  qtyControls.forEach((control) => {
    const buttons = control.querySelectorAll('button');
    const valueEl = control.querySelector('span');
    if (buttons.length < 2 || !valueEl) return;

    const [minus, plus] = buttons;
    const getValue = () => parseInt(valueEl.textContent?.trim() || '1', 10) || 1;
    const setValue = (value) => {
      valueEl.textContent = String(Math.max(1, value));
    };

    minus.addEventListener('click', () => setValue(getValue() - 1));
    plus.addEventListener('click', () => setValue(getValue() + 1));
  });
});
