/* سوبر ماركت البركة — التوجيه والتشغيل */
(function () {
  "use strict";
  var U = window.BARAKA_UI, V = window.BARAKA_VIEWS, P = window.BARAKA_PAGES, N = window.BARAKA_PANEL, M = window.BARAKA_MANAGE, B = U.B, S = U.S;
  var t = U.t, esc = U.esc, money = U.money, num = U.num;
  var $ = U.$, $$ = U.$$;
  var main = $("#main");

  /* ---------- كاروسيل ---------- */
  var car = { i: 0, n: B.offers.length, timer: null };
  function carouselGo(i) {
    var track = $("#track");
    if (!track) return;
    car.i = (i + car.n) % car.n;
    track.style.transform = "translateX(" + (-car.i * 100) + "%)";
    $$("#dots button").forEach(function (b, k) { b.setAttribute("aria-current", k === car.i ? "true" : "false"); });
  }
  function carouselStop() { if (car.timer) { clearInterval(car.timer); car.timer = null; } }
  function carouselStart() {
    carouselStop();
    car.n = B.offers.length;
    if (!$("#track")) return;
    carouselGo(0);
    car.timer = setInterval(function () { carouselGo(car.i + 1); }, 6500);
    var box = $("#carousel");
    if (box) {
      box.addEventListener("mouseenter", carouselStop);
      box.addEventListener("mouseleave", function () {
        carouselStop();
        car.timer = setInterval(function () { carouselGo(car.i + 1); }, 6500);
      });
    }
  }

  /* ---------- التوجيه ---------- */
  function route() {
    var h = location.hash.replace(/^#/, "");
    if (!h || h === "/") return { view: "home" };
    var parts = h.split("/").filter(Boolean).map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
    switch (parts[0]) {
      case "c": return { view: "category", id: parts[1] };
      case "categories": return { view: "categories" };
      case "offers": return { view: "offers" };
      case "cart": return { view: "cart" };
      case "q": return { view: "search", term: parts.slice(1).join("/") };
      case "order": return { view: "order", code: parts[1] };
      case "login": return { view: "login" };
      case "account": return { view: "account" };
      case "admin": return { view: "admin" };
      case "manage": return { view: "manage" };
      case "staff": return { view: "staff" };
      case "how": return { view: "how" };
      default: return { view: "404" };
    }
  }

  function title(r) {
    var b = t(B.brand.name, B.brand.nameEn);
    var map = {
      home: t("سوبر ماركت البركة · بقالة الحي وتوصيل لباب البيت", "Al Baraka Supermarket · your neighbourhood grocery, delivered"),
      categories: t("الأقسام · ", "Aisles · ") + b,
      offers: t("عروض النهاردة · ", "Today's offers · ") + b,
      cart: t("السلة · ", "Cart · ") + b,
      login: t("الدخول · ", "Sign in · ") + b,
      account: t("حسابي · ", "My account · ") + b,
      admin: t("طلبات الفرع · ", "Shop orders · ") + b,
      manage: t("إدارة المتجر · ", "Manage store · ") + b,
      staff: t("تحضير الطلبات · ", "Packing · ") + b
    };
    return map[r.view] || b;
  }

  function render() {
    carouselStop();
    V.paintTop(); V.paintHead(); V.paintFoot();
    var r = route(), html = "";
    switch (r.view) {
      case "home": html = P.viewHome(); break;
      case "categories": html = P.viewCategories(); break;
      case "category": html = P.viewCategory(r.id); break;
      case "offers": html = P.viewOffers(); break;
      case "cart": html = P.viewCart(); break;
      case "search": html = P.viewSearch(r.term); break;
      case "order": html = P.viewOrder(r.code); break;
      case "login": html = N.viewLogin(); break;
      case "account": html = N.viewAccount(); break;
      case "admin": html = N.viewAdmin(); break;
      case "manage": html = M.viewManage(); break;
      case "staff": html = N.viewStaff(); break;
      case "how": html = P.viewHome(); break;
      case "404": html = P.viewNotFound(); break;
      default: html = P.viewHome();
    }
    main.innerHTML = html;
    document.title = title(r);
    U.paintCart();
    if (r.view === "home" || r.view === "how") carouselStart();
    if (r.view === "how") {
      var how = $("#how");
      if (how) { how.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    }
    window.scrollTo(0, 0);
  }
  window.BARAKA_RENDER = render;

  /* ---------- عنوان الصفحة ووصفها حسب اللغة ---------- */
  function applyMeta() {
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", S.lang === "en"
      ? "Al Baraka Supermarket: dairy and cheese, halva and sweets, frozen and ice cream, produce and groceries. Today's offers every day, home delivery inside Mansoura in 45 minutes, paid by InstaPay or WhatsApp."
      : "سوبر ماركت البركة: ألبان وأجبان، حلاوة وحلويات، مجمدات وآيس كريم، وخضار وبقالة. عروض النهاردة كل يوم، وطلب للتوصيل على البيت في خلال ٤٥ دقيقة، دفع إنستاباي أو واتساب.");
    var sk = document.getElementById("skip");
    if (sk) sk.textContent = S.lang === "en" ? "Skip to content" : "تخطّي للمحتوى";
  }
  applyMeta();

  function findOrder(code) { return S.orders.filter(function (o) { return o.code === code; })[0]; }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", function (e) {
    var lang = e.target.closest("#lang-btn");
    if (lang) {
      U.setLang(S.lang === "en" ? "ar" : "en");
      applyMeta();
      render();
      return;
    }
    var el = e.target.closest("[data-add],[data-qty],[data-del],[data-slide],[data-slide-prev],[data-slide-next],[data-copy],[data-login],[data-logout],[data-status],[data-ready],[data-filter],[data-reorder],[data-new-prod],[data-edit-prod],[data-del-prod],[data-edit-offer],[data-cancel-edit],[data-reset-catalog]");
    if (!el) return;

    if (el.hasAttribute("data-add")) { e.preventDefault(); U.addToCart(el.getAttribute("data-add")); return; }
    if (el.hasAttribute("data-qty")) {
      var id = el.getAttribute("data-qty"), step = Number(el.getAttribute("data-step"));
      U.setQty(id, (S.cart[id] || 0) + step); return;
    }
    if (el.hasAttribute("data-del")) { U.setQty(el.getAttribute("data-del"), 0); return; }
    if (el.hasAttribute("data-slide")) { carouselGo(Number(el.getAttribute("data-slide"))); return; }
    if (el.hasAttribute("data-slide-prev")) { carouselGo(car.i - 1); return; }
    if (el.hasAttribute("data-slide-next")) { carouselGo(car.i + 1); return; }
    if (el.hasAttribute("data-copy")) {
      var v = el.getAttribute("data-copy");
      if (navigator.clipboard) navigator.clipboard.writeText(v);
      U.toast(t("اتنسخ: <b>" + esc(v) + "</b>", "Copied: <b>" + esc(v) + "</b>")); return;
    }
    if (el.hasAttribute("data-login")) { N.loginAs(el.getAttribute("data-login")); return; }
    if (el.hasAttribute("data-logout")) { N.logout(); return; }
    if (el.hasAttribute("data-status")) {
      var o = findOrder(el.getAttribute("data-status"));
      if (o && V.STATUS[o.status].next) {
        o.status = V.STATUS[o.status].next;
        U.saveOrders();
        U.toast(t("الطلب <b>" + o.code + "</b> بقى: ", "Order <b>" + o.code + "</b> is now: ") + V.stLabel(o.status));
        render();
      }
      return;
    }
    if (el.hasAttribute("data-ready")) {
      var o2 = findOrder(el.getAttribute("data-ready"));
      if (o2) {
        o2.ready = !o2.ready; U.saveOrders();
        U.toast(o2.ready ? t("الطلب اتعلّم إنه جاهز", "Marked as packed") : t("اتشال علامة الجاهزية", "Packed mark removed"));
        render();
      }
      return;
    }
    if (el.hasAttribute("data-filter")) { N.adminFilter(el.getAttribute("data-filter")); render(); return; }
    if (el.hasAttribute("data-new-prod")) { M.setEditP("new"); render(); return; }
    if (el.hasAttribute("data-edit-prod")) { M.setEditP(el.getAttribute("data-edit-prod")); render(); return; }
    if (el.hasAttribute("data-del-prod")) {
      if (window.confirm(t("متأكد إنك عايز تمسح المنتج ده؟", "Delete this product?"))) M.delProduct(el.getAttribute("data-del-prod"));
      return;
    }
    if (el.hasAttribute("data-edit-offer")) { M.setEditO(el.getAttribute("data-edit-offer")); render(); return; }
    if (el.hasAttribute("data-cancel-edit")) { M.setEditP(null); M.setEditO(null); render(); return; }
    if (el.hasAttribute("data-reset-catalog")) {
      if (window.confirm(t("هترجع بيانات المتجر الأصلية وتضيع التعديلات. نكمل؟", "This restores the original store data and drops your edits. Continue?"))) M.resetCatalog();
      return;
    }
    if (el.hasAttribute("data-reorder")) {
      var o3 = findOrder(el.getAttribute("data-reorder"));
      if (o3) {
        o3.items.forEach(function (i) { S.cart[i.id] = (S.cart[i.id] || 0) + i.qty; });
        U.saveCart(); U.paintCart();
        U.toast(t("الطلب اتحط في السلة تاني", "Order added to the cart again"));
        location.hash = "#/cart";
      }
      return;
    }
  });

  document.addEventListener("submit", function (e) {
    var f = e.target;
    if (f.id === "checkout") {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      P.placeOrder(f);
      return;
    }
    if (f.id === "prod-form") { e.preventDefault(); if (!f.checkValidity()) { f.reportValidity(); return; } M.saveProduct(f); return; }
    if (f.id === "offer-form") { e.preventDefault(); if (!f.checkValidity()) { f.reportValidity(); return; } M.saveOffer(f); return; }
    if (f.id === "search-form") {
      e.preventDefault();
      var q = String((f.querySelector("input[name=q]") || {}).value || "").trim();
      location.hash = q ? "#/q/" + encodeURIComponent(q) : "#/categories";
      return;
    }
    if (f.id === "signup") {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var d = new FormData(f);
      S.user = {
        role: "customer", id: "c" + Date.now(),
        name: String(d.get("name") || "").trim() || t("عميل جديد", "New customer"),
        phone: String(d.get("phone") || "").trim(),
        address: String(d.get("address") || "").trim(), loyalty: false
      };
      U.saveUser(); U.paintCart();
      U.toast(t("أهلا بيك في البركة، <b>" + esc(U.uName(S.user)) + "</b>", "Welcome to Al Baraka, <b>" + esc(U.uName(S.user)) + "</b>"));
      location.hash = "#/account";
      return;
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target && e.target.name === "pay") {
      $$(".payopt").forEach(function (l) { l.classList.toggle("is-on", !!l.querySelector("input:checked")); });
    }
  });

  window.addEventListener("scroll", function () {
    var head = $("#head");
    if (head) head.classList.toggle("is-stuck", (window.scrollY || 0) > 8);
  }, { passive: true });

  window.addEventListener("hashchange", render);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
