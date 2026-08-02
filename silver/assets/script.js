const menuButton = document.querySelector('.menu-button');
const siteNav = document.querySelector('.site-nav');

if (menuButton && siteNav) {
  menuButton.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

const betaLink = document.querySelector('[data-placeholder-link="true"]');
const toast = document.querySelector('.toast');

if (betaLink && toast) {
  betaLink.addEventListener('click', (event) => {
    event.preventDefault();
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2600);
  });
}

const voiceButton = document.querySelector('.voice-play');
if (voiceButton && toast) {
  voiceButton.addEventListener('click', () => {
    toast.textContent = '음성 샘플을 준비 중입니다.';
    toast.classList.add('show');
    window.setTimeout(() => {
      toast.classList.remove('show');
      toast.textContent = '베타 신청 링크를 준비 중입니다.';
    }, 2600);
  });
}
