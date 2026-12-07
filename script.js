// Loader
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("loader").classList.add("done"), 700);
});

// Scroll: header shadow, progress bar, hero photo parallax
const header = document.getElementById("header");
const progress = document.getElementById("progress");
const parallax = document.querySelector("[data-parallax] img");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 20);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  if (parallax && y < 900) parallax.style.translate = "0 " + y * 0.08 + "px";
}, { passive: true });

// Reveal on scroll
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

// 3D tilt on cards (desktop only)
if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

// Hero heading: word-by-word entrance
const h1 = document.querySelector(".hero h1");
if (h1) {
  h1.classList.remove("reveal");
  h1.style.opacity = 1; h1.style.transform = "none";
  let i = 0;
  const wrap = t => t.split(/\s+/).filter(Boolean).map(w => { const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", i++); s.textContent = w + "\u00A0"; return s; });
  [...h1.childNodes].forEach(n => {
    if (n.nodeType === 3) { n.replaceWith(...wrap(n.textContent)); }
    else if (n.nodeName === "EM") { const w = wrap(n.textContent); n.textContent = ""; w.forEach(x => n.appendChild(x)); }
  });
}

// Cursor glow + magnetic buttons (desktop)
if (window.matchMedia("(hover: hover)").matches) {
  const glow = document.getElementById("glow");
  window.addEventListener("mousemove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });
  document.querySelectorAll(".btn").forEach(b => {
    b.addEventListener("mousemove", e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3 - 3}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
}

// Back to top
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => topBtn.classList.toggle("show", window.scrollY > 600), { passive: true });
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
