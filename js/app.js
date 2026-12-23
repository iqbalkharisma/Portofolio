(function () {
  let currentLang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "id";
  let data = window.getPortfolioData ? window.getPortfolioData(currentLang) : window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenisInstance = null;
  let vantaInstance = null;
  let activeSkillCat = data.ui.allCategory;
  let activeProjectCat = data.ui.allCategory;
  let activeCertCat = data.ui.allCategory;
  let showAllCerts = false;
  let activeCertList = data.certificates;
  let currentCertIdx = 0;
  let certZoomLevel = 1;
  let heroAnnotation = null;
  let aboutAnnotation = null;
  let aboutObserver = null;
  let lastFocusedEl = null;

  function applyLanguageUI() {
    document.documentElement.lang = currentLang;
    document.title = data.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", data.meta.description);

    const idBtn = document.getElementById("lang-btn-id");
    const enBtn = document.getElementById("lang-btn-en");
    if (idBtn && enBtn) {
      const isId = currentLang === "id";
      idBtn.setAttribute("aria-pressed", String(isId));
      enBtn.setAttribute("aria-pressed", String(!isId));
      idBtn.classList.toggle("accent-bg", isId);
      idBtn.classList.toggle("text-white", isId);
      idBtn.classList.toggle("text-[var(--text-secondary)]", !isId);
      enBtn.classList.toggle("accent-bg", !isId);
      enBtn.classList.toggle("text-white", !isId);
      enBtn.classList.toggle("text-[var(--text-secondary)]", isId);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof data.ui[key] === "string") {
        el.textContent = data.ui[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (typeof data.ui[key] === "string") {
        el.setAttribute("placeholder", data.ui[key]);
      }
    });
  }

  function renderAllSections() {
    applyLanguageUI();
    renderProfileAndHero();
    renderAbout();
    renderExperiences();
    renderProjects();
    renderSkills();
    renderCertificates();
    renderEducation();
    renderOrganizations();
    renderCvSummary();
    updateClock();
    refreshIcons();
  }

  window.setLanguage = function (lang) {
    const nextLang = lang === "en" ? "en" : "id";
    if (nextLang === currentLang && window._langInitialized) return;
    currentLang = nextLang;
    localStorage.setItem("portfolio-lang", currentLang);
    data = window.getPortfolioData(currentLang);
    activeSkillCat = data.ui.allCategory;
    activeProjectCat = data.ui.allCategory;
    activeCertCat = data.ui.allCategory;

    renderAllSections();
    initRoughAnnotations();

    const cmdModal = document.getElementById("cmdk-modal");
    if (cmdModal && !cmdModal.classList.contains("hidden")) {
      window.filterCmdK(document.getElementById("cmdk-input")?.value || "");
    }
    if (window._langInitialized) {
      showToast(data.ui.toastLangChanged);
    }
  };

  function isLightMode() {
    return document.documentElement.classList.contains("light");
  }

  window.toggleTheme = function () {
    const html = document.documentElement;
    const nextLight = !html.classList.contains("light");
    html.classList.toggle("light", nextLight);
    html.classList.toggle("dark", !nextLight);
    localStorage.setItem("portfolio-theme", nextLight ? "light" : "dark");
    updateThemeIcons();
    initVanta();
    initRoughAnnotations();
  };

  function updateThemeIcons() {
    const light = isLightMode();
    document.getElementById("icon-sun")?.classList.toggle("hidden", !light);
    document.getElementById("icon-moon")?.classList.toggle("hidden", light);
  }

  function restoreTheme() {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const light = savedTheme === "light";
    document.documentElement.classList.toggle("light", light);
    document.documentElement.classList.toggle("dark", !light);
    updateThemeIcons();
  }

  function initVanta() {
    if (prefersReducedMotion || typeof window.VANTA === "undefined" || typeof window.THREE === "undefined") return;
    const el = document.getElementById("vanta-hero");
    if (!el) return;

    if (vantaInstance && typeof vantaInstance.destroy === "function") {
      vantaInstance.destroy();
      vantaInstance = null;
    }

    const palette = isLightMode()
      ? { highlight: 0x6366f1, midtone: 0x818cf8, lowlight: 0xe0e7ff, base: 0xfafafa }
      : { highlight: 0x4f46e5, midtone: 0x312e81, lowlight: 0x18181b, base: 0x09090b };

    try {
      vantaInstance = window.VANTA.FOG({
        el: el,
        THREE: window.THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        highlightColor: palette.highlight,
        midtoneColor: palette.midtone,
        lowlightColor: palette.lowlight,
        baseColor: palette.base,
        blurFactor: 0.65,
        speed: 0.85,
        zoom: 0.9
      });
    } catch (_) {}
  }

  function renderProfileAndHero() {
    document.getElementById("nav-initials").textContent = data.profile.initials;
    document.getElementById("nav-name").textContent = data.profile.shortName || data.profile.name;
    document.getElementById("footer-name").textContent = data.profile.name;
    document.getElementById("hero-badge").textContent = data.hero.badge;
    document.getElementById("hero-headline-start").textContent = data.hero.headlineStart;
    document.getElementById("hero-highlight-word").textContent = data.hero.headlineHighlight;
    document.getElementById("hero-headline-end").textContent = data.hero.headlineEnd;
    document.getElementById("hero-subtitle").textContent = data.hero.subtitle;
    document.getElementById("hero-primary-cta").textContent = data.hero.primaryCta;
    document.getElementById("hero-email-btn").textContent = data.profile.email;

    const photoEl = document.getElementById("hero-photo");
    if (photoEl && data.profile.photo) {
      photoEl.src = data.profile.photo;
      photoEl.alt = currentLang === "en" ? `Portrait of ${data.profile.name}` : `Foto profil ${data.profile.name}`;
    }
    const photoName = document.getElementById("hero-photo-name");
    if (photoName) photoName.textContent = data.profile.name;
    const photoRole = document.getElementById("hero-photo-role");
    if (photoRole) photoRole.textContent = `${data.profile.role} · Jakarta & Depok`;

    const heroSocials = document.getElementById("hero-socials");
    if (heroSocials) {
      heroSocials.innerHTML = data.profile.socials
        .map(
          (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" title="${s.label} (${s.handle})" aria-label="${s.label} ${data.profile.name}" class="w-9 h-9 rounded-full surface-card flex items-center justify-center text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition">
          <i class="${s.icon}" aria-hidden="true"></i>
        </a>`
        )
        .join("");
    }

    document.getElementById("social-links").innerHTML = data.profile.socials
      .map(
        (s) => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-full text-xs surface-elevated hover:border-[var(--border-strong)] transition inline-flex items-center gap-2">
        <i class="${s.icon} text-xs" aria-hidden="true"></i>
        <span>${s.label}</span>
      </a>`
      )
      .join("");
  }

  function renderAbout() {
    const aboutEyebrow = document.getElementById("about-eyebrow");
    if (aboutEyebrow) aboutEyebrow.textContent = data.about.eyebrow;
    document.getElementById("about-title").textContent = data.about.title;
    document.getElementById("about-location").textContent = data.ui.locationValue;

    const phrase = data.about.highlightedPhrase;
    document.getElementById("about-paragraphs").innerHTML = data.about.paragraphs
      .map((p) => {
        if (phrase && p.includes(phrase)) {
          const highlighted = p.replace(
            phrase,
            `<span id="about-rough-target" class="font-semibold text-[var(--text-primary)] px-0.5">${phrase}</span>`
          );
          return `<p>${highlighted}</p>`;
        }
        return `<p>${p}</p>`;
      })
      .join("");

    document.getElementById("about-stats").innerHTML = data.about.stats
      .map(
        (st) => `
      <div class="p-3 rounded-2xl surface-elevated text-center">
        <div class="text-lg sm:text-2xl font-extrabold accent-text">${st.value}</div>
        <div class="text-xs text-[var(--text-muted)] mt-0.5">${st.label}</div>
      </div>`
      )
      .join("");

    document.getElementById("about-principles").innerHTML = data.about.principles
      .map(
        (pr) => `
      <div class="flex items-start gap-3">
        <span class="mt-1.5 w-2 h-2 rounded-full accent-bg shrink-0" aria-hidden="true"></span>
        <div>
          <div class="text-sm font-semibold">${pr.title}</div>
          <div class="text-xs text-[var(--text-secondary)]">${pr.desc}</div>
        </div>
      </div>`
      )
      .join("");
  }

  function renderSkills() {
    const skillEyebrow = document.getElementById("skill-eyebrow");
    if (skillEyebrow) skillEyebrow.textContent = data.skills.eyebrow;
    document.getElementById("skill-title").textContent = data.skills.title;
    document.getElementById("skill-subtitle").textContent = data.skills.subtitle;

    document.getElementById("skill-tabs").innerHTML = data.skills.categories
      .map((cat) => {
        const active = cat === activeSkillCat;
        return `<button type="button" role="tab" aria-selected="${active}" onclick="filterSkills('${cat}')" class="px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
          active ? "accent-bg text-white shadow-sm" : "surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }">${cat}</button>`;
      })
      .join("");

    const filtered =
      activeSkillCat === data.ui.allCategory
        ? data.skills.items
        : data.skills.items.filter((i) => i.category === activeSkillCat);

    document.getElementById("skill-grid").innerHTML = filtered
      .map(
        (sk) => `
      <div class="skill-card rounded-2xl surface-card p-4 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="text-sm font-semibold">${sk.name}</div>
          <div class="text-xs text-[var(--text-muted)] mt-0.5">${sk.category}</div>
        </div>
        <span class="px-2.5 py-1 rounded-full text-xs font-medium accent-soft-pill shrink-0">${sk.level}</span>
      </div>`
      )
      .join("");

    animateWithMotion(".skill-card");
  }

  function refreshScrollTrigger() {
    if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === "function") {
      window.ScrollTrigger.refresh();
    }
  }

  window.filterSkills = function (cat) {
    activeSkillCat = cat;
    renderSkills();
    refreshScrollTrigger();
  };

  function renderExperiences() {
    document.getElementById("experience-list").innerHTML = data.experiences
      .map(
        (exp) => `
      <article class="relative rounded-3xl surface-card p-6 sm:p-7 space-y-4">
        <span class="absolute -left-[32px] top-8 w-3.5 h-3.5 rounded-full accent-bg ring-4 ring-[var(--bg-canvas)]" aria-hidden="true"></span>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-4">
            ${
              exp.logo
                ? `<div class="w-14 h-14 rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-white shadow-sm shrink-0 flex items-center justify-center">
                    <img src="${exp.logo}" alt="Logo ${exp.company}" loading="lazy" class="w-full h-full object-cover" />
                  </div>`
                : `<div class="w-14 h-14 rounded-2xl surface-elevated flex items-center justify-center font-bold text-sm accent-text shrink-0">${exp.monogram}</div>`
            }
            <div>
              <h3 class="text-lg font-bold leading-snug">${exp.role}</h3>
              <div class="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">${exp.company} · <span class="text-[var(--text-muted)]">${exp.type}</span></div>
            </div>
          </div>
          <span class="font-mono-meta text-xs px-3 py-1 rounded-full surface-elevated text-[var(--text-secondary)] self-start sm:self-center shrink-0">${exp.period}</span>
        </div>

        <p class="text-sm text-[var(--text-secondary)] leading-relaxed">${exp.summary}</p>

        <ul class="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
          ${exp.achievements
            .map(
              (ach) => `
            <li class="flex items-start gap-2.5">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true"></i>
              <span>${ach}</span>
            </li>`
            )
            .join("")}
        </ul>

        <div class="flex flex-wrap gap-1.5 pt-1">
          ${exp.stack.map((s) => `<span class="px-2.5 py-1 rounded-full text-xs surface-elevated text-[var(--text-secondary)]">${s}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function buildProjectPreview(p) {
    const isLive = p.demoUrl && p.demoUrl.startsWith("http");
    if (p.image) {
      return `
        <div class="rounded-2xl surface-elevated p-2.5 space-y-2 group">
          <div class="flex items-center justify-between px-1.5 text-[11px] text-[var(--text-muted)]">
            <div class="flex gap-1.5" aria-hidden="true">
              <span class="w-2 h-2 rounded-full bg-zinc-500/40"></span>
              <span class="w-2 h-2 rounded-full bg-zinc-500/40"></span>
              <span class="w-2 h-2 rounded-full bg-zinc-500/40"></span>
            </div>
            ${isLive ? `<span class="px-2 py-0.5 rounded-full accent-soft-pill font-mono-meta text-[10px]">${data.ui.projLiveBadge}</span>` : `<span class="font-mono-meta">${p.year}</span>`}
          </div>
          <div class="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-canvas)] aspect-[16/10]">
            <img src="${p.image}" alt="${data.ui.projPreviewAlt} ${p.title}" loading="lazy" class="w-full h-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
          </div>
        </div>`;
    }

    const previewTitle = p.title;
    const previewMeta = p.role;

    return `
      <div class="rounded-2xl surface-elevated p-5 min-h-[175px] flex flex-col justify-between">
        <div class="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span class="font-mono-meta">${previewMeta}</span>
          <span class="font-mono-meta">${p.year}</span>
        </div>
        <div class="space-y-2 py-3">
          <div class="text-base font-bold">${previewTitle}</div>
          <div class="flex flex-wrap gap-1.5">
            ${p.stack.slice(0, 3).map((s) => `<span class="px-2.5 py-0.5 rounded-full text-xs surface-card">${s}</span>`).join("")}
          </div>
        </div>
      </div>`;
  }

  function renderProjects() {
    const allCat = data.ui.allCategory;
    const categories = [allCat, ...new Set(data.projects.map((p) => p.category))];
    document.getElementById("project-filters").innerHTML = categories
      .map((cat) => {
        const active = cat === activeProjectCat;
        return `<button type="button" role="tab" aria-selected="${active}" onclick="filterProjects('${cat}')" class="px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
          active ? "accent-bg text-white" : "surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }">${cat}</button>`;
      })
      .join("");

    const filtered =
      activeProjectCat === allCat
        ? data.projects
        : data.projects.filter((p) => p.category === activeProjectCat);

    document.getElementById("project-grid").innerHTML = filtered
      .map((p) => {
        const isLive = p.demoUrl && p.demoUrl.startsWith("http");
        const isFeatured = p.featured && activeProjectCat === allCat;
        const actionRow = `
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button type="button" onclick="openProjectModal('${p.slug}', this)" class="px-4 py-2 rounded-full text-xs font-semibold accent-bg text-white hover:opacity-90 transition inline-flex items-center gap-1.5 cursor-pointer">
              <span>${data.ui.projCaseStudy}</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5" aria-hidden="true"></i>
            </button>
            ${
              isLive
                ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full text-xs font-medium surface-elevated hover:border-[var(--border-strong)] transition inline-flex items-center gap-1.5">
                    <span>${data.ui.projLiveSite}</span>
                    <i data-lucide="external-link" class="w-3.5 h-3.5" aria-hidden="true"></i>
                  </a>`
                : ""
            }
          </div>`;

        if (isFeatured) {
          return `
          <article class="project-card card-interactive md:col-span-2 rounded-3xl surface-card p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 items-center gap-6">
            <div class="md:col-span-7">${buildProjectPreview(p)}</div>
            <div class="md:col-span-5 space-y-3.5">
              <div class="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <span class="px-2.5 py-0.5 rounded-full accent-soft-pill font-medium">${data.ui.projFeatured}</span>
                <span>${p.category} · ${p.year}</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-bold tracking-tight">${p.title}</h3>
              <p class="text-sm text-[var(--text-secondary)] leading-relaxed">${p.summary}</p>
              <div class="flex flex-wrap gap-1.5">
                ${p.stack.slice(0, 4).map((s) => `<span class="px-2.5 py-1 rounded-full text-xs surface-elevated">${s}</span>`).join("")}
              </div>
              ${actionRow}
            </div>
          </article>`;
        }

        return `
        <article class="project-card card-interactive rounded-3xl surface-card p-5 flex flex-col justify-between gap-4">
          ${buildProjectPreview(p)}
          <div class="space-y-2.5 flex-1 flex flex-col justify-between">
            <div class="space-y-2">
              <div class="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>${p.category}</span>
                <span class="font-mono-meta">${p.year}</span>
              </div>
              <h3 class="text-lg font-bold">${p.title}</h3>
              <p class="text-sm text-[var(--text-secondary)] leading-relaxed">${p.tagline}</p>
            </div>
            <div class="space-y-3 pt-1">
              <div class="flex flex-wrap gap-1.5">
                ${p.stack.slice(0, 3).map((s) => `<span class="px-2.5 py-0.5 rounded-full text-xs surface-elevated">${s}</span>`).join("")}
              </div>
              ${actionRow}
            </div>
          </div>
        </article>`;
      })
      .join("");

    refreshIcons();
    animateWithMotion(".project-card");
  }

  window.filterProjects = function (cat) {
    activeProjectCat = cat;
    renderProjects();
    refreshScrollTrigger();
  };

  function renderCertificates() {
    const allCat = data.ui.allCategory;
    const categories = [allCat, ...new Set(data.certificates.map((c) => c.category))];
    document.getElementById("cert-filters").innerHTML = categories
      .map((cat) => {
        const active = cat === activeCertCat;
        return `<button type="button" role="tab" aria-selected="${active}" onclick="filterCerts('${cat}')" class="px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
          active ? "accent-bg text-white" : "surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }">${cat}</button>`;
      })
      .join("");

    const filteredAll =
      activeCertCat === allCat
        ? data.certificates
        : data.certificates.filter((c) => c.category === activeCertCat);
    activeCertList = filteredAll;

    const isDefaultCollapsed = activeCertCat === allCat && !showAllCerts && filteredAll.length > 6;
    const visibleCerts = isDefaultCollapsed ? filteredAll.slice(0, 6) : filteredAll;

    document.getElementById("certificate-grid").innerHTML = visibleCerts
      .map(
        (c) => `
      <button type="button" onclick="openCertModal('${c.id}', this)" class="cert-card card-interactive rounded-2xl surface-card p-4 text-left cursor-pointer flex flex-col gap-3 group w-full">
        <div class="w-full aspect-[16/10] rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <img src="${c.image}" alt="${c.title}" loading="lazy" class="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
        </div>
        <div class="space-y-1.5 w-full">
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="px-2.5 py-0.5 rounded-full accent-soft-pill">${c.category}</span>
            <span class="text-[var(--text-muted)]">${c.date}</span>
          </div>
          <h3 class="text-sm font-bold leading-snug line-clamp-2">${c.title}</h3>
          <div class="text-xs text-[var(--text-secondary)] truncate">${c.issuer}</div>
        </div>
      </button>`
      )
      .join("");

    const toggleWrap = document.getElementById("cert-toggle-wrap");
    const toggleBtn = document.getElementById("cert-toggle-btn");
    if (toggleWrap && toggleBtn) {
      if (activeCertCat === allCat && filteredAll.length > 6) {
        toggleWrap.classList.remove("hidden");
        toggleBtn.textContent = showAllCerts
          ? data.ui.certShowLess
          : data.ui.certShowMore(filteredAll.length);
      } else {
        toggleWrap.classList.add("hidden");
      }
    }

    refreshIcons();
    animateWithMotion(".cert-card");
  }

  window.filterCerts = function (cat) {
    activeCertCat = cat;
    renderCertificates();
    refreshScrollTrigger();
  };

  window.toggleShowAllCerts = function () {
    showAllCerts = !showAllCerts;
    renderCertificates();
    refreshScrollTrigger();
  };

  function renderEducation() {
    document.getElementById("education-list").innerHTML = data.education
      .map(
        (edu) => `
      <article class="rounded-3xl surface-card p-6 space-y-4">
        <div class="flex items-start justify-between gap-3">
          <div class="w-11 h-11 rounded-2xl surface-elevated flex items-center justify-center shrink-0">
            <i data-lucide="graduation-cap" class="w-5 h-5 accent-text" aria-hidden="true"></i>
          </div>
          <span class="font-mono-meta text-xs px-3 py-1 rounded-full surface-elevated text-[var(--text-secondary)]">${edu.period}</span>
        </div>
        <div>
          <h3 class="text-lg font-bold">${edu.degree}</h3>
          <div class="text-sm text-[var(--text-secondary)] mt-0.5">${edu.institution}</div>
          <div class="text-xs font-medium accent-text mt-1">${edu.grade}</div>
        </div>
        <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">${edu.focus}</p>
        <ul class="space-y-1.5 text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
          ${edu.highlights.map((h) => `<li>• ${h}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function renderOrganizations() {
    const container = document.getElementById("organization-grid");
    if (!container || !data.organizations) return;
    container.innerHTML = data.organizations
      .map(
        (org) => `
      <article class="rounded-3xl surface-card p-6 space-y-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="text-base font-bold">${org.role}</h3>
            <div class="text-sm accent-text font-medium">${org.organization}</div>
          </div>
          <span class="font-mono-meta text-xs px-3 py-1 rounded-full surface-elevated text-[var(--text-secondary)] shrink-0">${org.period}</span>
        </div>
        <ul class="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]">
          ${org.points
            .map(
              (pt) =>
                `<li class="flex items-start gap-2"><span class="mt-1.5 w-1.5 h-1.5 rounded-full accent-bg shrink-0" aria-hidden="true"></span><span>${pt}</span></li>`
            )
            .join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function renderCvSummary() {
    document.getElementById("cv-content").innerHTML = `
      <div class="p-4 rounded-2xl surface-elevated flex items-center gap-4">
        <img src="${data.profile.photo}" alt="${data.profile.name}" class="w-16 h-16 rounded-2xl object-cover object-top border border-[var(--border-subtle)] shrink-0" />
        <div class="min-w-0">
          <div class="text-base font-bold text-[var(--text-primary)]">${data.profile.name}</div>
          <div class="text-xs sm:text-sm">${data.profile.role} · ${data.ui.locationValue}</div>
          <div class="text-xs font-mono-meta mt-1 truncate">${data.profile.email} · ${data.profile.phone}</div>
        </div>
      </div>
      <div>
        <div class="font-semibold text-[var(--text-primary)] mb-1">${data.ui.cvWorkTitle}</div>
        ${data.experiences.map((e) => `<div class="mb-1.5">• <strong>${e.role}</strong> — ${e.company} (${e.period})</div>`).join("")}
      </div>
      <div>
        <div class="font-semibold text-[var(--text-primary)] mb-1">${data.ui.cvEduTitle}</div>
        ${data.education.map((ed) => `<div class="mb-1">• <strong>${ed.degree}</strong> — ${ed.institution} (${ed.period})</div>`).join("")}
      </div>
      <div>
        <div class="font-semibold text-[var(--text-primary)] mb-1">${data.ui.cvOrgTitle}</div>
        ${data.organizations.map((o) => `<div>• <strong>${o.role}</strong> — ${o.organization} (${o.period})</div>`).join("")}
      </div>
      <div>
        <div class="font-semibold text-[var(--text-primary)] mb-1">${data.ui.cvCertTitle(data.certificates.length)}</div>
        ${data.certificates.map((c) => `<div>• ${c.title} (${c.issuer})</div>`).join("")}
      </div>`;
  }

  window.openProjectModal = function (slug, triggerEl) {
    const p = data.projects.find((item) => item.slug === slug);
    if (!p) return;
    document.getElementById("pm-meta").textContent = `${p.category} · ${p.role} · ${p.year}`;
    document.getElementById("pm-title").textContent = p.title;
    document.getElementById("pm-summary").textContent = p.summary;
    document.getElementById("pm-problem").textContent = p.problem;
    document.getElementById("pm-solution").textContent = p.solution;

    const imgWrap = document.getElementById("pm-image-wrap");
    const imgEl = document.getElementById("pm-image");
    if (imgWrap && imgEl) {
      if (p.image) {
        imgEl.src = p.image;
        imgEl.alt = `Tampilan ${p.title}`;
        imgWrap.classList.remove("hidden");
      } else {
        imgWrap.classList.add("hidden");
      }
    }

    document.getElementById("pm-metrics").innerHTML = p.metrics
      .map(
        (m) => `
      <div class="p-3.5 rounded-2xl surface-elevated">
        <div class="text-lg font-bold accent-text">${m.value}</div>
        <div class="text-xs text-[var(--text-muted)] mt-0.5">${m.label}</div>
      </div>`
      )
      .join("");
    document.getElementById("pm-stack").innerHTML = p.stack
      .map((s) => `<span class="px-3 py-1 rounded-full text-xs surface-elevated">${s}</span>`)
      .join("");

    const liveLink = document.getElementById("pm-live-link");
    const demoBtn = document.getElementById("pm-demo-btn");
    if (liveLink && demoBtn) {
      const hasLiveUrl = p.demoUrl && p.demoUrl.startsWith("http");
      liveLink.href = hasLiveUrl ? p.demoUrl : "#";
      liveLink.classList.toggle("hidden", !hasLiveUrl);
      demoBtn.classList.toggle("hidden", hasLiveUrl);
    }
    document.getElementById("pm-repo").href = p.repoUrl;

    openModal("project-modal", "project-modal-panel", triggerEl);
  };

  window.requestProjectDemo = function () {
    window.closeModal("project-modal");
    scrollToSection("#kontak");
  };

  function applyCertZoom() {
    const cmImg = document.getElementById("cm-image");
    if (!cmImg) return;
    if (certZoomLevel <= 1) {
      cmImg.style.width = "";
      cmImg.style.maxWidth = "100%";
      cmImg.style.maxHeight = "100%";
      cmImg.classList.add("cursor-zoom-in");
      cmImg.classList.remove("cursor-zoom-out");
    } else {
      cmImg.style.maxWidth = "none";
      cmImg.style.maxHeight = "none";
      cmImg.style.width = `${Math.round(certZoomLevel * 100)}%`;
      cmImg.classList.remove("cursor-zoom-in");
      cmImg.classList.add("cursor-zoom-out");
    }
  }

  function renderCertIntoModal(c) {
    certZoomLevel = 1;
    document.getElementById("cm-category").textContent = c.category;
    document.getElementById("cm-counter").textContent = `${currentCertIdx + 1} / ${activeCertList.length}`;
    document.getElementById("cm-title").textContent = c.title;
    document.getElementById("cm-issuer").textContent = c.issuer;
    document.getElementById("cm-id").textContent = `· ${c.credentialId}`;
    document.getElementById("cm-desc").textContent = c.description;
    document.getElementById("cm-date").textContent = `${data.ui.certIssuedPrefix} ${c.date}`;
    document.getElementById("cm-verify").href = c.verifyUrl;

    const rawLink = document.getElementById("cm-open-raw");
    if (rawLink) {
      rawLink.href = c.image || c.verifyUrl;
    }

    const cmImg = document.getElementById("cm-image");
    const cmBox = document.getElementById("cm-image-box");
    if (cmImg && cmBox) {
      if (c.image) {
        cmImg.src = c.image;
        cmImg.alt = `Dokumen sertifikat ${c.title}`;
        applyCertZoom();
        cmBox.scrollTop = 0;
        cmBox.scrollLeft = 0;
        cmBox.classList.remove("hidden");
      } else {
        cmBox.classList.add("hidden");
      }
    }
  }

  window.openCertModal = function (id, triggerEl) {
    const idx = activeCertList.findIndex((item) => item.id === id);
    currentCertIdx = idx >= 0 ? idx : 0;
    const c = activeCertList[currentCertIdx] || data.certificates[0];
    if (!c) return;
    renderCertIntoModal(c);
    openModal("cert-modal", "cert-modal-panel", triggerEl);
  };

  window.stepCert = function (dir) {
    if (!activeCertList.length) return;
    currentCertIdx = (currentCertIdx + dir + activeCertList.length) % activeCertList.length;
    renderCertIntoModal(activeCertList[currentCertIdx]);
  };

  window.toggleCertFit = function () {
    certZoomLevel = certZoomLevel <= 1 ? 1.5 : 1;
    applyCertZoom();
  };

  window.zoomCert = function (delta) {
    certZoomLevel = Math.min(2.5, Math.max(1, Number((certZoomLevel + delta).toFixed(2))));
    applyCertZoom();
  };

  window.resetCertZoom = function () {
    certZoomLevel = 1;
    applyCertZoom();
  };

  window.openCvModal = function (triggerEl) {
    openModal("cv-modal", "cv-modal-panel", triggerEl);
  };

  window.openCmdK = function (triggerEl) {
    openModal("cmdk-modal", "cmdk-panel", triggerEl);
    const input = document.getElementById("cmdk-input");
    input.value = "";
    window.filterCmdK("");
    setTimeout(() => input.focus(), 50);
  };

  window.filterCmdK = function (query) {
    const q = query.trim().toLowerCase();
    const list = data.commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    const el = document.getElementById("cmdk-list");
    el.innerHTML = list.length
      ? list
          .map(
            (c) => `
          <button type="button" onclick="runCmd(${data.commands.indexOf(c)})" class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[var(--bg-elevated)] text-left transition cursor-pointer">
            <span>${c.label}</span>
            <span class="font-mono-meta text-[var(--text-muted)]">${c.hint}</span>
          </button>`
          )
          .join("")
      : `<div class="p-4 text-center text-[var(--text-muted)]">${data.ui.cmdEmpty}</div>`;
  };

  window.runCmd = function (idx) {
    const cmd = data.commands[idx];
    window.closeModal("cmdk-modal");
    if (!cmd) return;
    if (cmd.target) scrollToSection(cmd.target);
    else if (cmd.action === "cv") window.openCvModal();
    else if (cmd.action === "email") window.copyEmail();
    else if (cmd.action === "lang") window.setLanguage(currentLang === "id" ? "en" : "id");
    else if (cmd.action === "theme") window.toggleTheme();
  };

  function openModal(modalId, panelId, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    const modal = document.getElementById(modalId);
    const panel = document.getElementById(panelId);
    if (!modal) return;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (lenisInstance) lenisInstance.stop();

    if (!prefersReducedMotion && window.Motion && panel) {
      window.Motion.animate(
        panel,
        { opacity: [0, 1], scale: [0.96, 1], y: [10, 0] },
        { duration: 0.22, easing: [0.22, 1, 0.36, 1] }
      );
    }
    refreshIcons();
    const firstBtn = panel?.querySelector("button, a, input");
    if (firstBtn && modalId !== "cmdk-modal") {
      setTimeout(() => firstBtn.focus(), 40);
    }
  }

  window.closeModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.classList.contains("hidden")) return;
    if (modalId === "cert-modal") {
      certZoomLevel = 1;
      applyCertZoom();
    }
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    if (lenisInstance) lenisInstance.start();
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  };

  function animateWithMotion(selector) {
    if (prefersReducedMotion || !window.Motion) return;
    const els = document.querySelectorAll(selector);
    if (!els.length) return;
    window.Motion.animate(
      els,
      { opacity: [0, 1], y: [10, 0] },
      { duration: 0.3, delay: window.Motion.stagger ? window.Motion.stagger(0.03) : 0 }
    );
  }

  function initLenisAndGsap() {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    if (!prefersReducedMotion && typeof window.Lenis !== "undefined") {
      lenisInstance = new window.Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });

      if (window.ScrollTrigger && window.gsap) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => {
          lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        function raf(time) {
          lenisInstance.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      }
    }

    if (!prefersReducedMotion && window.gsap) {
      window.gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });

      if (window.ScrollTrigger) {
        document.querySelectorAll(".gsap-reveal").forEach((sec) => {
          window.gsap.from(sec, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sec,
              start: "top 90%",
              once: true
            }
          });
        });

        const lineFill = document.getElementById("exp-timeline-fill");
        const expSection = document.getElementById("experience");
        if (lineFill && expSection) {
          window.gsap.to(lineFill, {
            height: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: expSection,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.4
            }
          });
        }
      }
    }
  }

  function initRoughAnnotations() {
    if (typeof window.RoughNotation === "undefined") return;
    const color = isLightMode() ? "#4f46e5" : "#6366f1";
    const highlightBg = isLightMode() ? "rgba(79, 70, 229, 0.14)" : "rgba(99, 102, 241, 0.24)";

    if (heroAnnotation) heroAnnotation.remove();
    if (aboutAnnotation) aboutAnnotation.remove();
    if (aboutObserver) {
      aboutObserver.disconnect();
      aboutObserver = null;
    }

    const heroTarget = document.getElementById("hero-highlight-word");
    if (heroTarget) {
      heroAnnotation = window.RoughNotation.annotate(heroTarget, {
        type: "underline",
        color: color,
        strokeWidth: 2.5,
        padding: 2,
        animationDuration: prefersReducedMotion ? 0 : 800
      });
      setTimeout(() => heroAnnotation.show(), 400);
    }

    const aboutTarget = document.getElementById("about-rough-target");
    if (aboutTarget) {
      aboutAnnotation = window.RoughNotation.annotate(aboutTarget, {
        type: "highlight",
        color: highlightBg,
        multiline: true,
        animationDuration: prefersReducedMotion ? 0 : 700
      });

      aboutObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              aboutAnnotation.show();
              if (aboutObserver) {
                aboutObserver.disconnect();
                aboutObserver = null;
              }
            }
          });
        },
        { threshold: 0.5 }
      );
      aboutObserver.observe(aboutTarget);
    }
  }

  function initLottie() {
    if (typeof window.lottie === "undefined") return;
    const aboutContainer = document.getElementById("lottie-about");
    if (aboutContainer && !aboutContainer.dataset.loaded) {
      aboutContainer.dataset.loaded = "true";
      window.lottie.loadAnimation({
        container: aboutContainer,
        renderer: "svg",
        loop: !prefersReducedMotion,
        autoplay: !prefersReducedMotion,
        animationData: data.lottieAssets.orbitSpark
      });
    }
  }

  function scrollToSection(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -84 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  window.toggleMobileMenu = function () {
    const menu = document.getElementById("mobile-menu");
    const btn = document.getElementById("mobile-menu-btn");
    if (!menu || !btn) return;
    const willOpen = menu.classList.contains("hidden");
    menu.classList.toggle("hidden");
    btn.setAttribute("aria-expanded", String(willOpen));
  };

  window.closeMobileMenu = function () {
    document.getElementById("mobile-menu")?.classList.add("hidden");
    document.getElementById("mobile-menu-btn")?.setAttribute("aria-expanded", "false");
  };

  window.copyEmail = function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(data.profile.email).catch(() => {});
    }
    showToast(data.ui.toastEmailCopied(data.profile.email));
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  window.handleContactSubmit = function (e) {
    e.preventDefault();
    const senderName = (document.getElementById("contact-name")?.value || "").trim();
    const senderEmail = (document.getElementById("contact-email")?.value || "").trim();
    const messageBody = (document.getElementById("contact-message")?.value || "").trim();

    const subject = encodeURIComponent(`Portofolio Contact — ${senderName || "Visitor"}`);
    const bodyText = `Nama: ${senderName}\nEmail: ${senderEmail}\n\nPesan:\n${messageBody}`;
    const mailHref = `mailto:${data.profile.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    const waHref = `${data.profile.whatsappUrl}?text=${encodeURIComponent(`Halo Iqbal, saya ${senderName} (${senderEmail}).\n\n${messageBody}`)}`;

    const mailLink = document.getElementById("contact-open-mail");
    const waLink = document.getElementById("contact-open-wa");
    if (mailLink) mailLink.href = mailHref;
    if (waLink) waLink.href = waHref;

    document.getElementById("contact-form").classList.add("hidden");
    document.getElementById("contact-success").classList.remove("hidden");
    refreshIcons();

    const successContainer = document.getElementById("lottie-success");
    if (successContainer && window.lottie) {
      successContainer.innerHTML = "";
      window.lottie.loadAnimation({
        container: successContainer,
        renderer: "svg",
        loop: false,
        autoplay: true,
        animationData: data.lottieAssets.successCheck
      });
    }
    showToast(data.ui.toastMsgSent);
  };

  window.resetContactForm = function () {
    document.getElementById("contact-form").reset();
    document.getElementById("contact-success").classList.add("hidden");
    document.getElementById("contact-form").classList.remove("hidden");
  };

  function updateClock() {
    const formatted = new Intl.DateTimeFormat(currentLang === "en" ? "en-GB" : "id-ID", {
      timeZone: data.profile.timezone || "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date());
    const el = document.getElementById("live-clock");
    if (el) el.textContent = `${data.ui.localTimePrefix} ${formatted} WIB`;
  }

  function setupListeners() {
    const progressEl = document.getElementById("scroll-progress");
    const sections = ["about", "experience", "projek", "skill", "sertifikat", "edukasi"];

    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        if (progressEl) progressEl.style.width = `${pct}%`;

        let currentId = "";
        sections.forEach((id) => {
          const sec = document.getElementById(id);
          if (sec && window.scrollY >= sec.offsetTop - 160) {
            currentId = id;
          }
        });
        document.querySelectorAll(".nav-link").forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
        });
      },
      { passive: true }
    );

    document.querySelectorAll("[data-scroll-to]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        scrollToSection(el.getAttribute("data-scroll-to"));
      });
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        window.openCmdK(document.activeElement);
      } else if (e.key === "Escape") {
        ["project-modal", "cert-modal", "cv-modal", "cmdk-modal"].forEach(window.closeModal);
      } else {
        const certModal = document.getElementById("cert-modal");
        if (certModal && !certModal.classList.contains("hidden")) {
          if (e.key === "ArrowRight") window.stepCert(1);
          if (e.key === "ArrowLeft") window.stepCert(-1);
        }
      }
    });
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    restoreTheme();
    renderAllSections();
    window._langInitialized = true;

    initVanta();
    initLenisAndGsap();
    initRoughAnnotations();
    initLottie();
    setupListeners();

    setInterval(updateClock, 30000);
  });
})();
