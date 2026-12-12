(() => {
  const slug = document.body.dataset.department;
  const data = window.departmentData?.[slug];
  const root = document.querySelector('#department-root');

  if (!data || !root) {
    if (root) root.innerHTML = '<p class="not-found">Department details are unavailable. <a href="../main_page.html">Return to Raja Sabha</a>.</p>';
    return;
  }

  document.title = `${data.short} | AIESEC in Kandy Raja Sabha 27.28`;

  const image = (path, alt, className = '') =>
    `<img class="${className}" src="../${path}" alt="${alt}" loading="lazy">`;
  const respondentUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value.trim());
      const isGoogleForm = url.hostname === 'docs.google.com'
        ? url.pathname.includes('/forms/')
        : url.hostname === 'forms.gle' && url.pathname.length > 1;
      if (url.protocol === 'https:' && isGoogleForm) {
        return url.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      }
    } catch (_) {}
    return '';
  };
  const positionForms = Array.isArray(window.positionForms) ? window.positionForms : [];
  const applyControl = (name) => {
    const form = positionForms.find((entry) => entry.department === data.short && entry.position === name);
    const href = respondentUrl(form?.respondentUrl);
    if (form && href) {
      return `<a class="apply-button" data-position-id="${form.positionId}" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="Apply for ${name} (opens in a new tab)">Apply <span aria-hidden="true">›</span></a>`;
    }
    const message = form
      ? 'application form is waiting for its published respondent URL'
      : 'no form is included in the approved application inventory';
    return `<button class="apply-button" type="button" disabled${form ? ` data-position-id="${form.positionId}"` : ''} aria-label="Apply for ${name}; ${message}">Apply <span aria-hidden="true">›</span></button>`;
  };
  const people = data.lcvps.map((person) => `
    <article class="person-card">
      ${image(person.image, `${person.name}, ${person.position}`, 'person-portrait')}
      <h3>${person.name}</h3>
      <p>${person.position}</p>
    </article>`).join('');
  const peopleArtworkAlt = data.lcvps
    .map((person) => `${person.name}, ${person.position}`)
    .join('; ');
  const roles = data.roles.map(([name, count]) => `
    <li class="role-card">
      <span class="role-name">${name}</span>
      <span class="role-count">${count}</span>
      ${applyControl(name)}
    </li>`).join('');
  const benefits = data.benefits.map((item) => `<li>${item}</li>`).join('');

  const characterFigure = data.sideArtwork ? `
    <figure class="character-art">
      <img class="department-side-character" src="../${data.sideArtwork.character}" alt="${data.short} department character" loading="eager">
    </figure>
  ` : data.leftArtwork ? `
    <img class="department-top-artwork" src="../${data.leftArtwork.top}" alt="${data.short} department illustration" loading="eager">
  ` : `
    <figure class="character-art">
      ${image(data.character, `${data.short} department character`, 'character-illustration')}
    </figure>`;
  const departmentCopy = `
    <p class="eyebrow">Raja Sabha · 27.28</p>
    <h1 id="department-title"><span>${data.short}</span><span class="department-name">${data.name}</span></h1>
    ${data.sinhala ? `<p class="sinhala-name" lang="si">${data.sinhala}</p>` : ''}
    <p class="department-description">${data.description}</p>`;
  const peopleSection = data.profileArtwork ? `
    <img class="department-vp-artwork" src="../${data.profileArtwork}" alt="Meet the LCVP: ${peopleArtworkAlt}" loading="eager">
  ` : data.sideArtwork?.people ? `
    <img class="department-people-artwork" src="../${data.sideArtwork.people}" alt="Meet the LCVP: ${peopleArtworkAlt}" loading="eager">
  ` : data.leftArtwork ? `
    <img class="department-people-artwork" src="../${data.leftArtwork.bottom}" alt="Meet the LCVPs: ${peopleArtworkAlt}" loading="eager">
  ` : `
    <section class="people-section" aria-labelledby="lcvp-heading">
      <h2 id="lcvp-heading">Meet ${data.lcvps.length > 1 ? 'the LCVPs' : 'the LCVP'}</h2>
      <div class="people-grid" style="--lcvp-count:${data.lcvps.length}">${people}</div>
    </section>
  `;
  const overview = `
    <div class="department-overview${data.leftArtwork ? ' department-overview--artwork' : data.sideArtwork ? ' department-overview--side-artwork' : ['em', 'prim', 'mkt'].includes(slug) ? ` department-overview--${slug}` : ''}">
      ${characterFigure}
      <div class="department-copy">${departmentCopy}</div>
      ${peopleSection}
    </div>`;

  root.innerHTML = `
    <header class="site-header">
      <a class="brand" href="../main_page.html" aria-label="AIESEC in Kandy Raja Sabha home">
        <span class="brand-name">AIESEC IN KANDY</span>
        <span class="brand-subtitle">Leadership Body Recruitments 27.28</span>
      </a>
      <nav class="top-navigation" aria-label="Main navigation">
        <a href="../main_page.html">Back to the Court</a>
      </nav>
    </header>
    <div class="palace-stage">
      <main class="department-page">
        <section class="parchment" aria-labelledby="department-title">
          ${overview}
          <div class="roles-overview">
            <p class="eyebrow role-eyebrow">↓ &nbsp; Pick the role you want to apply for</p>
            <h2 class="section-heading">Open Positions <span aria-hidden="true">|</span> <span lang="si">විවෘත තනතුරු</span></h2>
            <ul class="roles-list">${roles}</ul>
            <section class="benefits-section" aria-labelledby="benefits-heading">
              <h2 class="section-heading" id="benefits-heading">What you get out of it <span aria-hidden="true">|</span> <span lang="si">ඔබට ලැබෙන වටිනාකම</span></h2>
              <ul class="benefits-list">${benefits}</ul>
            </section>
          </div>
        </section>
      </main>
    </div>`;
})();
