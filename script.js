/**
 * MAHMOUD SAAD — PORTFOLIO JAVASCRIPT
 * Powers preloader, smooth scrolling, active nav indicator,
 * project gallery, filters, accordion,
 * and bilingual language toggle (EN <-> AR).
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. PRELOADER (FAST & RESPONSIVE)
  // =========================================================================
  function hidePreloader() {
    document.body.classList.add('loaded');
    const ld = document.getElementById('ld');
    if (ld) {
      setTimeout(() => {
        ld.style.display = 'none';
      }, 400);
    }
  }

  // Dismiss quickly on load or fallback after 600ms
  window.addEventListener('load', hidePreloader);
  setTimeout(hidePreloader, 700);


  // =========================================================================
  // 2. STICKY NAV & ACTIVE SECTION INDICATOR
  // =========================================================================
  const navIndicator = document.getElementById('nav-indicator');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section[id]');

  function updateNavIndicator() {
    if (!navIndicator) return;
    const activeLink = document.querySelector('.nav-item.active');
    if (!activeLink) return;

    const parentRect = activeLink.parentElement.parentElement.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();

    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.left = `${linkRect.left - parentRect.left}px`;
  }

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          if (item.getAttribute('href') === `#${id}`) {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            updateNavIndicator();
          }
        });
      }
    });
  }, {
    threshold: 0,
    rootMargin: '-64px 0px -65% 0px'
  });

  sections.forEach(sec => sectionObserver.observe(sec));
  window.addEventListener('resize', updateNavIndicator);


  // =========================================================================
  // 3. BILINGUAL SUPPORT (EN <-> AR)
  // =========================================================================
  const langToggleBtn = document.getElementById('lang-toggle');
  const langLabel = langToggleBtn ? langToggleBtn.querySelector('.lang-label') : null;
  let currentLang = localStorage.getItem('mahmoud_portfolio_lang') || 'en';


  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('mahmoud_portfolio_lang', lang);
    const isAr = lang === 'ar';

    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    if (langLabel) {
      langLabel.textContent = isAr ? 'English' : 'عربي';
    }



    const translatableElements = document.querySelectorAll('[data-en][data-ar]');
    translatableElements.forEach(el => {
      const text = isAr ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (text) {
        el.textContent = text;
      }
    });

    updateNavIndicator();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const nextLang = currentLang === 'en' ? 'ar' : 'en';
      if (isMenuOpen) toggleMenu(true);
      applyLanguage(nextLang);
    });
  }


  // =========================================================================
  // 4. MOBILE MENU OVERLAY
  // =========================================================================
  const menuBtn = document.getElementById('menu-btn');
  const mobNav = document.getElementById('mob-nav');
  const mobLinks = document.querySelectorAll('.mob-item');
  let isMenuOpen = false;

  function toggleMenu(forceClose = false) {
    isMenuOpen = forceClose ? false : !isMenuOpen;
    if (mobNav) {
      mobNav.classList.toggle('open', isMenuOpen);
      mobNav.setAttribute('aria-hidden', !isMenuOpen);
    }
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', isMenuOpen);
      const menuText = menuBtn.querySelector('.menu-text');
      if (menuText) {
        const isAr = currentLang === 'ar';
        menuText.textContent = isMenuOpen 
          ? (isAr ? 'إغلاق' : 'CLOSE') 
          : (isAr ? 'القائمة' : 'MENU');
      }
    }
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', () => toggleMenu());
  }

  mobLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(true));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) toggleMenu(true);
  });



  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isMenuOpen) toggleMenu(true);
  });
  const projects = [...document.querySelectorAll('.project')];
  const filters = document.querySelectorAll('.fil');
  const more = document.querySelector('.more-work');
  const view = document.querySelector('#project-view');
  let expanded = false;

  function filterProjects(category) {
    filters.forEach(button => {
      const selected = button.dataset.filter === category;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', selected);
    });
    projects.forEach((project, i) => {
      project.hidden = category === 'all' ? !expanded && i >= 6 : project.dataset.cat !== category;
    });
    more.hidden = category !== 'all';
  }
  filters.forEach(button => button.addEventListener('click', () => {
    expanded = false;
    filterProjects(button.dataset.filter);
    updateMoreLabel();
  }));
  function updateMoreLabel() {
    more.setAttribute('aria-expanded', expanded);
    more.dataset.en = expanded ? 'Show fewer projects ↑' : 'Show all 12 projects ↓';
    more.dataset.ar = expanded ? 'اعرض مشاريع أقل ↑' : 'اعرض الـ 12 مشروع ↓';
    more.textContent = more.dataset[currentLang];
  }
  more.addEventListener('click', () => {
    expanded = !expanded;
    filterProjects('all');
    updateMoreLabel();
    if (expanded) projects[6].focus();
    else document.getElementById('work').scrollIntoView();
  });
  filterProjects('all');

  projects.forEach(project => project.addEventListener('click', () => {
    const title = project.querySelector('strong').textContent;
    const reel = project.dataset.cat === 'reels';
    const ar = currentLang === 'ar';
    const link = view.querySelector('a');
    const image = project.querySelector('img');
    const cover = view.querySelector('img');
    cover.hidden = !image;
    if (image) cover.src = image.src;
    view.querySelector('h2').textContent = title;
    view.querySelector('strong').textContent = project.querySelector('span').textContent;
    view.querySelector('p').textContent = project.querySelector('[hidden]').textContent;
    link.textContent = reel
      ? (ar ? 'اطلب الريل على واتساب' : 'Request reel on WhatsApp')
      : (ar ? 'ناقش مشروع مشابه على واتساب' : 'Discuss a similar project on WhatsApp');
    const intro = reel
      ? (ar ? 'ممكن أشوف الريل؟' : 'Could I see the reel?')
      : (ar ? 'مهتم بمشروع مشابه' : 'I’m interested in a similar project');
    link.href = 'https://wa.me/201095437810?text=' + encodeURIComponent(intro + ' — ' + title);
    view.showModal();
    view.scrollTop = 0;
  }));
  view.addEventListener('click', event => {
    if (event.target === view) view.close();
  });

  // =========================================================================
  // 7. SERVICES ACCORDION
  // =========================================================================
  const servicesSection = document.getElementById('services');
  const serviceItems = document.querySelectorAll('.svc');

  serviceItems.forEach(item => {
    const head = item.querySelector('.svc-head');
    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      serviceItems.forEach(s => s.classList.remove('open'));

      if (!isOpen) {
        item.classList.add('open');
        const color = item.getAttribute('data-color');
        if (servicesSection && color) {
          const isDark = document.body.classList.contains('dark-mode');
          if (!isDark) {
            servicesSection.style.backgroundColor = color;
          } else {
            servicesSection.style.backgroundColor = 'var(--navy-dark)';
          }
        }
      } else {
        if (servicesSection) {
          const isDark = document.body.classList.contains('dark-mode');
          servicesSection.style.backgroundColor = isDark ? 'var(--navy-dark)' : 'var(--cream)';
        }
      }
    });
  });


  // =========================================================================
  // 10. FAQ ACCORDION INTERACTION
  // =========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(f => f.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  // =========================================================================
  // 11. THEME TOGGLE (DARK / LIGHT MODE)
  // =========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('.theme-icon') : null;
  let savedTheme = localStorage.getItem('mahmoud_portfolio_theme') || 'light';

  function applyTheme(theme) {
    savedTheme = theme;
    localStorage.setItem('mahmoud_portfolio_theme', theme);
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    if (themeIcon) {
      themeIcon.textContent = isDark ? '☀️' : '🌙';
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = savedTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }
  applyTheme(savedTheme);

  // =========================================================================
  // 12. PROJECT INQUIRY FORM (WHATSAPP AUTOMATION)
  // =========================================================================
  const inquiryForm = document.getElementById('inquiry-form');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name')?.value.trim();
      const phone = document.getElementById('form-phone')?.value.trim();
      const service = document.getElementById('form-service')?.value;
      const notes = document.getElementById('form-notes')?.value.trim();

      const lines = currentLang === 'ar'
        ? ['أهلاً يا محمود، أنا ' + name, 'رقم التواصل ' + phone, 'مهتم بخدمة ' + service, notes]
        : ['Hi Mahmoud, I’m ' + name, 'Phone ' + phone, 'Interested in ' + service, notes];
      const message = encodeURIComponent(lines.filter(Boolean).join('\n'));
      window.open('https://wa.me/201095437810?text=' + message, '_blank', 'noopener');
    });
  }

  // =========================================================================
  // 14. CLIENT SECTOR FILTERING INTERACTION
  // =========================================================================
  const clientTabs = document.querySelectorAll('.client-tab');
  const brandPills = document.querySelectorAll('.brand-item[data-sector]');

  clientTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      clientTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const selected = tab.getAttribute('data-sector');

      brandPills.forEach(pill => {
        const sector = pill.getAttribute('data-sector');
        if (selected === 'all' || sector === selected) {
          pill.classList.remove('dimmed');
          if (selected !== 'all') pill.classList.add('highlighted');
          else pill.classList.remove('highlighted');
        } else {
          pill.classList.add('dimmed');
          pill.classList.remove('highlighted');
        }
      });
    });
  });

  // =========================================================================
  // 15. SMOOTH SCROLLING
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    });
  });

  // =========================================================================
  // 16. TOP SCROLL PROGRESS & BACK TO TOP BUTTON
  // =========================================================================
  const floatingLink = document.getElementById('float-wa');
  const linkObserver = new IntersectionObserver(([entry]) => {
    floatingLink.hidden = entry.isIntersecting;
  });
  linkObserver.observe(document.getElementById('about'));

  const topScroll = document.getElementById('top-scroll-progress');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (docHeight > 0) {
      const scrollPct = (window.scrollY / docHeight) * 100;
      if (topScroll) topScroll.style.width = `${scrollPct}%`;
    }

    if (backToTop) {
      if (window.scrollY > 450) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }

  // =========================================================================
  // 17. COPY PHONE NUMBER WITH TOAST
  // =========================================================================
  const copyBtn = document.getElementById('btn-copy-phone');
  const copyToast = document.getElementById('copy-toast');

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const phone = '+201095437810';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(phone).then(() => {
          showToast(currentLang === 'ar' ? '✓ تم نسخ رقم الواتساب والهاتف!' : '✓ Phone number copied!');
        });
      } else {
        showToast(currentLang === 'ar' ? '✓ الرقم: +201095437810' : '✓ Copied: +201095437810');
      }
    });
  }

  function showToast(msg) {
    if (!copyToast) return;
    copyToast.textContent = msg;
    copyToast.classList.add('show');
    setTimeout(() => {
      copyToast.classList.remove('show');
    }, 2500);
  }

  // =========================================================================
  // 18. INITIALIZE LOCAL STORAGE LANGUAGE
  // =========================================================================
  document.querySelectorAll('.svc-head, .faq-question').forEach(head => {
    head.setAttribute('role', 'button');
    head.tabIndex = 0;
    head.setAttribute('aria-expanded', head.parentElement.classList.contains('open'));
    head.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        head.click();
      }
    });
    head.addEventListener('click', () => {
      document.querySelectorAll('.svc-head, .faq-question').forEach(item =>
        item.setAttribute('aria-expanded', item.parentElement.classList.contains('open')));
    });
  });
  applyLanguage(currentLang);
  setTimeout(updateNavIndicator, 200);

});

