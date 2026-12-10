/* سوبر ماركت البركة — الأساس: الحالة، اللغة، السلة، الأيقونات، الكروت */
(function () {
  "use strict";
  var B = window.BARAKA;
  var KEY = "baraka_v1_";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function read(k, d) { try { var v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- اللغة ---------- */
  function detectLang() {
    var saved = read("lang", null);
    if (saved === "ar" || saved === "en") return saved;
    var nav = (navigator.language || navigator.userLanguage || "ar").toLowerCase();
    return nav.indexOf("ar") === 0 ? "ar" : "en";
  }
  var S = {
    lang: detectLang(),
    cart: read("cart", {}),
    user: read("user", null),
    orders: read("orders", null)
  };
  write("lang", S.lang);
  function L() { return S.lang; }
  function t(ar, en) { return S.lang === "en" ? en : ar; }
  function setLang(l) {
    S.lang = l === "en" ? "en" : "ar";
    write("lang", S.lang);
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === "en" ? "ltr" : "rtl";
  }
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === "en" ? "ltr" : "rtl";

  function money(n) {
    var v = Number(n).toLocaleString("en-US");
    return S.lang === "en" ? v + " EGP" : num(v) + " ج.م";
  }
  function num(n) { return S.lang === "en" ? String(n) : String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function byId(id) { return B.products.filter(function (p) { return p.id === id; })[0]; }
  function catById(id) { return B.categories.filter(function (c) { return c.id === id; })[0]; }
  function addr(o) { return o && S.lang === "en" && o.addressEn ? o.addressEn : (o ? o.address : ""); }
  function pName(p) { return S.lang === "en" && p.nameEn ? p.nameEn : p.name; }
  function pUnit(p) { return S.lang === "en" && p.unitEn ? p.unitEn : p.unit; }
  function cName(c) { return S.lang === "en" && c.nameEn ? c.nameEn : c.name; }
  function cNote(c) { return S.lang === "en" && c.noteEn ? c.noteEn : c.note; }

  var ICONS = {
    leaf: '<path d="M20 4c0 8-4.6 12.4-11 12.4H5.4C5.4 9 10 4 20 4z"/><path d="M4 21c1.4-4.6 4.4-7.6 9-9.6"/>',
    dairy: '<path d="M9 2.8h6v2.6l1.6 2.4V21H7.4V7.8L9 5.4z"/><path d="M7.6 10.2h8.8"/>',
    sweets: '<circle cx="12" cy="12" r="4"/><path d="m8.4 9.6-4.8-2.4v9.6l4.8-2.4M15.6 9.6l4.8-2.4v9.6l-4.8-2.4"/>',
    frozen: '<path d="M8.5 2.8h7l-1 4.4H9.5z"/><path d="M9.5 7.2h5L12 21z"/><path d="M10 11h4M10.6 14.6h2.8"/>',
    grocery: '<path d="M12 21V9"/><path d="M12 13c-2.6 0-4.2-1.7-4.2-4.3 2.6 0 4.2 1.7 4.2 4.3z"/><path d="M12 13c2.6 0 4.2-1.7 4.2-4.3-2.6 0-4.2 1.7-4.2 4.3z"/><path d="M12 8.6c-1.4 0-2.3-1-2.3-2.7 1.4 0 2.3 1 2.3 2.7z"/><path d="M12 8.6c1.4 0 2.3-1 2.3-2.7-1.4 0-2.3 1-2.3 2.7z"/>',
    drinks: '<path d="M10 2.8h4v3.4l1.6 2.2V21H8.4V8.4L10 6.2z"/><path d="M8.6 12.2h6.8"/>',
    cleaning: '<path d="M9 8.6h5.6V21H9z"/><path d="M9 8.6V6.2h3.4"/><path d="M12.4 6.2V4h3.8v2.2"/><path d="M14.6 11.4h3.6M14.6 14.6h2.6"/>',
    basket: '<path d="M3.5 8.5h17l-1.8 11.2H5.3z"/><path d="M8 8.5a4 4 0 0 1 8 0"/>',
    truck: '<path d="M2.8 6.5h10.4v9.6H2.8z"/><path d="M13.2 10h3.6l3.4 3.4v2.7h-7z"/><circle cx="6.6" cy="18.4" r="1.7"/><circle cx="17.4" cy="18.4" r="1.7"/>',
    card: '<rect x="2.8" y="5.4" width="18.4" height="13.2" rx="2.4"/><path d="M2.8 10h18.4"/><path d="M6.2 14.6h4"/>',
    clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3.2 2"/>',
    pin: '<path d="M12 21s6.8-5.9 6.8-11a6.8 6.8 0 1 0-13.6 0c0 5.1 6.8 11 6.8 11z"/><circle cx="12" cy="10" r="2.4"/>',
    phone: '<path d="M6.4 3.6h3l1.4 3.6-1.8 1.4a10.4 10.4 0 0 0 4.8 4.8l1.4-1.8 3.6 1.4v3a2 2 0 0 1-2.2 2A15.6 15.6 0 0 1 4.4 5.8a2 2 0 0 1 2-2.2z"/>',
    user: '<circle cx="12" cy="8.4" r="3.6"/><path d="M4.8 20.4c0-3.6 3.2-6.2 7.2-6.2s7.2 2.6 7.2 6.2"/>',
    box: '<path d="M3.6 7.6 12 3.6l8.4 4v8.8L12 20.4l-8.4-4z"/><path d="M3.6 7.6 12 11.6l8.4-4M12 11.6v8.8"/>',
    store: '<path d="M4 9.6V20h16V9.6"/><path d="M3 9.6 5.4 4h13.2L21 9.6z"/><path d="M9.6 20v-5.6h4.8V20"/>',
    check: '<path d="m5 12.6 4.6 4.6L19 6.8"/>',
    star: '<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8z"/>',
    search: '<circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.4 4.4"/>'
  };
  function icon(name, size) {
    var p = ICONS[name] || ICONS.basket;
    return '<svg viewBox="0 0 24 24" width="' + (size || 20) + '" height="' + (size || 20) +
      '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  }

  /* ---------- الحسابات التجريبية ---------- */
  var DEMO = {
    c1: { role: "customer", id: "c1", name: "أحمد سمير", nameEn: "Ahmed Samir", phone: "01001234567", loyalty: true },
    a1: { role: "admin", id: "a1", name: "إدارة البركة", nameEn: "Al Baraka office", phone: "01501765575" },
    s1: { role: "staff", id: "s1", name: "محمود عبد الله", nameEn: "Mahmoud Abdallah", phone: "01009876543" }
  };
  function uName(u) { return u && S.lang === "en" && u.nameEn ? u.nameEn : (u ? u.name : ""); }

  /* ---------- كتالوج المتجر (تعديلات الإدارة) ---------- */
  var cat = read("catalog", null);
  if (cat && cat.products && cat.products.length) B.products = cat.products;
  if (cat && cat.offers && cat.offers.length) B.offers = cat.offers;
  function saveCatalog() { write("catalog", { products: B.products, offers: B.offers }); }
  function resetCatalog() { try { localStorage.removeItem(KEY + "catalog"); } catch (e) {} }
  function nextId(c) {
    var pre = String(c || "g").slice(0, 1), max = 0;
    B.products.forEach(function (p) {
      var m = String(p.id).match(/^[a-z](\d+)$/);
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    return pre + (max + 1);
  }

  /* ---------- الطلبات ---------- */
  var DAY = 86400000;
  function seedOrders() {
    var now = Date.now();
    function mk(code, ago, items, status, payment, ready) {
      var its = items.map(function (it) {
        var p = byId(it[0]);
        return { id: p.id, name: p.name, nameEn: p.nameEn, unit: p.unit, unitEn: p.unitEn, price: p.price, qty: it[1] };
      });
      var subtotal = its.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      var fee = subtotal >= B.brand.delivery.freeOver ? 0 : B.brand.delivery.fee;
      return {
        code: code, customerId: "c1", name: "أحمد سمير", nameEn: "Ahmed Samir", phone: "01001234567",
        address: "شارع الترعة، عمارة ١٢، الدور التالت، المنصورة",
        addressEn: "12 El Teraa St., third floor, Mansoura",
        notes: "", items: its, subtotal: subtotal, fee: fee, discount: 0, total: subtotal + fee,
        payment: payment, status: status, ready: !!ready, createdAt: new Date(now - ago).toISOString()
      };
    }
    return [
      mk("BR-1053", 40 * 60000, [["s1", 1], ["f1", 1], ["d1", 2]], "received", "instapay", false),
      mk("BR-1048", DAY + 5 * 3600000, [["g1", 2], ["g3", 1], ["g2", 1], ["d7", 1]], "paid", "whatsapp", true),
      mk("BR-1042", 2 * DAY + 3 * 3600000, [["d2", 1], ["d1", 2], ["g4", 3], ["b1", 6]], "out", "instapay", true),
      mk("BR-1036", 5 * DAY, [["s3", 1], ["s5", 2], ["f2", 4], ["c1", 1]], "done", "instapay", true)
    ];
  }
  if (!S.orders) { S.orders = seedOrders(); write("orders", S.orders); }
  function saveCart() { write("cart", S.cart); }
  function saveOrders() { write("orders", S.orders); }
  function saveUser() { write("user", S.user); }

  /* ---------- السلة ---------- */
  function cartLines() {
    return Object.keys(S.cart).filter(function (id) { return S.cart[id] > 0; }).map(function (id) {
      var p = byId(id);
      return p ? { p: p, qty: S.cart[id] } : null;
    }).filter(Boolean);
  }
  function cartCount() { return Object.keys(S.cart).reduce(function (s, id) { return s + (S.cart[id] || 0); }, 0); }
  function totals() {
    var lines = cartLines();
    var subtotal = lines.reduce(function (s, l) { return s + l.p.price * l.qty; }, 0);
    var d = B.brand.delivery;
    var fee = subtotal === 0 ? 0 : (subtotal >= d.freeOver ? 0 : d.fee);
    var discount = S.user && S.user.loyalty && subtotal >= 300 ? Math.round(subtotal * 0.1) : 0;
    return { lines: lines, subtotal: subtotal, fee: fee, discount: discount, total: subtotal + fee - discount };
  }
  function addToCart(id, qty) {
    S.cart[id] = (S.cart[id] || 0) + (qty || 1);
    saveCart(); paintCart();
    toast(t("اتضاف للسلة: <b>{n}</b>", "Added to cart: <b>{n}</b>").replace("{n}", esc(pName(byId(id)))));
  }
  function setQty(id, qty) {
    if (qty <= 0) delete S.cart[id]; else S.cart[id] = qty;
    saveCart(); paintCart(); if (window.BARAKA_RENDER) window.BARAKA_RENDER();
  }

  function paintCart() {
    var n = cartCount();
    var el = $("#cart-count");
    if (el) { el.textContent = num(n); el.hidden = n === 0; }
    var link = $("#nav-account");
    if (link) link.textContent = S.user ? (S.user.role === "customer" ? t("حسابي", "My account") : t("لوحة الطلبات", "Orders board")) : t("دخول", "Sign in");
  }

  function toast(html) {
    var box = $("#toasts");
    if (!box) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = '<span aria-hidden="true">✓</span><span>' + html + "</span>";
    box.appendChild(el);
    setTimeout(function () { el.style.opacity = "0"; el.style.transition = "opacity .3s"; }, 2200);
    setTimeout(function () { el.remove(); }, 2600);
  }

  window.BARAKA_UI = {
    B: B, S: S, L: L, t: t, setLang: setLang, money: money, num: num, esc: esc, icon: icon,
    byId: byId, catById: catById, pName: pName, pUnit: pUnit, cName: cName, cNote: cNote, uName: uName,
    cartLines: cartLines, cartCount: cartCount, totals: totals, addToCart: addToCart, setQty: setQty,
    saveCart: saveCart, saveOrders: saveOrders, saveUser: saveUser, toast: toast, DEMO: DEMO, addr: addr,
    saveCatalog: saveCatalog, resetCatalog: resetCatalog, nextId: nextId, catList: function () { return B.categories; },
    paintCart: paintCart, $: $, $$: $$
  };
})();
