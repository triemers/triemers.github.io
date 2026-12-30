// Swaps the browser's player controls for one pause/play button. The video
// keeps its own controls if JavaScript is off.
//
// Usage: <lead-video><video class="lead-img" ... controls></video></lead-video>
const VIDEO_ICONS = {
  Pause: '<path d="M4 2h3v12H4zM9 2h3v12H9z"/>',
  Play: '<path d="M4 2l10 6-10 6z"/>',
  Replay: '<path d="M8 3V0L3.5 4 8 8V5a4 4 0 1 1-4 4H2a6 6 0 1 0 6-6z"/>',
};

class LeadVideo extends HTMLElement {
  connectedCallback() {
    const video = this.querySelector('video');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button video-button';

    const update = () => {
      const label = video.ended ? 'Replay' : video.paused ? 'Play' : 'Pause';
      button.setAttribute('aria-label', `${label} video`);
      button.innerHTML = `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">${VIDEO_ICONS[label]}</svg>`;
    };
    ['play', 'pause', 'ended'].forEach(event => video.addEventListener(event, update));

    button.addEventListener('click', () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });

    video.controls = false;
    update();
    this.append(button);
  }
}

customElements.define('lead-video', LeadVideo);
