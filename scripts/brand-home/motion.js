// Animate each new section title once. Skip the first screen, deep-link
// destinations and content already animated by a page-specific component.
(() => {
  if (!('IntersectionObserver' in window) || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const observer = new IntersectionObserver(items => {
    for (const {target, isIntersecting} of items) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!target.matches(':target') && !target.closest(':target')) target.classList.add('sundai-in-view');
    }
  });

  for (const heading of document.querySelectorAll('main:not(.gr) h2, .fr-footer .fr-close h2')) {
    if (heading.closest('details, form, [hidden], .fr-enter, .pc-chapter')) continue;
    if (heading.getBoundingClientRect().top >= window.innerHeight) observer.observe(heading);
  }
})();
