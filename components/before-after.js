// Two images of the same size with Before and After buttons to switch between
// them. It starts on After, so the finished work shows even if nobody clicks.
//
// Usage: <before-after before="..." before-alt="..." after="..." after-alt="..."
//                      width="900" height="550"></before-after>
class BeforeAfter extends HTMLElement {
  connectedCallback() {
    const attr = name => this.getAttribute(name);
    const views = ['before', 'after'];
    const size = `width="${attr('width')}" height="${attr('height')}" loading="lazy"`;

    this.innerHTML = `
      <div class="view-switch" role="group" aria-label="Compare before and after">
        ${views.map(view => `<button class="button" type="button" data-view="${view}">${view === 'before' ? 'Before' : 'After'}</button>`).join('')}
      </div>
      <div class="view-images">
        ${views.map(view => `<img src="${attr(view)}" alt="" data-view="${view}" ${size}>`).join('')}
      </div>
    `;

    const buttons = this.querySelectorAll('button');
    const images = this.querySelectorAll('img');
    images.forEach(img => { img.alt = attr(`${img.dataset.view}-alt`); });

    const show = view => {
      buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.view === view));
      images.forEach(img => img.classList.toggle('current', img.dataset.view === view));
    };
    buttons.forEach(button => button.addEventListener('click', () => show(button.dataset.view)));
    show('after');
  }
}

customElements.define('before-after', BeforeAfter);
