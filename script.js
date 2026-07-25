// ========================
// SCROLL PROGRESS
// ========================
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = (scrollTop / docHeight) * 100;
  document.getElementById('scrollProgress').style.width = pct + '%';

  // Nav scroll
  const nav = document.getElementById('nav');
  if (scrollTop > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');

  // Back to top
  const backTop = document.getElementById('backTop');
  if (scrollTop > 400) backTop.classList.add('visible');
  else backTop.classList.remove('visible');

  // Reveal animations
  document.querySelectorAll('.reveal, .timeline-item').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.88) {
      el.classList.add('visible');
    }
  });

  // Skill bar animations
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && !bar.dataset.animated) {
      bar.dataset.animated = true;
      bar.style.width = bar.dataset.width + '%';
    }
  });
});

function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ========================
// HAMBURGER
// ========================
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ========================
// THEME TOGGLE
// ========================
const themeBtn = document.getElementById('themeBtn');
let isDark = true;
themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('light', !isDark);
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});

// ========================
// PARTICLES
// ========================
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 30; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.cssText = `
    left: ${Math.random() * 100}%;
    top: ${Math.random() * 100}%;
    animation-duration: ${6 + Math.random() * 10}s;
    animation-delay: ${Math.random() * 8}s;
    width: ${1 + Math.random() * 2}px;
    height: ${1 + Math.random() * 2}px;
    opacity: ${0.2 + Math.random() * 0.5};
  `;
  particlesContainer.appendChild(p);
}

// ========================
// TYPING EFFECT
// ========================
const phrases = [
  'python_developer()',
  'building_backends()',
  'learning_every_day()',
  'future_ai_engineer()',
  'problem_solver()',
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById('typed');

function typeLoop() {
  const phrase = phrases[phraseIdx];
  if (!isDeleting) {
    typedEl.textContent = phrase.slice(0, ++charIdx);
    if (charIdx === phrase.length) { isDeleting = true; setTimeout(typeLoop, 1800); return; }
  } else {
    typedEl.textContent = phrase.slice(0, --charIdx);
    if (charIdx === 0) { isDeleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
  }
  setTimeout(typeLoop, isDeleting ? 50 : 90);
}
setTimeout(typeLoop, 1000);

// ========================
// ANIMATED COUNTERS
// ========================
function animateCounter(el, target, duration = 1500) {
  const start = performance.now();
  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      if (!el.dataset.animated) {
        el.dataset.animated = true;
        animateCounter(el, parseInt(el.dataset.count));
      }
    }
  });
});
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ========================
// GITHUB API — PROJECTS
// ========================
async function loadGitHubProjects() {
  const grid = document.getElementById('projectsGrid');
  try {
    const res = await fetch('https://api.github.com/users/ZenithNox787/repos?sort=updated&per_page=12&type=public', {
      headers: { 'Accept': 'application/vnd.github.v3+json' }
    });
    if (!res.ok) throw new Error('GitHub API error');
    const repos = await res.json();

    if (!repos.length) {
      grid.innerHTML = '<div class="loading-spinner" style="color: var(--text-muted)"><p>No public repositories yet. <a href="https://github.com/ZenithNox787" target="_blank" style="color: var(--accent)">Visit GitHub ↗</a></p></div>';
      return;
    }

    const langColors = {
      'Python': '#3776ab', 'JavaScript': '#f7df1e', 'HTML': '#e34c26',
      'CSS': '#1572b6', 'C': '#a8b9cc', 'TypeScript': '#3178c6',
      'Java': '#007396', 'C++': '#00599c', 'Jupyter Notebook': '#f37626'
    };

    const projectIcons = ['⚡', '🚀', '🔧', '🌐', '🎯', '💡', '🔬', '🛠️', '📦', '🎮', '🤖', '📊'];

    grid.innerHTML = repos.map((repo, i) => {
      const lang = repo.language || 'Unknown';
      const color = langColors[lang] || '#6366f1';
      const updated = new Date(repo.updated_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
      const desc = repo.description || 'A project in progress — check it out on GitHub.';
      const icon = projectIcons[i % projectIcons.length];

      return `
        <div class="project-card reveal" style="transition-delay: ${(i % 3) * 0.1}s">
          <div class="proj-head">
            <span class="proj-icon">${icon}</span>
            <div class="proj-links">
              <a href="${repo.html_url}" target="_blank" class="proj-link" title="View on GitHub">⎋</a>
              ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="proj-link" title="Live Demo">↗</a>` : ''}
            </div>
          </div>
          <div class="proj-name">${repo.name}</div>
          <div class="proj-desc">${desc}</div>
          <div class="proj-meta">
            ${lang !== 'Unknown' ? `<span class="proj-lang" style="background: ${color}22; color: ${color}; border: 1px solid ${color}44">● ${lang}</span>` : ''}
            <span class="proj-stars">⭐ ${repo.stargazers_count}</span>
            <span class="proj-stars">🕒 ${updated}</span>
          </div>
        </div>
      `;
    }).join('');

    // Trigger reveal
    setTimeout(() => {
      document.querySelectorAll('.project-card').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) el.classList.add('visible');
      });
    }, 100);

  } catch (err) {
    grid.innerHTML = `
      <div class="loading-spinner">
        <p style="color: var(--text-muted); margin-bottom: 12px;">Couldn't load repositories automatically.</p>
        <a href="https://github.com/ZenithNox787?tab=repositories" target="_blank" class="btn btn-ghost btn-sm" style="display:inline-flex;">🐙 View All Repos on GitHub ↗</a>
      </div>`;
  }
}
loadGitHubProjects();

// ========================
// CONTACT FORM
// ========================
function handleContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const status = document.getElementById('formStatus');
  const submitText = document.getElementById('submitText');

  submitText.textContent = '⏳ Sending...';
  btn.disabled = true;

  setTimeout(() => {
    submitText.textContent = '✉️ Send Message';
    btn.disabled = false;
    status.className = 'form-status success';
    status.textContent = '✅ Message received! I\'ll get back to you soon.';
    e.target.reset();
    setTimeout(() => status.style.display = 'none', 4000);
  }, 1500); 
}

// ========================
// INITIAL REVEAL PASS
// ========================
setTimeout(() => {
  document.querySelectorAll('.reveal, .timeline-item').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('visible');
    }
  });
}, 200);
