// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.classList.remove('active');
  });
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add('active');
      } else {
        navLink.classList.remove('active');
      }
    }
  });
});

// Contact form - opens mailto
function handleSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`Message from ${name} via Church Website`);
  let body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A`;
  if (phone) body += `Phone: ${phone}%0D%0A`;
  body += `%0D%0AMessage / Prayer Request:%0D%0A${encodeURIComponent(message)}`;

  window.location.href = `mailto:mountcarmelchurch17@gmail.com?subject=${subject}&body=${body}`;
}

// Copy account number
const copyBtn = document.getElementById('copy-account');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const number = document.getElementById('account-number').textContent.trim();
    try {
      await navigator.clipboard.writeText(number);
      copyBtn.textContent = 'Copied!';
    } catch (e) {
      copyBtn.textContent = 'Copy failed';
    }
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
  });
}

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();
