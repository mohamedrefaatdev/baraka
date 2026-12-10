/* سوبر ماركت البركة — الواجهة: الهيدر والفوتر والأقسام والصفحات */
(function () {
  "use strict";
  var U = window.BARAKA_UI, B = U.B, S = U.S;
  var t = U.t, esc = U.esc, icon = U.icon, money = U.money, num = U.num;
  var pName = U.pName, pUnit = U.pUnit, cName = U.cName, cNote = U.cNote, byId = U.byId, catById = U.catById;
  var $ = U.$, $$ = U.$$;
  var main = $("#main");

  var STATUS = {
    received: { ar: "تم استلام الطلب", en: "Order received", pill: "received", next: "paid" },
    paid: { ar: "تم تأكيد الدفع", en: "Payment confirmed", pill: "paid", next: "out" },
    out: { ar: "في الطريق إليك", en: "Out for delivery", pill: "out", next: "done" },
    done: { ar: "تم التسليم", en: "Delivered", pill: "done", next: null }
  };
  var FLOW = ["received", "paid", "out", "done"];
  function stLabel(k) { return t(STATUS[k].ar, STATUS[k].en); }
  function nextLabel(k) {
    return { received: t("تأكيد الدفع", "Confirm payment"), paid: t("خرج للتوصيل", "Out for delivery"), out: t("تم التسليم", "Mark delivered") }[k] || "";
  }
  function payLabel(p) { return p === "instapay" ? t("إنستاباي", "InstaPay") : t("واتساب / عند التسليم", "WhatsApp / on delivery"); }

  function when(iso) {
    var d = new Date(iso), now = new Date();
    var loc = S.lang === "en" ? "en-GB" : "ar-EG";
    var time = d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" });
    if (d.toDateString() === now.toDateString()) return t("النهاردة ", "Today ") + time;
    if (d.toDateString() === new Date(now.getTime() - 86400000).toDateString()) return t("امبارح ", "Yesterday ") + time;
    return d.toLocaleDateString(loc, { day: "numeric", month: "long" }) + " · " + time;
  }
  function statusPill(st) { return '<span class="pill pill--' + STATUS[st].pill + '">' + stLabel(st) + "</span>"; }
  function track(st) {
    var idx = FLOW.indexOf(st);
    return '<div class="track">' + FLOW.map(function (k, i) {
      return '<div class="track__step' + (i <= idx ? " is-done" : "") + '">' +
        '<span class="track__dot">' + (i <= idx ? "✓" : "") + "</span>" +
        '<span class="track__lbl">' + stLabel(k) + "</span></div>";
    }).join("") + "</div>";
  }

  /* ---------- الشريط العلوي والهيدر ---------- */
  function paintTop() {
    $("#app-top").innerHTML =
      '<div class="topbar"><div class="wrap topbar__in">' +
        '<p class="topbar__note"><span class="dot"></span> ' + t("توصيل داخل المنصورة في خلال ٤٥ دقيقة", "Delivery inside Mansoura within 45 minutes") +
          ' <span class="topbar__more">· ' + t("التوصيل مجاني للطلبات فوق ٢٥٠ ج.م", "Free delivery over 250 EGP") + "</span></p>" +
        '<a class="topbar__call" href="tel:+20' + B.brand.phone.slice(1) + '">' + t(B.brand.phoneAr, B.brand.phone) + "</a>" +
      "</div></div>";
  }

  function paintHead() {
    var head = $("#head");
    var other = S.lang === "en" ? "عربي" : "EN";
    head.innerHTML =
      '<div class="wrap head__in">' +
        '<a class="brand" href="#/">' +
          '<span class="brand__mark" aria-hidden="true">' +
            '<svg viewBox="0 0 48 48" width="40" height="40"><rect width="48" height="48" rx="13" fill="#0d4a2e"/><path d="M11 16h26l-3.4 19H14.4z" fill="none" stroke="#f4a62a" stroke-width="2.6" stroke-linejoin="round"/><path d="M18 16a6 6 0 0 1 12 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>' +
          "</span>" +
          '<span class="brand__text"><span class="brand__name">' + t(B.brand.name, B.brand.nameEn) + "</span>" +
            '<span class="brand__sub">' + t(B.brand.tagline, B.brand.taglineEn) + "</span></span>" +
        "</a>" +
        '<form class="search" id="search-form" role="search">' +
          '<label class="sr" for="search-input">' + t("دوّر على منتج", "Search for a product") + "</label>" +
          '<input id="search-input" type="search" name="q" placeholder="' + t("دوّر على منتج… لبن، أرز، آيس كريم", "Search a product… milk, rice, ice cream") + '" autocomplete="off">' +
          '<button type="submit" aria-label="' + t("ابحث", "Search") + '">' + icon("search", 19) + "</button>" +
        "</form>" +
        '<nav class="head__nav" aria-label="' + t("روابط المتجر", "Store links") + '">' +
          '<a href="#/categories">' + t("الأقسام", "Aisles") + "</a>" +
          '<a href="#/offers">' + t("العروض", "Offers") + "</a>" +
          '<a href="#/account" id="nav-account">' + t("دخول", "Sign in") + "</a>" +
        "</nav>" +
        (S.user ? '<button class="head__out" type="button" data-logout>' + icon("user", 15) + t("خروج", "Sign out") + "</button>" : "") +
        '<button class="lang" type="button" id="lang-btn" aria-label="' + t("Switch to English", "التبديل للعربية") + '">' + other + "</button>" +
        '<a class="cartbtn" href="#/cart" aria-label="' + t("سلة الطلبات", "Shopping cart") + '">' + icon("basket", 20) +
          '<span class="cartbtn__txt">' + t("السلة", "Cart") + '</span><span class="cartbtn__count" id="cart-count" hidden>0</span></a>' +
      "</div>";
  }

  function paintFoot() {
    var links = B.categories.map(function (c) { return '<li><a href="#/c/' + c.id + '">' + esc(cName(c)) + "</a></li>"; }).join("");
    $("#app-foot").innerHTML =
      '<div class="wrap foot__in">' +
        '<div class="foot__col foot__col--brand"><p class="foot__name">' + t(B.brand.name, B.brand.nameEn) + "</p>" +
          '<p class="foot__line">' + t("بقالة الحي اللي بتوصل لباب البيت. ألبان وأجبان، حلاوة وحلويات، مجمدات وآيس كريم، وكل حاجة ناقصة في المطبخ.",
            "The neighbourhood grocery that comes to your door. Dairy and cheese, halva and sweets, frozen and ice cream, and everything the kitchen is missing.") + "</p>" +
          '<p class="foot__line">' + t("التوصيل داخل المنصورة في خلال ٤٥ دقيقة، من ٩ الصبح لحد ١٢ بالليل.",
            "Delivery inside Mansoura within 45 minutes, from 9 am to midnight.") + "</p></div>" +
        '<div class="foot__col"><p class="foot__title">' + t("الأقسام", "Aisles") + '</p><ul class="foot__list">' + links +
          '<li><a href="#/offers">' + t("عروض النهاردة", "Today's offers") + "</a></li></ul></div>" +
        '<div class="foot__col"><p class="foot__title">' + t("تواصل", "Contact") + '</p><ul class="foot__list">' +
          '<li><a href="tel:+20' + B.brand.phone.slice(1) + '">' + t(B.brand.phoneAr, B.brand.phone) + "</a></li>" +
          '<li><a href="https://wa.me/' + B.brand.whatsapp + '" target="_blank" rel="noopener">' + t("واتساب المتجر", "WhatsApp the store") + "</a></li>" +
          '<li><a href="#/how">' + t("طريقة الطلب والتوصيل", "Ordering and delivery") + "</a></li>" +
          '<li><a href="#/login">' + t("دخول الحساب", "Sign in") + "</a></li></ul></div>" +
        '<div class="foot__col"><p class="foot__title">' + t("المتجر", "The shop") + '</p><ul class="foot__list">' +
          "<li>" + esc(t("شارع الترعة، أمام مسجد النور", "El Teraa St., in front of El Nour Mosque")) + "</li>" +
          "<li>" + esc(t("المنصورة، الدقهلية", "Mansoura, Dakahlia")) + "</li>" +
          "<li>" + esc(t(B.brand.hours, B.brand.hoursEn)) + "</li></ul></div>" +
      "</div>" +
      '<div class="wrap foot__base"><span>© 2026 ' + t(B.brand.name, B.brand.nameEn) + "</span>" +
        "<span>" + t("الأسعار بالجنيه المصري، وتتغيّر مع السوق.", "Prices in Egyptian pounds and follow the market.") + "</span></div>";
  }

  /* ---------- الكروت ---------- */
  function productCard(p) {
    var tag = S.lang === "en" && p.tagEn ? p.tagEn : p.tag;
    return '<article class="prod">' +
      (p.tag ? '<span class="prod__badge">' + esc(tag) + "</span>" : "") +
      '<div class="prod__top"><span class="prod__ic prod__ic--' + p.cat + '">' + icon((catById(p.cat) || {}).icon, 21) + "</span>" +
        '<div><h3 class="prod__name">' + esc(pName(p)) + '</h3><p class="prod__unit">' + esc(pUnit(p)) + "</p></div></div>" +
      '<div class="prod__foot"><p class="prod__price"><span class="prod__now">' + money(p.price) + "</span>" +
        (p.old ? '<span class="prod__old">' + money(p.old) + "</span>" : "") + "</p>" +
        '<button class="add" data-add="' + p.id + '" aria-label="' + esc(t("أضف ", "Add ") + pName(p)) + '">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
      "</div></article>";
  }

  function categoryCard(c) {
    var n = B.products.filter(function (p) { return p.cat === c.id; }).length;
    return '<a class="cat" href="#/c/' + c.id + '">' +
      '<div class="cat__img"><img src="' + c.img + '" alt="' + esc(cName(c)) + '" loading="lazy" width="600" height="450">' +
        '<span class="cat__ic cat__ic--' + c.id + '">' + icon(c.icon, 18) + "</span></div>" +
      '<div class="cat__body"><p class="cat__name">' + esc(cName(c)) + '</p><p class="cat__note">' + esc(cNote(c)) + "</p>" +
        '<p class="cat__count"><b>' + num(n) + "</b> " + (n === 1 ? t("صنف", "product") : t("أصناف", "products")) + "</p></div></a>";
  }

  /* ---------- الكاروسيل ---------- */
  function carousel() {
    var slides = B.offers.map(function (o, i) {
      var title = S.lang === "en" ? o.titleEn : o.title;
      var sub = S.lang === "en" ? o.subEn : o.sub;
      var kicker = S.lang === "en" ? o.kickerEn : o.kicker;
      var cta = S.lang === "en" ? o.ctaEn : o.cta;
      return '<div class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " / " + B.offers.length + '">' +
        '<img class="slide__img" src="' + o.img + '" alt="" ' + (i === 0 ? "" : 'loading="lazy"') + ' width="1600" height="686">' +
        '<div class="slide__body"><p class="slide__kicker">' + esc(kicker) + "</p>" +
          '<h2 class="slide__title">' + esc(title) + '</h2><p class="slide__sub">' + esc(sub) + "</p>" +
          '<a class="slide__cta" href="' + o.href + '">' + esc(cta) +
            '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>' +
        "</div></div>";
    }).join("");
    var dots = B.offers.map(function (o, i) {
      return '<button type="button" data-slide="' + i + '" aria-label="' + t("عرض ", "Slide ") + (i + 1) + '" aria-current="' + (i === 0) + '"></button>';
    }).join("");
    return '<section class="hero wrap" aria-label="' + t("عروض النهاردة", "Today's offers") + '">' +
      '<div class="hero__head"><div><p class="hero__hi"><span>' + t("أهلا بيك", "Welcome") + "</span></p>" +
        '<h1 class="hero__title">' + t("أهلا بيك في سوبر ماركت البركة، دي عروض النهاردة", "Welcome to Al Baraka Supermarket. Here are today's offers") + "</h1></div>" +
        '<div class="hero__meta"><span>' + t("تحديث العروض: ", "Offers updated: ") + "<b>" + t("كل يوم الصبح", "every morning") + "</b></span><span>·</span>" +
          "<span>" + t("الفرع مفتوح لحد ", "Open until ") + "<b>" + t("١٢ بالليل", "midnight") + "</b></span></div></div>" +
      '<div class="carousel" id="carousel"><div class="carousel__view"><div class="carousel__track" id="track">' + slides + "</div></div>" +
        '<button class="carousel__nav carousel__nav--prev" type="button" data-slide-prev aria-label="' + t("العرض السابق", "Previous offer") + '">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m10 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button class="carousel__nav carousel__nav--next" type="button" data-slide-next aria-label="' + t("العرض اللي بعده", "Next offer") + '">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<div class="carousel__dots" id="dots">' + dots + "</div></div>" +
      '<div class="perks">' +
        '<div class="perk"><span class="perk__ic">' + icon("truck", 19) + "</span><div><b>" + t("توصيل في ٤٥ دقيقة", "45-minute delivery") + "</b><span>" + t("داخل المنصورة", "inside Mansoura") + "</span></div></div>" +
        '<div class="perk"><span class="perk__ic">' + icon("card", 19) + "</span><div><b>" + t("إنستاباي أو واتساب", "InstaPay or WhatsApp") + "</b><span>" + t("زي ما يريحك", "whatever suits you") + "</span></div></div>" +
        '<div class="perk"><span class="perk__ic">' + icon("basket", 19) + "</span><div><b>" + t("توصيل مجاني", "Free delivery") + "</b><span>" + t("للطلبات فوق ٢٥٠ ج.م", "on orders over 250 EGP") + "</span></div></div>" +
        '<div class="perk"><span class="perk__ic">' + icon("leaf", 19) + "</span><div><b>" + t("طازة كل يوم", "Fresh every day") + "</b><span>" + t("وردية الصبح", "morning delivery") + "</span></div></div>" +
      "</div></section>";
  }

  /* ---------- خطوات الطلب ---------- */
  function stepsSection() {
    var steps = B.steps.map(function (s) {
      return '<div class="step"><p class="step__n">' + (S.lang === "en" ? s.nEn : s.n) + "</p><h3>" +
        esc(S.lang === "en" ? s.titleEn : s.title) + "</h3><p>" + esc(S.lang === "en" ? s.bodyEn : s.body) + "</p></div>";
    }).join("");
    return '<section class="sect wrap" id="how"><div class="order">' +
      '<div class="order__head"><p class="order__label">' + t("الطلب والتوصيل", "Ordering and delivery") + "</p>" +
        '<h2 class="order__title">' + t("تطلب إزاي؟ تلات خطوات وبيوصلك", "How to order: three steps and it is at your door") + "</h2>" +
        '<p class="order__sub">' + t("الطلب بيوصلك في خلال ٤٥ دقيقة داخل المنصورة. التوصيل ١٥ ج.م، ومجاني لو الطلب فوق ٢٥٠ ج.م.",
          "We deliver inside Mansoura within 45 minutes. Delivery is 15 EGP, free on orders over 250 EGP.") + "</p></div>" +
      '<div class="steps">' + steps + "</div>" +
      '<div class="paybox"><div class="pay"><h3><span class="pay__ic">' + icon("card", 18) + "</span> " + t("الدفع بإنستاباي", "Paying by InstaPay") + "</h3>" +
        "<p>" + t("حوّل المبلغ على العنوان ده، وبعدها ابعت صورة التحويل على واتساب المتجر واكتب رقم الطلب. الطلب بيخرج أول ما التحويل يتأكد.",
          "Transfer the amount to this address, then send the receipt to the store on WhatsApp with your order number. The order leaves as soon as the transfer clears.") + "</p>" +
        '<div class="pay__id"><code>' + esc(B.brand.instapay) + '</code><button class="copy" type="button" data-copy="' + esc(B.brand.instapay) + '">' + t("انسخ", "Copy") + "</button></div></div>" +
        '<div class="pay pay--wa"><h3><span class="pay__ic">' + icon("phone", 18) + "</span> " + t("أو كلّمنا واتساب", "Or talk to us on WhatsApp") + "</h3>" +
        "<p>" + t("تبعتلنا الطلب على واتساب ونتفق معاك على طريقة الدفع والتوصيل.", "Send the order on WhatsApp and we will agree the payment and delivery with you.") + "</p>" +
        '<a class="btn btn--wa btn--block" style="margin-top:12px" href="https://wa.me/' + B.brand.whatsapp + "?text=" +
        encodeURIComponent(t("السلام عليكم، عايز أطلب من سوبر ماركت البركة", "Hello, I would like to order from Al Baraka Supermarket")) +
        '" target="_blank" rel="noopener">' + t("افتح واتساب المتجر", "Open WhatsApp") + "</a></div></div>" +
      "</div></section>";
  }

  /* ---------- زيارة الفرع ---------- */
  function visitSection() {
    return '<section class="sect wrap"><div class="visit">' +
      '<div class="visit__img"><img src="assets/img/storefront.webp" alt="' + t("واجهة سوبر ماركت البركة بالليل", "The Al Baraka Supermarket front at night") + '" loading="lazy" width="1400" height="788"></div>' +
      '<div class="visit__body"><h2 class="visit__title">' + t("تعالى الفرع، أو خلّينا نوصّلك", "Come to the shop, or let us come to you") + "</h2>" +
        '<ul class="visit__list">' +
          '<li><span class="visit__ic">' + icon("pin", 18) + "</span><div><b>" + t("العنوان", "Address") + "</b>" + esc(t(B.brand.address, B.brand.addressEn)) + "</div></li>" +
          '<li><span class="visit__ic">' + icon("clock", 18) + "</span><div><b>" + t("المواعيد", "Opening hours") + "</b>" + esc(t(B.brand.hours, B.brand.hoursEn)) + "</div></li>" +
          '<li><span class="visit__ic">' + icon("phone", 18) + "</span><div><b>" + t("التليفون والواتساب", "Phone and WhatsApp") + "</b>" + t(B.brand.phoneAr, B.brand.phone) + "</div></li>" +
          '<li><span class="visit__ic">' + icon("basket", 18) + "</span><div><b>" + t("الطلب", "Ordering") + "</b>" + t("الطلب أونلاين والتوصيل لحد باب البيت في ٤٥ دقيقة جوّه المنصورة.", "Order online and we deliver to your door in 45 minutes inside Mansoura.") + "</div></li>" +
        "</ul>" +
        '<div class="visit__btns"><a class="btn btn--primary" href="tel:+20' + B.brand.phone.slice(1) + '">' + t("اتصل بالفرع", "Call the shop") + "</a>" +
          '<a class="btn btn--ghost" href="#/categories">' + t("اتفرج على الأقسام", "Browse the aisles") + "</a></div>" +
      "</div></div></section>";
  }

  window.BARAKA_VIEWS = { STATUS: STATUS, FLOW: FLOW, stLabel: stLabel, nextLabel: nextLabel, payLabel: payLabel,
    when: when, statusPill: statusPill, track: track, paintTop: paintTop, paintHead: paintHead, paintFoot: paintFoot,
    productCard: productCard, categoryCard: categoryCard, carousel: carousel, stepsSection: stepsSection, visitSection: visitSection };
})();
