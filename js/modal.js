/**
 * CareLens - Modal functionality for "About This Product"
 */

const modal = document.getElementById('about-modal');
const modalTrigger = document.getElementById('about-modal-trigger');
const modalClose = document.getElementById('modal-close');
const modalOverlay = document.getElementById('modal-overlay');

/**
 * Open the modal
 */
function openModal() {
  if (!modal) return;

  modal.setAttribute('aria-hidden', 'false');
  modal.classList.add('is-open');
  modalTrigger?.setAttribute('aria-expanded', 'true');

  // Trap focus inside modal
  document.body.style.overflow = 'hidden';
  modalClose?.focus();
}

/**
 * Close the modal
 */
function closeModal() {
  if (!modal) return;

  modal.setAttribute('aria-hidden', 'true');
  modal.classList.remove('is-open');
  modalTrigger?.setAttribute('aria-expanded', 'false');

  document.body.style.overflow = '';
  modalTrigger?.focus();
}

/**
 * Handle escape key
 */
function handleEscape(e) {
  if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
    closeModal();
  }
}

/**
 * Initialize modal event listeners
 */
function initModal() {
  if (!modal || !modalTrigger) return;

  modalTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', closeModal);

  document.addEventListener('keydown', handleEscape);
}

// Export for use in main.js
window.CareLensModal = {
  init: initModal,
  open: openModal,
  close: closeModal
};
