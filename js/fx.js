(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const names = ["Fashion store","Restaurant","Real estate","Clinic","Portfolio","Coffee shop"];
  const rows = all(".marquee>div");
  rows.forEach((row, r) => row.innerHTML = [...names, ...names, ...names].map((_, i) => {
    const n = names[(i + r * 3) % names.length];
    return `<div class="tile"><small>CONCEPT</small><span>${n}</span></div>`;
  }).join(""));
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: .1 });
  all(".reveal").forEach(el => io.observe(el));
  const about = $('[data-i18n="aboutText"]');
  const split = () => about.innerHTML = about.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(" ");
  split();
  const cards = all(".work-section .project-card");
  function scroll() {
    const h = innerHeight;
    $(".mobile-cta").classList.toggle("top", scrollY < h * .7);
    const off = (h - $(".marquee").getBoundingClientRect().top) * .25;
    if (!still) rows.forEach((row, i) => row.style.translate = (i ? -off : off - row.scrollWidth / 3) + "px");
    const words = about.children, p = (h * .85 - about.getBoundingClientRect().top) / (h * .5);
    [...words].forEach((w, i) => w.classList.toggle("on", i < p * words.length));
    cards.slice(0, -1).forEach((c, i) => {
      const gap = cards[i + 1].getBoundingClientRect().top - c.getBoundingClientRect().top;
      c.style.scale = still ? 1 : 1 - Math.min(1, Math.max(0, 1 - gap / c.offsetHeight)) * .06;
    });
  }
  addEventListener("scroll", scroll, { passive: true }); addEventListener("resize", scroll);
  $("#languageSelect").addEventListener("change", () => { split(); scroll(); });
  scroll();
  const magnet = $(".magnet");
  if (!still && matchMedia("(hover:hover)").matches) {
    const dev = $(".dev");
    $(".hero").addEventListener("pointermove", e => {
      const r = dev.getBoundingClientRect(), c = v => Math.max(-1, Math.min(1, v / 400)) * 6 + "px";
      dev.style.setProperty("--x", c(e.clientX - r.x - r.width / 2));
      dev.style.setProperty("--y", c(e.clientY - r.y - r.height / 2));
    });
  }
})();
(() => {
  const icons = ["M3 4h18v13H3zM8 21h8M7 13l4-5 3 4 3-3", "M3 5h13v10H3zM15 9h6v11h-6zM6 19h6", "M5 3l14 8-6 2-3 6z", "M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4"];
  document.querySelectorAll(".value-item").forEach((card, i) => {
    card.style.setProperty("--i", i);
    card.insertAdjacentHTML("afterbegin", `<svg class="vi" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="${icons[i]}"/></svg>`);
  });
})();
