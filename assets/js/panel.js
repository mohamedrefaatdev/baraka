/* سوبر ماركت البركة — الدخول والحساب والإدارة */
(function () {
  "use strict";
  var U = window.BARAKA_UI, V = window.BARAKA_VIEWS, B = U.B, S = U.S;
  var t = U.t, esc = U.esc, icon = U.icon, money = U.money, num = U.num;
  var $ = U.$, $$ = U.$$;
  var STATUS = V.STATUS;

  function loginAs(k) {
    var u = U.DEMO[k];
    if (!u) return;
    S.user = u; U.saveUser(); U.paintCart();
    U.toast(t("أهلا <b>" + esc(U.uName(u)) + "</b>", "Welcome, <b>" + esc(U.uName(u)) + "</b>"));
    location.hash = u.role === "customer" ? "#/account" : (u.role === "admin" ? "#/admin" : "#/staff");
  }
  function logout() {
    S.user = null; U.saveUser(); U.paintCart();
    U.toast(t("خرجت من الحساب", "Signed out"));
    location.hash = "#/";
  }

  function viewLogin() {
    var roles =
      '<button class="role" type="button" data-login="c1">' +
        '<span class="role__ic role__ic--cust">' + icon("user", 24) + "</span>" +
        '<span class="role__t">' + t("دخول كعميل", "Sign in as a customer") + "</span>" +
        '<span class="role__d">' + t("أحمد سمير · عنده طلبات قديمة وحالة كل طلب، وعرض العميل الدايم",
          "Ahmed Samir · past orders with their status, and the regular-customer offer") + "</span>" +
        '<span class="role__go">' + t("دخول بضغطة واحدة", "One-click sign in") + ' <span aria-hidden="true">←</span></span></button>' +
      '<button class="role role--mgr" type="button" data-login="a1">' +
        '<span class="role__ic role__ic--mgr">' + icon("store", 24) + "</span>" +
        '<span class="role__t">' + t("دخول كمدير", "Sign in as the manager") + "</span>" +
        '<span class="role__d">' + t("إدارة البركة · تتابع الطلبات، وتضيف منتجات وتغيّر الأسعار وعروض الرئيسية",
          "Al Baraka office · follow orders, add products and change prices and home banners") + "</span>" +
        '<span class="role__go">' + t("دخول بضغطة واحدة", "One-click sign in") + ' <span aria-hidden="true">←</span></span></button>';

    return '<section class="page wrap"><div class="auth"><div class="auth__card">' +
      '<h1 class="auth__title">' + t("ادخل على المتجر", "Sign in to the store") + "</h1>" +
      '<p class="auth__sub">' + t("اختار نوع الدخول: عميل بيطلب، أو مدير بيدير المتجر والطلبات. مفيش بيانات مطلوبة، كل حساب بيدخل بضغطة واحدة.",
        "Choose how to sign in: a customer who orders, or the manager who runs the store and its orders. No details needed, each account signs in with one click.") + "</p>" +
      '<div class="roles">' + roles + "</div>" +
      '<div class="roleextra"><button class="mini" type="button" data-login="s1">' + t("دخول كموظف فرع", "Sign in as shop staff") + "</button>" +
        '<span class="roleextra__d">' + t("محمود عبد الله · بيشوف الطلبات ويجهّزها", "Mahmoud Abdallah · sees orders and packs them") + "</span></div>" +
      '<div class="sep">' + t("أو اعمل حساب جديد", "or create an account") + "</div>" +
      '<form id="signup"><div class="field"><label for="su-name">' + t("الاسم", "Name") + '</label><input id="su-name" name="name" required placeholder="' + t("اسمك", "Your name") + '"></div>' +
        '<div class="field"><label for="su-phone">' + t("رقم الموبايل", "Mobile number") + '</label><input id="su-phone" name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>' +
        '<div class="field"><label for="su-addr">' + t("العنوان", "Address") + '</label><input id="su-addr" name="address" placeholder="' + t("الشارع والعمارة", "Street and building") + '"></div>' +
        '<button class="btn btn--primary btn--block" type="submit">' + t("اعمل حساب وابدأ الطلب", "Create account and start") + "</button></form></div>" +
      '<aside class="auth__card" style="background:linear-gradient(160deg,#0d4a2e,#16643f);color:#fff;border:0">' +
        '<h2 class="auth__title" style="color:#fff">' + t("ليه تعمل حساب؟", "Why create an account?") + "</h2>" +
        '<p class="auth__sub" style="color:rgba(255,255,255,.78)">' + t("الحساب بيخلّي الطلب أسرع، وبيخليك تشوف كل طلب وحالته في أي وقت.",
          "An account makes ordering faster and shows you every order and where it is.") + "</p>" +
        '<ul class="visit__list" style="color:#eaf4ee">' +
          '<li><span class="visit__ic">' + icon("box", 18) + '</span><div><p class="auth__li-t">' + t("سجل طلباتك", "Your order history") + '</p><p class="auth__li-d">' + t("كل طلب بتاريخه وحالته من الاستلام لحد التسليم.", "Every order with its date and status, from received to delivered.") + "</p></div></li>" +
          '<li><span class="visit__ic">' + icon("basket", 18) + '</span><div><p class="auth__li-t">' + t("إعادة الطلب", "Reorder") + '</p><p class="auth__li-d">' + t("ترجع تطلب نفس الحاجة بضغطة واحدة.", "Put the same order back in the cart in one tap.") + "</p></div></li>" +
          '<li><span class="visit__ic">' + icon("star", 18) + '</span><div><p class="auth__li-t">' + t("عرض العميل الدايم", "Regular-customer offer") + '</p><p class="auth__li-d">' + t("خصم ١٠٪ على الطلبات فوق ٣٠٠ ج.م للعملاء المنتظمين.", "10% off orders over 300 EGP for regulars.") + "</p></div></li>" +
        "</ul></aside></div></section>";
  }

  function viewAccount() {
    if (!S.user) { location.hash = "#/login"; return ""; }
    if (S.user.role === "admin") { location.hash = "#/admin"; return ""; }
    if (S.user.role === "staff") { location.hash = "#/staff"; return ""; }
    var mine = S.orders.filter(function (o) { return o.customerId === S.user.id; });
    function iName(i) { return S.lang === "en" && i.nameEn ? i.nameEn : i.name; }
    var cards = mine.map(function (o) {
      return '<article class="order-card"><div class="order-card__head"><span class="order-card__code">' + o.code + "</span>" +
        V.statusPill(o.status) + '<span class="order-card__date">' + V.when(o.createdAt) + "</span>" +
        '<span class="order-card__total">' + money(o.total) + "</span></div>" +
        '<div class="order-card__body"><p class="order-card__items">' +
          o.items.map(function (i) { return esc(iName(i)) + " × " + num(i.qty); }).join(" · ") + "</p>" + V.track(o.status) +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">' +
            '<a class="btn btn--ghost btn--sm" href="#/order/' + o.code + '">' + t("تفاصيل الطلب", "Order details") + "</a>" +
            '<button class="btn btn--primary btn--sm" type="button" data-reorder="' + o.code + '">' + t("اطلب نفس الطلب تاني", "Order this again") + "</button></div></div></article>";
    }).join("");
    return '<section class="page wrap"><div class="page__head"><div class="hello">' +
      '<span class="hello__av">' + esc(U.uName(S.user).slice(0, 1)) + "</span>" +
      '<div><p class="hello__t">' + t("أهلا، ", "Hello, ") + esc(U.uName(S.user)) + '</p><p class="hello__d">' + esc(S.user.phone) + " · " + t("عميل في البركة", "Al Baraka customer") + "</p></div></div>" +
      '<button class="btn btn--ghost btn--sm" type="button" data-logout>' + t("خروج", "Sign out") + "</button></div>" +
      '<div class="grid-2"><div><div class="panel"><div class="panel__head"><p class="panel__title">' + t("طلباتي", "My orders") + " (" + num(mine.length) + ")" +
        '</p><a class="sect__link" href="#/categories">' + t("اطلب تاني", "Order again") + ' <span aria-hidden="true">←</span></a></div>' +
        '<div class="panel__body"><div class="orders">' + (cards || '<div class="empty"><div class="empty__ic">' + icon("box", 34) + "</div><h3>" +
          t("مفيش طلبات لسه", "No orders yet") + "</h3><p>" + t("أول طلب ليك هيظهر هنا بحالته.", "Your first order will show up here with its status.") + "</p></div>") + "</div></div></div></div>" +
      '<aside class="sticky"><div class="loyal"><p class="loyal__k">' + t("عرض العميل الدايم", "Regular-customer offer") + "</p>" +
        '<p class="loyal__t">' + t("خصم ١٠٪ على كل طلب فوق ٣٠٠ ج.م", "10% off every order over 300 EGP") + "</p>" +
        '<p class="loyal__d">' + t("لأنك بتطلب مننا باستمرار. الخصم بيتحسب لوحده في السلة، مش محتاج كود.",
          "Because you order from us regularly. The discount is applied in the cart automatically, no code needed.") + "</p>" +
        '<p class="loyal__code">' + t("عميل منتظم · المستوى التاني", "Regular customer · level two") + "</p></div>" +
        '<div class="panel" style="margin-top:16px"><div class="panel__body"><p class="panel__title" style="margin-bottom:8px">' + t("طلباتك باختصار", "Your orders at a glance") + '</p><div class="sum">' +
          '<div class="sum__row"><span>' + t("إجمالي الطلبات", "Total orders") + "</span><b>" + num(mine.length) + "</b></div>" +
          '<div class="sum__row"><span>' + t("طلبات في الطريق", "Out for delivery") + "</span><b>" + num(mine.filter(function (o) { return o.status === "out"; }).length) + "</b></div>" +
          '<div class="sum__row"><span>' + t("إجمالي المشتريات", "Total spent") + "</span><b>" + money(mine.reduce(function (s, o) { return s + o.total; }, 0)) + "</b></div>" +
        "</div></div></div></aside></div></section>";
  }

  var adminFilter = "all";
  function viewAdmin() {
    if (!S.user) { location.hash = "#/login"; return ""; }
    if (S.user.role !== "admin") { location.hash = "#/account"; return ""; }
    var all = S.orders;
    var live = all.filter(function (o) { return o.status !== "done"; });
    var today = all.filter(function (o) { return new Date(o.createdAt).toDateString() === new Date().toDateString(); });
    var sales = all.filter(function (o) { return o.status !== "received"; }).reduce(function (s, o) { return s + o.total; }, 0);
    var list = adminFilter === "all" ? all : all.filter(function (o) { return o.status === adminFilter; });
    function iName(i) { return S.lang === "en" && i.nameEn ? i.nameEn : i.name; }

    var stats = '<div class="stats">' +
      '<div class="stat"><p class="stat__k">' + t("طلبات النهاردة", "Orders today") + '</p><p class="stat__v">' + num(today.length) + "</p></div>" +
      '<div class="stat"><p class="stat__k">' + t("طلبات لسه مفتوحة", "Still open") + '</p><p class="stat__v">' + num(live.length) + "</p></div>" +
      '<div class="stat"><p class="stat__k">' + t("إجمالي المبيعات", "Sales") + '</p><p class="stat__v">' + money(sales) + "</p></div>" +
      '<div class="stat"><p class="stat__k">' + t("متوسط الطلب", "Average order") + '</p><p class="stat__v">' +
        money(all.length ? Math.round(all.reduce(function (s, o) { return s + o.total; }, 0) / all.length) : 0) + "</p></div></div>";

    var chips = [["all", t("الكل", "All")], ["received", V.stLabel("received")], ["paid", V.stLabel("paid")], ["out", V.stLabel("out")], ["done", V.stLabel("done")]]
      .map(function (c) {
        return '<button class="chip' + (adminFilter === c[0] ? " is-on" : "") + '" type="button" data-filter="' + c[0] + '">' + c[1] + "</button>";
      }).join("");

    var rows = list.map(function (o) {
      return '<div class="ordrow"><div><p class="ordrow__id">' + o.code + " " + V.statusPill(o.status) + "</p>" +
        '<p class="ordrow__cust">' + esc(o.name) + " · " + esc(o.phone) + " · " + V.when(o.createdAt) + "</p>" +
        '<p class="ordrow__cust">' + esc(U.addr(o)) + "</p></div>" +
        '<div class="ordrow__items">' + o.items.map(function (i) { return esc(iName(i)) + " × " + num(i.qty); }).join("<br>") + "</div>" +
        '<div><p class="ordrow__sum">' + money(o.total) + '</p><p class="ordrow__cust">' + V.payLabel(o.payment) + "</p></div>" +
        '<div class="ordrow__acts">' +
          (STATUS[o.status].next ? '<button class="mini mini--go" type="button" data-status="' + o.code + '">' + V.nextLabel(o.status) + "</button>"
            : '<span class="pill pill--done">' + t("مقفول", "Closed") + "</span>") +
          (o.status === "out" ? '<button class="mini" type="button" data-ready="' + o.code + '">' + (o.ready ? t("جاهز ✓", "Packed ✓") : t("تم التجهيز", "Mark packed")) + "</button>" : "") +
        "</div></div>";
    }).join("");

    return '<section class="page wrap"><div class="page__head"><div><h1 class="page__title">' + t("طلبات الفرع", "Shop orders") + "</h1>" +
      '<p class="page__sub">' + t("كل طلب جاي من الموقع، وحالته، والخطوة اللي بعدها.", "Every order from the site, its status, and the next step.") + "</p></div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn--primary btn--sm" href="#/manage">' + t("إدارة المتجر", "Manage store") + '</a>' +
      '<a class="btn btn--ghost btn--sm" href="#/">' + t("المتجر", "Store") + '</a>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-logout>' + t("خروج", "Sign out") + "</button></div></div>" + stats +
      '<div class="panel"><div class="panel__head"><p class="panel__title">' + t("الطلبات", "Orders") + " (" + num(list.length) + ')</p><div class="filters" style="margin:0">' + chips + "</div></div>" +
      (rows || '<div class="empty"><div class="empty__ic">' + icon("box", 34) + "</div><h3>" + t("مفيش طلبات في الحالة دي", "No orders in this state") + "</h3></div>") + "</div></section>";
  }

  function viewStaff() {
    if (!S.user) { location.hash = "#/login"; return ""; }
    if (S.user.role !== "staff") { location.hash = S.user.role === "admin" ? "#/admin" : "#/account"; return ""; }
    function iName(i) { return S.lang === "en" && i.nameEn ? i.nameEn : i.name; }
    var live = S.orders.filter(function (o) { return o.status === "paid" || o.status === "out"; });
    var rows = live.map(function (o) {
      return '<div class="ordrow"><div><p class="ordrow__id">' + o.code + " " + V.statusPill(o.status) + "</p>" +
        '<p class="ordrow__cust">' + esc(o.name) + " · " + esc(o.phone) + "</p>" +
        '<p class="ordrow__cust">' + esc(U.addr(o)) + "</p></div>" +
        '<div class="ordrow__items">' + o.items.map(function (i) { return esc(iName(i)) + " × " + num(i.qty); }).join("<br>") + "</div>" +
        '<div><p class="ordrow__sum">' + money(o.total) + '</p><p class="ordrow__cust">' + V.payLabel(o.payment) + "</p></div>" +
        '<div class="ordrow__acts"><button class="mini' + (o.ready ? "" : " mini--go") + '" type="button" data-ready="' + o.code + '">' +
          (o.ready ? t("جاهز ✓", "Packed ✓") : t("تم التجهيز", "Mark packed")) + "</button></div></div>";
    }).join("");
    return '<section class="page wrap"><div class="page__head"><div><h1 class="page__title">' + t("طلبات تحت التحضير", "Orders to pack") + "</h1>" +
      '<p class="page__sub">' + t("الطلبات المدفوعة واللي في الطريق. علّم على الطلب لما تجهزه.", "Paid and out-for-delivery orders. Mark one as packed when it is ready.") + "</p></div>" +
      '<button class="btn btn--ghost btn--sm" type="button" data-logout>' + t("خروج", "Sign out") + "</button></div>" +
      '<div class="note note--info">' + t("الموظف بيشوف الطلبات ويعلّم على التجهيز، وتغيير حالة الطلب نفسه من صلاحية الإدارة.",
        "Staff see orders and mark them packed; changing an order's status is the office's job.") + "</div>" +
      '<div class="panel">' + (rows || '<div class="empty"><div class="empty__ic">' + icon("check", 34) + "</div><h3>" + t("مفيش طلبات محتاجة تجهيز دلوقتي", "Nothing to pack right now") + "</h3></div>") + "</div></section>";
  }

  window.BARAKA_PANEL = { viewLogin: viewLogin, viewAccount: viewAccount, viewAdmin: viewAdmin, viewStaff: viewStaff,
    loginAs: loginAs, logout: logout, adminFilter: function (v) { if (v) adminFilter = v; return adminFilter; } };
})();
