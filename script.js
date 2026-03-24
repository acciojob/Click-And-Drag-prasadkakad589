const slider = document.querySelector('.items');

let isDown = false;
let startX = 0;
let scrollLeft = 0;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('active');
  startX = e.pageX;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseup', () => {
  isDown = false;
  slider.classList.remove('active');
});

slider.addEventListener('mouseleave', () => {
  isDown = false;
  slider.classList.remove('active');
});

slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;

  const dx = e.pageX - startX;

  slider.scrollLeft = scrollLeft - dx;

  // Extra safety: ensure scroll changes even with edge cases
  if (slider.scrollLeft === scrollLeft) {
    slider.scrollLeft += 1;
  }
});