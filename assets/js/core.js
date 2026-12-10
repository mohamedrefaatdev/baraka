/* سوبر ماركت البركة — التطبيق */
(function () {
  "use strict";

  var B = window.BARAKA;
  var money = function (n) { return Number(n).toLocaleString("en-US") + " ج.م"; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var ICONS = {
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
    leaf: '<path d="M20 4c0 8-4.6 12.4-11 12.4H5.4C5.4 9 10 4 20 4z"/><path d="M4 21c1.4-4.6 4.4-7.6 9-9.6"/>',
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

  var byId = function (id) { return B.products.filter(function (p) { return p.id === id; })[0]; };
  var catById = function (id) { return B.categories.filter(function (c) { return c.id === id; })[0]; };

  /* ---------------- التخزين ---------------- */
  var KEY = "baraka_v1_";
  function read(k, d) {
    try { var v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
  }
  function write(k, v) {
    try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {}
  }

  var DAY = 86400000;
  function seedOrders() {
    var t = Date.now();
    var mk = function (code, when, items, status, payment, ready) {
      var its = items.map(function (it) {
        var p = byId(it[0]);
        return { id: p.id, name: p.name, unit: p.unit, price: p.price, qty: it[1] };
      });
      var subtotal = its.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      var fee = subtotal >= B.brand.delivery.freeOver ? 0 : B.brand.delivery.fee;
      return {
        code: code, customerId: "c1", name: "أحمد سمير", phone: "01001234567",
        address: "شارع الترعة، عمارة ١٢، الدور التالت — المنصورة",
        notes: "", items: its, subtotal: subtotal, fee: fee, discount: 0,
        total: subtotal + fee, payment: payment, status: status,
        ready: !!ready, createdAt: new Date(t - when).toISOString()
      };
    };
    return [
      mk("BR-1053", 40 * 60000, [["s1", 1], ["f1", 1], ["d1", 2]], "received", "instapay", false),
      mk("BR-1048", DAY + 5 * 3600000, [["g1", 2], ["g3", 1], ["g2", 1], ["d7", 1]], "paid", "whatsapp", true),
      mk("BR-1042", 2 * DAY + 3 * 3600000, [["d2", 1], ["d1", 2], ["g4", 3], ["b1", 6]], "out", "instapay", true),
      mk("BR-1036", 5 * DAY, [["s3", 1], ["s5", 2], ["f2", 4], ["c1", 1]], "done", "instapay", true)
    ];
  }

  var S = {
    cart: read("cart", {}),
    user: read("user", null),
    orders: read("orders", null)
  };
  if (!S.orders) { S.orders = seedOrders(); write("orders", S.orders); }
  function saveCart() { write("cart", S.cart); }
  function saveOrders() { write("orders", S.orders); }
  function saveUser() { write("user", S.user); }

  var DEMO = {
    c1: { role: "customer", id: "c1", name: "أحمد سمير", phone: "01001234567", loyalty: true, email: "ahmed@baraka.market" },
    a1: { role: "admin", id: "a1", name: "إدارة البركة", phone: "01501765575", email: "admin@baraka.market" },
    s1: { role: "staff", id: "s1", name: "محمود عبد الله", phone: "01009876543", email: "staff@baraka.market" }
  };

  /* ---------------- السلة ---------------- */
  function cartLines() {
    return Object.keys(S.cart).filter(function (id) { return S.cart[id] > 0; }).map(function (id) {
      var p = byId(id);
      return p ? { p: p, qty: S.cart[id] } : null;
    }).filter(Boolean);
  }
  function cartCount() {
    return Object.keys(S.cart).reduce(function (s, id) { return s + (S.cart[id] || 0); }, 0);
  }
  function totals() {
    var lines = cartLines();
    var subtotal = lines.reduce(function (s, l) { return s + l.p.price * l.qty; }, 0);
    var d = B.brand.delivery;
    var fee = subtotal === 0 ? 0 : (subtotal >= d.freeOver ? 0 : d.fee);
    var loyalty = S.user && S.user.loyalty && subtotal >= 300 ? Math.round(subtotal * 0.1) : 0;
    return { lines: lines, subtotal: subtotal, fee: fee, discount: loyalty, total: subtotal + fee - loyalty };
  }
  function addToCart(id, qty) {
    S.cart[id] = (S.cart[id] || 0) + (qty || 1);
    saveCart(); paintCart();
    toast("اتضاف للسلة: <b>" + esc(byId(id).name) + "</b>");
  }
  function setQty(id, qty) {
    if (qty <= 0) delete S.cart[id]; else S.cart[id] = qty;
    saveCart(); paintCart(); render();
  }

  function paintCart() {
    var n = cartCount();
    var el = $("#cart-count");
    if (el) { el.textContent = n; el.hidden = n === 0; }
    var link = $("#nav-account");
    if (link) link.textContent = S.user ? (S.user.role === "customer" ? "حسابي" : "لوحة الطلبات") : "دخول";
  }

  function toast(html) {
    var box = $("#toasts");
    if (!box) return;
    var t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = '<span aria-hidden="true">✓</span><span>' + html + "</span>";
    box.appendChild(t);
    setTimeout(function () { t.style.opacity = "0"; t.style.transition = "opacity .3s"; }, 2200);
    setTimeout(function () { t.remove(); }, 2600);
  }

  /* ---------------- قطع الواجهة ---------------- */
  function productCard(p) {
    return '' +
      '<article class="prod">' +
        (p.tag ? '<span class="prod__badge">' + esc(p.tag) + "</span>" : "") +
        '<div class="prod__top">' +
          '<span class="prod__ic prod__ic--' + p.cat + '">' + icon((catById(p.cat) || {}).icon, 21) + "</span>" +
          '<div><h3 class="prod__name">' + esc(p.name) + '</h3><p class="prod__unit">' + esc(p.unit) + "</p></div>" +
        "</div>" +
        '<div class="prod__foot">' +
          '<p class="prod__price"><span class="prod__now">' + money(p.price) + "</span>" +
            (p.old ? '<span class="prod__old">' + money(p.old) + "</span>" : "") + "</p>" +
          '<button class="add" data-add="' + p.id + '" aria-label="أضف ' + esc(p.name) + ' للسلة">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
          "</button>" +
        "</div>" +
      "</article>";
  }

  function categoryCard(c) {
    var n = B.products.filter(function (p) { return p.cat === c.id; }).length;
    return '' +
      '<a class="cat" href="#/c/' + c.id + '">' +
        '<div class="cat__img"><img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy" width="600" height="450">' +
          '<span class="cat__ic cat__ic--' + c.id + '">' + icon(c.icon, 18) + "</span></div>" +
        '<div class="cat__body"><p class="cat__name">' + esc(c.name) + '</p>' +
          '<p class="cat__note">' + esc(c.note) + '</p>' +
          '<p class="cat__count">' + n + " منتج</p></div>" +
      "</a>";
  }

  function carousel() {
    var slides = B.offers.map(function (o, i) {
      return '' +
        '<div class="slide" role="group" aria-roledescription="شريحة" aria-label="' + (i + 1) + ' من ' + B.offers.length + '">' +
          '<img class="slide__img" src="' + o.img + '" alt="" ' + (i === 0 ? "" : 'loading="lazy"') + ' width="1600" height="686">' +
          '<div class="slide__body">' +
            '<p class="slide__kicker">' + esc(o.kicker) + "</p>" +
            '<h2 class="slide__title">' + esc(o.title) + "</h2>" +
            '<p class="slide__sub">' + esc(o.sub) + "</p>" +
            '<a class="slide__cta" href="' + o.href + '">' + esc(o.cta) +
              '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>' +
          "</div></div>";
    }).join("");
    var dots = B.offers.map(function (o, i) {
      return '<button type="button" data-slide="' + i + '" aria-label="عرض ' + (i + 1) + '" aria-current="' + (i === 0) + '"></button>';
    }).join("");
    return '' +
      '<section class="hero wrap" aria-label="عروض النهاردة">' +
        '<div class="hero__head">' +
          '<div><p class="hero__hi"><span>أهلا بيك</span></p>' +
            '<h1 class="hero__title">أهلا بيك في سوبر ماركت البركة، دي عروض النهاردة</h1></div>' +
          '<div class="hero__meta"><span>تحديث العروض: <b>كل يوم الصبح</b></span><span>·</span><span>الفرع مفتوح لحد <b>١٢ بالليل</b></span></div>' +
        "</div>" +
        '<div class="carousel" id="carousel">' +
          '<div class="carousel__view"><div class="carousel__track" id="track">' + slides + "</div></div>" +
          '<button class="carousel__nav carousel__nav--prev" type="button" data-slide-prev aria-label="العرض السابق">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m10 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
          '<button class="carousel__nav carousel__nav--next" type="button" data-slide-next aria-label="العرض اللي بعده">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
          '<div class="carousel__dots" id="dots">' + dots + "</div>" +
        "</div>" +
        '<div class="perks">' +
          '<div class="perk"><span class="perk__ic">' + icon('truck',19) + '</span><div><b>توصيل في ٤٥ دقيقة</b><span>داخل المنصورة</span></div></div>' +
          '<div class="perk"><span class="perk__ic">' + icon('card',19) + '</span><div><b>إنستاباي أو واتساب</b><span>زي ما يريحك</span></div></div>' +
          '<div class="perk"><span class="perk__ic">' + icon('basket',19) + '</span><div><b>توصيل مجاني</b><span>للطلبات فوق ٢٥٠ ج.م</span></div></div>' +
          '<div class="perk"><span class="perk__ic">' + icon('leaf',19) + '</span><div><b>طازة كل يوم</b><span>وردية الصبح</span></div></div>' +
        "</div>" +
      "</section>";
  }

  function stepsSection() {
    return '' +
      '<section class="sect wrap" id="how">' +
        '<div class="order">' +
          '<div class="order__head"><p class="order__label">الطلب والتوصيل</p>' +
            '<h2 class="order__title">تطلب إزاي؟ تلات خطوات وبيوصلك</h2>' +
            '<p class="order__sub">الطلب بيوصلك في خلال ٤٥ دقيقة داخل المنصورة. التوصيل ١٥ ج.م، ومجاني لو الطلب فوق ٢٥٠ ج.م.</p></div>' +
          '<div class="steps">' + B.steps.map(function (s) {
            return '<div class="step"><p class="step__n">' + s.n + "</p><h3>" + esc(s.title) + "</h3><p>" + esc(s.body) + "</p></div>";
          }).join("") + "</div>" +
          '<div class="paybox">' +
            '<div class="pay"><h3><span class="pay__ic">' + icon('card',18) + '</span> الدفع بإنستاباي</h3>' +
              "<p>حوّل المبلغ على العنوان ده، وبعدها ابعت صورة التحويل على واتساب المتجر واكتب رقم الطلب. الطلب بيخرج أول ما التحويل يتأكد.</p>" +
              '<div class="pay__id"><code id="instapay-id">' + esc(B.brand.instapay) + "</code>" +
                '<button class="copy" type="button" data-copy="' + esc(B.brand.instapay) + '">انسخ</button></div></div>' +
            '<div class="pay pay--wa"><h3><span class="pay__ic">' + icon('phone',18) + '</span> أو كلّمنا واتساب</h3>' +
              "<p>تبعتلنا الطلب على واتساب ونتفق معاك على طريقة الدفع والتوصيل.</p>" +
              '<a class="btn btn--wa btn--block" style="margin-top:12px" href="https://wa.me/' + B.brand.whatsapp + '?text=' + encodeURIComponent("السلام عليكم، عايز أطلب من سوبر ماركت البركة") + '" target="_blank" rel="noopener">افتح واتساب المتجر</a></div>' +
          "</div>" +
        "</div>" +
      "</section>";
  }

  function visitSection() {
    return '' +
      '<section class="sect wrap">' +
        '<div class="visit">' +
          '<div class="visit__img"><img src="assets/img/storefront.webp" alt="واجهة سوبر ماركت البركة بالليل" loading="lazy" width="1400" height="788"></div>' +
          '<div class="visit__body">' +
            '<h2 class="visit__title">تعالى الفرع، أو خلّينا نوصّلك</h2>' +
            '<ul class="visit__list">' +
              '<li><span class="visit__ic">' + icon('pin',18) + '</span><div><b>العنوان</b>' + esc(B.brand.address) + "</div></li>" +
              '<li><span class="visit__ic">' + icon('clock',18) + '</span><div><b>المواعيد</b>' + esc(B.brand.hours) + "</div></li>" +
              '<li><span class="visit__ic">' + icon('phone',18) + '</span><div><b>التليفون والواتساب</b>' + B.brand.phoneAr + "</div></li>" +
              '<li><span class="visit__ic">' + icon('basket',18) + '</span><div><b>الطلب</b>أونلاين للتوصيل، أو تحضير الطلب وتستلمه من الفرع.</div></li>' +
            "</ul>" +
            '<div class="visit__btns">' +
              '<a class="btn btn--primary" href="tel:+20' + B.brand.phone.slice(1) + '">اتصل بالفرع</a>' +
              '<a class="btn btn--ghost" href="#/categories">اتفرج على الأقسام</a>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>";
  }

  /* ---------------- الصفحات ---------------- */
  function viewHome() {
    var blocks = B.categories.map(function (c) {
      var ps = B.products.filter(function (p) { return p.cat === c.id; });
      return '' +
        '<div class="catblock">' +
          '<div class="catblock__head">' +
            '<span class="catblock__ic cat__ic--' + c.id + '">' + icon(c.icon, 20) + "</span>" +
            "<div><p class=\"catblock__t\">" + esc(c.name) + '</p><p class="catblock__n">' + ps.length + " منتج · " + esc(c.note) + "</p></div>" +
            '<a class="catblock__more" href="#/c/' + c.id + '">كل القسم <span aria-hidden="true">←</span></a>' +
          "</div>" +
          '<div class="prods">' + ps.slice(0, 4).map(productCard).join("") + "</div>" +
        "</div>";
    }).join("");

    return '' +
      carousel() +
      '<section class="sect wrap">' +
        '<div class="sect__head"><div><p class="sect__label">أقسام المتجر</p>' +
          '<h2 class="sect__title">كل حاجة في البيت، في مكان واحد</h2>' +
          '<p class="sect__sub">سبعة أقسام بتغطي المطبخ كله: من الخضار واللبن والجبن لحد الحلاوة والآيس كريم والمنظفات.</p></div>' +
          '<a class="sect__link" href="#/categories">شوف كل الأقسام <span aria-hidden="true">←</span></a></div>' +
        '<div class="cats">' + B.categories.map(categoryCard).join("") + "</div>" +
      "</section>" +
      '<section class="sect wrap">' +
        '<div class="sect__head"><div><p class="sect__label">الأقسام والأسعار</p>' +
          '<h2 class="sect__title">اللي عندنا النهاردة، بأسعاره</h2>' +
          '<p class="sect__sub">الأسعار محدّثة، واللي عليه «عرض» سعره نازل النهاردة.</p></div>' +
          '<a class="sect__link" href="#/offers">عروض النهاردة <span aria-hidden="true">←</span></a></div>' +
        blocks +
      "</section>" +
      stepsSection() +
      visitSection();
  }

  function viewCategories() {
    return '' +
      '<section class="page wrap">' +
        '<nav class="crumbs" aria-label="مسار الصفحة"><a href="#/">الرئيسية</a><span>/</span><span>الأقسام</span></nav>' +
        '<div class="page__head"><div><h1 class="page__title">أقسام المتجر</h1>' +
          '<p class="page__sub">' + B.categories.length + " أقسام، و" + B.products.length + " منتج بأسعارهم.</p></div></div>" +
        '<div class="cats">' + B.categories.map(categoryCard).join("") + "</div>" +
      "</section>" + stepsSection();
  }

  function viewCategory(id) {
    var c = catById(id);
    if (!c) return viewNotFound();
    var ps = B.products.filter(function (p) { return p.cat === id; });
    return '' +
      '<section class="page wrap">' +
        '<nav class="crumbs" aria-label="مسار الصفحة"><a href="#/">الرئيسية</a><span>/</span><a href="#/categories">الأقسام</a><span>/</span><span>' + esc(c.name) + "</span></nav>" +
        '<div class="page__head">' +
          '<div><h1 class="page__title">' + icon(c.icon, 22) + " " + esc(c.name) + "</h1>" +
            '<p class="page__sub">' + ps.length + " منتج · " + esc(c.note) + " · التوصيل في ٤٥ دقيقة</p></div>" +
          '<a class="btn btn--ghost btn--sm" href="#/cart">السلة (' + cartCount() + ")</a>" +
        "</div>" +
        '<div class="prods">' + ps.map(productCard).join("") + "</div>" +
        '<p class="note note--info" style="margin-top:22px">لو حاجة مش لاقيها، كلّمنا على واتساب ونجهزهالك — بنجيب أي طلب من المخزن في نفس اليوم.</p>' +
      "</section>" + stepsSection();
  }

  function viewOffers() {
    var tagged = B.products.filter(function (p) { return p.tag; });
    var cards = B.offers.map(function (o) {
      return '' +
        '<a class="cat" href="' + o.href + '" style="grid-column:auto">' +
          '<div class="cat__img" style="aspect-ratio:16/9"><img src="' + o.img + '" alt="" loading="lazy" width="800" height="450"></div>' +
          '<div class="cat__body"><p class="cat__count">' + esc(o.kicker) + '</p>' +
            '<p class="cat__name" style="font-size:16px">' + esc(o.title) + '</p>' +
            '<p class="cat__note" style="margin-top:6px">' + esc(o.sub) + '</p></div>' +
        "</a>";
    }).join("");
    return '' +
      '<section class="page wrap">' +
        '<nav class="crumbs" aria-label="مسار الصفحة"><a href="#/">الرئيسية</a><span>/</span><span>العروض</span></nav>' +
        '<div class="page__head"><div><h1 class="page__title">عروض النهاردة</h1>' +
          '<p class="page__sub">العروض بتتغيّر كل يوم الصبح، وبتفضل لحد آخر اليوم أو لحد ما الكمية تخلص.</p></div></div>' +
        '<div class="cats" style="grid-template-columns:repeat(2,1fr)">' + cards + "</div>" +
        '<div class="sect__head" style="margin-top:34px"><div><p class="sect__label">منتجات عليها عرض</p>' +
          '<h2 class="sect__title">الأسعار المخفّضة النهاردة</h2></div></div>' +
        '<div class="prods">' + tagged.map(productCard).join("") + "</div>" +
      "</section>" + stepsSection();
  }

  function viewSearch(term) {
    var q = (term || "").trim();
    var hits = B.products.filter(function (p) {
      return (p.name + " " + p.unit + " " + (catById(p.cat) ? catById(p.cat).name : "")).indexOf(q) !== -1;
    });
    return '' +
      '<section class="page wrap">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a><span>/</span><span>بحث</span></nav>' +
        '<div class="page__head"><div><h1 class="page__title">نتيجة البحث عن «' + esc(q) + '»</h1>' +
          '<p class="page__sub">' + hits.length + " منتج</p></div></div>" +
        (hits.length ? '<div class="prods">' + hits.map(productCard).join("") + "</div>"
          : '<div class="panel"><div class="empty"><div class="empty__ic">🔍</div><h3>مفيش منتج بالاسم ده</h3>' +
            '<p>جرّب كلمة تانية، أو كلّمنا على واتساب ونجيبه لك.</p></div></div>') +
      "</section>";
  }

  function viewNotFound() {
    return '<section class="page wrap"><div class="panel"><div class="empty"><div class="empty__ic">🧺</div>' +
      "<h3>الصفحة مش موجودة</h3><p>يمكن اللينك قديم. ارجع للرئيسية.</p>" +
      '<a class="btn btn--primary btn--sm" style="margin-top:14px" href="#/">الرئيسية</a></div></div></section>';
  }

  window.BARAKA_UI = { money: money, esc: esc, byId: byId, catById: catById, productCard: productCard,
    cartLines: cartLines, cartCount: cartCount, totals: totals, addToCart: addToCart, setQty: setQty,
    saveCart: saveCart, saveOrders: saveOrders, saveUser: saveUser, toast: toast, S: S, DEMO: DEMO,
    stepsSection: stepsSection, paintCart: paintCart, viewNotFound: viewNotFound, viewCategory: viewCategory,
    viewHome: viewHome, viewCategories: viewCategories, viewOffers: viewOffers, viewSearch: viewSearch, icon: icon };
})();
