// Renders courses / webinars / products / cart / login / dashboard pages.
(function () {
  const P = document.body.dataset.page, app = document.getElementById("app"), E = Store.esc;
  if (!app) return;
  const inr = n => n === 0 ? "Free" : "₹" + n.toLocaleString("en-IN");
  const when = d => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  const nextUrl = () => new URLSearchParams(location.search).get("next") || "dashboard.html";

  function card(it, i) {
    const owned = Store.owned().includes(it.id), inCart = Store.cart().includes(it.id);
    const meta = it.type === "webinar" ? "📅 " + when(it.date) : E(it.meta || "");
    return `<article class="card item" style="animation-delay:${i * 0.08}s">
      <div class="thumb">${it.emoji}<img src="images/${it.id}.jpg" alt="" onerror="this.remove()"></div>
      <small>${it.type}</small><h3>${E(it.title)}</h3><p>${E(it.desc)}</p><p class="meta">${meta}</p>
      <div class="buy"><span class="price">${inr(it.price)}</span>
      ${owned ? `<a class="btn small" href="dashboard.html">✓ Purchased · Open</a>`
        : `<button class="btn ghost small" data-add="${it.id}">${inCart ? "In cart ✓" : "Add to cart"}</button>
           <button class="btn small" data-buy="${it.id}">${it.price ? "Buy now" : "Join free"}</button>`}</div></article>`;
  }

  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]"), buy = e.target.closest("[data-buy]"), rm = e.target.closest("[data-rm]");
    if (add) { Store.add(add.dataset.add); add.textContent = "In cart ✓"; Store.toast("Added to cart"); }
    if (buy) { Store.add(buy.dataset.buy); location.href = "cart.html"; }
    if (rm) { Store.remove(rm.dataset.rm); cart(); }
  });

  function catalog() {
    const type = { courses: "course", webinars: "webinar", products: "product" }[P];
    app.innerHTML = `<div class="grid3">${CATALOG.filter(i => i.type === type).map(card).join("")}</div>`;
  }

  function loadRzp() {
    return new Promise((res, rej) => {
      if (window.Razorpay) return res();
      const s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js"; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  function cart() {
    const items = Store.items(), total = items.reduce((s, i) => s + i.price, 0), u = Store.user();
    if (!items.length) { app.innerHTML = `<div class="empty"><p>Your cart is empty.</p><a class="btn" href="courses.html">Browse courses</a></div>`; return; }
    app.innerHTML = `<div class="cart-grid"><div class="card">
      ${items.map(i => `<div class="line"><div><h3>${E(i.title)}</h3><small>${i.type}</small></div>
        <div class="r"><b>${inr(i.price)}</b><button class="x" data-rm="${i.id}" aria-label="Remove">✕</button></div></div>`).join("")}</div>
      <aside class="card sum"><h3>Order summary</h3><div class="line"><span>Total</span><b>${inr(total)}</b></div>
      <p class="muted">${u ? "Signed in as " + E(u.email) : "Please log in to complete your purchase."}</p>
      <button class="btn" id="pay">${u ? (total ? "Pay " + inr(total) : "Complete registration") : "Log in to continue"}</button><div id="demo"></div></aside></div>`;
    const done = payId => { Store.addOrder(items, total, payId); Store.clear(); location.href = "dashboard.html?paid=1"; };
    document.getElementById("pay").addEventListener("click", async () => {
      if (!u) { location.href = "login.html?next=cart.html"; return; }
      if (total === 0) return done("free");
      if (CONFIG.razorpayKey) {
        try { await loadRzp(); } catch { Store.toast("Could not load payment window. Check your internet."); return; }
        new Razorpay({ key: CONFIG.razorpayKey, amount: total * 100, currency: "INR", name: CONFIG.brand,
          description: items.map(i => i.title).join(", ").slice(0, 250), prefill: { name: u.name, email: u.email },
          theme: { color: "#2e8b57" }, handler: r => done(r.razorpay_payment_id) }).open();
      } else {
        document.getElementById("demo").innerHTML = `<div class="note"><b>Demo mode</b><br>No real money is charged. Add your Razorpay key in data.js to accept real payments.<br><button class="btn small" id="sim">Simulate successful payment</button></div>`;
        document.getElementById("sim").addEventListener("click", () => done("demo_" + Date.now()));
      }
    });
  }

  function login() {
    if (Store.user()) { location.href = nextUrl(); return; }
    app.innerHTML = `<div class="auth card"><div class="tabs"><button class="on" data-tab="in">Log in</button><button data-tab="up">Sign up</button></div>
      <form id="fin"><input name="email" type="email" placeholder="Email" required><input name="password" type="password" placeholder="Password" required><button class="btn">Log in</button><p class="err" id="e1"></p></form>
      <form id="fup" hidden><input name="name" placeholder="Full name" required><input name="email" type="email" placeholder="Email" required><input name="password" type="password" minlength="6" placeholder="Password (min 6 characters)" required><button class="btn">Create account</button><p class="err" id="e2"></p></form></div>`;
    const fin = document.getElementById("fin"), fup = document.getElementById("fup");
    app.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => {
      app.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("on", x === b));
      fin.hidden = b.dataset.tab !== "in"; fup.hidden = b.dataset.tab !== "up";
    }));
    fin.addEventListener("submit", async e => {
      e.preventDefault(); const f = new FormData(fin);
      const err = await Store.login(f.get("email"), f.get("password"));
      err ? (document.getElementById("e1").textContent = err) : (location.href = nextUrl());
    });
    fup.addEventListener("submit", async e => {
      e.preventDefault(); const f = new FormData(fup);
      const err = await Store.signup(f.get("name"), f.get("email"), f.get("password"));
      err ? (document.getElementById("e2").textContent = err) : (location.href = nextUrl());
    });
  }

  function dashboard() {
    const u = Store.user();
    if (!u) { location.href = "login.html?next=dashboard.html"; return; }
    const mine = [...new Set(Store.owned())].map(id => CATALOG.find(i => i.id === id)).filter(Boolean);
    const label = { course: "Start learning", webinar: "Join session", product: "Download" };
    const paid = new URLSearchParams(location.search).get("paid");
    app.innerHTML = `${paid ? `<div class="note ok">🎉 Thank you! Your purchase is complete.</div>` : ""}
      <h2>Welcome, ${E(u.name)}</h2>
      ${mine.length ? `<div class="grid3">${mine.map((it, i) => `<article class="card item" style="animation-delay:${i * 0.08}s">
        <div class="thumb">${it.emoji}</div><small>${it.type}</small><h3>${E(it.title)}</h3>
        <div class="buy"><a class="btn small" href="${E(it.access)}" target="_blank" rel="noopener">${label[it.type]}</a></div></article>`).join("")}</div>`
      : `<div class="empty"><p>You haven't purchased anything yet.</p><a class="btn" href="courses.html">Browse courses</a></div>`}
      ${Store.orders().length ? `<h3 style="margin-top:40px">Order history</h3><div class="card">${Store.orders().slice().reverse().map(o =>
        `<div class="line"><span>${new Date(o.date).toLocaleDateString("en-IN")} · ${o.items.length} item(s)</span><b>${inr(o.total)}</b></div>`).join("")}</div>` : ""}`;
  }

  ({ courses: catalog, webinars: catalog, products: catalog, cart, login, dashboard }[P] || (() => {}))();
})();
