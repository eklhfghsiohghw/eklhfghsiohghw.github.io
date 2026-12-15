const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});
revealElements.forEach(el => {
    observer.observe(el);
});

// 小羊SVG
const sheepSvg = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="52" r="26" fill="#f0f0f0"/>
  <circle cx="32" cy="44" r="14" fill="#f0f0f0"/>
  <circle cx="68" cy="44" r="14" fill="#f0f0f0"/>
  <circle cx="38" cy="66" r="14" fill="#f0f0f0"/>
  <circle cx="62" cy="66" r="14" fill="#f0f0f0"/>
  <circle cx="50" cy="32" r="12" fill="#f0f0f0"/>
  <circle cx="50" cy="24" r="10" fill="#e6e6e6"/>
  <circle cx="44" cy="22" r="2.2" fill="#222"/>
  <circle cx="56" cy="22" r="2.2" fill="#222"/>
  <ellipse cx="50" cy="30" rx="4" ry="2.4" fill="#444"/>
  <path d="M44 34 Q50 38 56 34" stroke="#444" fill="none" stroke-width="1.6"/>
  <ellipse cx="24" cy="26" rx="7" ry="9" fill="#e9e9e9"/>
  <ellipse cx="76" cy="26" rx="7" ry="9" fill="#e9e9e9"/>
</svg>`;

// 创建小羊
const sheepWrap = document.querySelector('.sheep-wrap');
const sheepCount = 6;
for(let i = 0; i < sheepCount; i++){
    const sheepDom = document.createElement('div');
    sheepDom.className = 'sheep';
    sheepDom.innerHTML = sheepSvg;
    sheepDom.style.left = Math.random() * 90 + '%';
    sheepDom.style.top = Math.random() * 90 + '%';
    sheepDom.style.animationDelay = (Math.random() * 4) + 's';
    sheepDom.style.animationDuration = (6 + Math.random() * 5) + 's';
    sheepWrap.appendChild(sheepDom);
}
// 移动端导航菜单
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        navToggle.classList.toggle('active', isOpen);
        navToggle.setAttribute('aria-expanded', isOpen);
    });

    // 点击链接后自动收起
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}
/* ---------- 返回顶部按钮 ---------- */
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  // 往下滚超过 400px 就显示，回到顶部就藏起来
  toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
