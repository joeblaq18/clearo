
(function(){
  const nav = document.getElementById('siteNav');
  const toggle = document.getElementById('navToggle');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.style.display === 'flex';
      nav.style.display = open ? 'none' : 'flex';
      toggle.setAttribute('aria-expanded', String(!open));
    });
    // Close menu when clicking a link (mobile)
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (window.innerWidth <= 880) nav.style.display = 'none';
    }));
  }

  // Active nav link based on pathname
  const map = {
    'index.html': 'home',
    'projects.html': 'projects',
    'skills.html': 'skills',
    'contact.html': 'contact'
  };
  const path = (location.pathname.split('/').pop() || 'index.html');
  const key = map[path] || 'home';
  document.querySelectorAll(`[data-nav="${key}"]`).forEach(el => el.classList.add('active'));

  // Year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Simple contact form validation enhancement
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      // If using mailto, let the browser handle; we just ensure required fields are filled
      const email = form.querySelector('#email');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        e.preventDefault();
        alert('Please enter a valid email address.');
      }
    });
  }
})();
