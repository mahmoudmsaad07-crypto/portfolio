document.addEventListener("DOMContentLoaded", () => {
  const byId = (id) => document.getElementById(id);
  const t = (en, ar) => (currentLang === "ar" ? ar : en);
  const element = (tag, label) => {
    const el = document.createElement(tag);
    if (label) el.textContent = label;
    return el;
  };
  const details = byId("details"),
    service = byId("form-service");
  let category = "all",
    sector = "all",
    expanded = false;
  function track(event, item) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, item, language: currentLang });
  }
  // 2. STICKY NAV & ACTIVE SECTION INDICATOR
  // =========================================================================
  const navIndicator = document.getElementById("nav-indicator");
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll("section[id]");

  function updateNavIndicator() {
    if (!navIndicator) return;
    const activeLink = document.querySelector(".nav-item.active");
    if (!activeLink) return;

    const parentRect =
      activeLink.parentElement.parentElement.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();

    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.left = `${linkRect.left - parentRect.left}px`;
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((item) => {
            if (item.getAttribute("href") === `#${id}`) {
              navItems.forEach((i) => i.classList.remove("active"));
              item.classList.add("active");
              updateNavIndicator();
            }
          });
        }
      });
    },
    {
      threshold: 0,
      rootMargin: "-50px 0px -40% 0px",
    },
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
  window.addEventListener("resize", updateNavIndicator);
  const langToggleBtn = document.getElementById("lang-toggle");
  const langLabel = langToggleBtn
    ? langToggleBtn.querySelector(".lang-label")
    : null;
  let currentLang = localStorage.getItem("mahmoud_portfolio_lang") || "en";
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("mahmoud_portfolio_lang", lang);
    const isAr = lang === "ar";

    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    if (langLabel) {
      langLabel.textContent = isAr ? "English" : "عربي";
    }

    const translatableElements =
      document.querySelectorAll("[data-en][data-ar]");
    translatableElements.forEach((el) => {
      const text = isAr
        ? el.getAttribute("data-ar")
        : el.getAttribute("data-en");
      if (text) {
        el.textContent = text;
      }
    });

    for (const [id, en, ar] of [
      ["form-name", "Your name or brand", "اسمك أو اسم البراند"],
      ["form-phone", "Phone (optional)", "رقم التواصل (اختياري)"],
      ["form-notes", "Project goals or budget", "أهداف المشروع أو الميزانية"],
      ["form-service", "Service", "الخدمة"],
      ["dismiss", "Close", "إغلاق"],
      ["menu-btn", "Menu", "القائمة"],
      ["lang-toggle", "عربي", "English"],
      ["theme-toggle", "Change theme", "تغيير المظهر"],
      ["float-wa", "Chat on WhatsApp", "تواصل واتساب"],
      ["back-to-top", "Back to top", "العودة للأعلى"],
      ["btn-copy-phone", "Copy number", "نسخ الرقم"],
    ]) {
      const field = byId(id);
      field.setAttribute("aria-label", t(en, ar));
      if (field.title) field.title = t(en, ar);
      if ("placeholder" in field) field.placeholder = t(en, ar);
    }
    renderGallery();
    renderClients();
    updateNavIndicator();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "ar" : "en";
      applyLanguage(nextLang);
    });
  }

  // =========================================================================
  // 4. MOBILE MENU OVERLAY
  // =========================================================================
  const menuBtn = document.getElementById("menu-btn");
  const mobNav = document.getElementById("mob-nav");
  const mobLinks = document.querySelectorAll(".mob-item");
  let isMenuOpen = false;

  function toggleMenu(forceClose = false) {
    isMenuOpen = forceClose ? false : !isMenuOpen;
    if (mobNav) {
      mobNav.classList.toggle("open", isMenuOpen);
      mobNav.setAttribute("aria-hidden", !isMenuOpen);
    }
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", isMenuOpen);

      menuBtn.firstElementChild.textContent = isMenuOpen ? "×" : "☰";
      mobNav.inert = !isMenuOpen;
      document.querySelector("main").inert = isMenuOpen;
    }
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", () => toggleMenu());
  }

  mobLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(true));
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen) toggleMenu(true);
  });

  window.addEventListener("resize", () => {
    if (innerWidth > 860 && isMenuOpen) toggleMenu(true);
  });
  document.querySelector(".brand-logo").onclick = () => toggleMenu(true);
  function video(src, poster) {
    const v = element("video");
    v.src = src;
    v.poster = poster;
    v.controls = true;
    v.playsInline = true;
    v.preload = "none";
    v.addEventListener("play", () => track("video_start", src), { once: true });
    return v;
  }
  if (portfolio.showreel)
    byId("showreel").append(
      video(portfolio.showreel.src, portfolio.showreel.poster),
    );
  const groups = {
    all: ["All", "الكل"],
    video: ["Reels", "ريلز"],
    brand: ["Art direction", "توجيه فني"],
    ads: ["Paid ads", "إعلانات ممولة"],
  };
  function renderGallery() {
    const filters = byId("filters"),
      gallery = byId("gallery");
    filters.replaceChildren();
    gallery.replaceChildren();
    for (const [key, labels] of Object.entries(groups)) {
      const btn = element("button", t(...labels));
      btn.className = "fil" + (category === key ? " active" : "");
      btn.setAttribute("aria-pressed", category === key);
      btn.dataset.group = key;
      btn.onclick = () => {
        category = key;
        renderGallery();
        filters
          .querySelector("[aria-pressed=true]")
          .focus({ preventScroll: true });
      };
      filters.append(btn);
    }
    for (const p of portfolio.projects.filter(
      (p) => category === "all" || category === p.category,
    )) {
      const link = element("a"),
        img = element("img");
      link.href = "#project-" + p.id;
      img.src = p.image;
      img.alt = "";
      img.loading = "lazy";
      img.width = 600;
      img.height = 420;
      link.append(
        img,
        element("small", t(...groups[p.category])),
        element("strong", p[currentLang].title + " ↗"),
      );
      link.onclick = (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        history.replaceState(null, "", link.hash);
        openProject(p);
      };
      gallery.append(link);
    }
  }
  function openProject(p) {
    const copy = p[currentLang],
      story = byId("story"),
      title = element("h2", copy.title);
    title.id = "caseTitle";
    story.replaceChildren(title);
    if (p.video) story.append(video(p.video, p.image));
    else {
      const img = element("img");
      img.src = p.image;
      img.alt = copy.title;
      story.append(img);
    }
    for (const [key, en, ar] of [
      ["brief", "Brief", "الهدف"],
      ["approach", "Creative direction", "فكرة التنفيذ"],
      ["measure", "What to measure", "هنقيس إيه؟"],
      ["result", "Results", "النتائج"],
    ]) {
      if (copy[key])
        story.append(element("h3", t(en, ar)), element("p", copy[key]));
    }
    const cta = element(
      "a",
      t("Discuss a similar project", "نتكلم عن مشروع مشابه"),
    );
    cta.href = "#inquiry";
    cta.className = "btn btn-primary";
    cta.onclick = () => {
      details.close();
      const notes = byId("form-notes");
      if (!notes.value) notes.value = cta.textContent + " — " + copy.title;
    };
    story.append(cta);
    details.showModal();
    details.scrollTop = 0;
    track("project_view", p.id);
  }
  details.onclose = () => {
    byId("story").replaceChildren();
    if (location.hash.startsWith("#project-"))
      history.replaceState(null, "", "#work");
  };
  function syncProject() {
    const p = portfolio.projects.find(
      (p) => location.hash === "#project-" + p.id,
    );
    if (p && !details.open) {
      byId("work").scrollIntoView({ behavior: "instant" });
      openProject(p);
    }
    if (!p && details.open) details.close();
  }
  window.addEventListener("hashchange", syncProject);
  const tabs = document.querySelectorAll(".client-tab[data-sector]");
  function renderClients() {
    for (const tab of tabs) {
      const active = tab.dataset.sector === sector;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", active);
    }
    const partners = byId("partners"),
      more = byId("expand");
    const list = portfolio.clients.filter(
      (c) => sector === "all" || sector === c.sector,
    );
    partners.replaceChildren();
    for (const c of expanded ? list : list.slice(0, 6)) {
      const pill = element("div"),
        logo = element("img");
      logo.src = c.image;
      logo.alt = "";
      logo.width = 40;
      logo.height = 40;
      logo.loading = "lazy";
      pill.append(logo, element("span", c[currentLang]));
      partners.append(pill);
    }
    more.hidden = list.length <= 6;
    more.setAttribute("aria-expanded", expanded);
    more.textContent = expanded
      ? t("Show fewer", "عرض أقل")
      : t("Show all clients", "كل العملاء") + " (" + list.length + ")";
  }
  tabs.forEach(
    (tab) =>
      (tab.onclick = () => {
        sector = tab.dataset.sector;
        expanded = false;
        renderClients();
      }),
  );
  byId("expand").onclick = () => {
    expanded = !expanded;
    renderClients();
    if (!expanded) byId("clients").scrollIntoView();
  };
  for (const selector of [".svc-head", ".faq-question"]) {
    const buttons = document.querySelectorAll(selector);
    buttons.forEach((btn) => {
      btn.nextElementSibling.inert = true;
      btn.onclick = () => {
        const open = btn.getAttribute("aria-expanded") === "false";
        buttons.forEach((b) => {
          const active = b === btn && open;
          b.parentElement.classList.toggle("open", active);
          b.setAttribute("aria-expanded", active);
          b.nextElementSibling.inert = !active;
        });
      };
    });
  }
  // 11. THEME TOGGLE (DARK / LIGHT MODE)
  // =========================================================================
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = themeToggleBtn
    ? themeToggleBtn.querySelector(".theme-icon")
    : null;
  let savedTheme = localStorage.getItem("mahmoud_portfolio_theme") || "light";

  function applyTheme(theme) {
    savedTheme = theme;
    localStorage.setItem("mahmoud_portfolio_theme", theme);
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    if (themeIcon) {
      themeIcon.textContent = isDark ? "☀️" : "🌙";
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextTheme = savedTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }
  applyTheme(savedTheme);

  byId("btn-mediakit").onclick = (e) => {
    e.preventDefault();
    service.value = "kit";
    byId("form-name").focus();
    track("media_kit_request", "kit");
  };
  byId("inquiry-form").onsubmit = (e) => {
    e.preventDefault();
    const name = byId("form-name").value.trim(),
      phone = byId("form-phone").value.trim(),
      notes = byId("form-notes").value.trim();
    const message = [
      t("Hi Mahmoud, I’m ", "أهلاً يا محمود، أنا ") + name,
      phone && t("Phone: ", "رقم التواصل: ") + phone,
      t("Interested in: ", "مهتم بخدمة: ") +
        service.selectedOptions[0].textContent,
      notes,
    ]
      .filter(Boolean)
      .join("\n");
    track("whatsapp_intent", service.value);
    window.open(
      "https://wa.me/201095437810?text=" + encodeURIComponent(message),
      "_blank",
      "noopener",
    );
  };
  document
    .querySelectorAll('a[href^="https://wa.me"],a[href^="tel:"]')
    .forEach((link) =>
      link.addEventListener("click", () =>
        track("contact_click", link.protocol === "tel:" ? "phone" : "whatsapp"),
      ),
    );
  // 16. TOP SCROLL PROGRESS & BACK TO TOP BUTTON
  // =========================================================================
  const topScroll = document.getElementById("top-scroll-progress");
  const backToTop = document.getElementById("back-to-top");

  window.addEventListener(
    "scroll",
    () => {
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (docHeight > 0) {
        const scrollPct = (window.scrollY / docHeight) * 100;
        if (topScroll) topScroll.style.width = `${scrollPct}%`;
      }

      if (backToTop) {
        if (window.scrollY > 450) {
          backToTop.classList.add("show");
        } else {
          backToTop.classList.remove("show");
        }
      }
    },
    { passive: true },
  );

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  // =========================================================================
  // 17. COPY PHONE NUMBER WITH TOAST
  // =========================================================================
  const copyBtn = document.getElementById("btn-copy-phone");
  const copyToast = document.getElementById("copy-toast");

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const phone = "+201095437810";
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText(phone)
          .then(() => {
            showToast(
              currentLang === "ar"
                ? "✓ تم نسخ رقم الواتساب والهاتف!"
                : "✓ Phone number copied!",
            );
          })
          .catch(() => showToast(phone));
      } else {
        showToast(phone);
      }
    });
  }

  function showToast(msg) {
    if (!copyToast) return;
    copyToast.textContent = msg;
    copyToast.classList.add("show");
    setTimeout(() => {
      copyToast.classList.remove("show");
    }, 2500);
  }

  // =========================================================================
  // 18. INITIALIZE LOCAL STORAGE LANGUAGE
  // =========================================================================
  applyLanguage(currentLang);
  setTimeout(updateNavIndicator, 200);
  syncProject();
});
