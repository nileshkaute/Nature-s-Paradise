// Mobile menu toggle functionality
const toggleBtn = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('nav ul');

toggleBtn.addEventListener('click', () => {
  navMenu.classList.toggle('show');
  // Change icon between hamburger and X
  const icon = toggleBtn.querySelector('i');
  if (navMenu.classList.contains('show')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
});

// Close menu when clicking a link
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show');
    toggleBtn.querySelector('i').classList.remove('fa-times');
    toggleBtn.querySelector('i').classList.add('fa-bars');
  });
});