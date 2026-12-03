// Edit the product details here once. The page fills them in everywhere.
const SITE = {
  size: '100 ml',
  price: '3,000 DZD',
  whatsapp: '213XXXXXXXXX', // country code, no + or spaces
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
};

document.querySelectorAll('[data-site]').forEach((el) => {
  el.textContent = SITE[el.dataset.site];
});
const links = { instagram: SITE.instagram, facebook: SITE.facebook, whatsapp: `https://wa.me/${SITE.whatsapp}` };
document.querySelectorAll('[data-link]').forEach((a) => {
  a.href = links[a.dataset.link];
});

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#nav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
});
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Contact form: build a WhatsApp message from the fields
const form = document.querySelector('#contact-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const text = `Hello, I'm ${data.get('name')} from ${data.get('city')}. I'm interested in Nasim El Andalus. ${data.get('message')}`;
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
});

// Light animation: sections fade in as they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
