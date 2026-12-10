/* سوبر ماركت البركة — إدارة المتجر: المنتجات والعروض */
(function () {
  "use strict";
  var U = window.BARAKA_UI, B = U.B, S = U.S;
  var t = U.t, esc = U.esc, icon = U.icon, money = U.money, num = U.num;
  var pName = U.pName, cName = U.cName, catById = U.catById;

  var IMGS = ["assets/img/banner-produce.webp", "assets/img/banner-dairy.webp", "assets/img/banner-sweets.webp",
    "assets/img/banner-icecream.webp", "assets/img/cat-grocery.webp", "assets/img/cat-drinks.webp",
    "assets/img/cat-cleaning.webp", "assets/img/storefront.webp"];

  var editP = null, editO = null;

  function setEditP(v) { editP = v; }
  function setEditO(v) { editO = v; }

  function catOptions(sel) {
    return B.categories.map(function (c) {
      return '<option value="' + c.id + '"' + (c.id === sel ? " selected" : "") + ">" + esc(cName(c)) + "</option>";
    }).join("");
  }
  function imgOptions(sel) {
    return IMGS.map(function (src) {
      return '<option value="' + src + '"' + (src === sel ? " selected" : "") + ">" + src.split("/").pop() + "</option>";
    }).join("");
  }

  /* ---------- فورم المنتج ---------- */
  function productForm() {
    var p = editP && editP !== "new" ? U.byId(editP) : null;
    if (editP === "new" && !p) p = { id: "", cat: "grocery", name: "", nameEn: "", unit: "", unitEn: "", price: "" };
    if (!p) return "";
    var isNew = !p.id;
    return '<form id="prod-form" class="mform">' +
      '<input type="hidden" name="pid" value="' + esc(p.id || "") + '">' +
      '<div class="mform__head"><p class="panel__title">' + (isNew ? t("منتج جديد", "New product") : t("تعديل: ", "Editing: ") + esc(pName(p))) +
        '<button class="mini" type="button" data-cancel-edit>' + t("إلغاء", "Cancel") + "</button></div>" +
      '<div class="fields-2">' +
        '<div class="field"><label for="pf-name">' + t("الاسم بالعربي", "Name in Arabic") + '</label><input id="pf-name" name="name" required value="' + esc(p.name || "") + '"></div>' +
        '<div class="field"><label for="pf-nameEn">' + t("الاسم بالإنجليزي", "Name in English") + '</label><input id="pf-nameEn" name="nameEn" value="' + esc(p.nameEn || "") + '"></div>' +
        '<div class="field"><label for="pf-unit">' + t("الوحدة بالعربي", "Unit in Arabic") + '</label><input id="pf-unit" name="unit" value="' + esc(p.unit || "") + '" placeholder="' + t("كيلو، ١ لتر، علبة", "1 kg, 1 L, pack") + '"></div>' +
        '<div class="field"><label for="pf-unitEn">' + t("الوحدة بالإنجليزي", "Unit in English") + '</label><input id="pf-unitEn" name="unitEn" value="' + esc(p.unitEn || "") + '"></div>' +
        '<div class="field"><label for="pf-price">' + t("السعر (ج.م)", "Price (EGP)") + '</label><input id="pf-price" name="price" type="number" min="1" step="1" required value="' + esc(p.price === "" ? "" : p.price) + '"></div>' +
        '<div class="field"><label for="pf-old">' + t("السعر قبل العرض (اختياري)", "Was price (optional)") + '</label><input id="pf-old" name="old" type="number" min="0" step="1" value="' + esc(p.old || "") + '"></div>' +
        '<div class="field"><label for="pf-cat">' + t("القسم", "Aisle") + '</label><select id="pf-cat" name="cat">' + catOptions(p.cat) + "</select></div>" +
        '<div class="field"><label for="pf-tag">' + t("عليه عرض النهاردة؟", "Reduced today?") + '</label><select id="pf-tag" name="tag">' +
          '<option value="">' + t("لأ", "No") + '</option><option value="offer"' + (p.tag ? " selected" : "") + ">" + t("أيوه، عرض", "Yes, an offer") + "</option></select></div>" +
      "</div>" +
      '<button class="btn btn--primary" type="submit">' + t("احفظ المنتج", "Save product") + "</button>" +
      '<p class="field__hint" style="margin-top:8px">' + t("الحفظ بيعدّي على المتجر كله: الرئيسية والأقسام والعروض والسلة.", "Saving updates the whole store: home, aisles, offers and cart.") + "</p></form>";
  }

  /* ---------- فورم العرض ---------- */
  function offerForm() {
    var o = editO ? B.offers.filter(function (x) { return x.id === editO; })[0] : null;
    if (!o) return "";
    return '<form id="offer-form" class="mform">' +
      '<input type="hidden" name="oid" value="' + esc(o.id) + '">' +
      '<div class="mform__head"><p class="panel__title">' + t("تعديل بانر: ", "Editing banner: ") + esc(S.lang === "en" ? o.titleEn : o.title) +
        '<button class="mini" type="button" data-cancel-edit>' + t("إلغاء", "Cancel") + "</button></div>" +
      '<div class="fields-2">' +
        '<div class="field"><label for="of-kicker">' + t("السطر الصغير بالعربي", "Kicker in Arabic") + '</label><input id="of-kicker" name="kicker" value="' + esc(o.kicker || "") + '"></div>' +
        '<div class="field"><label for="of-kickerEn">' + t("السطر الصغير بالإنجليزي", "Kicker in English") + '</label><input id="of-kickerEn" name="kickerEn" value="' + esc(o.kickerEn || "") + '"></div>' +
        '<div class="field"><label for="of-title">' + t("العنوان بالعربي", "Title in Arabic") + '</label><input id="of-title" name="title" required value="' + esc(o.title || "") + '"></div>' +
        '<div class="field"><label for="of-titleEn">' + t("العنوان بالإنجليزي", "Title in English") + '</label><input id="of-titleEn" name="titleEn" value="' + esc(o.titleEn || "") + '"></div>' +
        '<div class="field"><label for="of-sub">' + t("الوصف بالعربي", "Description in Arabic") + '</label><input id="of-sub" name="sub" value="' + esc(o.sub || "") + '"></div>' +
        '<div class="field"><label for="of-subEn">' + t("الوصف بالإنجليزي", "Description in English") + '</label><input id="of-subEn" name="subEn" value="' + esc(o.subEn || "") + '"></div>' +
        '<div class="field"><label for="of-href">' + t("اللينك (مثال #/c/dairy)", "Link (e.g. #/c/dairy)") + '</label><input id="of-href" name="href" value="' + esc(o.href || "#/categories") + '"></div>' +
        '<div class="field"><label for="of-img">' + t("الصورة", "Image") + '</label><select id="of-img" name="img">' + imgOptions(o.img) + "</select></div>" +
      "</div>" +
      '<button class="btn btn--primary" type="submit">' + t("احفظ العرض", "Save banner") + "</button></form>";
  }

  /* ---------- الصفحة ---------- */
  function viewManage() {
    if (!S.user) { location.hash = "#/login"; return ""; }
    if (S.user.role !== "admin") { location.hash = "#/account"; return ""; }

    var rows = B.products.map(function (p) {
      var c = catById(p.cat) || {};
      return '<div class="mrow"><div class="mrow__main"><p class="mrow__name">' + esc(pName(p)) +
          (p.tag ? ' <span class="pill pill--paid">' + t("عرض", "Offer") + "</span>" : "") + "</p>" +
          '<p class="mrow__meta">' + esc(cName(c)) + " · " + esc(p.unit || "") + "</p></div>" +
        '<p class="mrow__price">' + money(p.price) + (p.old ? ' <s>' + money(p.old) + "</s>" : "") + "</p>" +
        '<div class="mrow__acts"><button class="mini" type="button" data-edit-prod="' + p.id + '">' + t("تعديل", "Edit") + "</button>" +
          '<button class="mini mini--del" type="button" data-del-prod="' + p.id + '" aria-label="' + esc(t("امسح ", "Delete ") + pName(p)) + '">✕</button></div></div>';
    }).join("");

    var offers = B.offers.map(function (o) {
      return '<div class="mrow"><div class="mrow__main"><p class="mrow__name">' + esc(S.lang === "en" ? o.titleEn : o.title) + "</p>" +
        '<p class="mrow__meta">' + esc(S.lang === "en" ? o.kickerEn : o.kicker) + " · " + esc(o.href) + "</p></div>" +
        '<div class="mrow__acts"><button class="mini" type="button" data-edit-offer="' + o.id + '">' + t("تعديل", "Edit") + "</button></div></div>";
    }).join("");

    return '<section class="page wrap"><div class="page__head"><div><h1 class="page__title">' + t("إدارة المتجر", "Store manager") + "</h1>" +
      '<p class="page__sub">' + t("تضيف منتج، تغيّر سعر، تعدّل بيانات منتج، وتغيّر عروض الرئيسية. أي تعديل بيظهر على المتجر على طول.",
        "Add a product, change a price, edit a product, and change the home banners. Every change shows on the store straight away.") + "</p></div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn--ghost btn--sm" href="#/admin">' + t("طلبات الفرع", "Shop orders") + "</a>" +
      '<a class="btn btn--ghost btn--sm" href="#/">' + t("المتجر", "Store") + '</a>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-logout>' + t("خروج", "Sign out") + "</button></div></div>" +
      '<div class="stats">' +
        '<div class="stat"><p class="stat__k">' + t("منتجات المتجر", "Products") + '</p><p class="stat__v">' + num(B.products.length) + "</p></div>" +
        '<div class="stat"><p class="stat__k">' + t("عليها عرض", "On offer") + '</p><p class="stat__v">' + num(B.products.filter(function (p) { return !!p.tag; }).length) + "</p></div>" +
        '<div class="stat"><p class="stat__k">' + t("بانرات الرئيسية", "Home banners") + '</p><p class="stat__v">' + num(B.offers.length) + "</p></div>" +
        '<div class="stat"><p class="stat__k">' + t("أقسام", "Aisles") + '</p><p class="stat__v">' + num(B.categories.length) + "</p></div></div>" +
      (editP ? productForm() : "") + (editO ? offerForm() : "") +
      '<div class="panel"><div class="panel__head"><p class="panel__title">' + t("المنتجات والأسعار", "Products and prices") + " (" + num(B.products.length) + ")" +
        '</p><button class="mini mini--go" type="button" data-new-prod>' + t("+ أضف منتج", "+ Add product") + "</button></div>" +
        '<div class="panel__body"><div class="mlist">' + rows + "</div></div></div>" +
      '<div class="panel" style="margin-top:18px"><div class="panel__head"><p class="panel__title">' + t("عروض الرئيسية", "Home banners") + " (" + num(B.offers.length) + ')</p></div>' +
        '<div class="panel__body"><div class="mlist">' + offers + "</div>" +
        '<div class="note note--info" style="margin-top:12px">' + t("التعديلات بتتحفظ في المتصفح ده، وبتبان على الموقع كله فورًا. تقدر ترجّع البيانات الأصلية في أي وقت.",
          "Edits are saved in this browser and show across the site immediately. You can restore the original data at any time.") + "</div>" +
        '<button class="btn btn--ghost btn--sm" type="button" data-reset-catalog style="margin-top:12px">' + t("رجّع بيانات المتجر الأصلية", "Restore the original store data") + "</button></div></div>" +
      "</section>";
  }

  /* ---------- الحفظ ---------- */
  function saveProduct(f) {
    var d = new FormData(f);
    var price = Math.round(Number(d.get("price")) || 0);
    if (!price) { U.toast(t("اكتب سعر صحيح", "Enter a valid price")); return; }
    var oldv = Math.round(Number(d.get("old")) || 0);
    var id = String(d.get("pid") || "").trim();
    var obj = {
      id: id || U.nextId(String(d.get("cat") || "grocery")),
      cat: String(d.get("cat") || "grocery"),
      name: String(d.get("name") || "").trim(),
      nameEn: String(d.get("nameEn") || "").trim() || String(d.get("name") || "").trim(),
      unit: String(d.get("unit") || "").trim(),
      unitEn: String(d.get("unitEn") || "").trim() || String(d.get("unit") || "").trim(),
      price: price
    };
    if (!obj.name) { U.toast(t("اكتب اسم المنتج", "Enter the product name")); return; }
    if (oldv > price) { obj.old = oldv; obj.tag = "عرض"; obj.tagEn = "Offer"; }
    else if (String(d.get("tag") || "") === "offer") { obj.tag = "عرض"; obj.tagEn = "Offer"; }
    var idx = -1;
    B.products.forEach(function (p, i) { if (p.id === obj.id) idx = i; });
    if (idx >= 0) B.products[idx] = obj; else B.products.push(obj);
    U.saveCatalog();
    editP = null;
    U.toast(t("تم حفظ المنتج: <b>" + esc(obj.name) + "</b>", "Product saved: <b>" + esc(obj.name) + "</b>"));
    window.BARAKA_RENDER();
  }

  function saveOffer(f) {
    var d = new FormData(f);
    var id = String(d.get("oid") || "");
    var o = B.offers.filter(function (x) { return x.id === id; })[0];
    if (!o) return;
    o.kicker = String(d.get("kicker") || "").trim();
    o.kickerEn = String(d.get("kickerEn") || "").trim() || o.kicker;
    o.title = String(d.get("title") || "").trim();
    o.titleEn = String(d.get("titleEn") || "").trim() || o.title;
    o.sub = String(d.get("sub") || "").trim();
    o.subEn = String(d.get("subEn") || "").trim() || o.sub;
    o.href = String(d.get("href") || "#/categories").trim();
    o.img = String(d.get("img") || o.img);
    U.saveCatalog();
    editO = null;
    U.toast(t("تم حفظ العرض", "Banner saved"));
    window.BARAKA_RENDER();
  }

  function delProduct(id) {
    var p = U.byId(id);
    if (!p) return;
    B.products = B.products.filter(function (x) { return x.id !== id; });
    delete S.cart[id]; U.saveCart();
    U.saveCatalog();
    U.toast(t("اتمسح: <b>" + esc(pName(p)) + "</b>", "Deleted: <b>" + esc(pName(p)) + "</b>"));
    window.BARAKA_RENDER();
  }

  function resetCatalog() {
    U.resetCatalog();
    location.reload();
  }

  window.BARAKA_MANAGE = { viewManage: viewManage, setEditP: setEditP, setEditO: setEditO,
    saveProduct: saveProduct, saveOffer: saveOffer, delProduct: delProduct, resetCatalog: resetCatalog };
})();
