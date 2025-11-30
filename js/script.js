
const menuButton = document.getElementById('menu-button');
const navLinks = document.getElementById('primary-navigation');

function toggleMenu() {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.innerText = isOpen ? '✕' : '☰';
}
menuButton && menuButton.addEventListener('click', toggleMenu);

navLinks && navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) toggleMenu();
  });
});

const progress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const percent = (scrollTop / height) * 100;
  progress.style.width = percent + '%';
});

const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formMessage.textContent = 'Please fill in all required fields.';
      formMessage.style.color = 'crimson';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.style.color = 'crimson';
      return;
    }

    formMessage.textContent = 'Thank you! Your message has been received.';
    formMessage.style.color = 'green';
    contactForm.reset();

    if (navLinks.classList.contains('open')) toggleMenu();
  });
}

const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
