// ===== 네비게이션 스크롤 효과 =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ===== 모바일 햄버거 메뉴 =====
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
hamburgerBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.nav-mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== 스크롤 진입 애니메이션 =====
const animTargets = document.querySelectorAll(
  '.section-eyebrow, .section-title, .section-body, .about-features, ' +
  '.about-image-wrap, .stat-item, .detail-block, .detail-gallery, ' +
  '.context-card, .testimonial-card, .cta-content, .breathe-text-block, .breathe-orb-wrap'
);

animTargets.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

animTargets.forEach(el => observer.observe(el));

// ===== 호흡 인터랙션 =====
const breatheOrb = document.getElementById('breatheOrb');
const breatheLabel = document.getElementById('breatheLabel');
const breatheTimer = document.getElementById('breatheTimer');

// 4-7-8 호흡법: 들이쉬기 4초 → 참기 7초 → 내쉬기 8초
const phases = [
  { label: '들이쉬세요', duration: 4, animClass: 'breatheIn' },
  { label: '참으세요', duration: 7, animClass: 'breatheHold' },
  { label: '내쉬세요', duration: 8, animClass: 'breatheOut' },
];

let phaseIdx = 0;
let countdown = phases[0].duration;
let intervalId = null;

function applyPhaseStyle(idx) {
  const phase = phases[idx];
  breatheLabel.textContent = phase.label;

  // 크기 애니메이션
  if (idx === 0) {
    breatheOrb.style.animation = 'breatheIn 4s ease-in-out forwards';
  } else if (idx === 1) {
    breatheOrb.style.animation = 'breatheHold 7s ease-in-out forwards';
  } else {
    breatheOrb.style.animation = 'breatheOut 8s ease-in-out forwards';
  }
}

// 동적 keyframe 추가
const breatheStyle = document.createElement('style');
breatheStyle.textContent = `
  @keyframes breatheIn {
    from { transform: scale(0.82); }
    to   { transform: scale(1.18); }
  }
  @keyframes breatheHold {
    from { transform: scale(1.18); }
    to   { transform: scale(1.18); }
  }
  @keyframes breatheOut {
    from { transform: scale(1.18); }
    to   { transform: scale(0.82); }
  }
`;
document.head.appendChild(breatheStyle);

function runBreathing() {
  applyPhaseStyle(phaseIdx);
  countdown = phases[phaseIdx].duration;
  breatheTimer.textContent = countdown;

  clearInterval(intervalId);
  intervalId = setInterval(() => {
    countdown--;
    breatheTimer.textContent = countdown;
    if (countdown <= 0) {
      phaseIdx = (phaseIdx + 1) % phases.length;
      applyPhaseStyle(phaseIdx);
      countdown = phases[phaseIdx].duration;
      breatheTimer.textContent = countdown;
    }
  }, 1000);
}

// 뷰포트 진입 시 자동 시작
const breatheObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runBreathing();
    } else {
      clearInterval(intervalId);
    }
  });
}, { threshold: 0.4 });

if (breatheOrb) breatheObserver.observe(breatheOrb);
