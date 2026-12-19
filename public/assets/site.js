(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const clock = document.getElementById("clock");
  if (!clock) return;
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const d = new Date();
    clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    clock.setAttribute("datetime", d.toISOString());
  };
  tick();
  setInterval(tick, 1000);
})();
