// Page behavior that isn't tied to one component. Load it after the content.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Videos marked data-autoplay start once the page has finished loading and they
// are on screen, so they never slow down the first view. With reduced motion,
// the poster image stays instead.
function startVideos() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target: video, isIntersecting }) => {
      if (!isIntersecting) {
        if (video.loop) video.pause();
        return;
      }
      // The browser may refuse, for example in low power mode: keep the poster
      video.play().catch(() => {});
      // A video that doesn't loop plays once, then belongs to its controls
      if (!video.loop) observer.unobserve(video);
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('video[data-autoplay]').forEach(video => observer.observe(video));
}

if (!reduceMotion) {
  if (document.readyState === 'complete') startVideos();
  else window.addEventListener('load', startVideos);
}

// Fade content in as it scrolls into view
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.case-body, .image-button, before-after').forEach(el => revealObserver.observe(el));

// Back to top, on case studies only
if (document.querySelector('.case-study-wrapper')) {
  const backToTop = document.createElement('button');
  backToTop.type = 'button';
  backToTop.className = 'button back-to-top';
  backToTop.textContent = '↑';
  backToTop.title = 'Back to top';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
  document.body.append(backToTop);

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > window.innerHeight * 2.5);
  }, { passive: true });
}
