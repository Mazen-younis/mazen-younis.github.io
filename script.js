/**
 * Mazen Younis — Portfolio interactions
 * Shared by the English and German versions of the website.
 *
 * IMPORTANT: Translations live in the corresponding HTML pages, not here.
 * Language-switch links must point to the matching page in the other language.
 * The optional data-preserve-hash attribute keeps the visible section when
 * switching between the English and German homepages.
 */

(() => {
  'use strict';

  // ------------------------------------------------------------
  // 1. Current language and accessible interface labels
  // ------------------------------------------------------------
  const isGerman = document.documentElement.lang.toLowerCase().startsWith('de');

  const labels = isGerman
    ? { openMenu: 'Menü öffnen', closeMenu: 'Menü schließen' }
    : { openMenu: 'Open menu', closeMenu: 'Close menu' };

  // ------------------------------------------------------------
  // 2. Reading progress indicator
  // ------------------------------------------------------------
  const progress = document.getElementById('scroll-progress');

  function updateProgress() {
    if (!progress) return;

    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

    progress.style.width = `${Math.max(0, Math.min(percentage, 100))}%`;
  }

  document.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  // ------------------------------------------------------------
  // 3. Accessible mobile navigation (English and German)
  // ------------------------------------------------------------
  const mobileMenu = document.getElementById('mobile-nav');
  const menuToggle = document.getElementById('menu-toggle');

  if (mobileMenu && menuToggle) {
    function setMenuOpen(isOpen) {
      mobileMenu.hidden = !isOpen;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? labels.closeMenu : labels.openMenu);
    }

    // The menu starts closed, regardless of the current language.
    setMenuOpen(false);

    menuToggle.addEventListener('click', () => {
      setMenuOpen(mobileMenu.hidden);
    });

    // This also closes the menu after selecting a language link inside it.
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') setMenuOpen(false);
    });

    document.addEventListener('click', event => {
      if (
        !mobileMenu.hidden &&
        !mobileMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    // Prevent an open mobile menu from lingering after a desktop resize.
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && !mobileMenu.hidden) {
        setMenuOpen(false);
      }
    }, { passive: true });
  }

  // ------------------------------------------------------------
  // 4. Language switching: follow the visible homepage section
  // ------------------------------------------------------------
  // A URL hash can remain stale after manually scrolling elsewhere.
  // Determine the section from its position relative to the sticky header.
  // Project pages use direct translation links and are unaffected.
  const sectionLanguageLinks = document.querySelectorAll(
    'a[data-language-switch][data-preserve-hash]'
  );
  const homeSections = [...document.querySelectorAll('main > section[id]')];
  const siteHeader = document.getElementById('site-header');

  function currentSectionHash() {
    // Explicitly target the hero to avoid restoring an old scroll position.
    if (window.scrollY <= 32) return '#home';

    // The contact section may be too short to reach the reading line.
    const contact = document.getElementById('contact');
    if (contact && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
        && contact.getBoundingClientRect().top < window.innerHeight) return '#contact';

    const readingLine = (siteHeader ? siteHeader.getBoundingClientRect().bottom : 0) + 32;
    let sectionId = 'home';
    for (const section of homeSections) {
      if (section.getBoundingClientRect().top <= readingLine) {
        sectionId = section.id;
      }
    }
    return `#${sectionId}`;
  }

  function updateLanguageLinks() {
    const hash = currentSectionHash();
    sectionLanguageLinks.forEach(link => {
      link.setAttribute('href', link.dataset.languageBaseHref + hash);
    });
  }

  if (sectionLanguageLinks.length) {
    sectionLanguageLinks.forEach(link => {
      link.dataset.languageBaseHref = link.getAttribute('href').split('#')[0];
      link.addEventListener('click', updateLanguageLinks);
    });
    window.addEventListener('scroll', updateLanguageLinks, { passive: true });
    window.addEventListener('resize', updateLanguageLinks, { passive: true });
    window.addEventListener('pageshow', updateLanguageLinks);
    updateLanguageLinks();
  }

  // ------------------------------------------------------------
  // 5. Project filters (same stable categories in both languages)
  // ------------------------------------------------------------
  // Translate the visible button labels in German HTML, but keep:
  // data-filter="All", "Industrial", "Embedded", "AI", and "Mobile" unchanged.
  // Project data-category values must also remain unchanged.
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach(filter => {
        const isActive = filter === button;
        filter.classList.toggle('active', isActive);
        filter.setAttribute('aria-pressed', String(isActive));
      });

      projectCards.forEach(card => {
        card.hidden = selectedCategory !== 'All' &&
          card.dataset.category !== selectedCategory;
      });
      const status = document.getElementById("filter-status");
      if (status) {
        const count = [...projectCards].filter(card => !card.hidden).length;
        status.textContent = isGerman ? `${count} Projekte angezeigt` : `${count} projects shown`;
      }
    });
  });

})();
