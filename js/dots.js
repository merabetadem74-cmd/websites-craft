(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.createElement("canvas"), ctx = cv.getContext("2d");
  cv.id = "dots"; cv.setAttribute("aria-hidden", "true"); document.body.append(cv);
  const colors = ["#ff6b00", "#ffb000", "#ff3d6e", "#3ecf8e", "#4da3ff"], gap = 34, reach = 150;
  let x = -999, y = -999, tx = -999, ty = -999, running = false;
  function draw() {
    x += (tx - x) * .18; y += (ty - y) * .18;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = 0, px = gap / 2; px < innerWidth; px += gap, i++)
      for (let j = 0, py = gap / 2; py < innerHeight; py += gap, j++) {
        const dx = x - px, dy = y - py, f = Math.max(0, 1 - Math.hypot(dx, dy) / reach);
        ctx.globalAlpha = .14 + f * .6;
        ctx.fillStyle = f ? colors[(i + j * 2) % colors.length] : "#8a8a93";
        ctx.beginPath(); ctx.arc(px + dx * f * .3, py + dy * f * .3, 1.2 + f * 2.2, 0, 7); ctx.fill();
      }
    running = Math.abs(tx - x) + Math.abs(ty - y) > .5;
    if (running) requestAnimationFrame(draw);
  }
  const start = () => { if (!running) { running = true; requestAnimationFrame(draw); } };
  function size() {
    const d = Math.min(devicePixelRatio, 2);
    cv.width = innerWidth * d; cv.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); start();
  }
  addEventListener("resize", size);
  if (matchMedia("(hover:hover)").matches) addEventListener("pointermove", e => { if (x < -900) { x = e.clientX; y = e.clientY; } tx = e.clientX; ty = e.clientY; start(); }, { passive: true });
  document.addEventListener("pointerleave", () => { tx = ty = x = y = -999; start(); });
  size();
})();
