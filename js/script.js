// Mobile navigation functionality
const btnNavEl = document.querySelector('.btn-mobile-nav');
const headerEl = document.querySelector('.header');

btnNavEl.addEventListener('click', function () {
  headerEl.classList.toggle('nav-open');
});

// Smooth scrolling animation
const allLinks = document.querySelectorAll('a:link');

allLinks.forEach(function (link) {
  link.addEventListener('click', function (e) {
    const href = link.getAttribute('href');

    // Skip links that don't start with #
    if (!href.startsWith('#')) return;

    // Skip empty hash links
    if (href === '#') return;

    // Prevent default behavior
    e.preventDefault();

    // Scroll to target section
    const targetSection = document.querySelector(href);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Close mobile navigation if open
    if (headerEl.classList.contains('nav-open')) {
      headerEl.classList.remove('nav-open');
    }
  });
});
