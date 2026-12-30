// An image with a caption that opens full size when clicked.
//
// Usage: <case-image src="..." alt="..." width="1600" height="900">Caption</case-image>
//
// width and height are the file's real size. They reserve space on the page so
// nothing jumps while images load. The alt text is also shown in the lightbox.
const MAX_IMAGE_WIDTH = 800;
const MAX_IMAGE_HEIGHT = 600;

class CaseImage extends HTMLElement {
  connectedCallback() {
    const src = this.getAttribute('src');
    const alt = this.getAttribute('alt') || '';
    const width = Number(this.getAttribute('width'));
    const height = Number(this.getAttribute('height'));
    const scale = Math.min(1, MAX_IMAGE_WIDTH / width, MAX_IMAGE_HEIGHT / height);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'image-button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => openLightbox(src, alt));

    const img = new Image();
    img.loading = 'lazy';
    img.alt = alt;
    if (width && height) {
      img.width = Math.round(width * scale);
      img.height = Math.round(height * scale);
    }
    img.src = src;
    button.append(img);

    const caption = document.createElement('p');
    caption.className = 'caption-below';
    caption.append(...this.childNodes);

    this.replaceChildren(button, caption);
  }
}

// One dialog is shared by every image on the page. The browser handles Escape,
// keeps focus inside, and returns focus to the image when it closes.
let lightbox;

function openLightbox(src, alt) {
  if (!lightbox) {
    lightbox = document.createElement('dialog');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('aria-label', 'Full size image');
    lightbox.innerHTML = '<button class="button" type="button">Close ×</button><img alt=""><p></p>';
    lightbox.addEventListener('click', e => {
      if (e.target.tagName !== 'IMG') lightbox.close();
    });
    document.body.append(lightbox);
  }

  const img = lightbox.querySelector('img');
  img.src = src;
  img.alt = alt;
  lightbox.querySelector('p').textContent = alt;
  lightbox.showModal();
}

customElements.define('case-image', CaseImage);
