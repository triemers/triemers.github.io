// Page links, with a menu button on small screens. Used by <site-header> and
// by the home page, which places it beside the name instead.
class SiteNav extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <button class="hamburger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav class="nav-menu" id="nav-menu">
        <a href="/pages/about.html" class="nav-link">About</a>
        <a href="/files/ResumeLong.pdf" class="nav-link" target="_blank">Resume</a>
      </nav>
    `;

    const button = this.querySelector('.hamburger');
    const setOpen = open => button.setAttribute('aria-expanded', open);
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';

    button.addEventListener('click', () => setOpen(!isOpen()));

    this.querySelector('.nav-menu').addEventListener('click', e => {
      if (e.target.closest('a')) setOpen(false);
    });

    this.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isOpen()) {
        setOpen(false);
        button.focus();
      }
    });
  }
}

customElements.define('site-nav', SiteNav);
