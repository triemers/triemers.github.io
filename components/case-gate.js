// Password gate for private case studies.
//
// Usage: <case-gate src="/pages/pay-ready.enc.json"></case-gate>
//
// There is no password check to bypass: the file at src is AES-encrypted by
// tools/encrypt-case.mjs, and the password typed here is what decrypts it.
// The derived key (not the password) is kept in sessionStorage so a refresh
// in the same tab doesn't ask again.
class CaseGate extends HTMLElement {
  connectedCallback() {
    this.src = this.getAttribute('src');
    this.storageKey = `case-gate:${this.src}`;

    this.innerHTML = `
      <a href="/" class="gate-back">
        <span class="contents-link">
          <span class="arrow" aria-hidden="true">←</span>
          <p>Back</p>
        </span>
      </a>
      <form class="gate-form">
        <h1 class="case-title">Private case study</h1>
        <p class="gate-intro">This work is confidential. Enter the password to view.</p>
        <label class="gate-label" for="gate-password">Password</label>
        <div class="gate-row">
          <input class="gate-input" id="gate-password" type="password" autocomplete="current-password" aria-describedby="gate-message" required>
          <button class="gate-button" type="submit">View</button>
        </div>
        <p class="gate-message" id="gate-message" role="alert"></p>
      </form>
    `;

    this.form = this.querySelector('.gate-form');
    this.form.addEventListener('submit', e => {
      e.preventDefault();
      this.submit();
    });

    this.restore();
  }

  async load() {
    if (!this.payload) {
      const res = await fetch(this.src);
      if (!res.ok) throw new Error(`Could not load ${this.src}`);
      const json = await res.json();
      const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      this.payload = { iterations: json.iterations, salt: bytes(json.salt), iv: bytes(json.iv), data: bytes(json.data) };
    }
    return this.payload;
  }

  async restore() {
    const saved = sessionStorage.getItem(this.storageKey);
    if (!saved) return;
    try {
      await this.load();
      await this.unlock(Uint8Array.from(JSON.parse(saved)));
    } catch {
      // The case study was re-encrypted since: ask for the password again.
      sessionStorage.removeItem(this.storageKey);
    }
  }

  async submit() {
    const input = this.querySelector('.gate-input');
    const button = this.querySelector('.gate-button');
    const message = this.querySelector('.gate-message');
    message.textContent = '';
    button.disabled = true;

    try {
      const { salt, iterations } = await this.load();
      const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(input.value.trim()), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, material, 256);
      const rawKey = new Uint8Array(bits);
      await this.unlock(rawKey);
      sessionStorage.setItem(this.storageKey, JSON.stringify([...rawKey]));
    } catch (err) {
      // AES-GCM reports a wrong key as OperationError
      message.textContent = err.name === 'OperationError'
        ? "That password didn't work. Please try again."
        : 'Something went wrong loading this page. Please refresh and try again.';
      button.disabled = false;
      input.select();
    }
  }

  async unlock(rawKey) {
    const { iv, data } = this.payload;
    const key = await crypto.subtle.importKey('raw', rawKey, 'AES-GCM', false, ['decrypt']);
    const html = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data));

    const content = document.createElement('div');
    content.className = 'case-study-wrapper';
    content.tabIndex = -1;
    content.innerHTML = html;
    this.replaceWith(content);
    content.focus({ preventScroll: true });
    window.scrollTo(0, 0);

    // scripts.js wires up images, sliders and scroll-in for whatever is on the
    // page when it runs, so it can only load once the content exists.
    const script = document.createElement('script');
    script.src = '/scripts/scripts.js';
    document.body.appendChild(script);
  }
}

customElements.define('case-gate', CaseGate);
