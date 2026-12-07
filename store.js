// Cart, accounts and orders. Stored in the browser (localStorage) - DEMO ONLY.
// For a real launch, move accounts and orders to a backend (see notes).
const Store = (() => {
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const hash = async t => {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  };
  const S = {
    esc: s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])),
    cart: () => get("tu_cart", []),
    user: () => get("tu_session", null),
    orders: () => { const u = S.user(); return u ? get("tu_orders", []).filter(o => o.email === u.email) : []; },
    owned: () => S.orders().flatMap(o => o.items),
    items: () => S.cart().map(id => CATALOG.find(i => i.id === id)).filter(Boolean),
    badge() { const el = document.getElementById("cartCount"); if (el) el.textContent = S.cart().length; },
    add(id) { const c = S.cart(); if (!c.includes(id) && !S.owned().includes(id)) { c.push(id); set("tu_cart", c); } S.badge(); },
    remove(id) { set("tu_cart", S.cart().filter(x => x !== id)); S.badge(); },
    clear() { set("tu_cart", []); S.badge(); },
    addOrder(items, total, payId) {
      const u = S.user(), all = get("tu_orders", []);
      all.push({ email: u.email, items: items.map(i => i.id), total, payId, date: new Date().toISOString() });
      set("tu_orders", all);
    },
    async signup(name, email, pass) {
      email = email.trim().toLowerCase();
      const users = get("tu_users", []);
      if (users.some(u => u.email === email)) return "An account with this email already exists.";
      users.push({ name: name.trim(), email, pass: await hash(pass) });
      set("tu_users", users);
      set("tu_session", { name: name.trim(), email });
      return null;
    },
    async login(email, pass) {
      email = email.trim().toLowerCase();
      const u = get("tu_users", []).find(x => x.email === email);
      if (!u || u.pass !== await hash(pass)) return "Incorrect email or password.";
      set("tu_session", { name: u.name, email });
      return null;
    },
    logout() { try { localStorage.removeItem("tu_session"); } catch {} },
    toast(msg) {
      const t = document.createElement("div");
      t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
      requestAnimationFrame(() => t.classList.add("show"));
      setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 400); }, 2200);
    }
  };
  return S;
})();
