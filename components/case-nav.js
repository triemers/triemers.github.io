// The "Contents" list on a case study: one link for each .case-section that
// has an id, labeled with that section's title.
class CaseNav extends HTMLElement {
  connectedCallback() {
    const sections = document.querySelectorAll('.case-section[id]');

    this.innerHTML = `
      <nav aria-labelledby="contents-title">
        <h2 class="contents-title" id="contents-title">Contents</h2>
        <ul class="contents-list">
          ${[...sections].map(section => `
            <li>
              <a href="#${section.id}" class="contents-link">
                ${section.querySelector('.section-title').innerHTML}
                <span class="arrow" aria-hidden="true">→</span>
              </a>
            </li>
          `).join('')}
        </ul>
      </nav>
    `;
  }
}

customElements.define('case-nav', CaseNav);
