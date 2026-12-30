class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="header-container">
        <header>
          <a href="/" class="logo" aria-label="Tori Riemersma, home">TR</a>
          <site-nav></site-nav>
        </header>
      </div>
    `;
  }
}

customElements.define('site-header', SiteHeader);
