// Shared header + footer for every page. Edit the menu here once.
(function () {
  const u = Store.user(), E = Store.esc, page = document.body.dataset.page || "";
  const a = (href, p, label) => `<a href="${href}" class="${page === p ? "active" : ""}">${label}</a>`;
  const header = `<header id="header"><nav class="wrap">
    <a class="logo" href="index.html"><img src="images/logo.png" alt="" onerror="this.style.display='none'">Transform<b>-U</b></a>
    <button id="menuBtn" aria-label="Menu">☰</button>
    <div class="links" id="links">
      ${a("courses.html","courses","Courses")}${a("webinars.html","webinars","Webinars")}${a("products.html","products","Digital Products")}
      ${u ? a("dashboard.html","dashboard","My Learning") + `<a href="#" id="logout">Logout (${E(u.name.split(" ")[0])})</a>` : a("login.html","login","Login")}
      <a class="btn small" href="cart.html">Cart (<span id="cartCount">${Store.cart().length}</span>)</a>
    </div></nav></header>`;
  const footer = `<footer><div class="wrap"><p>© 2026 Transform-U</p>
    <p><a href="#">Privacy policy</a><a href="#">Terms of use</a><a href="#">Contact us</a><a href="#">Refund policy</a></p>
    <p class="fine">Our programmes support general wellbeing and are not a substitute for professional medical or mental health care.</p></div></footer>`;
  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;

  const links = document.getElementById("links");
  document.getElementById("menuBtn").addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(x => x.addEventListener("click", () => links.classList.remove("open")));
  const lo = document.getElementById("logout");
  if (lo) lo.addEventListener("click", e => { e.preventDefault(); Store.logout(); location.href = "index.html"; });
})();
