const compact = document.createElement('div');
compact.className = 'compact';
compact.hidden = true;
const bar = document.querySelector('header .bar').cloneNode(true);
bar.querySelector('span').textContent = 'Brandon Tendilla';
compact.append(bar);
document.body.append(compact);

const marker = document.querySelector('.hero h1') || document.querySelector('header');
new IntersectionObserver(([entry]) => {
  compact.hidden = entry.boundingClientRect.bottom > 0;
}, { threshold: 0 }).observe(marker);
