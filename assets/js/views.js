/* سوبر ماركت البركة — الصفحات والتوجيه */
(function () {
  "use strict";
  var U = window.BARAKA_UI, B = window.BARAKA, S = U.S;
  var money = U.money, esc = U.esc, byId = U.byId, catById = U.catById;
  var productCard = U.productCard, toast = U.toast;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var main = $("#main");

  var STATUS = {
    received: { label: "تم استلام الطلب", pill: "received", next: "paid", nextLabel: "تأكيد الدفع" },
    paid:     { label: "تم تأكيد الدفع", pill: "paid", next: "out", nextLabel: "خرج للتوصيل" },
    out:      { label: "في الطريق إليك", pill: "out", next: "done", nextLabel: "تم التسليم" },
    done:     { label: "تم التسليم", pill: "done", next: null }
  };
  var FLOW = ["received", "paid", "out", "done"];

  function when(iso) {
    var d = new Date(iso), now = new Date();
    var same = d.toDateString() === now.toDateString();
    var t = d.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
    if (same) return "النهاردة " + t;
    var y = new Date(now.getTime() - 86400000);
    if (d.toDateString() === y.toDateString()) return "امبارح " + t;
    return d.toLocaleDateString("ar-EG", { day: "numeric", month: "long" }) + " · " + t;
  }
  function statusPill(st) { var s = STATUS[st] || STATUS.received; return '<span class="pill pill--' + s.pill + '">' + s.label + "</span>"; }
  function payLabel(p) { return p === "instapay" ? "إنستاباي" : "واتساب / عند التسليم"; }

  function track(st) {
    var idx = FLOW.indexOf(st);
    return '<div class="track">' + FLOW.map(function (k, i) {
      return '<div class="track__step' + (i <= idx ? " is-done" : "") + '">' +
        '<span class="track__dot">' + (i <= idx ? "✓" : "") + "</span>" +
        '<span class="track__lbl">' + STATUS[k].label + "</span></div>";
    }).join("") + "</div>";
  }

  /* ---------------- السلة ---------------- */
  function viewCart() {
    var t = U.totals();
    if (!t.lines.length) {
      return '<section class="page wrap"><nav class="crumbs"><a href="#/">الرئيسية</a><span>/</span><span>السلة</span></nav>' +
        '<div class="panel"><div class="empty"><div class="empty__ic">' + U.icon("basket",34) + '</div><h3>السلة فاضية</h3>' +
        '<p>اختار من الأقسام اللي تحت وابدأ الطلب.</p>' +
        '<a class="btn btn--primary btn--sm" style="margin-top:14px" href="#/categories">اتفرج على الأقسام</a></div></div></section>';
    }
    var rows = t.lines.map(function (l) {
      return '<div class="citem">' +
        '<span class="citem__ic">' + U.icon((U.catById(l.p.cat)||{}).icon, 20) + "</span>" +
        '<div><p class="citem__name">' + esc(l.p.name) + '</p><p class="citem__unit">' + esc(l.p.unit) + " · " + money(l.p.price) + "</p></div>" +
        '<div class="qty"><button type="button" data-qty="' + l.p.id + '" data-step="-1" aria-label="قلّل">−</button>' +
          "<span>" + l.qty + "</span>" +
          '<button type="button" data-qty="' + l.p.id + '" data-step="1" aria-label="زوّد">+</button></div>' +
        '<p class="citem__price">' + money(l.p.price * l.qty) + "</p>" +
        '<button class="citem__del" type="button" data-del="' + l.p.id + '" aria-label="امسح ' + esc(l.p.name) + '">✕</button>' +
      "</div>";
    }).join("");

    var loyaltyHint = "";
    if (S.user && S.user.loyalty) {
      if (t.discount > 0) loyaltyHint = '<p class="sum__hint">عرض العميل الدايم اتفعّل: خصم ' + money(t.discount) + " على الطلب.</p>";
      else if (t.subtotal < 300) loyaltyHint = '<p class="sum__hint">عرض العميل الدايم: زوّد ' + money(300 - t.subtotal) + " وتاخد خصم ١٠٪ على الطلب كله.</p>";
    }
    var feeHint = t.fee === 0 ? '<p class="sum__hint">التوصيل مجاني لأن الطلب فوق ' + money(B.brand.delivery.freeOver) + ".</p>"
      : '<p class="sum__hint">لو زوّدت ' + money(B.brand.delivery.freeOver - t.subtotal) + " التوصيل يبقى مجاني.</p>";

    var pre = S.user && S.user.role === "customer" ? S.user : null;
    return '' +
      '<section class="page wrap">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a><span>/</span><span>السلة</span></nav>' +
        '<div class="page__head"><div><h1 class="page__title">سلة الطلبات</h1>' +
          '<p class="page__sub">' + U.cartCount() + " منتج · التوصيل في ٤٥ دقيقة داخل المنصورة</p></div>" +
          '<a class="btn btn--ghost btn--sm" href="#/categories">زوّد حاجة تانية</a></div>' +
        '<div class="grid-2">' +
          '<div>' +
            '<div class="panel"><div class="panel__head"><p class="panel__title">الطلب</p></div>' +
              '<div class="panel__body"><div class="cartlist">' + rows + "</div></div></div>" +
            '<div class="panel" style="margin-top:18px"><div class="panel__head"><p class="panel__title">بيانات التوصيل والدفع</p></div>' +
              '<div class="panel__body"><form id="checkout">' +
                '<div class="fields-2">' +
                  '<div class="field"><label for="ck-name">الاسم</label><input id="ck-name" name="name" required value="' + esc(pre ? pre.name : "") + '" placeholder="اسمك"></div>' +
                  '<div class="field"><label for="ck-phone">رقم الموبايل</label><input id="ck-phone" name="phone" required inputmode="tel" value="' + esc(pre ? pre.phone : "") + '" placeholder="01xxxxxxxxx"></div>' +
                "</div>" +
                '<div class="field"><label for="ck-addr">العنوان بالتفصيل</label><textarea id="ck-addr" name="address" required placeholder="الشارع، رقم العمارة، الدور، علامة مميزة">' + esc(pre ? "شارع الترعة، عمارة ١٢، الدور التالت — المنصورة" : "") + "</textarea></div>" +
                '<div class="field"><label for="ck-notes">ملاحظات (اختياري)</label><input id="ck-notes" name="notes" placeholder="مثال: من غير كيس بلاستيك، اتصل قبل الوصول"></div>' +
                '<div class="field"><label>طريقة الدفع</label>' +
                  '<div class="paychoice">' +
                    '<label class="payopt is-on"><input type="radio" name="pay" value="instapay" checked>' +
                      '<span><span class="payopt__t">إنستاباي</span><span class="payopt__d">تحوّل على ' + esc(B.brand.instapay) + ' وتبعت صورة التحويل على واتساب</span></span></label>' +
                    '<label class="payopt"><input type="radio" name="pay" value="whatsapp">' +
                      '<span><span class="payopt__t">واتساب / عند التسليم</span><span class="payopt__d">نكلمك على واتساب ونأكد الطلب، والدفع عند الاستلام</span></span></label>' +
                  "</div></div>" +
                '<button class="btn btn--primary btn--block" type="submit" style="margin-top:6px">أكّد الطلب · ' + money(t.total) + "</button>" +
                '<p class="field__hint" style="margin-top:10px">بالضغط على «أكّد الطلب» الطلب بيوصل للفرع على طول، وبيبدأ التحضير.</p>' +
              "</form></div></div>" +
          "</div>" +
          '<aside class="panel sticky"><div class="panel__head"><p class="panel__title">ملخص الطلب</p></div>' +
            '<div class="panel__body"><div class="sum">' +
              '<div class="sum__row"><span>الإجمالي قبل التوصيل</span><b>' + money(t.subtotal) + "</b></div>" +
              '<div class="sum__row"><span>التوصيل</span><b>' + (t.fee === 0 ? "مجاني" : money(t.fee)) + "</b></div>" +
              (t.discount ? '<div class="sum__row"><span>خصم العميل الدايم</span><b>− ' + money(t.discount) + "</b></div>" : "") +
              '<div class="sum__row sum__row--total"><span>الإجمالي</span><span>' + money(t.total) + "</span></div>" +
            "</div>" + feeHint + loyaltyHint +
            '<p class="field__hint" style="margin-top:14px">الطلب بيوصلك في خلال ' + B.brand.delivery.minutes + " دقيقة. لو حاجة ناقصة، بنكلمك قبل ما الطلب يخرج.</p>" +
            "</div></aside>" +
        "</div>" +
      "</section>";
  }

  function placeOrder(form) {
    var t = U.totals();
    if (!t.lines.length) return;
    var data = new FormData(form);
    var maxN = S.orders.reduce(function (m, o) {
      var n = parseInt(String(o.code).replace(/\D/g, ""), 10);
      return isNaN(n) ? m : Math.max(m, n);
    }, 1050);
    var order = {
      code: "BR-" + (maxN + 1),
      customerId: S.user ? S.user.id : "guest",
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      address: String(data.get("address") || "").trim(),
      notes: String(data.get("notes") || "").trim(),
      items: t.lines.map(function (l) { return { id: l.p.id, name: l.p.name, unit: l.p.unit, price: l.p.price, qty: l.qty }; }),
      subtotal: t.subtotal, fee: t.fee, discount: t.discount, total: t.total,
      payment: String(data.get("pay") || "instapay"),
      status: "received", ready: false, createdAt: new Date().toISOString()
    };
    S.orders.unshift(order);
    U.saveOrders();
    S.cart = {}; U.saveCart();
    location.hash = "#/order/" + order.code;
  }

  /* ---------------- تأكيد الطلب ---------------- */
  function viewOrder(code) {
    var o = S.orders.filter(function (x) { return x.code === code; })[0];
    if (!o) return U.viewNotFound();
    var items = o.items.map(function (i) {
      return '<div class="done__row"><span>' + esc(i.name) + " × " + i.qty + '</span><b>' + money(i.price * i.qty) + "</b></div>";
    }).join("");
    var payNote = o.payment === "instapay"
      ? '<div class="note">حوّل ' + money(o.total) + " على إنستاباي: <b>" + esc(B.brand.instapay) + '</b> — وبعدها ابعت صورة التحويل على واتساب واكتب رقم الطلب <b>' + o.code + "</b>. الطلب بيخرج أول ما التحويل يتأكد.</div>"
      : '<div class="note note--info">طلبك محتاج تأكيد على واتساب. اضغط الزرار تحت وهنبعتلك تفاصيل الطلب، والدفع عند التسليم.</div>';
    var waText = "السلام عليكم، طلب رقم " + o.code + " من سوبر ماركت البركة:\n" +
      o.items.map(function (i) { return "- " + i.name + " × " + i.qty; }).join("\n") +
      "\nالإجمالي: " + money(o.total) + "\nالاسم: " + o.name + "\nالعنوان: " + o.address;
    return '' +
      '<section class="page wrap"><div class="done">' +
        '<div class="done__ic" aria-hidden="true">✓</div>' +
        '<h1 class="done__t">وصلنا طلبك</h1>' +
        '<p class="done__d">طلب رقم <b>' + o.code + "</b> — " + statusPill(o.status) + "</p>" +
        '<div class="panel done__box"><div class="panel__body">' +
          payNote +
          '<div class="done__row"><span>الاسم</span><b>' + esc(o.name) + "</b></div>" +
          '<div class="done__row"><span>الموبايل</span><b dir="ltr">' + esc(o.phone) + "</b></div>" +
          '<div class="done__row"><span>العنوان</span><b>' + esc(o.address) + "</b></div>" +
          '<div class="done__row"><span>الدفع</span><b>' + payLabel(o.payment) + "</b></div>" +
          items +
          '<div class="done__row"><span>التوصيل</span><b>' + (o.fee ? money(o.fee) : "مجاني") + "</b></div>" +
          (o.discount ? '<div class="done__row"><span>خصم العميل الدايم</span><b>− ' + money(o.discount) + "</b></div>" : "") +
          '<div class="done__row" style="font-size:16px"><span>الإجمالي</span><b>' + money(o.total) + "</b></div>" +
        "</div></div>" +
        '<div class="done__acts">' +
          '<a class="btn btn--wa" href="https://wa.me/' + B.brand.whatsapp + "?text=" + encodeURIComponent(waText) + '" target="_blank" rel="noopener">ابعت الطلب على واتساب</a>' +
          '<a class="btn btn--ghost" href="#/account">تابع الطلب من حسابي</a>' +
          '<a class="btn btn--primary" href="#/">كمّل تسوق</a>' +
        "</div>" +
      "</div></section>";
  }

  /* ---------------- الدخول ---------------- */
  function viewLogin() {
    var accounts = [
      { k: "c1", t: "حساب عميل", d: "أحمد سمير · عنده طلبات قديمة وحالة كل طلب", ic: "user" },
      { k: "a1", t: "حساب الإدارة", d: "إدارة البركة · بتتابع الطلبات وتغيّر حالتها", ic: "box" },
      { k: "s1", t: "حساب موظف الفرع", d: "محمود عبد الله · بيشوف الطلبات ويجهّزها", ic: "store" }
    ].map(function (a) {
      return '<button class="acc" type="button" data-login="' + a.k + '">' +
        '<span class="acc__av">' + U.icon(a.ic, 19) + "</span>" +
        '<span><span class="acc__t">' + a.t + '</span><span class="acc__d">' + a.d + "</span></span>" +
        '<span class="acc__go" aria-hidden="true">←</span></button>';
    }).join("");

    return '' +
      '<section class="page wrap"><div class="auth">' +
        '<div class="auth__card">' +
          '<h1 class="auth__title">ادخل على حسابك</h1>' +
          '<p class="auth__sub">اختار حساب من الحسابات الجاهزة على المتجر، وتشوف طلباتك أو تدير طلبات الفرع.</p>' +
          '<div class="accounts">' + accounts + "</div>" +
          '<div class="sep">أو اعمل حساب جديد</div>' +
          '<form id="signup">' +
            '<div class="field"><label for="su-name">الاسم</label><input id="su-name" name="name" required placeholder="اسمك"></div>' +
            '<div class="field"><label for="su-phone">رقم الموبايل</label><input id="su-phone" name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>' +
            '<div class="field"><label for="su-addr">العنوان</label><input id="su-addr" name="address" placeholder="الشارع والعمارة"></div>' +
            '<button class="btn btn--primary btn--block" type="submit">اعمل حساب وابدأ الطلب</button>' +
          "</form>" +
        "</div>" +
        '<aside class="auth__card" style="background:linear-gradient(160deg,#0d4a2e,#16643f);color:#fff;border:0">' +
          '<h2 class="auth__title" style="color:#fff">ليه تعمل حساب؟</h2>' +
          '<p class="auth__sub" style="color:rgba(255,255,255,.78)">الحساب بيخلّي الطلب أسرع، وبيخليك تشوف كل طلب وحالته في أي وقت.</p>' +
          '<ul class="visit__list" style="color:#eaf4ee">' +
            '<li><span class="visit__ic">' + U.icon("box",18) + '</span><div><p class="auth__li-t">سجل طلباتك</p><p class="auth__li-d">كل طلب بتاريخه وحالته من الاستلام لحد التسليم.</p></div></li>' +
            '<li><span class="visit__ic">' + U.icon("basket",18) + '</span><div><p class="auth__li-t">إعادة الطلب</p><p class="auth__li-d">ترجع تطلب نفس الحاجة بضغطة واحدة.</p></div></li>' +
            '<li><span class="visit__ic">' + U.icon("star",18) + '</span><div><p class="auth__li-t">عرض العميل الدايم</p><p class="auth__li-d">خصم ١٠٪ على الطلبات فوق ٣٠٠ ج.م للعملاء المنتظمين.</p></div></li>' +
          "</ul>" +
        "</aside>" +
      "</div></section>";
  }

  function loginAs(k) {
    var u = U.DEMO[k];
    if (!u) return;
    S.user = u; U.saveUser(); U.paintCart();
    toast("أهلا <b>" + esc(u.name) + "</b>");
    location.hash = u.role === "customer" ? "#/account" : (u.role === "admin" ? "#/admin" : "#/staff");
  }

  function logout() {
    S.user = null; U.saveUser(); U.paintCart();
    toast("خرجت من الحساب");
    location.hash = "#/";
  }

  /* ---------------- حساب العميل ---------------- */
  function viewAccount() {
    if (!S.user) { location.hash = "#/login"; return ""; }
    if (S.user.role === "admin") { location.hash = "#/admin"; return ""; }
    if (S.user.role === "staff") { location.hash = "#/staff"; return ""; }
    var mine = S.orders.filter(function (o) { return o.customerId === S.user.id; });
    var cards = mine.map(function (o) {
      return '<article class="order-card">' +
        '<div class="order-card__head"><span class="order-card__code">' + o.code + "</span>" +
          statusPill(o.status) + '<span class="order-card__date">' + when(o.createdAt) + "</span>" +
          '<span class="order-card__total">' + money(o.total) + "</span></div>" +
        '<div class="order-card__body">' +
          '<p class="order-card__items">' + o.items.map(function (i) { return esc(i.name) + " × " + i.qty; }).join(" · ") + "</p>" +
          track(o.status) +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">' +
            '<a class="btn btn--ghost btn--sm" href="#/order/' + o.code + '">تفاصيل الطلب</a>' +
            '<button class="btn btn--primary btn--sm" type="button" data-reorder="' + o.code + '">اطلب نفس الطلب تاني</button>' +
          "</div>" +
        "</div></article>";
    }).join("");
    return '' +
      '<section class="page wrap">' +
        '<div class="page__head"><div class="hello">' +
          '<span class="hello__av">' + esc(S.user.name.slice(0, 1)) + "</span>" +
          '<div><p class="hello__t">أهلا، ' + esc(S.user.name) + '</p><p class="hello__d">' + esc(S.user.phone) + " · عميل في البركة</p></div></div>" +
          '<button class="btn btn--ghost btn--sm" type="button" data-logout>خروج</button></div>' +
        '<div class="grid-2">' +
          "<div>" +
            '<div class="panel"><div class="panel__head"><p class="panel__title">طلباتي (' + mine.length + ")</p>" +
              '<a class="sect__link" href="#/categories">اطلب تاني <span aria-hidden="true">←</span></a></div>' +
              '<div class="panel__body"><div class="orders">' + (cards || '<div class="empty"><div class="empty__ic">' + U.icon("box",34) + '</div><h3>مفيش طلبات لسه</h3><p>أول طلب ليك هيظهر هنا بحالته.</p></div>') + "</div></div></div>" +
          "</div>" +
          '<aside class="sticky">' +
            '<div class="loyal"><p class="loyal__k">عرض العميل الدايم</p>' +
              '<p class="loyal__t">خصم ١٠٪ على كل طلب فوق ٣٠٠ ج.م</p>' +
              '<p class="loyal__d">لأنك بتطلب مننا باستمرار. الخصم بيتحسب لوحده في السلة، مش محتاج كود.</p>' +
              '<p class="loyal__code">عميل منتظم · المستوى التاني</p></div>' +
            '<div class="panel" style="margin-top:16px"><div class="panel__body">' +
              '<p class="panel__title" style="margin-bottom:8px">طلباتك باختصار</p>' +
              '<div class="sum">' +
                '<div class="sum__row"><span>إجمالي الطلبات</span><b>' + mine.length + "</b></div>" +
                '<div class="sum__row"><span>طلبات في الطريق</span><b>' + mine.filter(function (o) { return o.status === "out"; }).length + "</b></div>" +
                '<div class="sum__row"><span>إجمالي المشتريات</span><b>' + money(mine.reduce(function (s, o) { return s + o.total; }, 0)) + "</b></div>" +
              "</div></div></div>" +
          "</aside>" +
        "</div>" +
      "</section>";
  }

  /* ---------------- الإدارة ---------------- */
  var adminFilter = "all";
  function viewAdmin() {
    if (!S.user) { location.hash = "#/login"; return ""; }
    if (S.user.role !== "admin") { location.hash = "#/account"; return ""; }
    var all = S.orders;
    var live = all.filter(function (o) { return o.status !== "done"; });
    var today = all.filter(function (o) { return new Date(o.createdAt).toDateString() === new Date().toDateString(); });
    var sales = all.filter(function (o) { return o.status !== "received"; }).reduce(function (s, o) { return s + o.total; }, 0);
    var list = adminFilter === "all" ? all : all.filter(function (o) { return o.status === adminFilter; });

    var stats = '<div class="stats">' +
      '<div class="stat"><p class="stat__k">طلبات النهاردة</p><p class="stat__v">' + today.length + "</p></div>" +
      '<div class="stat"><p class="stat__k">طلبات لسه مفتوحة</p><p class="stat__v">' + live.length + "</p></div>" +
      '<div class="stat"><p class="stat__k">إجمالي المبيعات</p><p class="stat__v">' + money(sales) + "</p></div>" +
      '<div class="stat"><p class="stat__k">متوسط الطلب</p><p class="stat__v">' + money(all.length ? Math.round(all.reduce(function (s, o) { return s + o.total; }, 0) / all.length) : 0) + "</p></div>" +
      "</div>";

    var chips = [["all", "الكل"], ["received", "تم الاستلام"], ["paid", "مدفوع"], ["out", "في الطريق"], ["done", "تم التسليم"]]
      .map(function (c) {
        return '<button class="chip' + (adminFilter === c[0] ? " is-on" : "") + '" type="button" data-filter="' + c[0] + '">' + c[1] + "</button>";
      }).join("");

    var rows = list.map(function (o) {
      var st = STATUS[o.status];
      return '<div class="ordrow">' +
        '<div><p class="ordrow__id">' + o.code + " " + statusPill(o.status) + "</p>" +
          '<p class="ordrow__cust">' + esc(o.name) + " · " + esc(o.phone) + " · " + when(o.createdAt) + "</p>" +
          '<p class="ordrow__cust">' + esc(o.address) + "</p></div>" +
        '<div class="ordrow__items">' + o.items.map(function (i) { return esc(i.name) + " × " + i.qty; }).join("<br>") + "</div>" +
        '<div><p class="ordrow__sum">' + money(o.total) + "</p><p class=\"ordrow__cust\">" + payLabel(o.payment) + "</p></div>" +
        '<div class="ordrow__acts">' +
          (st.next ? '<button class="mini mini--go" type="button" data-status="' + o.code + '">' + st.nextLabel + "</button>" : '<span class="pill pill--done">مقفول</span>') +
          (o.status === "out" ? '<button class="mini" type="button" data-ready="' + o.code + '">' + (o.ready ? "جاهز ✓" : "تم التجهيز") + "</button>" : "") +
        "</div></div>";
    }).join("");

    return '' +
      '<section class="page wrap">' +
        '<div class="page__head"><div><h1 class="page__title">طلبات الفرع</h1>' +
          '<p class="page__sub">كل طلب جاي من الموقع، وحالته، والخطوة اللي بعدها.</p></div>' +
          '<div style="display:flex;gap:8px"><a class="btn btn--ghost btn--sm" href="#/">المتجر</a>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-logout>خروج</button></div></div>' +
        stats +
        '<div class="panel"><div class="panel__head"><p class="panel__title">الطلبات (' + list.length + ")</p>" +
          '<div class="filters" style="margin:0">' + chips + "</div></div>" +
          (rows || '<div class="empty"><div class="empty__ic">' + U.icon("box",34) + '</div><h3>مفيش طلبات في الحالة دي</h3></div>') +
        "</div>" +
      "</section>";
  }

  /* ---------------- حساب الموظف ---------------- */
  function viewStaff() {
    if (!S.user) { location.hash = "#/login"; return ""; }
    if (S.user.role !== "staff") { location.hash = S.user.role === "admin" ? "#/admin" : "#/account"; return ""; }
    var live = S.orders.filter(function (o) { return o.status === "paid" || o.status === "out"; });
    var rows = live.map(function (o) {
      return '<div class="ordrow">' +
        '<div><p class="ordrow__id">' + o.code + " " + statusPill(o.status) + "</p>" +
          '<p class="ordrow__cust">' + esc(o.name) + " · " + esc(o.phone) + "</p>" +
          '<p class="ordrow__cust">' + esc(o.address) + "</p></div>" +
        '<div class="ordrow__items">' + o.items.map(function (i) { return esc(i.name) + " × " + i.qty; }).join("<br>") + "</div>" +
        '<div><p class="ordrow__sum">' + money(o.total) + "</p><p class=\"ordrow__cust\">" + payLabel(o.payment) + "</p></div>" +
        '<div class="ordrow__acts"><button class="mini' + (o.ready ? "" : " mini--go") + '" type="button" data-ready="' + o.code + '">' +
          (o.ready ? "جاهز ✓" : "تم التجهيز") + "</button></div></div>";
    }).join("");
    return '' +
      '<section class="page wrap">' +
        '<div class="page__head"><div><h1 class="page__title">طلبات تحت التحضير</h1>' +
          '<p class="page__sub">الطلبات المدفوعة واللي في الطريق. علّم على الطلب لما تجهزه.</p></div>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-logout>خروج</button></div>' +
        '<div class="note note--info">الموظف بيشوف الطلبات ويعلّم على التجهيز، وتغيير حالة الطلب نفسه من صلاحية الإدارة.</div>' +
        '<div class="panel">' + (rows || '<div class="empty"><div class="empty__ic">' + U.icon("check",34) + '</div><h3>مفيش طلبات محتاجة تجهيز دلوقتي</h3></div>') + "</div>" +
      "</section>";
  }

  /* ---------------- الكاروسيل ---------------- */
  var car = { i: 0, n: B.offers.length, timer: null };
  function carouselGo(i) {
    var track = $("#track");
    if (!track) return;
    car.i = (i + car.n) % car.n;
    track.style.transform = "translateX(" + (-car.i * 100) + "%)";
    $$("#dots button").forEach(function (b, k) { b.setAttribute("aria-current", k === car.i ? "true" : "false"); });
  }
  function carouselStart() {
    carouselStop();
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
  function carouselStop() { if (car.timer) { clearInterval(car.timer); car.timer = null; } }

  /* ---------------- التوجيه ---------------- */
  function route() {
    var h = location.hash.replace(/^#/, "");
    if (!h || h === "/") return { view: "home" };
    var parts = h.split("/").filter(Boolean).map(function (p) { return decodeURIComponent(p); });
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
      case "staff": return { view: "staff" };
      case "how": return { view: "how" };
      default: return { view: "404" };
    }
  }

  var TITLES = {
    home: "سوبر ماركت البركة — بقالة الحي وتوصيل لباب البيت",
    categories: "الأقسام — سوبر ماركت البركة",
    offers: "عروض النهاردة — سوبر ماركت البركة",
    cart: "السلة — سوبر ماركت البركة",
    login: "الدخول — سوبر ماركت البركة",
    account: "حسابي — سوبر ماركت البركة",
    admin: "طلبات الفرع — سوبر ماركت البركة",
    staff: "تحضير الطلبات — سوبر ماركت البركة"
  };

  function render() {
    carouselStop();
    var r = route(), html = "";
    switch (r.view) {
      case "home": html = U.viewHome(); break;
      case "categories": html = U.viewCategories(); break;
      case "category": html = U.viewCategory(r.id); break;
      case "offers": html = U.viewOffers(); break;
      case "cart": html = viewCart(); break;
      case "search": html = U.viewSearch(r.term); break;
      case "order": html = viewOrder(r.code); break;
      case "login": html = viewLogin(); break;
      case "account": html = viewAccount(); break;
      case "admin": html = viewAdmin(); break;
      case "staff": html = viewStaff(); break;
      case "how": html = U.viewHome(); break;
      case "404": html = U.viewNotFound(); break;
      default: html = U.viewHome();
    }
    main.innerHTML = html;
    document.title = TITLES[r.view] || "سوبر ماركت البركة";
    U.paintCart();
    if (r.view === "home" || r.view === "how") carouselStart();
    if (r.view === "how") {
      var how = $("#how");
      if (how) { how.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    }
    window.scrollTo(0, 0);
  }

  /* ---------------- الأحداث ---------------- */
  function findOrder(code) { return S.orders.filter(function (o) { return o.code === code; })[0]; }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-add],[data-qty],[data-del],[data-slide],[data-slide-prev],[data-slide-next],[data-copy],[data-login],[data-logout],[data-status],[data-ready],[data-filter],[data-reorder]");
    if (!t) return;

    if (t.hasAttribute("data-add")) {
      e.preventDefault(); U.addToCart(t.getAttribute("data-add")); return;
    }
    if (t.hasAttribute("data-qty")) {
      var id = t.getAttribute("data-qty"), step = Number(t.getAttribute("data-step"));
      U.setQty(id, (S.cart[id] || 0) + step); return;
    }
    if (t.hasAttribute("data-del")) { U.setQty(t.getAttribute("data-del"), 0); return; }
    if (t.hasAttribute("data-slide")) { carouselGo(Number(t.getAttribute("data-slide"))); return; }
    if (t.hasAttribute("data-slide-prev")) { carouselGo(car.i - 1); return; }
    if (t.hasAttribute("data-slide-next")) { carouselGo(car.i + 1); return; }
    if (t.hasAttribute("data-copy")) {
      var v = t.getAttribute("data-copy");
      if (navigator.clipboard) navigator.clipboard.writeText(v);
      toast("اتنسخ: <b>" + esc(v) + "</b>"); return;
    }
    if (t.hasAttribute("data-login")) { loginAs(t.getAttribute("data-login")); return; }
    if (t.hasAttribute("data-logout")) { logout(); return; }
    if (t.hasAttribute("data-status")) {
      var o = findOrder(t.getAttribute("data-status"));
      if (o && STATUS[o.status].next) {
        o.status = STATUS[o.status].next;
        U.saveOrders();
        toast("الطلب <b>" + o.code + "</b> بقى: " + STATUS[o.status].label);
        render();
      }
      return;
    }
    if (t.hasAttribute("data-ready")) {
      var o2 = findOrder(t.getAttribute("data-ready"));
      if (o2) { o2.ready = !o2.ready; U.saveOrders(); toast(o2.ready ? "الطلب اتعلّم إنه جاهز" : "اتشال علامة الجاهزية"); render(); }
      return;
    }
    if (t.hasAttribute("data-filter")) { adminFilter = t.getAttribute("data-filter"); render(); return; }
    if (t.hasAttribute("data-reorder")) {
      var o3 = findOrder(t.getAttribute("data-reorder"));
      if (o3) {
        o3.items.forEach(function (i) { S.cart[i.id] = (S.cart[i.id] || 0) + i.qty; });
        U.saveCart(); U.paintCart();
        toast("الطلب اتحط في السلة تاني");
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
      placeOrder(f);
      return;
    }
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
        role: "customer", id: "c" + Date.now(), name: String(d.get("name") || "").trim() || "عميل جديد",
        phone: String(d.get("phone") || "").trim(), address: String(d.get("address") || "").trim(), loyalty: false
      };
      U.saveUser(); U.paintCart();
      toast("أهلا بيك في البركة، <b>" + esc(S.user.name) + "</b>");
      location.hash = "#/account";
      return;
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target && e.target.name === "pay") {
      $$(".payopt").forEach(function (l) { l.classList.toggle("is-on", !!l.querySelector("input:checked")); });
    }
  });

  var lastY = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY || 0;
    var head = $("#head");
    if (head) head.classList.toggle("is-stuck", y > 8);
    lastY = y;
  }, { passive: true });

  /* ---------------- التشغيل ---------------- */
  function boot() {
    var fc = $("#foot-cats");
    if (fc) {
      fc.innerHTML = B.categories.map(function (c) {
        return '<li><a href="#/c/' + c.id + '">' + esc(c.name) + "</a></li>";
      }).join("") + '<li><a href="#/offers">عروض النهاردة</a></li>';
    }
    render();
    window.addEventListener("hashchange", render);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
