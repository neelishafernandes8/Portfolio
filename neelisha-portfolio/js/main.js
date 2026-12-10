/**
 * ============================================================================
 * Main Portfolio Behavior — Hydration, Navigation, Modals & Form Handling
 * ============================================================================
 */

(function () {
  const data = window.PORTFOLIO_DATA;
  const ui = window.PortfolioComponents;

  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');

  const projectModal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const infoModal = document.getElementById('info-modal');
  const infoModalBody = document.getElementById('info-modal-body');
  const infoModalClose = document.getElementById('info-modal-close');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     1. Hydrate Dynamic Content
     ------------------------------------------------------------------------ */
  function hydrateDynamicContent() {
    const socialContainer = document.getElementById('hero-social-links');
    if (socialContainer) {
      socialContainer.innerHTML = ui.renderHeroSocialLinks(data.profile.social);
    }

    const skillsGrid = document.getElementById('skills-grid');
    if (skillsGrid) {
      skillsGrid.innerHTML = ui.renderSkillCategories(data.skillCategories);
    }

    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
      projectsGrid.innerHTML = ui.renderProjectCards(data.projects);
    }

    const certsGrid = document.getElementById('certifications-grid');
    if (certsGrid) {
      certsGrid.innerHTML = ui.renderCertifications(data.certifications);
    }

    const contactCards = document.getElementById('contact-cards');
    if (contactCards) {
      contactCards.innerHTML = ui.renderContactCards(data.contact);
    }

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     2. Toast Helper
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function openDrawer() {
    if (!mobileDrawer || !mobileBackdrop || !menuToggle) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileBackdrop.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
    if (menuClose) menuClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer || !mobileBackdrop || !menuToggle) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileBackdrop.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('modal-open');
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (menuClose) menuClose.addEventListener('click', closeDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeDrawer);

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  /* ------------------------------------------------------------------------
     4. Header Scroll State & Single-Active Scrollspy
     ------------------------------------------------------------------------ */
  function handleScrollHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  }

  window.addEventListener('scroll', handleScrollHeader, { passive: true });
  handleScrollHeader();

  function setupScrollspy() {
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (sections.length === 0) return;

    let ticking = false;

    function updateActiveLink() {
      ticking = false;
      const scrollMarker = window.scrollY + 140;
      let currentId = '';

      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollMarker) {
          currentId = sec.getAttribute('id');
        }
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        currentId = 'contact';
      }

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', Boolean(currentId) && link.getAttribute('href') === `#${currentId}`);
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateActiveLink);
        }
      },
      { passive: true }
    );
    updateActiveLink();
  }

  /* ------------------------------------------------------------------------
     5. Scroll-Reveal Animations (Safe for Fast Jumps)
     ------------------------------------------------------------------------ */
  function setupScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll('.reveal-item'));
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    function revealVisibleOrPassed() {
      const cutoff = window.innerHeight * 0.98;
      revealEls.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff) {
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => el.classList.add('is-visible'), Math.min(delay, 180));
        }
      });
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    window.addEventListener('hashchange', revealVisibleOrPassed);
    revealVisibleOrPassed();
  }

  /* ------------------------------------------------------------------------
     6. Project Filter Tabs
     ------------------------------------------------------------------------ */
  function setupProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        document.querySelectorAll('.project-card').forEach((card) => {
          const matches = filter === 'all' || card.dataset.category === filter;
          card.hidden = !matches;
          if (matches) card.classList.add('is-visible');
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Modals & Resume Handler
     ------------------------------------------------------------------------ */
  function openModal(overlay) {
    if (!overlay) return;
    overlay.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeModal(overlay) {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project || !modalBody) return;
    modalBody.innerHTML = ui.renderProjectModal(project);
    openModal(projectModal);
  }

  function openPlaceholderInfoModal(targetName) {
    if (!infoModalBody) return;
    infoModalBody.innerHTML = `
      <span class="section-eyebrow">Editable Placeholder</span>
      <h2 class="modal-title" id="info-modal-title">${ui.escapeHtml(targetName)}</h2>
      <p class="modal-subtitle">
        This item is intentionally left as a placeholder so no unverified links, screenshots, or credentials are fabricated.
      </p>
      <p style="font-size:0.9rem;color:var(--ink-secondary);">
        Update this value in <code>js/portfolio-data.js</code> whenever your repository, live demo, or credential link is ready.
      </p>
      <div class="modal-actions">
        <button type="button" class="btn btn--primary" id="info-ack-btn">Got It</button>
      </div>
    `;
    openModal(infoModal);
    document.getElementById('info-ack-btn')?.addEventListener('click', () => closeModal(infoModal));
  }

  function handleDownloadResume() {
    const resumeUrl = data.profile.resumeUrl;
    if (resumeUrl) {
      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = 'Neelisha_Fernandes_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Downloading resume...');
      return;
    }

    if (!infoModalBody) return;
    infoModalBody.innerHTML = `
      <span class="section-eyebrow">Resume Download</span>
      <h2 class="modal-title" id="info-modal-title">Attach Resume PDF</h2>
      <p class="modal-subtitle">
        Add your resume PDF inside <code>assets/resume/</code> and set <code>profile.resumeUrl</code> in <code>js/portfolio-data.js</code> to activate direct one-click downloads.
      </p>
      <div class="modal-actions">
        <button type="button" class="btn btn--outline" id="print-portfolio-btn">Print / Save Portfolio PDF</button>
        <button type="button" class="btn btn--primary" id="close-resume-modal">Close</button>
      </div>
    `;
    openModal(infoModal);
    document.getElementById('print-portfolio-btn')?.addEventListener('click', () => {
      closeModal(infoModal);
      window.print();
    });
    document.getElementById('close-resume-modal')?.addEventListener('click', () => {
      closeModal(infoModal);
    });
  }

  document.getElementById('download-resume-btn')?.addEventListener('click', handleDownloadResume);
  document.getElementById('contact-download-resume-btn')?.addEventListener('click', handleDownloadResume);

  modalClose?.addEventListener('click', () => closeModal(projectModal));
  infoModalClose?.addEventListener('click', () => closeModal(infoModal));

  [projectModal, infoModal].forEach((overlay) => {
    overlay?.addEventListener('click', (event) => {
      if (event.target === overlay) closeModal(overlay);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (projectModal && !projectModal.hidden) closeModal(projectModal);
    if (infoModal && !infoModal.hidden) closeModal(infoModal);
    if (mobileDrawer?.classList.contains('is-open')) closeDrawer();
  });

  document.addEventListener('click', (event) => {
    const detailBtn = event.target.closest('[data-project-detail]');
    if (detailBtn) {
      openProjectModal(detailBtn.dataset.projectDetail);
      return;
    }

    const placeholderBtn = event.target.closest('[data-placeholder-link]');
    if (placeholderBtn) {
      openPlaceholderInfoModal(placeholderBtn.dataset.placeholderLink);
      return;
    }

    const copyBtn = event.target.closest('[data-copy]');
    if (copyBtn && navigator.clipboard) {
      navigator.clipboard.writeText(copyBtn.dataset.copy).then(() => {
        showToast('Copied to clipboard.');
      });
    }
  });

  /* ------------------------------------------------------------------------
     8. Contact Form Handler
     ------------------------------------------------------------------------ */
  function setupContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      feedback.classList.remove('is-error');

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        feedback.classList.add('is-error');
        feedback.textContent = 'Please complete Name, Email, and Message before sending.';
        return;
      }

      const emailConfig = data.contact.find((c) => c.id === 'email');
      if (emailConfig && !emailConfig.isPlaceholder && emailConfig.url) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
        window.location.href = `${emailConfig.url}?subject=${subject}&body=${body}`;
        feedback.textContent = 'Opening your email client with the composed message.';
        form.reset();
      } else {
        feedback.textContent =
          'Message validated! Add your professional email in js/portfolio-data.js to launch mailto drafts.';
        showToast('Contact email is currently set as [ADD MY PROFESSIONAL EMAIL].');
      }
    });
  }

  hydrateDynamicContent();
  setupScrollspy();
  setupScrollReveal();
  setupProjectFilters();
  setupContactForm();
})();
