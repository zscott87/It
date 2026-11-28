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
    event.preventDefault();
    status.textContent = '';
    status.classList.remove('error');
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = `Website service request — ${data.get('service')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || 'Not provided'}`,
      `Service: ${data.get('service')}`,
      '',
      'How we can help:',
      data.get('message'),
    ].join('\n');

    if (BUSINESS_EMAIL.trim()) {
      const mailto = `mailto:${encodeURIComponent(BUSINESS_EMAIL.trim())}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      status.textContent = 'Your email app should open with your request ready to send.';
      return;
    }

    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      status.textContent = 'Your request has been copied. Please email or text it to I.T. by Z Solutions.';
    } catch (error) {
      status.classList.add('error');
      status.textContent = 'Please set the business email in script.js to enable email requests. Your form details are still here—copy them before leaving this page.';
      return;
    }
    form.reset();
  });
}
