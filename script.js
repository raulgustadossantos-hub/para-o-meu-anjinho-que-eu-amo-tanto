// ===== Tela inicial + botão =====
function initSplash() {
  const splash = document.getElementById('splash');
  const mainSite = document.getElementById('mainSite');
  const enterBtn = document.getElementById('enterBtn');
  const heartsAround = document.getElementById('heartsAround');

  // Corações flutuantes na tela de entrada
  const heartSymbols = ['💜', '💗', '💕', '💖', '✨', '💜'];
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = heartSymbols[i % heartSymbols.length];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 5}s`;
    heart.style.animationDuration = `${4 + Math.random() * 4}s`;
    heart.style.fontSize = `${0.9 + Math.random() * 0.8}rem`;
    heartsAround.appendChild(heart);
  }

  enterBtn.addEventListener('click', () => {
    splash.classList.add('hide');
    setTimeout(() => {
      splash.style.display = 'none';
      mainSite.classList.add('show');
      createStars();
      revealOnScroll();
      window.scrollTo(0, 0);
    }, 900);
  });
}

// ===== Criar estrelas =====
function createStars() {
  const starsContainer = document.getElementById('stars');
  if (!starsContainer || starsContainer.children.length > 0) return;

  const numberOfStars = 80;

  for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement('div');
    star.classList.add('star');

    const size = Math.random() * 2.5 + 0.5;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;

    star.style.setProperty('--duration', `${Math.random() * 4 + 2}s`);
    star.style.setProperty('--delay', `${Math.random() * 5}s`);
    star.style.setProperty('--opacity', Math.random() * 0.7 + 0.3);

    starsContainer.appendChild(star);
  }
}

// ===== Reveal on scroll =====
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('visible');
    }
  });
}

// ===== Esconder scroll hint =====
function hideScrollHint() {
  const hint = document.querySelector('.scroll-hint');
  if (hint && window.scrollY > 80) {
    hint.style.opacity = '0';
    hint.style.transition = 'opacity 0.5s ease';
  }
}

// ===== Inicialização =====
document.addEventListener('DOMContentLoaded', () => {
  initSplash();

  window.addEventListener('scroll', () => {
    revealOnScroll();
    hideScrollHint();
  });
});