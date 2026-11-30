// Set this to the business inbox before publishing. Example: 'hello@example.com'
const BUSINESS_EMAIL = '';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('open', !expanded);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('open');
    });
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventEventDefault();
  });
}
