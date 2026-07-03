/* ============================================================
   main.js — Portfolio.AI
   ============================================================ */

/* ── Theme Toggle ── */
function toggleTheme() {
  const html  = document.documentElement;
  const icon  = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');

  if (html.classList.contains('dark')) {
    html.classList.replace('dark', 'light');
    icon.className   = 'fas fa-sun text-sm';
    label.textContent = 'Dark';
  } else {
    html.classList.replace('light', 'dark');
    icon.className   = 'fas fa-moon text-sm';
    label.textContent = 'Light';
  }
}

/* Init icon on page load */
(function () {
  const icon  = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');

  if (document.documentElement.classList.contains('dark')) {
    icon.className   = 'fas fa-moon text-sm';
    label.textContent = 'Light';
  } else {
    icon.className   = 'fas fa-sun text-sm';
    label.textContent = 'Dark';
  }
})();

/* ── Mobile Menu Toggle ── */
const mobileMenuBtn  = document.getElementById('mobileMenuBtn');
const mobileMenu      = document.getElementById('mobileMenu');
const mobileMenuIcon  = document.getElementById('mobileMenuIcon');

mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden');
  mobileMenuIcon.className = isHidden ? 'fas fa-xmark text-lg' : 'fas fa-bars text-lg';
});

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenuIcon.className = 'fas fa-bars text-lg';
  });
});

/* ── Nav Active State on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('a.nav-link, a.mobile-nav-link');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(s => {
    if (pageYOffset >= s.offsetTop - 160) {
      current = s.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

/* ── Scroll Reveal Animation (elements appear one by one) ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px'
});

// Group reveal elements by their parent grid/row to create a staggered
// "one by one" appearance, similar to a sequential reveal effect.
const revealGroups = new Map();
revealEls.forEach(el => {
  const parent = el.parentElement;
  if (!revealGroups.has(parent)) revealGroups.set(parent, []);
  revealGroups.get(parent).push(el);
});

revealGroups.forEach(group => {
  group.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i, 5) * 0.12}s`;
    revealObserver.observe(el);
  });
});

/* ── Auto-Adaptive Project Grid Layout ── */
function updateProjectGridLayout() {
  const grid = document.getElementById('projectGrid');
  if (!grid) return;

  const count = grid.querySelectorAll('.project-card').length;

  grid.classList.remove('count-1', 'count-2', 'count-3-plus');

  if (count === 1) {
    grid.classList.add('count-1');
  } else if (count === 2) {
    grid.classList.add('count-2');
  } else if (count >= 3) {
    grid.classList.add('count-3-plus');
  }
}

updateProjectGridLayout();

// Re-run automatically if project cards are added/removed later
// (e.g. dynamically via script, or if you edit the HTML directly).
const projectGridEl = document.getElementById('projectGrid');
if (projectGridEl && window.MutationObserver) {
  const projectGridObserver = new MutationObserver(updateProjectGridLayout);
  projectGridObserver.observe(projectGridEl, { childList: true });
}

/* ── Star Rating (Feedback Form) ── */
const stars         = document.querySelectorAll('#starRating .star');
let   selectedRating = 0;

stars.forEach((star, i) => {

  star.addEventListener('mouseover', () => {
    stars.forEach((s, j) => {
      s.classList.toggle('active', j <= i);
      s.style.color = j <= i ? 'gold' : '';
    });
  });

  star.addEventListener('click', () => {
    selectedRating = i + 1;
    stars.forEach((s, j) => {
      s.classList.toggle('active', j < selectedRating);
      s.style.color = j < selectedRating ? 'gold' : '';
    });
  });

});

document.getElementById('starRating').addEventListener('mouseleave', () => {
  stars.forEach((s, i) => {
    s.classList.toggle('active', i < selectedRating);
    s.style.color = i < selectedRating ? 'gold' : '';
  });
});

/* ── Feedback Form Submit ── */
document.getElementById('feedbackForm').addEventListener('submit', function (e) {
  e.preventDefault();

  if (selectedRating === 0) {
    alert('Please select a rating first.');
    return;
  }

  const name     = document.getElementById('feedbackName').value.trim();
  const text     = document.getElementById('feedbackText').value.trim();
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const starsHtml = '★'.repeat(selectedRating);

  const card = document.createElement('div');
  card.className = 'review-card glass-card';
  card.innerHTML = `
    <div class="flex items-center gap-4 mb-4">
      <div class="avatar-bg w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">${initials}</div>
      <div>
        <p class="font-semibold on-surface text-sm">${name}</p>
        <p class="muted-text text-xs">Guest</p>
      </div>
    </div>
    <p class="muted-text text-sm leading-relaxed mb-3">${text}</p>
    <div class="rating-stars-disp text-lg">${starsHtml}</div>
  `;

  document.getElementById('reviewsContainer').prepend(card);

  const msg = document.getElementById('feedbackSuccess');
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 3000);

  this.reset();
  selectedRating = 0;
  stars.forEach(s => {
    s.classList.remove('active');
    s.style.color = '';
  });
});

/* ── Certificate Modal Viewer ── */
const certCards       = document.querySelectorAll('.cert-card');
const certModal        = document.getElementById('certModal');
const certImage        = document.getElementById('certModalImage');
const certFrame        = document.getElementById('certModalFrame');
const certTitle        = document.getElementById('certModalTitle');
const certIssuer       = document.getElementById('certModalIssuer');
const certCloseBtn     = document.getElementById('certModalClose');
const certPrevBtn      = document.getElementById('certModalPrev');
const certNextBtn      = document.getElementById('certModalNext');
const certDownloadBtn  = document.getElementById('certModalDownload');

const certData = Array.from(certCards).map(card => ({
  file:   card.dataset.certImage,
  title:  card.dataset.certTitle,
  issuer: card.dataset.certIssuer,
}));

let currentCertIndex = 0;

function isPdf(filePath) {
  return /\.pdf$/i.test(filePath || '');
}

function openCertModal(index) {
  if (!certData.length) return;
  currentCertIndex = (index + certData.length) % certData.length;
  const cert = certData[currentCertIndex];

  if (isPdf(cert.file)) {
    certFrame.src = cert.file;
    certFrame.classList.remove('hidden');
    certImage.classList.add('hidden');
    certImage.removeAttribute('src');
  } else {
    certImage.src = cert.file;
    certImage.alt = cert.title;
    certImage.classList.remove('hidden');
    certFrame.classList.add('hidden');
    certFrame.removeAttribute('src');
  }

  certTitle.textContent  = cert.title;
  certIssuer.textContent = cert.issuer;
  certDownloadBtn.href   = cert.file;
  certDownloadBtn.setAttribute('download', '');

  certModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  certModal.classList.add('hidden');
  document.body.style.overflow = '';
  certFrame.removeAttribute('src');
}

function showNextCert() {
  openCertModal(currentCertIndex + 1);
}

function showPrevCert() {
  openCertModal(currentCertIndex - 1);
}

certCards.forEach((card, i) => {
  card.addEventListener('click', () => openCertModal(i));
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCertModal(i);
    }
  });
});

certCloseBtn.addEventListener('click', closeCertModal);
certNextBtn.addEventListener('click', showNextCert);
certPrevBtn.addEventListener('click', showPrevCert);

certModal.addEventListener('click', (e) => {
  if (e.target === certModal) closeCertModal();
});

document.addEventListener('keydown', (e) => {
  if (certModal.classList.contains('hidden')) return;
  if (e.key === 'Escape')      closeCertModal();
  if (e.key === 'ArrowRight')  showNextCert();
  if (e.key === 'ArrowLeft')   showPrevCert();
});

/* ── Contact Form Submit ── */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('contactName').value;
  const email   = document.getElementById('contactEmail').value;
  const subject = document.getElementById('contactSubject').value;
  const message = document.getElementById('contactMessage').value;

  const body = `Name: ${name}\n\nEmail: ${email}\n\nMessage:\n${message}`;

  window.location.href =
    `mailto:hello@portfolio.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const msg = document.getElementById('contactSuccess');
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 3000);
});

/* ── Footer Dynamic Year ── */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}