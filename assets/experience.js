const experience = document.querySelector('#experience');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function updateGradient() {
  const top = experience.getBoundingClientRect().top;
  // Complete the transition just as the section reaches the viewport top.
  const fraction = Math.max(0, Math.min(1, 1 - top / (innerHeight * 0.62)));
  const progress = motion.matches ? 1 : fraction;
  experience.style.setProperty('--pink', progress * 100 + '%');
  experience.classList.toggle('light', progress >= 0.53);
}

motion.addEventListener('change', updateGradient);
window.addEventListener('resize', updateGradient);
window.addEventListener('scroll', updateGradient, { passive: true });
updateGradient();
