(function () {
  var activePortfolioTopic = 'all';
  var portfolioQuery = '';
  var pubQuery = '';

  /* 1. Language Switcher (EN | PT) */
  function syncLanguageUI(lang) {
    var normalized = (lang === 'pt') ? 'pt' : 'en';
    document.documentElement.setAttribute('data-site-lang', normalized);
    document.documentElement.setAttribute('lang', normalized === 'pt' ? 'pt-BR' : 'en-US');

    var buttons = document.querySelectorAll('.lang-switcher__btn');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isActive = btn.getAttribute('data-set-lang') === normalized;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    var inputs = document.querySelectorAll('input[data-placeholder-en]');
    for (var j = 0; j < inputs.length; j++) {
      var inp = inputs[j];
      var ph = normalized === 'pt'
        ? (inp.getAttribute('data-placeholder-pt') || inp.getAttribute('data-placeholder-en'))
        : inp.getAttribute('data-placeholder-en');
      if (ph) inp.setAttribute('placeholder', ph);
    }
  }

  /* 2. Theme Switcher (Light | Dark, default light) */
  function syncThemeUI(theme) {
    var normalized = (theme === 'dark') ? 'dark' : 'light';
    document.documentElement.setAttribute('data-site-theme', normalized);
    var metaTheme = document.getElementById('site-theme-color');
    if (metaTheme) {
      metaTheme.setAttribute('content', normalized === 'dark' ? '#0b1117' : '#ffffff');
    }
    var toggleBtn = document.querySelector('[data-toggle-theme]');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', normalized === 'dark' ? 'true' : 'false');
    }
  }

  /* 3. Accessible Mobile Navigation Drawer */
  var mastheadEl = document.querySelector('.masthead');
  var menuToggleBtn = document.querySelector('[data-mobile-menu-toggle]');
  var navLinksEl = document.getElementById('site-nav-links');

  function setMobileMenuOpen(isOpen, returnFocus) {
    if (!mastheadEl || !menuToggleBtn) return;
    mastheadEl.classList.toggle('is-nav-open', !!isOpen);
    menuToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (!isOpen && returnFocus) {
      menuToggleBtn.focus();
    }
  }

  if (menuToggleBtn && mastheadEl) {
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900 && mastheadEl.classList.contains('is-nav-open')) {
        setMobileMenuOpen(false, false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mastheadEl.classList.contains('is-nav-open')) {
        setMobileMenuOpen(false, true);
      }
    });

    if (navLinksEl) {
      navLinksEl.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('a')) {
          setMobileMenuOpen(false, false);
        }
      });
    }
  }

  /* 4. Portfolio Topic Filter + Instant Keyword Search */
  function applyPortfolioFilters() {
    var items = document.querySelectorAll('.portfolio-item-wrap[data-topics]');
    if (!items.length) return;

    var visibleCount = 0;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var topics = (item.getAttribute('data-topics') || '').split(/\s+/);
      var topicMatch = (activePortfolioTopic === 'all') || (topics.indexOf(activePortfolioTopic) !== -1);
      var text = (item.textContent || '').toLowerCase();
      var searchMatch = !portfolioQuery || (text.indexOf(portfolioQuery) !== -1);
      var match = topicMatch && searchMatch;
      item.classList.toggle('is-hidden-by-filter', !match);
      if (match) visibleCount++;
    }

    var sections = document.querySelectorAll('[data-portfolio-section]');
    for (var j = 0; j < sections.length; j++) {
      var sec = sections[j];
      var secItems = sec.querySelectorAll('.portfolio-item-wrap:not(.is-hidden-by-filter)');
      sec.classList.toggle('is-hidden-by-filter', secItems.length === 0);
    }

    var emptyNotice = document.querySelector('[data-portfolio-empty]');
    if (emptyNotice) {
      emptyNotice.classList.toggle('is-hidden-by-filter', visibleCount > 0);
    }

    var pills = document.querySelectorAll('[data-filter-topic]');
    for (var k = 0; k < pills.length; k++) {
      var pill = pills[k];
      var active = pill.getAttribute('data-filter-topic') === activePortfolioTopic;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var counterEn = document.querySelector('[data-filter-count-en]');
    var counterPt = document.querySelector('[data-filter-count-pt]');
    if (counterEn) counterEn.textContent = 'Showing ' + visibleCount + ' of ' + items.length + ' projects';
    if (counterPt) counterPt.textContent = 'Exibindo ' + visibleCount + ' de ' + items.length + ' projetos';

    var clearBtn = document.querySelector('[data-clear-portfolio-search]');
    if (clearBtn) {
      clearBtn.hidden = !portfolioQuery;
    }
  }

  /* 5. Publications Instant Keyword Search */
  function applyPublicationSearch() {
    var items = document.querySelectorAll('.pub-item-wrap');
    if (!items.length) return;

    var visibleCount = 0;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var text = (item.textContent || '').toLowerCase();
      var match = !pubQuery || (text.indexOf(pubQuery) !== -1);
      item.classList.toggle('is-hidden-by-filter', !match);
      if (match) visibleCount++;
    }

    var sections = document.querySelectorAll('[data-pub-section]');
    for (var j = 0; j < sections.length; j++) {
      var sec = sections[j];
      var secItems = sec.querySelectorAll('.pub-item-wrap:not(.is-hidden-by-filter)');
      sec.classList.toggle('is-hidden-by-filter', secItems.length === 0);
    }

    var emptyNotice = document.querySelector('[data-pub-empty]');
    if (emptyNotice) {
      emptyNotice.classList.toggle('is-hidden-by-filter', visibleCount > 0);
    }

    var counterEn = document.querySelector('[data-pub-count-en]');
    var counterPt = document.querySelector('[data-pub-count-pt]');
    if (counterEn) counterEn.textContent = 'Showing ' + visibleCount + ' of ' + items.length + ' publications';
    if (counterPt) counterPt.textContent = 'Exibindo ' + visibleCount + ' de ' + items.length + ' publicações';

    var clearBtn = document.querySelector('[data-clear-pub-search]');
    if (clearBtn) {
      clearBtn.hidden = !pubQuery;
    }
  }

  /* 6. Clipboard Helper */
  function fallbackCopy(text, onDone) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    onDone();
  }

  function copyTextToClipboard(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onDone, function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  /* Initialize Language & Theme UI */
  syncLanguageUI(document.documentElement.getAttribute('data-site-lang') || 'en');
  syncThemeUI(document.documentElement.getAttribute('data-site-theme') || 'light');

  /* 7. Click-to-Enlarge Portfolio Lightbox */
  var zoomables = document.querySelectorAll('img[data-zoomable="true"]');
  if (zoomables.length) {
    var overlay = document.createElement('div');
    overlay.id = 'img-lightbox';
    overlay.className = 'img-lightbox';
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="img-lightbox__inner" role="dialog" aria-modal="true">' +
        '<button type="button" class="img-lightbox__close" aria-label="Close">&times;</button>' +
        '<img class="img-lightbox__img" src="" alt="">' +
        '<div class="img-lightbox__caption"></div>' +
      '</div>';
    document.body.appendChild(overlay);

    var lbImg = overlay.querySelector('.img-lightbox__img');
    var lbCap = overlay.querySelector('.img-lightbox__caption');
    var lbClose = overlay.querySelector('.img-lightbox__close');

    function closeLightbox() {
      overlay.hidden = true;
      lbImg.src = '';
    }

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target === lbClose) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.hidden) {
        closeLightbox();
      }
    });

    document.addEventListener('click', function (e) {
      var img = e.target && e.target.closest ? e.target.closest('img[data-zoomable="true"]') : null;
      if (!img) return;
      var activeLang = document.documentElement.getAttribute('data-site-lang') || 'en';
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lbCap.textContent = (activeLang === 'pt'
        ? img.getAttribute('data-caption-pt')
        : img.getAttribute('data-caption-en')) || '';
      overlay.hidden = false;
    });
  }

  /* 8. Floating Back-to-Top Button */
  var backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    function syncBackToTopVisibility() {
      backToTopBtn.hidden = (window.scrollY || window.pageYOffset || 0) <= 320;
    }
    syncBackToTopVisibility();
    window.addEventListener('scroll', syncBackToTopVisibility, { passive: true });
  }

  /* Wire search inputs */
  var portfolioSearchInput = document.querySelector('[data-portfolio-search]');
  if (portfolioSearchInput) {
    portfolioSearchInput.addEventListener('input', function () {
      portfolioQuery = (portfolioSearchInput.value || '').trim().toLowerCase();
      applyPortfolioFilters();
    });
  }

  var pubSearchInput = document.querySelector('[data-pub-search]');
  if (pubSearchInput) {
    pubSearchInput.addEventListener('input', function () {
      pubQuery = (pubSearchInput.value || '').trim().toLowerCase();
      applyPublicationSearch();
    });
  }

  /* Delegated click handler */
  document.addEventListener('click', function (evt) {
    var target = evt.target;
    if (!target || !target.closest) return;

    if (mastheadEl && mastheadEl.classList.contains('is-nav-open')) {
      if (!target.closest('.masthead')) {
        setMobileMenuOpen(false, false);
      }
    }

    var menuBtn = target.closest('[data-mobile-menu-toggle]');
    if (menuBtn) {
      var currentlyOpen = mastheadEl && mastheadEl.classList.contains('is-nav-open');
      setMobileMenuOpen(!currentlyOpen, false);
      return;
    }

    var langBtn = target.closest('[data-set-lang]');
    if (langBtn) {
      var chosen = langBtn.getAttribute('data-set-lang');
      try {
        localStorage.setItem('site_lang', chosen);
      } catch (e) {}
      syncLanguageUI(chosen);
      return;
    }

    var themeBtn = target.closest('[data-toggle-theme]');
    if (themeBtn) {
      var currentTheme = document.documentElement.getAttribute('data-site-theme') === 'dark' ? 'dark' : 'light';
      var nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('site_theme', nextTheme);
      } catch (e) {}
      syncThemeUI(nextTheme);
      return;
    }

    var filterBtn = target.closest('[data-filter-topic]');
    if (filterBtn) {
      activePortfolioTopic = filterBtn.getAttribute('data-filter-topic') || 'all';
      applyPortfolioFilters();
      return;
    }

    var clearPortfolioBtn = target.closest('[data-clear-portfolio-search]');
    if (clearPortfolioBtn) {
      portfolioQuery = '';
      if (portfolioSearchInput) {
        portfolioSearchInput.value = '';
        portfolioSearchInput.focus();
      }
      applyPortfolioFilters();
      return;
    }

    var clearPubBtn = target.closest('[data-clear-pub-search]');
    if (clearPubBtn) {
      pubQuery = '';
      if (pubSearchInput) {
        pubSearchInput.value = '';
        pubSearchInput.focus();
      }
      applyPublicationSearch();
      return;
    }

    var copyBtn = target.closest('[data-copy-bibtex]');
    if (copyBtn) {
      var targetId = copyBtn.getAttribute('data-copy-bibtex');
      var codeEl = targetId ? document.getElementById(targetId) : null;
      if (!codeEl) return;
      copyTextToClipboard(codeEl.textContent.trim(), function () {
        copyBtn.classList.add('is-copied');
        clearTimeout(copyBtn._copyTimer);
        copyBtn._copyTimer = setTimeout(function () {
          copyBtn.classList.remove('is-copied');
        }, 1800);
      });
      return;
    }

    if (target.closest('[data-print-cv]')) {
      window.print();
      return;
    }

    if (target.closest('#back-to-top')) {
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });
})();
