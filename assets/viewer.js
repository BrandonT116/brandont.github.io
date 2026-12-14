const viewer = document.createElement('dialog');
viewer.className = 'viewer';
viewer.setAttribute('aria-label', 'Image preview');
viewer.innerHTML = '<button aria-label="Close image">×</button><img alt="">';
document.body.append(viewer);

const preview = viewer.querySelector('img');
document.querySelectorAll('.zoom').forEach(button => {
  const image = button.querySelector('img');
  button.setAttribute('aria-label', 'View image: ' + image.alt);
  button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    preview.src = image.currentSrc || image.src;
    preview.alt = image.alt;
    viewer.showModal();
  });
});

viewer.addEventListener('click', event => {
  if (event.target !== preview) viewer.close();
});
