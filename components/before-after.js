// Two images of the same size with a handle to compare them. Works with mouse,
// touch, and the arrow keys.
//
// Usage: <before-after before="..." before-alt="..." after="..." after-alt="..."
//                      width="900" height="550"></before-after>
class BeforeAfter extends HTMLElement {
  connectedCallback() {
    const attr = name => this.getAttribute(name);
    const size = `width="${attr('width')}" height="${attr('height')}" loading="lazy"`;

    this.innerHTML = `
      <img class="before" src="${attr('before')}" alt="" ${size}>
      <img class="after" src="${attr('after')}" alt="" ${size}>
      <input type="range" min="0" max="100" value="50" aria-label="Compare before and after">
      <div class="slider-handle"></div>
    `;
    this.querySelector('.before').alt = attr('before-alt');
    this.querySelector('.after').alt = attr('after-alt');

    const input = this.querySelector('input');
    const update = () => {
      this.style.setProperty('--position', `${input.value}%`);
      input.setAttribute('aria-valuetext', `${input.value}% before, ${100 - input.value}% after`);
    };
    input.addEventListener('input', update);
    update();
  }
}

customElements.define('before-after', BeforeAfter);
