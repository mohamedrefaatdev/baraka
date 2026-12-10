/* بيانات المتجر: الأقسام، المنتجات، عروض النهاردة — عربي وإنجليزي */
window.BARAKA = {
  brand: {
    name: "سوبر ماركت البركة",
    nameEn: "Al Baraka Supermarket",
    short: "البركة",
    tagline: "بقالة الحي",
    taglineEn: "Your neighbourhood grocery",
    phone: "01501765575",
    phoneAr: "٠١٥٠١٧٦٥٥٧٥",
    whatsapp: "201501765575",
    address: "شارع الترعة، أمام مسجد النور، المنصورة",
    addressEn: "El Teraa Street, in front of El Nour Mosque, Mansoura",
    hours: "يوميًا من ٩ الصبح لحد ١٢ بالليل",
    hoursEn: "Every day, 9 am to 12 midnight",
    instapay: "baraka.market@instapay",
    delivery: { minutes: 45, fee: 15, freeOver: 250 }
  },

  categories: [
    { id: "produce", name: "خضار وفاكهة", nameEn: "Fruit & vegetables", icon: "leaf", img: "assets/img/banner-produce.webp", note: "طماطم، خيار، فاكهة الموسم", noteEn: "Tomatoes, cucumber, fruit in season" },
    { id: "dairy",   name: "ألبان وأجبان", nameEn: "Dairy & cheese", icon: "dairy", img: "assets/img/banner-dairy.webp", note: "لبن، جبن، زبدة، بيض", noteEn: "Milk, cheese, butter, eggs" },
    { id: "sweets",  name: "حلاوة وحلويات", nameEn: "Halva & sweets", icon: "sweets", img: "assets/img/banner-sweets.webp", note: "حلاوة طحينية، بسبوسة، بقلاوة", noteEn: "Halva, basbousa, baklava" },
    { id: "frozen",  name: "مجمدات وآيس كريم", nameEn: "Frozen & ice cream", icon: "frozen", img: "assets/img/banner-icecream.webp", note: "آيس كريم، خضار مجمدة", noteEn: "Ice cream, frozen vegetables" },
    { id: "grocery", name: "بقالة", nameEn: "Grocery", icon: "grocery", img: "assets/img/cat-grocery.webp", note: "أرز، سكر، زيت، مكرونة", noteEn: "Rice, sugar, oil, pasta" },
    { id: "drinks",  name: "مشروبات", nameEn: "Drinks", icon: "drinks", img: "assets/img/cat-drinks.webp", note: "مياه، عصير، مشروبات غازية", noteEn: "Water, juice, soft drinks" },
    { id: "cleaning",name: "منظفات وورق", nameEn: "Cleaning & paper", icon: "cleaning", img: "assets/img/cat-cleaning.webp", note: "سائل أطباق، مسحوق، مناديل", noteEn: "Dish soap, detergent, tissues" }
  ],

  products: [
    /* خضار وفاكهة */
    { id: "p1", cat: "produce", name: "طماطم بلدي", nameEn: "Local tomatoes", unit: "كيلو", unitEn: "1 kg", price: 18, old: 22, tag: "عرض", tagEn: "Offer" },
    { id: "p2", cat: "produce", name: "خيار بلدي", nameEn: "Local cucumber", unit: "كيلو", unitEn: "1 kg", price: 15 },
    { id: "p3", cat: "produce", name: "بطاطس", nameEn: "Potatoes", unit: "كيلو", unitEn: "1 kg", price: 20 },
    { id: "p4", cat: "produce", name: "بصل أحمر", nameEn: "Red onions", unit: "كيلو", unitEn: "1 kg", price: 15 },
    { id: "p5", cat: "produce", name: "برتقال عصير", nameEn: "Juicing oranges", unit: "كيلو", unitEn: "1 kg", price: 25 },
    { id: "p6", cat: "produce", name: "موز", nameEn: "Bananas", unit: "كيلو", unitEn: "1 kg", price: 35 },

    /* ألبان وأجبان */
    { id: "d1", cat: "dairy", name: "لبن جهينة كامل الدسم", nameEn: "Juhayna full-cream milk", unit: "١ لتر", unitEn: "1 L", price: 55 },
    { id: "d2", cat: "dairy", name: "جبنة بيضاء بلدي", nameEn: "Baladi white cheese", unit: "كيلو", unitEn: "1 kg", price: 160, old: 180, tag: "عرض", tagEn: "Offer" },
    { id: "d3", cat: "dairy", name: "جبنة رومي قديمة", nameEn: "Aged romi cheese", unit: "كيلو", unitEn: "1 kg", price: 340 },
    { id: "d4", cat: "dairy", name: "جبنة شيدر شرائح", nameEn: "Cheddar slices", unit: "٢٠٠ جم", unitEn: "200 g", price: 95 },
    { id: "d5", cat: "dairy", name: "زبدة طبيعي", nameEn: "Pure butter", unit: "٢٥٠ جم", unitEn: "250 g", price: 210 },
    { id: "d6", cat: "dairy", name: "قشطة طازة", nameEn: "Fresh cream", unit: "١٧٠ جم", unitEn: "170 g", price: 65 },
    { id: "d7", cat: "dairy", name: "بيض بلدي", nameEn: "Farm eggs", unit: "طبق ٣٠", unitEn: "Tray of 30", price: 195 },
    { id: "d8", cat: "dairy", name: "زبادي طبيعي", nameEn: "Plain yoghurt", unit: "٤ علب", unitEn: "4 cups", price: 40 },

    /* حلاوة وحلويات */
    { id: "s1", cat: "sweets", name: "حلاوة طحينية سادة", nameEn: "Plain sesame halva", unit: "٥٠٠ جم", unitEn: "500 g", price: 85, old: 100, tag: "عرض", tagEn: "Offer" },
    { id: "s2", cat: "sweets", name: "حلاوة طحينية بالمكسرات", nameEn: "Halva with nuts", unit: "٥٠٠ جم", unitEn: "500 g", price: 115 },
    { id: "s3", cat: "sweets", name: "بسبوسة سادة", nameEn: "Basbousa", unit: "كيلو", unitEn: "1 kg", price: 180 },
    { id: "s4", cat: "sweets", name: "بقلاوة بالفستق", nameEn: "Pistachio baklava", unit: "كيلو", unitEn: "1 kg", price: 320 },
    { id: "s5", cat: "sweets", name: "شوكولاتة بالبندق", nameEn: "Hazelnut chocolate", unit: "٨٠ جم", unitEn: "80 g", price: 45 },
    { id: "s6", cat: "sweets", name: "بسكويت شاي", nameEn: "Tea biscuits", unit: "٣٠٠ جم", unitEn: "300 g", price: 25 },
    { id: "s7", cat: "sweets", name: "مربى مشمش", nameEn: "Apricot jam", unit: "٤٥٠ جم", unitEn: "450 g", price: 60 },

    /* مجمدات وآيس كريم */
    { id: "f1", cat: "frozen", name: "آيس كريم فاميلي فانيليا", nameEn: "Family vanilla ice cream", unit: "١ لتر", unitEn: "1 L", price: 95, old: 120, tag: "عرض", tagEn: "Offer" },
    { id: "f2", cat: "frozen", name: "آيس كريم كورنيتو", nameEn: "Cornetto cone", unit: "قطعة", unitEn: "each", price: 30 },
    { id: "f3", cat: "frozen", name: "آيس كريم مصاصات", nameEn: "Ice lollies", unit: "٦ قطع", unitEn: "6 pieces", price: 55 },
    { id: "f4", cat: "frozen", name: "بطاطس مجمدة أصابع", nameEn: "Frozen french fries", unit: "٧٥٠ جم", unitEn: "750 g", price: 90 },
    { id: "f5", cat: "frozen", name: "بسلة مجمدة", nameEn: "Frozen peas", unit: "٤٠٠ جم", unitEn: "400 g", price: 45 },
    { id: "f6", cat: "frozen", name: "ملوخية مجمدة", nameEn: "Frozen molokhia", unit: "٤٠٠ جم", unitEn: "400 g", price: 40 },

    /* بقالة */
    { id: "g1", cat: "grocery", name: "أرز مصري فاخر", nameEn: "Premium Egyptian rice", unit: "١ كجم", unitEn: "1 kg", price: 42 },
    { id: "g2", cat: "grocery", name: "سكر أبيض", nameEn: "White sugar", unit: "١ كجم", unitEn: "1 kg", price: 38 },
    { id: "g3", cat: "grocery", name: "زيت عافية", nameEn: "Afia cooking oil", unit: "١ لتر", unitEn: "1 L", price: 95, old: 105, tag: "عرض", tagEn: "Offer" },
    { id: "g4", cat: "grocery", name: "مكرونة إسباجتي", nameEn: "Spaghetti", unit: "٤٠٠ جم", unitEn: "400 g", price: 18 },
    { id: "g5", cat: "grocery", name: "عدس أصفر", nameEn: "Yellow lentils", unit: "٥٠٠ جم", unitEn: "500 g", price: 45 },
    { id: "g6", cat: "grocery", name: "فول مدمس", nameEn: "Fava beans", unit: "٤٠٠ جم", unitEn: "400 g", price: 22 },
    { id: "g7", cat: "grocery", name: "صلصة طماطم", nameEn: "Tomato paste", unit: "٣٢٠ جم", unitEn: "320 g", price: 30 },
    { id: "g8", cat: "grocery", name: "شاي العروسة ناعم", nameEn: "El Arosa fine tea", unit: "٢٥٠ جم", unitEn: "250 g", price: 95 },

    /* مشروبات */
    { id: "b1", cat: "drinks", name: "مياه معدنية", nameEn: "Mineral water", unit: "١.٥ لتر", unitEn: "1.5 L", price: 8 },
    { id: "b2", cat: "drinks", name: "عصير مانجو", nameEn: "Mango juice", unit: "١ لتر", unitEn: "1 L", price: 40 },
    { id: "b3", cat: "drinks", name: "عصير برتقال", nameEn: "Orange juice", unit: "١ لتر", unitEn: "1 L", price: 45 },
    { id: "b4", cat: "drinks", name: "مشروب غازي كولا", nameEn: "Cola", unit: "١ لتر", unitEn: "1 L", price: 35 },
    { id: "b5", cat: "drinks", name: "شاي مثلج ليمون", nameEn: "Iced lemon tea", unit: "٣٣٠ مل", unitEn: "330 ml", price: 22 },
    { id: "b6", cat: "drinks", name: "عصير تفاح", nameEn: "Apple juice", unit: "١ لتر", unitEn: "1 L", price: 42 },
    { id: "b7", cat: "drinks", name: "مشروب طاقة", nameEn: "Energy drink", unit: "٢٥٠ مل", unitEn: "250 ml", price: 25 },

    /* منظفات وورق */
    { id: "c1", cat: "cleaning", name: "سائل أطباق", nameEn: "Dishwashing liquid", unit: "١ لتر", unitEn: "1 L", price: 65 },
    { id: "c2", cat: "cleaning", name: "كلور", nameEn: "Bleach", unit: "١ لتر", unitEn: "1 L", price: 30 },
    { id: "c3", cat: "cleaning", name: "مسحوق غسيل أوتوماتيك", nameEn: "Automatic washing powder", unit: "٣ كجم", unitEn: "3 kg", price: 220 },
    { id: "c4", cat: "cleaning", name: "صابون قطع", nameEn: "Bar soap", unit: "٦ قطع", unitEn: "6 bars", price: 75 },
    { id: "c5", cat: "cleaning", name: "مناديل ورقية", nameEn: "Paper tissues", unit: "٥ علب", unitEn: "5 boxes", price: 60 },
    { id: "c6", cat: "cleaning", name: "منظف أرضيات", nameEn: "Floor cleaner", unit: "١ لتر", unitEn: "1 L", price: 55 },
    { id: "c7", cat: "cleaning", name: "معطر جو", nameEn: "Air freshener", unit: "٣٠٠ مل", unitEn: "300 ml", price: 45 }
  ],

  offers: [
    {
      id: "o1",
      kicker: "عرض النهاردة", kickerEn: "Today's offer",
      title: "خضار وفاكهة وردت النهاردة الصبح",
      titleEn: "Fruit and veg, fresh this morning",
      sub: "الخضار والفاكهة بتوصل الفرع كل يوم الصبح. اختار اللي يعجبك، والتوصيل في ٤٥ دقيقة.",
      subEn: "Fresh produce lands every morning. Pick what you like and we deliver in 45 minutes.",
      cta: "اطلب خضار وفاكهة", ctaEn: "Shop fruit & vegetables",
      href: "#/c/produce",
      img: "assets/img/banner-produce.webp"
    },
    {
      id: "o2",
      kicker: "عرض الأسبوع", kickerEn: "This week's offer",
      title: "الألبان والجبن خصم ١٥٪",
      titleEn: "15% off dairy and cheese",
      sub: "جبنة بيضاء بلدي الكيلو بـ ١٦٠ بدل ١٨٠، واللبن والزبادي طازة كل يوم.",
      subEn: "Baladi white cheese is 160 a kilo instead of 180, and the milk and yoghurt are fresh daily.",
      cta: "اطلب من قسم الألبان", ctaEn: "Shop dairy & cheese",
      href: "#/c/dairy",
      img: "assets/img/banner-dairy.webp"
    },
    {
      id: "o3",
      kicker: "عرض الحلاوة", kickerEn: "Halva offer",
      title: "حلاوة طحينية ٥٠٠ جم بـ ٨٥ بدل ١٠٠",
      titleEn: "500 g sesame halva, 85 instead of 100",
      sub: "حلاوة سادة وبالمكسرات، وبسبوسة وبقلاوة تتقطع في المحل طازة.",
      subEn: "Plain and nut halva, plus basbousa and baklava cut fresh in the shop.",
      cta: "شوف قسم الحلاوة", ctaEn: "Shop halva & sweets",
      href: "#/c/sweets",
      img: "assets/img/banner-sweets.webp"
    },
    {
      id: "o4",
      kicker: "عرض المجمدات", kickerEn: "Frozen offer",
      title: "آيس كريم فاميلي لتر بـ ٩٥ بدل ١٢٠",
      titleEn: "A litre of family ice cream, 95 instead of 120",
      sub: "وكمان كورنيتو ومصاصات وبطاطس مجمدة، كله في الفريزر جاهز للتوصيل.",
      subEn: "Plus cones, lollies and frozen fries, all ready in the freezer for delivery.",
      cta: "اطلب من المجمدات", ctaEn: "Shop frozen",
      href: "#/c/frozen",
      img: "assets/img/banner-icecream.webp"
    }
  ],

  steps: [
    { n: "١", nEn: "1",
      title: "اختار اللي ناقصك", titleEn: "Pick what you need",
      body: "اتفرج على الأقسام والأسعار، وحط الطلب في السلة. الأسعار اللي شايفها هي اللي بتتحسب.",
      bodyEn: "Browse the aisles and prices, then add what you need to the cart. The prices you see are the prices you pay." },
    { n: "٢", nEn: "2",
      title: "اختار طريقة الدفع", titleEn: "Choose how to pay",
      body: "تحوّل على إنستاباي وتبعت صورة التحويل على واتساب، أو تكلّمنا على واتساب وندفع عند التسليم.",
      bodyEn: "Transfer on InstaPay and send the receipt on WhatsApp, or talk to us on WhatsApp and pay on delivery." },
    { n: "٣", nEn: "3",
      title: "التوصيل في ٤٥ دقيقة", titleEn: "Delivered in 45 minutes",
      body: "الطلب بيطلع من الفرع على طول، ويوصلك في خلال ٤٥ دقيقة داخل المنصورة.",
      bodyEn: "The order leaves the shop straight away and reaches you within 45 minutes inside Mansoura." }
  ]
};
