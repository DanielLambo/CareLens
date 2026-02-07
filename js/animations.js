/**
 * CareLens - Scroll animations and intersection observers
 */

const observerOptions = {
  threshold: 0.6,
  rootMargin: '0px 0px -100px 0px'
};

/**
 * Initialize intersection observer for stat cards
 */
function initStatCardAnimations() {
  const statCards = document.querySelectorAll('.stat-card');
  const statsSection = document.querySelector('.stats-section');

  if (!statsSection || statCards.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        statCards.forEach((card) => card.classList.add('animate-in'));
      }
    });
  }, observerOptions);

  observer.observe(statsSection);
}

/**
 * Hero scroll transition - fade/scale as user scrolls
 */
function initHeroScrollTransition() {
  const hero = document.querySelector('.hero');
  const statsSection = document.querySelector('.stats-section');

  if (!hero || !statsSection) return;

  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      hero.classList.toggle('is-scrolled', !entry.isIntersecting);
    });
  }, { threshold: 0.5 });

  heroObserver.observe(hero);
}

/**
 * Initialize all scroll-based animations
 */
function initAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.stat-card').forEach((card) => {
      card.classList.add('animate-in');
    });
    return;
  }

  initStatCardAnimations();
  initHeroScrollTransition();
}

// Export for use in main.js
window.CareLensAnimations = {
  init: initAnimations
};
