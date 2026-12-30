// Links to the case studies in case-studies-data.js.
//
// Home page:  <case-list class="case-grid" layout="card"></case-list>
// More Work:  <case-list exclude="askchron"></case-list>
class CaseList extends HTMLElement {
  connectedCallback() {
    const isCard = this.getAttribute('layout') === 'card';
    const items = caseStudies.filter(cs => cs.id !== this.getAttribute('exclude'));

    this.innerHTML = items.map(cs => `
      <a href="${cs.href}" class="${isCard ? 'case-card' : 'case-row'}">
        ${isCard && cs.video ? this.video(cs) : this.image(cs, isCard)}
        <div>
          <h2>${this.heading(cs)}</h2>
          <p class="case-desc">${cs.desc}</p>
        </div>
      </a>
    `).join('');
  }

  // Keeps the arrow on the same line as the title's last word
  heading(cs) {
    const words = cs.title.split(' ');
    const last = words.pop();
    return `${words.join(' ')} <span class="arrow-end">${last}<span class="arrow" aria-hidden="true">→</span></span>`;
  }

  image(cs, isCard) {
    return `<img class="card-img" src="${cs.image}" alt="" width="960" height="720"${isCard ? '' : ' loading="lazy"'}>`;
  }

  // Nothing downloads but the poster until scripts.js starts the video
  video(cs) {
    return `<video class="card-img" src="${cs.video}" poster="${cs.image}" width="960" height="720" data-autoplay muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`;
  }
}

customElements.define('case-list', CaseList);
