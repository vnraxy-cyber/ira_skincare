const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

function closeMenu() {
  nav?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}

menuButton?.addEventListener('click', () => {
  const open = nav?.classList.toggle('open') ?? false;
  menuButton.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const track = document.querySelector('.testimonial-track');
const previousButton = document.querySelector('.slider-controls .prev');
const nextButton = document.querySelector('.slider-controls .next');
const slides = [...(track?.querySelectorAll('.testimonial') ?? [])];

function updateCarouselButtons() {
  if (!track || slides.length < 2) {
    if (previousButton) previousButton.disabled = true;
    if (nextButton) nextButton.disabled = true;
    return;
  }

  const atStart = track.scrollLeft <= 2;
  const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  if (previousButton) previousButton.disabled = atStart;
  if (nextButton) nextButton.disabled = atEnd;
}

function moveCarousel(direction) {
  if (!track) return;
  const nextSlide = Math.max(0, Math.min(slides.length - 1,
    Math.round(track.scrollLeft / track.clientWidth) + direction));
  track.scrollTo({ left: nextSlide * track.clientWidth, behavior: 'smooth' });
}

previousButton?.addEventListener('click', () => moveCarousel(-1));
nextButton?.addEventListener('click', () => moveCarousel(1));
track?.addEventListener('scroll', updateCarouselButtons, { passive: true });
window.addEventListener('resize', updateCarouselButtons);
updateCarouselButtons();

const footerYear = document.querySelector('#footer-year');
if (footerYear) footerYear.textContent = String(new Date().getFullYear());

const treatmentCards = [...document.querySelectorAll('.treatment-card')];
if ('IntersectionObserver' in window && treatmentCards.length) {
  document.body.classList.add('motion-ready');
  const treatmentObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -24px 0px' });
  treatmentCards.forEach((card) => treatmentObserver.observe(card));
} else {
  treatmentCards.forEach((card) => card.classList.add('is-visible'));
}

const navSections = [...document.querySelectorAll('main > section[id]')];
const navLinks = [...(nav?.querySelectorAll('a[href^="#"]') ?? [])];
let navScrollQueued = false;

function updateActiveNavLink() {
  navScrollQueued = false;
  let currentSection = navSections[0];
  navSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 125) currentSection = section;
  });
  if (!currentSection) return;

  navLinks.forEach((link) => {
    const active = link.hash === `#${currentSection.id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', () => {
  if (navScrollQueued) return;
  navScrollQueued = true;
  window.requestAnimationFrame(updateActiveNavLink);
}, { passive: true });
updateActiveNavLink();
