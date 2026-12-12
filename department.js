(() => {
  const slug = document.body.dataset.department;
  const data = window.departmentData?.[slug];
  const root = document.querySelector('#department-root');

  if (!data || !root) {
    if (root) root.innerHTML = '<p class="not-found">Department details are unavailable. <a href="../index.html">Return to Raja Sabha</a>.</p>';
    return;
  }

  document.title = `${data.short} | AIESEC in Kandy Raja Sabha 27.28`;

  const image = (path, alt, className = '') =>
    `<img class="${className}" src="../${path}" alt="${alt}" loading="lazy">`;
  const people = data.lcvps.map((person) => `
    <article class="person-card">
      ${image(person.image, `${person.name}, ${person.position}`, 'person-portrait')}
      <h3>${person.name}</h3>
      <p>${person.position}</p>
    </article>`).join('');
  const roles = data.roles.map(([name, count]) => `
    <li class="role-card">
      <span class="role-name">${name}</span>
      <span class="role-count">${count}</span>
      <button class="apply-button" type="button" disabled aria-label="Apply for ${name}; application submissions are not available yet">Apply <span aria-hidden="true">›</span></button>
    </li>`).join('');
  const benefits = data.benefits.map((item) => `<li>${item}</li>`).join('');

  const characterFigure = `
    <figure class="character-art">
      ${image(data.character, `${data.short} department character`, 'character-illustration')}
    </figure>`;
  const departmentCopy = `
    <p class="eyebrow">Raja Sabha · 27.28</p>
    <h1 id="department-title"><span>${data.short}</span><span class="department-name">${data.name}</span></h1>
    ${data.sinhala ? `<p class="sinhala-name" lang="si">${data.sinhala}</p>` : ''}
    <p class="department-description">${data.description}</p>`;
  const peopleSection = `
    <section class="people-section" aria-labelledby="lcvp-heading">
      <h2 id="lcvp-heading">Meet ${data.lcvps.length > 1 ? 'the LCVPs' : 'the LCVP'}</h2>
      <div class="people-grid" style="--lcvp-count:${data.lcvps.length}">${people}</div>
    </section>`;
  const overview = `
    <div class="department-overview">
      ${characterFigure}
      <div class="department-copy">${departmentCopy}</div>
      ${peopleSection}
    </div>`;

  root.innerHTML = `
    <header class="site-header">
      <a class="brand" href="../index.html" aria-label="AIESEC in Kandy Raja Sabha home">
        <img src="../media/illustrations/brand.webp" alt="AIESEC in Kandy — Local Board Recruitment 27.28, Raja Sabha">
      </a>
      <nav class="top-navigation" aria-label="Main navigation">
        <a href="../index.html">The Court</a>
      </nav>
    </header>
    <div class="palace-stage">
      <main class="department-page">
        <a class="return-link" href="../index.html"><span aria-hidden="true">←</span> Back to Raja Sabha</a>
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
