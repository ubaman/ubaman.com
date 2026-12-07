const background = document.querySelector('.ambient-background');

if (
  background &&
  window.matchMedia('(pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let frame = 0;

  const render = () => {
    currentX += (targetX - currentX) * 0.07;
    currentY += (targetY - currentY) * 0.07;
    background.style.setProperty('--pointer-x', `${currentX.toFixed(2)}px`);
    background.style.setProperty('--pointer-y', `${currentY.toFixed(2)}px`);

    if (Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
      frame = window.requestAnimationFrame(render);
    } else {
      frame = 0;
    }
  };

  window.addEventListener('pointermove', event => {
    targetX = ((event.clientX / window.innerWidth) - 0.5) * -14;
    targetY = ((event.clientY / window.innerHeight) - 0.5) * -10;
    if (!frame) frame = window.requestAnimationFrame(render);
  }, { passive: true });
}
