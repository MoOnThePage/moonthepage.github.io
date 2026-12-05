/* =====================================================================
   MoOnThePage – script.js  (no libraries)
   ===================================================================== */

/* ---------------------------------------------------------------------
   1) SHOW / HIDE THINGS  – set true (show) or false (hide).
      The names on the left are the id="" values in index.html.
   --------------------------------------------------------------------- */
const SHOW = {
  hero:    true,   // top intro block
  more:    true,   // Section 1
  sec2:    true,   // Section 2
  trio:    true,   // Sections 3-5 (three columns)
  sec6:    true,   // Section 6
  youtube: true,   // YouTube call-to-action
  social:  true,   // social icon row
  footer:  true    // copyright line
};

/* ---------------------------------------------------------------------
   2) EFFECTS – turn off for a fully static page.
   --------------------------------------------------------------------- */
const EFFECTS = {
  particles: true,  // falling dots in the background
  reveal:    true   // sections fade in while scrolling
};

/* ---- apply SHOW ---- */
for (const id in SHOW) {
  const el = document.getElementById(id);
  if (el && !SHOW[id]) el.classList.add('is-hidden');
}

/* ---- fade-in on scroll (IntersectionObserver is built into browsers) ---- */
if (EFFECTS.reveal && 'IntersectionObserver' in window) {
  const items = document.querySelectorAll('.title, .heading, .hero, .box, .trio');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  items.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

/* ---- falling dots background (simple canvas drawing) ---- */
(function () {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  if (!EFFECTS.particles || matchMedia('(prefers-reduced-motion: reduce)').matches) { canvas.remove(); return; }

  const ctx = canvas.getContext('2d');
  const COLOR = 'rgba(170,117,255,0.25)';   // dot color
  const COUNT = 60;                          // number of dots
  let w, h, dots;

  function resize() {
    w = canvas.width  = innerWidth;
    h = canvas.height = innerHeight;
    dots = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,          // radius
      vx: -0.15 - Math.random() * 0.2,       // drift left
      vy: 0.25 + Math.random() * 0.45        // fall speed
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = COLOR;
    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (d.y > h || d.x < 0) { d.x = Math.random() * w; d.y = -5; }  // respawn at top
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.2832); ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  addEventListener('resize', resize);
  resize(); tick();
})();

/* ---------------------------------------------------------------------
   3) FOOTER YEAR – updates automatically every year.
   --------------------------------------------------------------------- */
(function () {
  const START_YEAR = 2026;                       // year the site was first published
  const now = new Date().getFullYear();          // current year from the visitor's clock
  const el = document.getElementById('year');
  if (!el) return;
  // Shows "2026" in 2026, then "2026–2027", "2026–2028", and so on
  el.textContent = now > START_YEAR ? START_YEAR + '–' + now : START_YEAR;
})();