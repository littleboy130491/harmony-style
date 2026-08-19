const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');
const navMenu = document.querySelector('[data-nav-menu]');
const dialog = document.querySelector('[data-dialog]');

navToggle?.addEventListener('click', () => {
  const isOpen = nav.dataset.open === 'true';
  nav.dataset.open = String(!isOpen);
  navToggle.setAttribute('aria-expanded', String(!isOpen));
});

navMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.dataset.open = 'false';
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('[data-dialog-open]')?.addEventListener('click', () => dialog?.showModal());
document.querySelector('[data-dialog-close]')?.addEventListener('click', () => dialog?.close());

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const contactForm = document.querySelector('[data-contact-form]');
const formMessage = document.querySelector('[data-form-message]');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage?.classList.add('is-visible');
});
