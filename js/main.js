/**
 * CareLens - Main entry point
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize animations
  if (window.CareLensAnimations) {
    window.CareLensAnimations.init();
  }

  // Initialize modal
  if (window.CareLensModal) {
    window.CareLensModal.init();
  }
});
