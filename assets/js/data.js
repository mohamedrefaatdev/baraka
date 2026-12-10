/* بيانات المتجر: الأقسام، المنتجات، عروض النهاردة */
window.BARAKA = {
  brand: {
    name: "سوبر ماركت البركة",
    short: "البركة",
    tagline: "بقالة الحي",
    phone: "01501765575",
    phoneAr: "٠١٥٠١٧٦٥٥٧٥",
    whatsapp: "201501765575",
    address: "شارع الترعة، أمام مسجد النور — المنصورة",
    hours: "يوميًا من ٩ الصبح لحد ١٢ بالليل",
    instapay: "baraka.market@instapay",
    delivery: { minutes: 45, fee: 15, freeOver: 250 }
  },

  categories: [
    { id: "produce", name: "خضار وفاكهة",      icon: "leaf",    img: "assets/img/banner-produce.webp", note: "طماطم، خيار، فاكهة الموسم" },
    { id: "dairy",   name: "ألبان وأجبان",      icon: "🧀", img: "assets/img/banner-dairy.webp",    note: "لبن، جبن، زبدة، بيض" },
    { id: "sweets",  name: "حلاوة وحلويات",     icon: "🍯", img: "assets/img/banner-sweets.webp",   note: "حلاوة طحينية، بسبوسة، بقلاوة" },
    { id: "frozen",  name: "مجمدات وآيس كريم",  icon: "🍦", img: "assets/img/banner-icecream.webp", note: "آيس كريم، خضار مجمدة" },
    { id: "grocery", name: "بقالة",             icon: "🌾", img: "assets/img/cat-grocery.webp",     note: "أرز، سكر، زيت، مكرونة" },
    { id: "drinks",  name: "مشروبات",           icon: "🥤", img: "assets/img/cat-drinks.webp",      note: "مياه، عصير، مشروبات غازية" },
    { id: "cleaning",name: "منظفات وورق",       icon: "🧼", img: "assets/img/cat-cleaning.webp",    note: "سائل أطباق، مسحوق، مناديل" }
  ],

  products: [
    /* خضار وفاكهة */
    { id: "p1", cat: "produce", name: "طماطم بلدي", unit: "كيلو", price: 18, old: 22, icon: "leaf", tag: "عرض" },
    { id: "p2", cat: "produce", name: "خيار بلدي", unit: "كيلو", price: 15, icon: "leaf" },
    { id: "p3", cat: "produce", name: "بطاطس", unit: "كيلو", price: 20, icon: "leaf" },
    { id: "p4", cat: "produce", name: "بصل أحمر", unit: "كيلو", price: 15, icon: "leaf" },
    { id: "p5", cat: "produce", name: "برتقال عصير", unit: "كيلو", price: 25, icon: "leaf" },
    { id: "p6", cat: "produce", name: "موز", unit: "كيلو", price: 35, icon: "leaf" },

    /* ألبان وأجبان */
    { id: "d1", cat: "dairy", name: "لبن جهينة كامل الدسم", unit: "١ لتر", price: 55, icon: "🥛" },
    { id: "d2", cat: "dairy", name: "جبنة بيضاء بلدي", unit: "كيلو", price: 160, old: 180, icon: "🧆", tag: "عرض" },
    { id: "d3", cat: "dairy", name: "جبنة رومي قديمة", unit: "كيلو", price: 340, icon: "🧀" },
    { id: "d4", cat: "dairy", name: "جبنة شيدر شرائح", unit: "٢٠٠ جم", price: 95, icon: "🧈" },
    { id: "d5", cat: "dairy", name: "زبدة طبيعي", unit: "٢٥٠ جم", price: 210, icon: "🧈" },
    { id: "d6", cat: "dairy", name: "قشطة طازة", unit: "١٧٠ جم", price: 65, icon: "🍮" },
    { id: "d7", cat: "dairy", name: "بيض بلدي", unit: "طبق ٣٠", price: 195, icon: "🥚" },
    { id: "d8", cat: "dairy", name: "زبادي طبيعي", unit: "٤ علب", price: 40, icon: "🥣" },

    /* حلاوة وحلويات */
    { id: "s1", cat: "sweets", name: "حلاوة طحينية سادة", unit: "٥٠٠ جم", price: 85, old: 100, icon: "🍯", tag: "عرض" },
    { id: "s2", cat: "sweets", name: "حلاوة طحينية بالمكسرات", unit: "٥٠٠ جم", price: 115, icon: "🥜" },
    { id: "s3", cat: "sweets", name: "بسبوسة سادة", unit: "كيلو", price: 180, icon: "🍰" },
    { id: "s4", cat: "sweets", name: "بقلاوة بالفستق", unit: "كيلو", price: 320, icon: "🍥" },
    { id: "s5", cat: "sweets", name: "شوكولاتة بالبندق", unit: "٨٠ جم", price: 45, icon: "🍫" },
    { id: "s6", cat: "sweets", name: "بسكويت شاي", unit: "٣٠٠ جم", price: 25, icon: "🍪" },
    { id: "s7", cat: "sweets", name: "مربى مشمش", unit: "٤٥٠ جم", price: 60, icon: "🫙" },

    /* مجمدات وآيس كريم */
    { id: "f1", cat: "frozen", name: "آيس كريم فاميلي فانيليا", unit: "١ لتر", price: 95, old: 120, icon: "🍨", tag: "عرض" },
    { id: "f2", cat: "frozen", name: "آيس كريم كورنيتو", unit: "قطعة", price: 30, icon: "🍦" },
    { id: "f3", cat: "frozen", name: "آيس كريم مصاصات", unit: "٦ قطع", price: 55, icon: "🍡" },
    { id: "f4", cat: "frozen", name: "بطاطس مجمدة أصابع", unit: "٧٥٠ جم", price: 90, icon: "🍟" },
    { id: "f5", cat: "frozen", name: "بسلة مجمدة", unit: "٤٠٠ جم", price: 45, icon: "🫛" },
    { id: "f6", cat: "frozen", name: "ملوخية مجمدة", unit: "٤٠٠ جم", price: 40, icon: "🌿" },

    /* بقالة */
    { id: "g1", cat: "grocery", name: "أرز مصري فاخر", unit: "١ كجم", price: 42, icon: "🌾" },
    { id: "g2", cat: "grocery", name: "سكر أبيض", unit: "١ كجم", price: 38, icon: "🧂" },
    { id: "g3", cat: "grocery", name: "زيت عافية", unit: "١ لتر", price: 95, old: 105, icon: "🫗", tag: "عرض" },
    { id: "g4", cat: "grocery", name: "مكرونة إسباجتي", unit: "٤٠٠ جم", price: 18, icon: "🍝" },
    { id: "g5", cat: "grocery", name: "عدس أصفر", unit: "٥٠٠ جم", price: 45, icon: "🫘" },
    { id: "g6", cat: "grocery", name: "فول مدمس", unit: "٤٠٠ جم", price: 22, icon: "🥫" },
    { id: "g7", cat: "grocery", name: "صلصة طماطم", unit: "٣٢٠ جم", price: 30, icon: "🍅" },
    { id: "g8", cat: "grocery", name: "شاي العروسة ناعم", unit: "٢٥٠ جم", price: 95, icon: "🫖" },

    /* مشروبات */
    { id: "b1", cat: "drinks", name: "مياه معدنية", unit: "١.٥ لتر", price: 8, icon: "💧" },
    { id: "b2", cat: "drinks", name: "عصير مانجو", unit: "١ لتر", price: 40, icon: "🥭" },
    { id: "b3", cat: "drinks", name: "عصير برتقال", unit: "١ لتر", price: 45, icon: "🍊" },
    { id: "b4", cat: "drinks", name: "مشروب غازي كولا", unit: "١ لتر", price: 35, icon: "🥤" },
    { id: "b5", cat: "drinks", name: "شاي مثلج ليمون", unit: "٣٣٠ مل", price: 22, icon: "🧃" },

    /* منظفات وورق */
    { id: "c1", cat: "cleaning", name: "سائل أطباق", unit: "١ لتر", price: 65, icon: "🧽" },
    { id: "c2", cat: "cleaning", name: "كلور", unit: "١ لتر", price: 30, icon: "🧴" },
    { id: "c3", cat: "cleaning", name: "مسحوق غسيل أوتوماتيك", unit: "٣ كجم", price: 220, icon: "🧺" },
    { id: "c4", cat: "cleaning", name: "صابون قطع", unit: "٦ قطع", price: 75, icon: "🧼" },
    { id: "c5", cat: "cleaning", name: "مناديل ورقية", unit: "٥ علب", price: 60, icon: "🧻" }
  ],

  offers: [
    {
      id: "o1",
      kicker: "عرض النهاردة",
      title: "خضار وفاكهة وردت النهاردة الصبح",
      sub: "الخضار والفاكهة بتوصل الفرع كل يوم الصبح. اختار اللي يعجبك، والتوصيل في ٤٥ دقيقة.",
      cta: "اطلب خضار وفاكهة",
      href: "#/c/produce",
      img: "assets/img/banner-produce.webp",
      tone: "green"
    },
    {
      id: "o2",
      kicker: "عرض الأسبوع",
      title: "الألبان والجبن خصم ١٥٪",
      sub: "جبنة بيضاء بلدي الكيلو بـ ١٦٠ بدل ١٨٠، واللبن والزبادي طازة كل يوم.",
      cta: "اطلب من قسم الألبان",
      href: "#/c/dairy",
      img: "assets/img/banner-dairy.webp",
      tone: "cream"
    },
    {
      id: "o3",
      kicker: "عرض الحلاوة",
      title: "حلاوة طحينية ٥٠٠ جم بـ ٨٥ بدل ١٠٠",
      sub: "حلاوة سادة وبالمكسرات، وبسبوسة وبقلاوة تتقطع في المحل طازة.",
      cta: "شوف قسم الحلاوة",
      href: "#/c/sweets",
      img: "assets/img/banner-sweets.webp",
      tone: "amber"
    },
    {
      id: "o4",
      kicker: "عرض المجمدات",
      title: "آيس كريم فاميلي لتر بـ ٩٥ بدل ١٢٠",
      sub: "وكمان كورنيتو ومصاصات وبطاطس مجمدة، كله في الفريزر جاهز للتوصيل.",
      cta: "اطلب من المجمدات",
      href: "#/c/frozen",
      img: "assets/img/banner-icecream.webp",
      tone: "blue"
    }
  ],

  steps: [
    { n: "١", title: "اختار اللي ناقصك", body: "اتفرج على الأقسام والأسعار، وحط الطلب في السلة. الأسعار اللي شايفها هي اللي بتتحسب." },
    { n: "٢", title: "اختار طريقة الدفع", body: "تحوّل على إنستاباي وتبعت صورة التحويل على واتساب، أو تكلّمنا على واتساب وندفع عند التسليم." },
    { n: "٣", title: "التوصيل في ٤٥ دقيقة", body: "الطلب بيطلع من الفرع على طول، ويوصلك في خلال ٤٥ دقيقة داخل المنصورة." }
  ]
};
