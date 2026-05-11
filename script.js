const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const overlay = document.querySelector('.overlay');

hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('active');
  overlay.classList.toggle('active');
  
  const isOpen = mobileNav.classList.contains('active');
  hamburger.innerHTML = isOpen 
    ? '<img src="images/icon-close.svg" alt="Close" />'
    : '<img src="images/icon-hamburger.svg" alt="Menu" />';
});

overlay.addEventListener('click', () => {
  mobileNav.classList.remove('active');
  overlay.classList.remove('active');
  hamburger.innerHTML = '<img src="images/icon-hamburger.svg" alt="Menu" />';
});

document.querySelectorAll('.mobile-nav .nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    overlay.classList.remove('active');
    hamburger.innerHTML = '<img src="images/icon-hamburger.svg" alt="Menu" />';
  });
});
