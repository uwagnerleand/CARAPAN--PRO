/* Mi Carapanã Pro — Main JavaScript */

// ---- Theme Toggle ----
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

function getTheme() { return localStorage.getItem('mi-theme') || 'light'; }
function setTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('mi-theme', t);
  if (themeToggle) themeToggle.textContent = t === 'dark' ? '☀️' : '🌙';
}
setTheme(getTheme());
if (themeToggle) themeToggle.addEventListener('click', () => setTheme(getTheme() === 'dark' ? 'light' : 'dark'));

// ---- Page Loader ----
(function initLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('done'), 600);
  });
  // Fallback
  setTimeout(() => loader && loader.classList.add('done'), 1800);
})();

// ---- Navbar Scroll ----
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (navbar) navbar.classList.toggle('scrolled', scrolled > 20);
  if (scrollProgress) {
    const max = document.body.scrollHeight - window.innerHeight;
    scrollProgress.style.width = (max > 0 ? scrolled / max * 100 : 0) + '%';
  }
}, { passive: true });

// ---- Mobile Menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });
}
// Close mobile menu on outside click
document.addEventListener('click', e => {
  if (mobileMenu && mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  }
});

// ---- Smooth Scroll ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Search Overlay ----
const searchData = [
  { icon:'🦟', title:'Mi Carapanã Pro', sub:'Dispositivo biotecnológico principal', tag:'Produto', href:'index.html' },
  { icon:'📊', title:'Análise SWOT', sub:'Forças, Fraquezas, Oportunidades e Ameaças', tag:'Estratégia', href:'swot.html' },
  { icon:'🕐', title:'Como Foi Criado', sub:'A história do desenvolvimento do produto', tag:'História', href:'historia.html' },
  { icon:'📰', title:'Notícias', sub:'Atualizações, novidades e eventos', tag:'Notícias', href:'noticias.html' },
  { icon:'🆘', title:'Central de Suporte', sub:'Ajuda, garantia e contato', tag:'Suporte', href:'suporte.html' },
  { icon:'🎯', title:'Simulador de Plano', sub:'Descubra o plano ideal para você', tag:'Ferramenta', href:'simulador.html' },
  { icon:'📈', title:'Dashboard Demo', sub:'Painel demonstrativo do aplicativo', tag:'Demo', href:'dashboard.html' },
  { icon:'📄', title:'Documentação Técnica', sub:'Specs, API e arquitetura do sistema', tag:'Docs', href:'tech.html' },
  { icon:'🛒', title:'Loja Oficial', sub:'Comprar Mi Carapanã Pro e refis', tag:'Loja', href:'store.html' },
  { icon:'💛', title:'Essential Pack', sub:'Refil com Vitaminas A, B e C', tag:'Refil', href:'store.html' },
  { icon:'⚡', title:'Energy Pack', sub:'Complexo B, Ferro e Magnésio', tag:'Refil', href:'store.html' },
  { icon:'🛡️', title:'Immune Pack', sub:'Vitamina C, D3 e Zinco', tag:'Refil', href:'store.html' },
];

const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const searchResultsEl = document.getElementById('searchResults');
const searchClose = document.getElementById('searchClose');

function openSearch() {
  if (!searchOverlay) return;
  searchOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => searchInput && searchInput.focus(), 100);
}
function closeSearch() {
  if (!searchOverlay) return;
  searchOverlay.classList.remove('open');
  document.body.style.overflow = '';
  if (searchInput) searchInput.value = '';
  if (searchResultsEl) searchResultsEl.classList.remove('show');
}

if (searchBtn) searchBtn.addEventListener('click', openSearch);
if (searchClose) searchClose.addEventListener('click', closeSearch);
if (searchOverlay) searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) closeSearch(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSearch();
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
});

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q || q.length < 2) { searchResultsEl.classList.remove('show'); return; }
    const matches = searchData.filter(d =>
      d.title.toLowerCase().includes(q) || d.sub.toLowerCase().includes(q) || d.tag.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      searchResultsEl.innerHTML = '<div class="s-result"><span class="s-result-icon">🔍</span><div><div class="s-result-title">Nenhum resultado encontrado</div><div class="s-result-sub">Tente outro termo</div></div></div>';
    } else {
      searchResultsEl.innerHTML = matches.slice(0, 6).map(d =>
        `<a class="s-result" href="${d.href}">
          <span class="s-result-icon">${d.icon}</span>
          <div><div class="s-result-title">${d.title}</div><div class="s-result-sub">${d.sub}</div></div>
          <span class="s-result-tag">${d.tag}</span>
        </a>`
      ).join('');
    }
    searchResultsEl.classList.add('show');
  });
}

// ---- Intersection Observer — scroll reveal ----
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ---- Counter Animations ----
function animateCounter(el, target, duration = 1800) {
  const isLarge = target >= 10000;
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(ease * target);
    el.textContent = isLarge ? current.toLocaleString('pt-BR') : current;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = isLarge ? target.toLocaleString('pt-BR') : target;
  };
  requestAnimationFrame(update);
}

const ctrObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-count]').forEach(el => {
        animateCounter(el, parseInt(el.dataset.count));
      });
      ctrObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.counters, .hero-stats').forEach(el => ctrObs.observe(el));

// ---- FAQ Accordion ----
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ---- Video Modal ----
const videoModal = document.getElementById('videoModal');
const videoPlayer = document.getElementById('videoPlayer');
const closeVideoModal = document.getElementById('closeVideoModal');

function openVideoModal() {
  if (videoModal) { videoModal.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(m) {
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}
if (videoPlayer) videoPlayer.addEventListener('click', openVideoModal);
if (closeVideoModal) closeVideoModal.addEventListener('click', () => closeModal(videoModal));
if (videoModal) videoModal.addEventListener('click', e => { if (e.target === videoModal) closeModal(videoModal); });

document.querySelectorAll('.play-link').forEach(el => {
  el.addEventListener('click', e => { e.preventDefault(); openVideoModal(); });
});

// ---- App Features Tabs ----
document.querySelectorAll('.app-feat').forEach(feat => {
  feat.addEventListener('click', () => {
    document.querySelectorAll('.app-feat').forEach(f => f.classList.remove('active'));
    feat.classList.add('active');
  });
});

// ---- Newsletter ----
window.handleNewsletter = function() {
  const input = document.getElementById('nlEmail');
  if (!input) return;
  const email = input.value.trim();
  if (!email || !email.includes('@')) {
    input.style.borderColor = '#ff4444';
    setTimeout(() => input.style.borderColor = '', 2000);
    return;
  }
  input.value = '';
  const btn = input.nextElementSibling;
  btn.textContent = '✓ Cadastrado!';
  btn.style.background = '#22cc66';
  setTimeout(() => { btn.textContent = 'Cadastrar'; btn.style.background = ''; }, 3000);
};

// ---- Particles Canvas ----
(function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const PARTICLE_COUNT = 55;
  const isDark = () => html.getAttribute('data-theme') === 'dark';

  function createParticle() {
    return { x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.1, pulse: Math.random() * Math.PI * 2 };
  }
  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(createParticle());

  let mouseX = w / 2, mouseY = h / 2;
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left; mouseY = e.clientY - rect.top;
  }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const dark = isDark();
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy; p.pulse += 0.018;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      const alpha = p.alpha * (0.7 + 0.3 * Math.sin(p.pulse));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,105,0,${dark ? alpha : alpha * 0.5})`;
      ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 95) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(255,105,0,${(1 - dist / 95) * 0.12 * (dark ? 1 : 0.4)})`;
          ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
      const mdx = p.x - mouseX, mdy = p.y - mouseY;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < 110) { const f = (1 - mdist / 110) * 0.7; p.x += (mdx / mdist) * f; p.y += (mdy / mdist) * f; }
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ---- Parallax Hero ----
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-visual');
  if (!hero) return;
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight) hero.style.transform = `translateY(${scrollY * 0.1}px)`;
}, { passive: true });
