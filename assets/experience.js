const experience = document.querySelector('#experience');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function updateGradient() {
  const { top, height } = experience.getBoundingClientRect();
  const progress = (innerHeight * 0.65 - top) / Math.max(1, height - innerHeight * 0.25);
  const position = Math.min(1, Math.max(0, progress));
  experience.style.backgroundPosition = motion.matches ? '' : 'center ' + position * 100 + '%';
}

motion.addEventListener('change', updateGradient);
window.addEventListener('resize', updateGradient);
window.addEventListener('scroll', updateGradient, { passive: true });
updateGradient();
