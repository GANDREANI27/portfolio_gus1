// -------- Preloader 
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  setTimeout(() => pre.classList.add('fade-out'), 400); // petit délai pour l’effet
});

// -------- Nav toggle (mobile)
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');
if (toggle) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

// -------- Hero videos carousel (crossfade)
const vids = Array.from(document.querySelectorAll('.hero-vid'));
let current = 0;
if (vids.length) {
  setInterval(() => {
    vids[current].classList.remove('active');
    current = (current + 1) % vids.length;
    vids[current].classList.add('active');
  }, 6000); // change toutes les 6s
}

// -------- Scroll to next event (+ focus)
document.querySelectorAll('[data-scroll-to-next]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const el = document.getElementById('next-event');
    if (!el) return;
    el.scrollIntoView({behavior:'smooth', block:'center'});
    el.classList.add('highlight');
    setTimeout(() => el.classList.remove('highlight'), 2500);
  });
});

// -------- Reveal on scroll (IO)
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.18});
document.querySelectorAll('.reveal, .kpi').forEach(el=>observer.observe(el));

// -------- Parallax timeline (lightweight)
const parallaxItems = document.querySelectorAll('[data-parallax]');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  parallaxItems.forEach(el=>{
    const speed = parseFloat(el.dataset.speed || '0.2');
    el.style.transform = `translateY(${y * speed * 0.25}px)`; // subtil
  });
}, {passive:true});

// -------- (Optionnel) Compte à rebours : mets une date ISO dans data-deadline
function initCountdown(){
  document.querySelectorAll('.countdown').forEach(box=>{
    const end = box.dataset.deadline;
    if(!end) return;
    const tick = ()=>{
      const t = new Date(end) - new Date();
      if(t <= 0){ box.textContent = "Bientôt ✨"; return; }
      const d = Math.floor(t/86400000);
      const h = Math.floor((t%86400000)/3600000);
      const m = Math.floor((t%3600000)/60000);
      box.textContent = `${d}j ${h}h ${m}m`;
      requestAnimationFrame(tick);
    };
    tick();
  });
}
initCountdown();
