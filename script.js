const start = Number(sessionStorage.getItem('timer-start')) || Date.now();
sessionStorage.setItem('timer-start', start);

const tick = () => {
  const s = Math.floor((Date.now() - start) / 1000);
  document.querySelectorAll('.timer').forEach(el => {
    el.textContent = `${Math.floor(s / 60)}m ${s % 60}s`;
  });
};

setInterval(tick, 1000);