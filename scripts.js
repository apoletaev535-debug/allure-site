// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
burger.addEventListener('click', () => navMobile.classList.toggle('open'));

// Dummy form handler
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  msg.textContent = 'Спасибо! Мы получили ваше сообщение.';
  form.reset();
});
