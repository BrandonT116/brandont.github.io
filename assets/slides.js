const carousel = document.querySelector('.feature');
const slides = carousel.querySelectorAll('.slide');
const [previous, toggle, next] = carousel.querySelectorAll('.controls button');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let timer;

function step(delta) {
  slides[current].hidden = true;
  current = (current + delta + slides.length) % slides.length;
  slides[current].hidden = false;
}

function play(enabled) {
  clearInterval(timer);
  timer = enabled ? setInterval(() => step(1), 4000) : null;
  toggle.textContent = enabled ? 'Ⅱ' : '▶';
  toggle.setAttribute('aria-label', enabled ? 'Pause slideshow' : 'Play slideshow');
}

previous.onclick = () => { play(false); step(-1); };
next.onclick = () => { play(false); step(1); };
toggle.onclick = () => play(!timer);
slides.forEach(slide => {
  slide.addEventListener('focus', () => play(false));
  slide.addEventListener('click', () => play(false));
});
reduced.addEventListener('change', () => play(!reduced.matches));
carousel.querySelector('.controls').hidden = false;
play(!reduced.matches);
