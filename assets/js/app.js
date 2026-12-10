/* سوبر ماركت البركة — الصفحات والتوجيه */
(function () {
  "use strict";
  var U = window.BARAKA_UI, V = window.BARAKA_VIEWS, B = U.B, S = U.S;
  var t = U.t, esc = U.esc, icon = U.icon, money = U.money, num = U.num;
  var pName = U.pName, pUnit = U.pUnit, cName = U.cName, cNote = U.cNote, byId = U.byId, catById = U.catById;
  var $ = U.$, $$ = U.$$;
  var main = $("#main");
  var STATUS = V.STATUS;

  /* ---------- الرئيسية ---------- */
  function viewHome() {
    var blocks = B.categories.map(function (c) {
      var ps = B.products.filter(function (p) { return p.cat === c.id; });
      return '<div class="catblock"><div class="catblock__head">' +
        '<span class="catblock__ic cat__ic--' + c.id + '">' + icon(c.icon, 20) + "</span>" +
        '<div><p class="catblock__t">' + esc(cName(c)) + '</p><p class="catblock__n">' +
          t(num(ps.length) + " منتج · ", num(ps.length) + " products · ") + esc(cNote(c)) + "</p></div>" +
        '<a class="catblock__more" href="#/c/' + c.id + '">' + t("كل القسم", "Whole aisle") + ' <span aria-hidden="true">←</span></a></div>' +
        '<div class="prods">' + ps.slice(0, 4).map(V.productCard).join("") + "</div></div>";
    }).join("");

    return V.carousel() +
      '<section class="sect wrap"><div class="sect__head"><div><p class="sect__label">' + t("أقسام المتجر", "The aisles") + "</p>" +
        '<h2 class="sect__title">' + t("كل حاجة في البيت، في مكان واحد", "Everything for the house, in one place") + "</h2>" +
        '<p class="sect__sub">' + t("سبعة أقسام بتغطي المطبخ كله: من الخضار واللبن والجبن لحد الحلاوة والآيس كريم والمنظفات.",
          "Seven aisles covering the whole kitchen, from produce, milk and cheese to halva, ice cream and cleaning.") + "</p></div>" +
        '<a class="sect__link" href="#/categories">' + t("شوف كل الأقسام", "See all aisles") + ' <span aria-hidden="true">←</span></a></div>' +
        '<div class="cats">' + B.categories.map(V.categoryCard).join("") + "</div></section>" +
      '<section class="sect wrap"><div class="sect__head"><div><p class="sect__label">' + t("الأقسام والأسعار", "Aisles and prices") + "</p>" +
        '<h2 class="sect__title">' + t("اللي عندنا النهاردة، بأسعاره", "What we have today, with prices") + "</h2>" +
        '<p class="sect__sub">' + t("الأسعار محدّثة، واللي عليه «عرض» سعره نازل النهاردة.", "Prices are current, and anything marked offer is reduced today.") + "</p></div>" +
        '<a class="sect__link" href="#/offers">' + t("عروض النهاردة", "Today's offers") + ' <span aria-hidden="true">←</span></a></div>' +
        blocks + "</section>" + V.stepsSection() + V.visitSection();
  }

  function viewCategories() {
    return '<section class="page wrap"><nav class="crumbs" aria-label="' + t("مسار الصفحة", "Breadcrumb") + '">' +
      '<a href="#/">' + t("الرئيسية", "Home") + '</a><span>/</span><span>' + t("الأقسام", "Aisles") + "</span></nav>" +
      '<div class="page__head"><div><h1 class="page__title">' + t("أقسام المتجر", "The aisles") + "</h1>" +
        '<p class="page__sub">' + t(num(B.categories.length) + " أقسام، و" + num(B.products.length) + " منتج بأسعارهم.",
          num(B.categories.length) + " aisles and " + num(B.products.length) + " products with prices.") + "</p></div></div>" +
      '<div class="cats">' + B.categories.map(V.categoryCard).join("") + "</div>" + V.visitSection() + "</section>";
  }

  function viewCategory(id) {
    var c = catById(id);
    if (!c) return viewNotFound();
    var ps = B.products.filter(function (p) { return p.cat === id; });
    return '<section class="page wrap"><nav class="crumbs" aria-label="' + t("مسار الصفحة", "Breadcrumb") + '">' +
      '<a href="#/">' + t("الرئيسية", "Home") + '</a><span>/</span><a href="#/categories">' + t("الأقسام", "Aisles") + "</a><span>/</span><span>" + esc(cName(c)) + "</span></nav>" +
      '<div class="page__head"><div><h1 class="page__title">' + icon(c.icon, 22) + " " + esc(cName(c)) + "</h1>" +
        '<p class="page__sub">' + t(num(ps.length) + " منتج · " + cNote(c) + " · التوصيل في ٤٥ دقيقة",
          num(ps.length) + " products · " + cNote(c) + " · delivered in 45 minutes") + "</p></div>" +
        '<a class="btn btn--ghost btn--sm" href="#/cart">' + t("السلة", "Cart") + " (" + num(U.cartCount()) + ")</a></div>" +
      '<div class="prods">' + ps.map(V.productCard).join("") + "</div>" +
      '<p class="note note--info" style="margin-top:22px">' + t("لو حاجة مش لاقيها، كلّمنا على واتساب ونجهزهالك. بنجيب أي طلب من المخزن في نفس اليوم.",
        "If you cannot find something, message us on WhatsApp and we will sort it. We bring any order from the store room the same day.") + "</p>" + V.visitSection() + "</section>";
  }

  function viewOffers() {
    var tagged = B.products.filter(function (p) { return p.tag; });
    var cards = B.offers.map(function (o) {
      return '<a class="cat" href="' + o.href + '"><div class="cat__img" style="aspect-ratio:16/9">' +
        '<img src="' + o.img + '" alt="" loading="lazy" width="800" height="450"></div>' +
        '<div class="cat__body"><p class="cat__count">' + esc(S.lang === "en" ? o.kickerEn : o.kicker) + "</p>" +
        '<p class="cat__name" style="font-size:16px">' + esc(S.lang === "en" ? o.titleEn : o.title) + "</p>" +
        '<p class="cat__note" style="margin-top:6px">' + esc(S.lang === "en" ? o.subEn : o.sub) + "</p></div></a>";
    }).join("");
    return '<section class="page wrap"><nav class="crumbs" aria-label="' + t("مسار الصفحة", "Breadcrumb") + '">' +
      '<a href="#/">' + t("الرئيسية", "Home") + '</a><span>/</span><span>' + t("العروض", "Offers") + "</span></nav>" +
      '<div class="page__head"><div><h1 class="page__title">' + t("عروض النهاردة", "Today's offers") + "</h1>" +
        '<p class="page__sub">' + t("العروض بتتغيّر كل يوم الصبح، وبتفضل لحد آخر اليوم أو لحد ما الكمية تخلص.",
          "The offers change every morning and last until the end of the day or while stock does.") + "</p></div></div>" +
      '<div class="cats" style="grid-template-columns:repeat(2,minmax(0,1fr))">' + cards + "</div>" +
      '<div class="sect__head" style="margin-top:34px"><div><p class="sect__label">' + t("منتجات عليها عرض", "Reduced today") + "</p>" +
        '<h2 class="sect__title">' + t("الأسعار المخفّضة النهاردة", "Today's reduced prices") + "</h2></div></div>" +
      '<div class="prods">' + tagged.map(V.productCard).join("") + "</div></section>" + V.stepsSection();
  }

  function viewSearch(term) {
    var q = (term || "").trim().toLowerCase();
    var hits = B.products.filter(function (p) {
      var c = catById(p.cat) || {};
      return (p.name + " " + (p.nameEn || "") + " " + p.unit + " " + (p.unitEn || "") + " " + c.name + " " + (c.nameEn || "")).toLowerCase().indexOf(q) !== -1;
    });
    return '<section class="page wrap"><nav class="crumbs"><a href="#/">' + t("الرئيسية", "Home") + '</a><span>/</span><span>' + t("بحث", "Search") + "</span></nav>" +
      '<div class="page__head"><div><h1 class="page__title">' + t("نتيجة البحث عن «", "Results for “") + esc(term) + "»</h1>" +
        '<p class="page__sub">' + t(num(hits.length) + " منتج", num(hits.length) + (hits.length === 1 ? " product" : " products")) + "</p></div></div>" +
      (hits.length ? '<div class="prods">' + hits.map(V.productCard).join("") + "</div>"
        : '<div class="panel"><div class="empty"><div class="empty__ic">' + icon("search", 34) + "</div><h3>" + t("مفيش منتج بالاسم ده", "Nothing matches that") + "</h3>" +
          "<p>" + t("جرّب كلمة تانية، أو كلّمنا على واتساب ونجيبه لك.", "Try another word, or message us on WhatsApp and we will get it.") + "</p></div></div>") +
      "</section>";
  }

  function viewNotFound() {
    return '<section class="page wrap"><div class="panel"><div class="empty"><div class="empty__ic">' + icon("basket", 34) + "</div>" +
      "<h3>" + t("الصفحة مش موجودة", "Page not found") + "</h3><p>" + t("يمكن اللينك قديم. ارجع للرئيسية.", "The link may be old. Head back home.") + "</p>" +
      '<a class="btn btn--primary btn--sm" style="margin-top:14px" href="#/">' + t("الرئيسية", "Home") + "</a></div></div></section>";
  }

  /* ---------- السلة ---------- */
  function viewCart() {
    var tt = U.totals();
    if (!tt.lines.length) {
      return '<section class="page wrap"><nav class="crumbs"><a href="#/">' + t("الرئيسية", "Home") + '</a><span>/</span><span>' + t("السلة", "Cart") + "</span></nav>" +
        '<div class="panel"><div class="empty"><div class="empty__ic">' + icon("basket", 34) + "</div><h3>" + t("السلة فاضية", "Your cart is empty") + "</h3>" +
        "<p>" + t("اختار من الأقسام اللي تحت وابدأ الطلب.", "Pick something from the aisles and start your order.") + "</p>" +
        '<a class="btn btn--primary btn--sm" style="margin-top:14px" href="#/categories">' + t("اتفرج على الأقسام", "Browse the aisles") + "</a></div></div></section>";
    }
    var rows = tt.lines.map(function (l) {
      return '<div class="citem"><span class="citem__ic">' + icon((catById(l.p.cat) || {}).icon, 20) + "</span>" +
        '<div><p class="citem__name">' + esc(pName(l.p)) + '</p><p class="citem__unit">' + esc(pUnit(l.p)) + " · " + money(l.p.price) + "</p></div>" +
        '<div class="qty"><button type="button" data-qty="' + l.p.id + '" data-step="-1" aria-label="' + t("قلّل", "Decrease") + '">−</button>' +
          "<span>" + num(l.qty) + "</span>" +
          '<button type="button" data-qty="' + l.p.id + '" data-step="1" aria-label="' + t("زوّد", "Increase") + '">+</button></div>' +
        '<p class="citem__price">' + money(l.p.price * l.qty) + "</p>" +
        '<button class="citem__del" type="button" data-del="' + l.p.id + '" aria-label="' + esc(t("امسح ", "Remove ") + pName(l.p)) + '">✕</button></div>';
    }).join("");

    var loyalty = "";
    if (S.user && S.user.loyalty) {
      if (tt.discount > 0) loyalty = '<p class="sum__hint">' + t("عرض العميل الدايم اتفعّل: خصم " + money(tt.discount) + " على الطلب.",
        "Regular-customer offer applied: " + money(tt.discount) + " off this order.") + "</p>";
      else if (tt.subtotal < 300) loyalty = '<p class="sum__hint">' + t("عرض العميل الدايم: زوّد " + money(300 - tt.subtotal) + " وتاخد خصم ١٠٪ على الطلب كله.",
        "Regular-customer offer: add " + money(300 - tt.subtotal) + " and get 10% off the whole order.") + "</p>";
    }
    var feeHint = tt.fee === 0
      ? '<p class="sum__hint">' + t("التوصيل مجاني لأن الطلب فوق " + money(B.brand.delivery.freeOver) + ".", "Delivery is free because the order is over " + money(B.brand.delivery.freeOver) + ".") + "</p>"
      : '<p class="sum__hint">' + t("لو زوّدت " + money(B.brand.delivery.freeOver - tt.subtotal) + " التوصيل يبقى مجاني.", "Add " + money(B.brand.delivery.freeOver - tt.subtotal) + " more and delivery is free.") + "</p>";

    var pre = S.user && S.user.role === "customer" ? S.user : null;
    var addr = pre ? (S.lang === "en" ? "12 El Teraa St., third floor, Mansoura" : "شارع الترعة، عمارة ١٢، الدور التالت، المنصورة") : "";
    return '<section class="page wrap"><nav class="crumbs"><a href="#/">' + t("الرئيسية", "Home") + '</a><span>/</span><span>' + t("السلة", "Cart") + "</span></nav>" +
      '<div class="page__head"><div><h1 class="page__title">' + t("سلة الطلبات", "Your cart") + "</h1>" +
        '<p class="page__sub">' + t(num(U.cartCount()) + " منتج · التوصيل في ٤٥ دقيقة داخل المنصورة",
          num(U.cartCount()) + " items · delivered in 45 minutes inside Mansoura") + "</p></div>" +
        '<a class="btn btn--ghost btn--sm" href="#/categories">' + t("زوّد حاجة تانية", "Add something else") + "</a></div>" +
      '<div class="grid-2"><div>' +
        '<div class="panel"><div class="panel__head"><p class="panel__title">' + t("الطلب", "Order") + '</p></div><div class="panel__body"><div class="cartlist">' + rows + "</div></div></div>" +
        '<div class="panel" style="margin-top:18px"><div class="panel__head"><p class="panel__title">' + t("بيانات التوصيل والدفع", "Delivery and payment") + '</p></div><div class="panel__body"><form id="checkout">' +
          '<div class="fields-2">' +
            '<div class="field"><label for="ck-name">' + t("الاسم", "Name") + '</label><input id="ck-name" name="name" required value="' + esc(pre ? U.uName(pre) : "") + '" placeholder="' + t("اسمك", "Your name") + '"></div>' +
            '<div class="field"><label for="ck-phone">' + t("رقم الموبايل", "Mobile number") + '</label><input id="ck-phone" name="phone" required inputmode="tel" value="' + esc(pre ? pre.phone : "") + '" placeholder="01xxxxxxxxx"></div></div>' +
          '<div class="field"><label for="ck-addr">' + t("العنوان بالتفصيل", "Full address") + '</label><textarea id="ck-addr" name="address" required placeholder="' +
            t("الشارع، رقم العمارة، الدور، علامة مميزة", "Street, building number, floor, a landmark") + '">' + esc(addr) + "</textarea></div>" +
          '<div class="field"><label for="ck-notes">' + t("ملاحظات (اختياري)", "Notes (optional)") + '</label><input id="ck-notes" name="notes" placeholder="' +
            t("مثال: من غير كيس بلاستيك، اتصل قبل الوصول", "e.g. no plastic bag, call before you arrive") + '"></div>' +
          '<div class="field"><label>' + t("طريقة الدفع", "Payment method") + '</label><div class="paychoice">' +
            '<label class="payopt is-on"><input type="radio" name="pay" value="instapay" checked><span><span class="payopt__t">' + t("إنستاباي", "InstaPay") + '</span>' +
              '<span class="payopt__d">' + t("تحوّل على " + B.brand.instapay + " وتبعت صورة التحويل على واتساب", "Transfer to " + B.brand.instapay + " and send the receipt on WhatsApp") + "</span></span></label>" +
            '<label class="payopt"><input type="radio" name="pay" value="whatsapp"><span><span class="payopt__t">' + t("واتساب / عند التسليم", "WhatsApp / on delivery") + '</span>' +
              '<span class="payopt__d">' + t("نكلمك على واتساب ونأكد الطلب، والدفع عند الاستلام", "We confirm on WhatsApp and you pay on delivery") + "</span></span></label>" +
          "</div></div>" +
          '<button class="btn btn--primary btn--block" type="submit" style="margin-top:6px">' + t("أكّد الطلب · " + money(tt.total), "Place order · " + money(tt.total)) + "</button>" +
          '<p class="field__hint" style="margin-top:10px">' + t("بالضغط على «أكّد الطلب» الطلب بيوصل للفرع على طول، وبيبدأ التحضير.",
            "When you place the order it goes straight to the shop and packing starts.") + "</p></form></div></div></div>" +
      '<aside class="panel sticky"><div class="panel__head"><p class="panel__title">' + t("ملخص الطلب", "Order summary") + '</p></div><div class="panel__body"><div class="sum">' +
        '<div class="sum__row"><span>' + t("الإجمالي قبل التوصيل", "Items total") + "</span><b>" + money(tt.subtotal) + "</b></div>" +
        '<div class="sum__row"><span>' + t("التوصيل", "Delivery") + "</span><b>" + (tt.fee === 0 ? t("مجاني", "Free") : money(tt.fee)) + "</b></div>" +
        (tt.discount ? '<div class="sum__row"><span>' + t("خصم العميل الدايم", "Regular-customer discount") + "</span><b>− " + money(tt.discount) + "</b></div>" : "") +
        '<div class="sum__row sum__row--total"><span>' + t("الإجمالي", "Total") + "</span><span>" + money(tt.total) + "</span></div></div>" + feeHint + loyalty +
        '<p class="field__hint" style="margin-top:14px">' + t("الطلب بيوصلك في خلال ٤٥ دقيقة. لو حاجة ناقصة، بنكلمك قبل ما الطلب يخرج.",
          "Your order arrives within 45 minutes. If something is out of stock we call you before it leaves.") + "</p></div></aside></div></section>";
  }

  function placeOrder(form) {
    var tt = U.totals();
    if (!tt.lines.length) return;
    var d = new FormData(form);
    var maxN = S.orders.reduce(function (m, o) {
      var n = parseInt(String(o.code).replace(/\D/g, ""), 10);
      return isNaN(n) ? m : Math.max(m, n);
    }, 1050);
    var order = {
      code: "BR-" + (maxN + 1),
      customerId: S.user ? S.user.id : "guest",
      name: String(d.get("name") || "").trim(),
      phone: String(d.get("phone") || "").trim(),
      address: String(d.get("address") || "").trim(),
      notes: String(d.get("notes") || "").trim(),
      items: tt.lines.map(function (l) { return { id: l.p.id, name: l.p.name, nameEn: l.p.nameEn, unit: l.p.unit, unitEn: l.p.unitEn, price: l.p.price, qty: l.qty }; }),
      subtotal: tt.subtotal, fee: tt.fee, discount: tt.discount, total: tt.total,
      payment: String(d.get("pay") || "instapay"), status: "received", ready: false, createdAt: new Date().toISOString()
    };
    S.orders.unshift(order);
    U.saveOrders();
    S.cart = {}; U.saveCart();
    location.hash = "#/order/" + order.code;
  }

  /* ---------- تأكيد الطلب ---------- */
  function viewOrder(code) {
    var o = S.orders.filter(function (x) { return x.code === code; })[0];
    if (!o) return viewNotFound();
    function iName(i) { return S.lang === "en" && i.nameEn ? i.nameEn : i.name; }
    var items = o.items.map(function (i) {
      return '<div class="done__row"><span>' + esc(iName(i)) + " × " + num(i.qty) + "</span><b>" + money(i.price * i.qty) + "</b></div>";
    }).join("");
    var payNote = o.payment === "instapay"
      ? '<div class="note">' + t("حوّل " + money(o.total) + " على إنستاباي: <b>" + esc(B.brand.instapay) + "</b>. وبعدها ابعت صورة التحويل على واتساب واكتب رقم الطلب <b>" + o.code + "</b>. الطلب بيخرج أول ما التحويل يتأكد.",
          "Transfer " + money(o.total) + " on InstaPay to <b>" + esc(B.brand.instapay) + "</b>, then send the receipt on WhatsApp with order number <b>" + o.code + "</b>. The order leaves as soon as the transfer clears.") + "</div>"
      : '<div class="note note--info">' + t("طلبك محتاج تأكيد على واتساب. اضغط الزرار تحت وهنبعتلك تفاصيل الطلب، والدفع عند التسليم.",
        "Your order needs confirming on WhatsApp. Tap the button below and we will send the details; you pay on delivery.") + "</div>";
    var waText = t("السلام عليكم، طلب رقم " + o.code + " من سوبر ماركت البركة:\n", "Hello, order " + o.code + " from Al Baraka Supermarket:\n") +
      o.items.map(function (i) { return "- " + iName(i) + " × " + i.qty; }).join("\n") +
      "\n" + t("الإجمالي: ", "Total: ") + money(o.total) + "\n" + t("الاسم: ", "Name: ") + o.name + "\n" + t("العنوان: ", "Address: ") + U.addr(o);
    return '<section class="page wrap"><div class="done"><div class="done__ic" aria-hidden="true">✓</div>' +
      '<h1 class="done__t">' + t("وصلنا طلبك", "We have your order") + "</h1>" +
      '<p class="done__d">' + t("طلب رقم ", "Order ") + "<b>" + o.code + "</b> · " + V.statusPill(o.status) + "</p>" +
      '<div class="panel done__box"><div class="panel__body">' + payNote +
        '<div class="done__row"><span>' + t("الاسم", "Name") + "</span><b>" + esc(o.name) + "</b></div>" +
        '<div class="done__row"><span>' + t("الموبايل", "Mobile") + '</span><b dir="ltr">' + esc(o.phone) + "</b></div>" +
        '<div class="done__row"><span>' + t("العنوان", "Address") + "</span><b>" + esc(U.addr(o)) + "</b></div>" +
        '<div class="done__row"><span>' + t("الدفع", "Payment") + "</span><b>" + V.payLabel(o.payment) + "</b></div>" + items +
        '<div class="done__row"><span>' + t("التوصيل", "Delivery") + "</span><b>" + (o.fee ? money(o.fee) : t("مجاني", "Free")) + "</b></div>" +
        (o.discount ? '<div class="done__row"><span>' + t("خصم العميل الدايم", "Regular-customer discount") + "</span><b>− " + money(o.discount) + "</b></div>" : "") +
        '<div class="done__row" style="font-size:16px"><span>' + t("الإجمالي", "Total") + "</span><b>" + money(o.total) + "</b></div></div></div>" +
      '<div class="done__acts"><a class="btn btn--wa" href="https://wa.me/' + B.brand.whatsapp + "?text=" + encodeURIComponent(waText) + '" target="_blank" rel="noopener">' +
        t("ابعت الطلب على واتساب", "Send the order on WhatsApp") + "</a>" +
        '<a class="btn btn--ghost" href="#/account">' + t("تابع الطلب من حسابي", "Track it in my account") + "</a>" +
        '<a class="btn btn--primary" href="#/">' + t("كمّل تسوق", "Keep shopping") + "</a></div></div></section>";
  }

  window.BARAKA_PAGES = { viewHome: viewHome, viewCategories: viewCategories, viewCategory: viewCategory, viewOffers: viewOffers,
    viewSearch: viewSearch, viewNotFound: viewNotFound, viewCart: viewCart, placeOrder: placeOrder, viewOrder: viewOrder };
})();
