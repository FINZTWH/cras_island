/* GALLERY.JS (REWRITTEN)
   Features:
   - Slideshow (auto + pause on hover/focus + manual controls via arrows)
   - Filter buttons (with animation)
   - Lightbox for images (click + keyboard navigation + preloading)
   - Back-to-top (shows after scrolling)
   - Lazy-loading (native with IntersectionObserver fallback)
   - Accessibility improvements (focus handling, ARIA where reasonable)
*/

document.addEventListener('DOMContentLoaded', () => {
  // ---------- Elements ----------
  const slides = Array.from(document.querySelectorAll('.slide'));
  const slideshowContainer = document.querySelector('.slideshow-container');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const galleryGrid = document.querySelector('.gallery-grid');
  const galleryItems = galleryGrid ? Array.from(galleryGrid.querySelectorAll('img, video')) : [];
  const images = galleryGrid ? Array.from(galleryGrid.querySelectorAll('img')) : [];
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('closeBtn');
  const backToTop = document.getElementById('backToTop'); // may be absent — handle gracefully

  // ---------- Utilities ----------
  const noop = () => {};
  const safeElAdd = (el, ev, fn) => el && el.addEventListener(ev, fn);
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  // ---------- Slideshow ----------
  let slideIndex = 0;
  let slideTimer = null;
  const SLIDE_DELAY = 4500;

  function showSlide(index) {
    if (!slides.length) return;
    slideIndex = ((index % slides.length) + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('show', i === slideIndex));
  }

  function nextSlide() { showSlide(slideIndex + 1); }
  function prevSlide() { showSlide(slideIndex - 1); }

  function startSlideshow() {
    if (!slides.length) return;
    stopSlideshow();
    slideTimer = setInterval(nextSlide, SLIDE_DELAY);
  }

  function stopSlideshow() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  // init slideshow
  if (slides.length) {
    showSlide(0);
    startSlideshow();

    // pause on mouseenter / resume on leave
    if (slideshowContainer) {
      slideshowContainer.addEventListener('mouseenter', stopSlideshow);
      slideshowContainer.addEventListener('mouseleave', startSlideshow);

      // pause when a child receives focus (keyboard users)
      slideshowContainer.addEventListener('focusin', stopSlideshow);
      slideshowContainer.addEventListener('focusout', startSlideshow);
    }

    // Optional keyboard arrows to navigate slideshow when it has focus
    document.addEventListener('keydown', (e) => {
      if (!document.activeElement || !slideshowContainer) return;
      // only react when focus is inside slideshow
      if (!slideshowContainer.contains(document.activeElement)) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    });
  }

  // ---------- Filtering ----------
  function setActiveFilter(category) {
    const cat = (category || 'all').toLowerCase();
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === cat);
      btn.setAttribute('aria-pressed', btn.dataset.category === cat ? 'true' : 'false');
    });

    galleryItems.forEach(item => {
      const itemCat = (item.dataset.category || 'all').toLowerCase();
      const show = (cat === 'all' || itemCat === cat);

      // Use visibility for better layout transitions; fallback to display if necessary
      if (show) {
        item.style.removeProperty('display');
        // small fade-in
        item.style.opacity = 0;
        item.style.transition = 'opacity 300ms ease';
        requestAnimationFrame(() => { item.style.opacity = 1; });
      } else {
        // hide visually & for assistive tech
        item.style.opacity = 0;
        // allow transition to finish then set display none to avoid tabbing into hidden items
        setTimeout(() => { item.style.display = 'none'; }, 320);
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      setActiveFilter(category);
      // update URL without reload
      try {
        const url = new URL(window.location);
        if (category && category !== 'all') url.searchParams.set('cat', category);
        else url.searchParams.delete('cat');
        window.history.replaceState({}, '', url);
      } catch (err) { /* ignore */ }
    });
  });

  // default
  setActiveFilter('all');

  // ---------- LIGHTBOX (images only) ----------
  let currentLightIndex = -1;

  function preloadImage(src) {
    if (!src) return;
    const pre = new Image();
    pre.src = src;
  }

  function openLightboxAt(index) {
    if (!images.length || !lightbox || !lightboxImg) return;
    currentLightIndex = ((index % images.length) + images.length) % images.length;
    const img = images[currentLightIndex];
    const src = img.dataset.src || img.src || img.getAttribute('src') || '';
    lightboxImg.src = src;
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('no-scroll'); // prefer CSS rule to prevent scroll
    // preload neighbors
    preloadImage(images[(currentLightIndex + 1) % images.length]?.dataset?.src || images[(currentLightIndex + 1) % images.length]?.src);
    preloadImage(images[(currentLightIndex - 1 + images.length) % images.length]?.dataset?.src || images[(currentLightIndex - 1 + images.length) % images.length]?.src);
    // focus for keyboard nav
    closeBtn && closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
    document.documentElement.classList.remove('no-scroll');
    currentLightIndex = -1;
  }

  images.forEach((img, idx) => {
    // lazy loading attribute if not present
    if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');

    img.addEventListener('click', () => openLightboxAt(idx));

    // keyboard activation
    img.setAttribute('tabindex', '0');
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightboxAt(idx);
      }
    });
  });

  // close handlers
  safeElAdd(closeBtn, 'click', closeLightbox);

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      // close when clicking backdrop (but not the image)
      if (e.target === lightbox || e.target === lightboxImg) closeLightbox();
    });
  }

  // keyboard nav for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('show')) return;
    if (e.key === 'Escape') return closeLightbox();
    if (e.key === 'ArrowRight') {
      currentLightIndex = (currentLightIndex + 1) % images.length;
      const src = images[currentLightIndex].dataset.src || images[currentLightIndex].src;
      lightboxImg.src = src;
      preloadImage(images[(currentLightIndex + 1) % images.length]?.dataset?.src || images[(currentLightIndex + 1) % images.length]?.src);
    }
    if (e.key === 'ArrowLeft') {
      currentLightIndex = (currentLightIndex - 1 + images.length) % images.length;
      const src = images[currentLightIndex].dataset.src || images[currentLightIndex].src;
      lightboxImg.src = src;
      preloadImage(images[(currentLightIndex - 1 + images.length) % images.length]?.dataset?.src || images[(currentLightIndex - 1 + images.length) % images.length]?.src);
    }
  });

  // ---------- Back to top ----------
  function showOrHideBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  }

  let scrollTimeout = null;
  function onScrollDebounced() {
    if (scrollTimeout) cancelAnimationFrame(scrollTimeout);
    scrollTimeout = requestAnimationFrame(showOrHideBackToTop);
  }

  window.addEventListener('scroll', onScrollDebounced, { passive: true });
  showOrHideBackToTop();

  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      backToTop.blur();
    });
  }

  // ---------- Accessibility: keyboard outlines for tab users ----------
  function handleFirstTab(e) {
    if (e.key === 'Tab') {
      document.documentElement.classList.add('user-is-tabbing');
      window.removeEventListener('keydown', handleFirstTab);
    }
  }
  window.addEventListener('keydown', handleFirstTab);

  // ---------- Video tweaks ----------
  const videos = Array.from(document.querySelectorAll('.video-grid video'));
  videos.forEach(v => {
    v.setAttribute('playsinline', '');
    v.setAttribute('muted', v.hasAttribute('muted') ? '' : v.getAttribute('muted') || '');
    // ensure a poster exists (empty poster is better than black on some devices)
    if (!v.poster) v.poster = '';
  });

  // ---------- Lazy-loading fallback using IntersectionObserver ----------
  const lazyElements = Array.from(document.querySelectorAll('img[data-src], video[data-src]'));
  if ('IntersectionObserver' in window && lazyElements.length) {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const src = el.dataset.src;
        if (el.tagName.toLowerCase() === 'img') {
          if (src) el.src = src;
        } else if (el.tagName.toLowerCase() === 'video') {
          if (src) {
            // support multiple source children if present
            const source = el.querySelector('source');
            if (source) source.src = src;
            el.load();
          }
        }
        el.removeAttribute('data-src');
        observer.unobserve(el);
      });
    }, { rootMargin: '200px 0px' });

    lazyElements.forEach(el => io.observe(el));
  } else {
    // fallback: load all remaining data-src immediately (graceful)
    lazyElements.forEach(el => {
      const src = el.dataset.src;
      if (!src) return;
      if (el.tagName.toLowerCase() === 'img') el.src = src;
      else if (el.tagName.toLowerCase() === 'video') {
        const source = el.querySelector('source');
        if (source) source.src = src;
        el.load();
      }
      el.removeAttribute('data-src');
    });
  }

  // ---------- Apply ?cat=... URL param if present ----------
  (function applyCategoryFromURL() {
    try {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('cat');
      if (!cat) return;
      const btn = filterBtns.find(b => b.dataset.category === cat);
      if (btn) btn.click();
    } catch (err) { /* ignore malformed URLs */ }
  })();

  // ---------- Small ARIA hints ----------
  filterBtns.forEach(btn => btn.setAttribute('role', 'button'));
  if (lightbox) {
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  // ---------- Clean up on unload (stop timers) ----------
  window.addEventListener('beforeunload', () => {
    stopSlideshow();
  });

  // Good to go
});



const filterLinks = document.querySelectorAll(".filter-link");
const images = document.querySelectorAll(".gallery-grid img");

filterLinks.forEach(link => {
    link.addEventListener("click", () => {
        const category = link.getAttribute("data-category");

        // remove active class
        filterLinks.forEach(btn => btn.classList.remove("active"));
        link.classList.add("active");

        // filter images
        images.forEach(img => {
            if (category === "all" || img.dataset.category === category) {
                img.style.display = "block";
            } else {
                img.style.display = "none";
            }
        });
    });
});
