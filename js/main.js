const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.site-header__toggle');
const siteNav = document.querySelector('.site-header__nav');
const form = document.querySelector('.contact-form');
const formMessage = document.querySelector('.form-message');
const revealElements = document.querySelectorAll('.reveal');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

if (header) {
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    const isValid = name.value.trim() && email.value.trim() && message.value.trim();

    if (!isValid) {
      formMessage.textContent = 'Veuillez remplir tous les champs pour continuer.';
      return;
    }

    if (!email.value.includes('@')) {
      formMessage.textContent = 'Veuillez saisir une adresse email valide.';
      return;
    }

    formMessage.textContent = 'Merci ! Votre message a bien été reçu.';
    form.reset();
  });
}

const revealOnScroll = () => {
  revealElements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight - 90) {
      element.classList.add('is-visible');
    }
  });
};

window.addEventListener('scroll', revealOnScroll, { passive: true });
window.addEventListener('load', revealOnScroll);
revealOnScroll();
