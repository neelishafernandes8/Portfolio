/**
 * ============================================================================
 * Reusable UI Component Renderers
 * ============================================================================
 */

window.PortfolioComponents = (function () {
  const ICONS = {
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    globe: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    server: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>`,
    database: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
    chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`,
    wrench: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    email: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    eye: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    file: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderHeroSocialLinks(socialItems) {
    return socialItems
      .map((item) => {
        const icon = ICONS[item.id] || ICONS.external;
        if (item.url && !item.isPlaceholder) {
          return `
            <a
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="social-pill"
              aria-label="${escapeHtml(item.label)}"
            >
              ${icon}
              <span>${escapeHtml(item.label)} (${escapeHtml(item.displayValue)})</span>
            </a>
          `;
        }
        return `
          <button
            type="button"
            class="social-pill"
            data-placeholder-link="${escapeHtml(item.label + ' Profile')}"
          >
            ${icon}
            <span>${escapeHtml(item.label)}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderSkillCategories(categories) {
    return categories
      .map(
        (cat, idx) => `
        <article class="skill-category-card reveal-item" data-delay="${idx * 55}">
          <div class="skill-category-header">
            <div class="skill-category-icon">${ICONS[cat.icon] || ICONS.code}</div>
            <h3 class="skill-category-title">${escapeHtml(cat.title)}</h3>
          </div>
          <ul class="skill-chip-grid">
            ${cat.skills
              .map(
                (skill) => `
              <li class="skill-chip">
                <span class="skill-chip-dot" aria-hidden="true"></span>
                <span>${escapeHtml(skill)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </article>
      `
      )
      .join('');
  }

  function renderProjectCards(projects) {
    return projects
      .map(
        (project, idx) => `
        <article class="project-card reveal-item" data-category="${escapeHtml(project.category)}" data-delay="${idx * 70}">
          <div class="project-media">
            <img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(project.imageAlt)}"
              class="project-img"
              loading="lazy"
            />
            <span class="project-badge">
              ${escapeHtml(project.badge)}
            </span>
          </div>

          <div class="project-body">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-desc">${escapeHtml(project.summary)}</p>

            <ul class="project-features" aria-label="${escapeHtml(project.featuresLabel)}">
              ${project.features
                .slice(0, 4)
                .map((feat) => `<li>${escapeHtml(feat)}</li>`)
                .join('')}
            </ul>

            <div class="project-tech" aria-label="Technologies">
              ${project.technologies
                .map(
                  (tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`
                )
                .join('')}
            </div>

            <div class="project-actions">
              <button
                type="button"
                class="btn btn--subtle btn--sm"
                data-project-detail="${escapeHtml(project.id)}"
              >
                ${ICONS.eye}
                <span>${project.screenshots ? `Details (${project.screenshots.length} Views)` : 'Details'}</span>
              </button>

              ${
                project.githubUrl
                  ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">${ICONS.github}<span>GitHub</span></a>`
                  : `<button type="button" class="btn btn--outline btn--sm" data-placeholder-link="${escapeHtml(project.title + ' GitHub Repository')}">${ICONS.github}<span>GitHub</span></button>`
              }

              ${
                project.demoUrl
                  ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">${ICONS.external}<span>${escapeHtml(project.demoLabel)}</span></a>`
                  : project.demoLabel
                  ? `<button type="button" class="btn btn--outline btn--sm" data-placeholder-link="${escapeHtml(project.title + ' — ' + project.demoLabel)}">${ICONS.external}<span>${escapeHtml(project.demoLabel)}</span></button>`
                  : ''
              }
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderProjectModal(project) {
    const galleryHtml = (project.screenshots || [])
      .map(
        (shot) => `
        <a
          href="${escapeHtml(shot.src)}"
          target="_blank"
          rel="noopener noreferrer"
          class="modal-gallery-card"
          title="Open full-size screenshot"
        >
          <img
            src="${escapeHtml(shot.src)}"
            alt="${escapeHtml(shot.alt)}"
            class="modal-gallery-img"
            loading="lazy"
          />
          <div class="modal-gallery-caption">
            <span>${escapeHtml(shot.title)}</span>
            <span class="modal-gallery-open">Full View</span>
          </div>
        </a>
      `
      )
      .join('');

    const slotsHtml = (project.editableSections || [])
      .map(
        (slot) => `
        <div class="modal-slot-box">
          <span class="modal-slot-title">${escapeHtml(slot.title)}</span>
          <span class="modal-slot-note">${escapeHtml(slot.status)}</span>
        </div>
      `
      )
      .join('');

    return `
      <img
        src="${escapeHtml(project.image)}"
        alt="${escapeHtml(project.imageAlt)}"
        class="modal-project-img"
      />
      <span class="section-eyebrow">${escapeHtml(project.badge)}</span>
      <h2 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h2>
      <p class="modal-subtitle">${escapeHtml(project.summary)}</p>

      ${
        galleryHtml
          ? `<h3 class="modal-section-heading">Project Screenshots (${project.screenshots.length})</h3>
             <div class="modal-gallery-grid">${galleryHtml}</div>`
          : ''
      }

      <h3 class="modal-section-heading">${escapeHtml(project.featuresLabel || 'Highlights')}</h3>
      <ul class="modal-list">
        ${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
      </ul>

      <h3 class="modal-section-heading">Technologies</h3>
      <div class="project-tech">
        ${project.technologies
          .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
          .join('')}
      </div>

      ${
        slotsHtml
          ? `<h3 class="modal-section-heading">${escapeHtml(project.editableSectionsLabel || 'Optional Links')}</h3>
             <div class="modal-slots-grid">${slotsHtml}</div>`
          : ''
      }

      <div class="modal-actions">
        ${
          project.githubUrl
            ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">${ICONS.github}<span>GitHub Repository</span></a>`
            : `<button type="button" class="btn btn--outline" data-placeholder-link="${escapeHtml(project.title + ' GitHub Repository')}">${ICONS.github}<span>GitHub (Placeholder)</span></button>`
        }
        ${
          project.demoUrl
            ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">${ICONS.external}<span>${escapeHtml(project.demoLabel)}</span></a>`
            : project.demoLabel
            ? `<button type="button" class="btn btn--outline" data-placeholder-link="${escapeHtml(project.title + ' — ' + project.demoLabel)}">${ICONS.external}<span>${escapeHtml(project.demoLabel)} (Placeholder)</span></button>`
            : ''
        }
      </div>
    `;
  }

  function renderCertifications(certs) {
    return certs
      .map((cert, idx) => {
        const previewBlock = cert.featured
          ? `
          <div class="cert-image-wrap">
            <div class="cert-pdf-preview">
              <span class="cert-pdf-badge">PDF Certificate</span>
              <span class="cert-pdf-name">${escapeHtml(cert.title)}</span>
              <span style="font-size:0.72rem;color:var(--ink-muted);">PLAN-BAEFCCAAD520</span>
            </div>
          </div>`
          : '';

        return `
        <article class="cert-card ${cert.featured ? 'cert-card--featured' : ''} reveal-item" data-delay="${idx * 50}">
          ${previewBlock}
          <div class="cert-content">
            <div class="cert-top">
              <span class="cert-issuer-tag">${escapeHtml(cert.issuer)}</span>
              <span class="cert-status-badge">${escapeHtml(cert.status)}</span>
            </div>
            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <p class="cert-desc">${escapeHtml(cert.date)} &mdash; ${escapeHtml(cert.description)}</p>
            <div class="cert-footer">
              ${
                cert.fileUrl
                  ? `<a href="${escapeHtml(cert.fileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">${ICONS.file}<span>${escapeHtml(cert.fileLabel || 'View Certificate')}</span></a>`
                  : ''
              }
              ${
                cert.verifyUrl
                  ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--subtle btn--sm">${ICONS.external}<span>${escapeHtml(cert.verifyLabel || 'Verify Credential')}</span></a>`
                  : `<button type="button" class="btn btn--outline btn--sm" data-placeholder-link="${escapeHtml(cert.issuer + ' — ' + cert.title + ' Certificate / Link')}">${ICONS.external}<span>Certificate / Link Placeholder</span></button>`
              }
            </div>
          </div>
        </article>
      `;
      })
      .join('');
  }

  function renderContactCards(items) {
    return items
      .map((item) => {
        const icon = ICONS[item.id] || ICONS.email;
        return `
          <div class="contact-item-card">
            <div class="contact-item-main">
              <div class="contact-item-icon">${icon}</div>
              <div style="min-width:0;">
                <span class="contact-item-label">${escapeHtml(item.label)}</span>
                ${
                  item.url && !item.isPlaceholder
                    ? `<a href="${escapeHtml(item.url)}" ${item.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="contact-item-value">${escapeHtml(item.value)}</a>`
                    : `<span class="contact-item-value">${escapeHtml(item.value)}</span>`
                }
              </div>
            </div>
            ${
              item.isPlaceholder
                ? `<span class="contact-item-badge">Placeholder</span>`
                : `<button type="button" class="btn btn--outline btn--sm" data-copy="${escapeHtml(item.value)}">Copy</button>`
            }
          </div>
        `;
      })
      .join('');
  }

  return {
    escapeHtml,
    renderHeroSocialLinks,
    renderSkillCategories,
    renderProjectCards,
    renderProjectModal,
    renderCertifications,
    renderContactCards,
  };
})();
