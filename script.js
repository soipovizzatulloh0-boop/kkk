/* ============================================================================
   fast.vilosiped — Application Core & Multi-Page Storefront Engine (app.js)
   Features:
   - i18n (UZ / RU / EN) with data-i18n & data-i18n-placeholder bindings
   - Theme Engine (Light / Dark mode persisted in localStorage)
   - Catalog Dataset (Road, MTB, Gravel, E-Bike, City)
   - Search, Multi-facet Filters, Sorting, View Toggle, Pagination
   - Product Detail Hydration (query ?id=, gallery thumbs, color/size, tabs)
   - Favorites (Izbranniy) + Side-by-Side Comparison
   - Cart Drawer + Checkout Calculation + Promo Codes + Order History
   ============================================================================ */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    LANG: 'fv_lang_v1',
    THEME: 'fv_theme_v1',
    CART: 'fv_cart_v1',
    FAVS: 'fv_favs_v1',
    COMPARE: 'fv_compare_v1',
    ORDERS: 'fv_orders_v1',
    PROMO: 'fv_promo_v1',
    VIEW: 'fv_view_v1',
  };

  const DEFAULT_IMAGE = 'assets/road-bike-hero.jpg';

  const PRODUCTS = [
    {
      id: 'fv-aero-01',
      name: {
        uz: 'FV-Aero Sky 01',
        ru: 'FV-Aero Sky 01',
        en: 'FV-Aero Sky 01',
      },
      brand: 'FastLab',
      category: 'road',
      price: 18500000,
      rating: 4.9,
      reviews: 128,
      inStock: true,
      featured: true,
      material: 'Carbon',
      colors: ['sky', 'pink', 'dark'],
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'assets/road-bike-hero.jpg',
      gallery: [
        'assets/road-bike-hero.jpg',
        'assets/road-bike-frame.jpg',
        'assets/road-bike-cockpit.jpg',
      ],
      specs: {
        frame: 'Toray T800 Carbon Monocoque',
        drivetrain: '2x12 Speed Precision Groupset',
        brakes: 'Hydraulic Disc 160/140mm',
        wheels: '700x28c Tubeless Ready',
        weight: '7.8 kg',
      },
      desc: {
        uz: 'Aerodinamik karbon rama, gidravlik disk tormozlar va tezkor shosse uzatmasi.',
        ru: 'Аэродинамическая карбоновая рама, гидравлические дисковые тормоза и шоссейный привод.',
        en: 'Aerodynamic carbon frame, hydraulic disc brakes, and responsive road drivetrain.',
      },
    },
    {
      id: 'fv-trail-pink-02',
      name: {
        uz: 'TrailPeak Rose Pro',
        ru: 'TrailPeak Rose Pro',
        en: 'TrailPeak Rose Pro',
      },
      brand: 'TrailPeak',
      category: 'mtb',
      price: 14200000,
      rating: 4.8,
      reviews: 94,
      inStock: true,
      featured: true,
      material: 'Aluminum',
      colors: ['pink', 'dark'],
      sizes: ['S', 'M', 'L'],
      image: 'assets/road-bike-frame.jpg',
      gallery: ['assets/road-bike-frame.jpg', 'assets/road-bike-hero.jpg'],
      specs: {
        frame: '6061-T6 Hydroformed Aluminum',
        drivetrain: '1x12 Wide-Range MTB',
        brakes: '4-Piston Hydraulic Disc',
        wheels: '29x2.35 Trail Tubeless',
        weight: '12.4 kg',
      },
      desc: {
        uz: 'Tog‘ so‘qmoqlari va notekis yo‘llar uchun kuchaytirilgan amortizatsiya.',
        ru: 'Усиленная амортизация для горных троп и сложного рельефа.',
        en: 'Reinforced suspension built for mountain singletrack and technical climbs.',
      },
    },
    {
      id: 'fv-gravel-03',
      name: {
        uz: 'AeroPulse Horizon Gravel',
        ru: 'AeroPulse Horizon Gravel',
        en: 'AeroPulse Horizon Gravel',
      },
      brand: 'AeroPulse',
      category: 'gravel',
      price: 16800000,
      rating: 4.9,
      reviews: 76,
      inStock: true,
      featured: true,
      material: 'Carbon',
      colors: ['sky', 'white', 'dark'],
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'assets/road-bike-cockpit.jpg',
      gallery: ['assets/road-bike-cockpit.jpg', 'assets/road-bike-hero.jpg'],
      specs: {
        frame: 'Gravel Endurance Carbon',
        drivetrain: '1x11 Adventure Gear',
        brakes: 'Flat-Mount Hydraulic Disc',
        wheels: '700x42c Gravel Tread',
        weight: '8.9 kg',
      },
      desc: {
        uz: 'Asfalt, shag‘al va uzoq sayohat sumkalari uchun universal gravel velosiped.',
        ru: 'Универсальный гравийник для асфальта, гравия и байкпакинга.',
        en: 'Versatile gravel machine ready for tarmac, fire roads, and bikepacking.',
      },
    },
    {
      id: 'fv-ebike-04',
      name: {
        uz: 'VoltRide Aqua Assist',
        ru: 'VoltRide Aqua Assist',
        en: 'VoltRide Aqua Assist',
      },
      brand: 'VoltRide',
      category: 'ebike',
      price: 27900000,
      rating: 4.9,
      reviews: 61,
      inStock: true,
      featured: true,
      material: 'Aluminum',
      colors: ['sky', 'pink'],
      sizes: ['M', 'L', 'XL'],
      image: 'assets/road-bike-hero.jpg',
      gallery: ['assets/road-bike-hero.jpg', 'assets/road-bike-cockpit.jpg'],
      specs: {
        frame: 'Integrated Battery Alloy',
        drivetrain: 'Mid-Drive 250W + 10-Speed',
        brakes: 'Hydraulic E-Bike Disc',
        wheels: '28x2.0 Commuter Armor',
        weight: '17.6 kg',
      },
      desc: {
        uz: '110 km gacha yurish zaxirasi va aqlli pedal-assist rejimlari.',
        ru: 'Запас хода до 110 км и интеллектуальные режимы ассиста.',
        en: 'Up to 110 km range with torque-sensing pedal assist.',
      },
    },
    {
      id: 'fv-city-05',
      name: {
        uz: 'FastLab Breeze City',
        ru: 'FastLab Breeze City',
        en: 'FastLab Breeze City',
      },
      brand: 'FastLab',
      category: 'city',
      price: 7800000,
      rating: 4.7,
      reviews: 142,
      inStock: true,
      featured: true,
      material: 'Chromoly',
      colors: ['pink', 'white', 'sky'],
      sizes: ['S', 'M', 'L'],
      image: 'assets/road-bike-frame.jpg',
      gallery: ['assets/road-bike-frame.jpg'],
      specs: {
        frame: 'Double-Butted Chromoly',
        drivetrain: 'Internal 7-Speed Hub',
        brakes: 'Dual-Pivot Caliper / Disc',
        wheels: '700x32c Urban Guard',
        weight: '10.6 kg',
      },
      desc: {
        uz: 'Kundalik ish va o‘qish qatnovi uchun yengil, qulay shahar modeli.',
        ru: 'Лёгкий и комфортный городской велосипед на каждый день.',
        en: 'Nimble daily commuter engineered for effortless city rides.',
      },
    },
    {
      id: 'fv-aero-pro-06',
      name: {
        uz: 'AeroPulse Velocity X',
        ru: 'AeroPulse Velocity X',
        en: 'AeroPulse Velocity X',
      },
      brand: 'AeroPulse',
      category: 'road',
      price: 31500000,
      rating: 5.0,
      reviews: 39,
      inStock: false,
      featured: true,
      material: 'Carbon',
      colors: ['sky', 'dark'],
      sizes: ['M', 'L', 'XL'],
      image: 'assets/road-bike-cockpit.jpg',
      gallery: ['assets/road-bike-cockpit.jpg', 'assets/road-bike-frame.jpg'],
      specs: {
        frame: 'Ultra-Light Aero Carbon',
        drivetrain: '2x12 Electronic Wireless',
        brakes: 'Hydraulic Aero Disc',
        wheels: '50mm Carbon Wheelset',
        weight: '7.1 kg',
      },
      desc: {
        uz: 'Poyga darajasidagi karbon g‘ildiraklar va maksimal qattiqlik.',
        ru: 'Гоночные карбоновые колёса и максимальная жёсткость.',
        en: 'Race-grade carbon wheels and wind-tunnel proven stiffness.',
      },
    },
  ];

  const I18N = {
    uz: {
      'meta.home.title': 'fast.vilosiped — Zamonaviy velosipedlar do‘koni',
      'meta.catalog.title': 'Katalog — fast.vilosiped',
      'meta.product.title': 'Model tafsiloti — fast.vilosiped',
      'meta.favorites.title': 'Sevimlilar (Izbranniy) — fast.vilosiped',
      'meta.checkout.title': 'Buyurtma berish — fast.vilosiped',
      'a11y.skipToContent': 'Asosiy mazmunga o‘tish',
      'topbar.promo': '2026 mavsumi: Toshkent bo‘ylab bepul yetkazib berish + 2 yil ramka kafolati',
      'topbar.support': '24/7 Servis markazi',
      'topbar.trackOrder': 'Buyurtmani tekshirish',
      'brand.tagline': 'Aero & Trail Lab',
      'nav.home': 'Bosh sahifa',
      'nav.catalog': 'Katalog',
      'nav.product': 'Model tafsiloti',
      'nav.favorites': 'Sevimlilar',
      'nav.checkout': 'Buyurtma',
      'cart.button': 'Savatcha',
      'cart.title': 'Savatcha',
      'cart.subtotal': 'Jami summa',
      'cart.checkout': 'Buyurtma berish',
      'cart.empty': 'Savatchangiz hozircha bo‘sh.',
      'hero.eyebrow': 'Yangi kolleksiya • Havorang & Pushtirang editsiya',
      'hero.title': 'Shahar va trassada mutlaq tezlik',
      'hero.subtitle':
        'fast.vilosiped — yengil karbon ramalar, aniq disk tormozlari va individual sozlash. Sevimlilarga qo‘shing va bir necha daqiqada buyurtma bering.',
      'hero.ctaCatalog': 'Katalogga o‘tish',
      'hero.ctaFeatured': 'Flagman modelni ko‘rish',
      'hero.cardTag': 'Aero Series',
      'search.label': 'Velosiped qidirish',
      'search.placeholder': 'Masalan: Aero Cloud, Gravel Pink, MTB...',
      'search.cta': 'Qidirish',
      'common.details': 'Batafsil',
      'common.viewAll': 'Barchasini ko‘rish →',
      'common.addCart': 'Savatchaga',
      'common.compare': 'Solishtir',
      'categories.kicker': 'Yo‘nalishlar',
      'categories.title': 'Kategoriyalar bo‘yicha tanlang',
      'trending.kicker': 'Xit savdolar',
      'trending.title': 'Eng ko‘p tanlangan modellar',
      'why.kicker': 'Afzalliklar',
      'why.title': 'Nima uchun fast.vilosiped?',
      'promo.tag': 'MAXSUS TAKLIF',
      'promo.title': 'Birinchi buyurtmaga FAST10 promo-kodi',
      'promo.desc': 'Velosiped va aksessuarlarga 10% chegirma hamda bepul servis tekshiruvi.',
      'promo.placeholder': 'email@domain.uz yoki +998...',
      'promo.cta': 'Kodni olish',
      'catalog.kicker': '2026 Kolleksiyasi',
      'catalog.title': 'Barcha velosipedlar katalogi',
      'catalog.subtitle': 'Shahar, shosse va tog‘ yo‘llari uchun yengil hamda mustahkam modellar.',
      'catalog.stat.total': 'Jami modellar',
      'catalog.stat.inStock': 'Sotuvda bor',
      'catalog.showing': 'Ko‘rsatilmoqda:',
      'catalog.items': 'ta model',
      'catalog.empty.title': 'Hech qanday velosiped topilmadi',
      'catalog.empty.desc': 'Filtr parametrlarini kengaytiring yoki barcha filtrlarni tozalab ko‘ring.',
      'filter.heading': 'Filtrlar',
      'filter.reset': 'Tozalash',
      'filter.resetAll': 'Barcha filtrlarni tozalash',
      'filter.all': 'Barchasi',
      'filter.category': 'Kategoriya',
      'filter.price': 'Maksimal narx',
      'filter.brand': 'Brend',
      'filter.material': 'Rama materiali',
      'filter.size': 'O‘lcham',
      'filter.color': 'Rang aksenti',
      'filter.inStockOnly': 'Faqat sotuvda bor',
      'filter.apply': 'Natijalarni ko‘rish',
      'cat.road.short': 'Shosse (Road)',
      'cat.mtb.short': 'Tog‘ (MTB)',
      'cat.gravel.short': 'Gravel',
      'cat.ebike.short': 'E-Bike',
      'cat.city.short': 'Shahar (City)',
      'product.inStock': 'Sotuvda bor',
      'product.outOfStock': 'Buyurtma asosida',
      'product.addToCart': 'Savatchaga qo‘shish',
      'product.favorite': 'Sevimlilar',
      'product.buyNow': 'Bir klikda buyurtma berish',
      'favorites.kicker': 'Izbranniy ro‘yxati',
      'favorites.title': 'Sevimli velosipedlaringiz',
      'favorites.moveAll': 'Barchasini savatchaga o‘tkazish',
      'favorites.clearAll': 'Ro‘yxatni tozalash',
      'favorites.empty.title': 'Sevimlilar ro‘yxati hozircha bo‘sh',
      'favorites.empty.desc': 'Katalogdan yurakcha belgisini bosing — modellar shu yerda saqlanadi.',
      'compare.selected': 'ta model solishtirishga tanlandi',
      'compare.open': 'Taqqoslash',
      'checkout.kicker': 'Xavfsiz rasmiylashtirish',
      'checkout.title': 'Savatcha va buyurtma berish',
      'checkout.customerTitle': '1. Xaridor ma’lumotlari',
      'checkout.deliveryTitle': '2. Yetkazib berish usuli',
      'checkout.paymentTitle': '3. To‘lov usuli',
      'checkout.submit': 'Buyurtmani tasdiqlash',
      'checkout.itemsTitle': 'Buyurtma tarkibi',
      'checkout.clearCart': 'Tozalash',
      'checkout.applyPromo': 'Qo‘llash',
      'checkout.discount': 'Chegirma',
      'checkout.deliveryFee': 'Yetkazib berish',
      'checkout.total': 'Jami to‘lov',
      'footer.about': 'Shahar, trassa va tog‘ yo‘llari uchun ishonchli velosipedlar hamda servis markazi.',
      'footer.pages': 'Sahifalar',
      'footer.contacts': 'Aloqa',
      'footer.copyright': '© 2026 fast.vilosiped. Barcha huquqlar himoyalangan.',
      'toast.addedCart': 'Savatchaga qo‘shildi',
      'toast.favAdded': 'Sevimlilar (Izbranniy)ga qo‘shildi',
      'toast.favRemoved': 'Sevimlilardan olib tashlandi',
      'toast.promoApplied': 'FAST10 promo-kodi qo‘llandi (-10%)',
      'toast.orderCreated': 'Buyurtma muvaffaqiyatli rasmiylashtirildi!',
    },
    ru: {
      'meta.home.title': 'fast.vilosiped — Магазин современных велосипедов',
      'meta.catalog.title': 'Каталог — fast.vilosiped',
      'meta.product.title': 'Карточка модели — fast.vilosiped',
      'meta.favorites.title': 'Избранное — fast.vilosiped',
      'meta.checkout.title': 'Оформление заказа — fast.vilosiped',
      'a11y.skipToContent': 'Перейти к содержимому',
      'topbar.promo': 'Сезон 2026: Бесплатная доставка по Ташкенту + 2 года гарантии на раму',
      'topbar.support': 'Сервис 24/7',
      'topbar.trackOrder': 'Проверить заказ',
      'brand.tagline': 'Aero & Trail Lab',
      'nav.home': 'Главная',
      'nav.catalog': 'Каталог',
      'nav.product': 'Модель',
      'nav.favorites': 'Избранное',
      'nav.checkout': 'Заказ',
      'cart.button': 'Корзина',
      'cart.title': 'Корзина',
      'cart.subtotal': 'Итого',
      'cart.checkout': 'Оформить заказ',
      'cart.empty': 'Ваша корзина пока пуста.',
      'hero.eyebrow': 'Новая коллекция • Голубой и розовый акцент',
      'hero.title': 'Абсолютная скорость в городе и на трассе',
      'hero.subtitle':
        'fast.vilosiped — лёгкие карбоновые рамы, дисковые тормоза и точная настройка. Добавляйте в избранное и оформляйте заказ за пару минут.',
      'hero.ctaCatalog': 'В каталог',
      'hero.ctaFeatured': 'Флагманская модель',
      'hero.cardTag': 'Aero Series',
      'search.label': 'Поиск велосипеда',
      'search.placeholder': 'Например: Aero, Gravel, MTB...',
      'search.cta': 'Найти',
      'common.details': 'Подробнее',
      'common.viewAll': 'Смотреть все →',
      'common.addCart': 'В корзину',
      'common.compare': 'Сравнить',
      'categories.kicker': 'Направления',
      'categories.title': 'Выберите категорию',
      'trending.kicker': 'Хиты продаж',
      'trending.title': 'Популярные модели',
      'why.kicker': 'Преимущества',
      'why.title': 'Почему fast.vilosiped?',
      'promo.tag': 'СПЕЦПРЕДЛОЖЕНИЕ',
      'promo.title': 'Промокод FAST10 на первый заказ',
      'promo.desc': 'Скидка 10% на велосипеды и аксессуары + бесплатное ТО.',
      'promo.placeholder': 'email@domain.uz или +998...',
      'promo.cta': 'Получить код',
      'catalog.kicker': 'Коллекция 2026',
      'catalog.title': 'Полный каталог велосипедов',
      'catalog.subtitle': 'Лёгкие и надёжные модели для города, шоссе и гор.',
      'catalog.stat.total': 'Всего моделей',
      'catalog.stat.inStock': 'В наличии',
      'catalog.showing': 'Показано:',
      'catalog.items': 'моделей',
      'catalog.empty.title': 'Велосипеды не найдены',
      'catalog.empty.desc': 'Расширьте параметры или сбросьте фильтры.',
      'filter.heading': 'Фильтры',
      'filter.reset': 'Сбросить',
      'filter.resetAll': 'Сбросить все фильтры',
      'filter.all': 'Все',
      'filter.category': 'Категория',
      'filter.price': 'Макс. цена',
      'filter.brand': 'Бренд',
      'filter.material': 'Материал рамы',
      'filter.size': 'Размер',
      'filter.color': 'Цвет',
      'filter.inStockOnly': 'Только в наличии',
      'filter.apply': 'Показать',
      'cat.road.short': 'Шоссе (Road)',
      'cat.mtb.short': 'MTB',
      'cat.gravel.short': 'Gravel',
      'cat.ebike.short': 'E-Bike',
      'cat.city.short': 'Город (City)',
      'product.inStock': 'В наличии',
      'product.outOfStock': 'Под заказ',
      'product.addToCart': 'Добавить в корзину',
      'product.favorite': 'Избранное',
      'product.buyNow': 'Купить в 1 клик',
      'favorites.kicker': 'Избранное',
      'favorites.title': 'Ваши избранные велосипеды',
      'favorites.moveAll': 'Перенести всё в корзину',
      'favorites.clearAll': 'Очистить список',
      'favorites.empty.title': 'Список избранного пуст',
      'favorites.empty.desc': 'Нажмите сердечко в каталоге, чтобы сохранить модель.',
      'compare.selected': 'моделей выбрано для сравнения',
      'compare.open': 'Сравнить',
      'checkout.kicker': 'Безопасное оформление',
      'checkout.title': 'Корзина и оформление заказа',
      'checkout.customerTitle': '1. Данные покупателя',
      'checkout.deliveryTitle': '2. Способ доставки',
      'checkout.paymentTitle': '3. Способ оплаты',
      'checkout.submit': 'Подтвердить заказ',
      'checkout.itemsTitle': 'Состав заказа',
      'checkout.clearCart': 'Очистить',
      'checkout.applyPromo': 'Применить',
      'checkout.discount': 'Скидка',
      'checkout.deliveryFee': 'Доставка',
      'checkout.total': 'К оплате',
      'footer.about': 'Надёжные велосипеды и сервис-центр для города, трассы и гор.',
      'footer.pages': 'Страницы',
      'footer.contacts': 'Контакты',
      'footer.copyright': '© 2026 fast.vilosiped. Все права защищены.',
      'toast.addedCart': 'Добавлено в корзину',
      'toast.favAdded': 'Добавлено в избранное',
      'toast.favRemoved': 'Удалено из избранного',
      'toast.promoApplied': 'Промокод FAST10 применён (-10%)',
      'toast.orderCreated': 'Заказ успешно оформлен!',
    },
    en: {
      'meta.home.title': 'fast.vilosiped — Modern Bike Storefront',
      'meta.catalog.title': 'Catalog — fast.vilosiped',
      'meta.product.title': 'Bike Details — fast.vilosiped',
      'meta.favorites.title': 'Favorites — fast.vilosiped',
      'meta.checkout.title': 'Checkout — fast.vilosiped',
      'a11y.skipToContent': 'Skip to main content',
      'topbar.promo': '2026 Season: Free Tashkent delivery + 2-year frame warranty',
      'topbar.support': '24/7 Service Lab',
      'topbar.trackOrder': 'Track order',
      'brand.tagline': 'Aero & Trail Lab',
      'nav.home': 'Home',
      'nav.catalog': 'Catalog',
      'nav.product': 'Product',
      'nav.favorites': 'Favorites',
      'nav.checkout': 'Checkout',
      'cart.button': 'Cart',
      'cart.title': 'Shopping Cart',
      'cart.subtotal': 'Subtotal',
      'cart.checkout': 'Checkout',
      'cart.empty': 'Your cart is currently empty.',
      'hero.eyebrow': 'New drop • Sky Blue & Rose Pink edition',
      'hero.title': 'Pure speed on city streets and open roads',
      'hero.subtitle':
        'fast.vilosiped — lightweight carbon frames, hydraulic disc brakes, and pro tuning. Save favorites and order in minutes.',
      'hero.ctaCatalog': 'Browse catalog',
      'hero.ctaFeatured': 'View flagship bike',
      'hero.cardTag': 'Aero Series',
      'search.label': 'Search bikes',
      'search.placeholder': 'Try: Aero, Gravel, MTB...',
      'search.cta': 'Search',
      'common.details': 'Details',
      'common.viewAll': 'View all →',
      'common.addCart': 'Add to cart',
      'common.compare': 'Compare',
      'categories.kicker': 'Disciplines',
      'categories.title': 'Shop by category',
      'trending.kicker': 'Best sellers',
      'trending.title': 'Most popular builds',
      'why.kicker': 'Why us',
      'why.title': 'Why fast.vilosiped?',
      'promo.tag': 'SPECIAL OFFER',
      'promo.title': 'FAST10 code on your first order',
      'promo.desc': '10% off bikes and gear plus a complimentary tune-up.',
      'promo.placeholder': 'email@domain.com or +998...',
      'promo.cta': 'Claim code',
      'catalog.kicker': '2026 Lineup',
      'catalog.title': 'Complete bicycle catalog',
      'catalog.subtitle': 'Responsive road, trail, gravel, electric, and urban bikes.',
      'catalog.stat.total': 'Total models',
      'catalog.stat.inStock': 'In stock',
      'catalog.showing': 'Showing:',
      'catalog.items': 'models',
      'catalog.empty.title': 'No bikes match your filters',
      'catalog.empty.desc': 'Broaden your criteria or reset all filters.',
      'filter.heading': 'Filters',
      'filter.reset': 'Reset',
      'filter.resetAll': 'Reset all filters',
      'filter.all': 'All',
      'filter.category': 'Category',
      'filter.price': 'Max price',
      'filter.brand': 'Brand',
      'filter.material': 'Frame material',
      'filter.size': 'Size',
      'filter.color': 'Accent color',
      'filter.inStockOnly': 'In stock only',
      'filter.apply': 'Apply filters',
      'cat.road.short': 'Road',
      'cat.mtb.short': 'MTB',
      'cat.gravel.short': 'Gravel',
      'cat.ebike.short': 'E-Bike',
      'cat.city.short': 'City',
      'product.inStock': 'In stock',
      'product.outOfStock': 'Made to order',
      'product.addToCart': 'Add to cart',
      'product.favorite': 'Favorites',
      'product.buyNow': 'Buy in 1 click',
      'favorites.kicker': 'Saved builds',
      'favorites.title': 'Your favorite bikes',
      'favorites.moveAll': 'Move all to cart',
      'favorites.clearAll': 'Clear favorites',
      'favorites.empty.title': 'No favorites yet',
      'favorites.empty.desc': 'Tap the heart on any bike in the catalog to save it here.',
      'compare.selected': 'models selected to compare',
      'compare.open': 'Compare',
      'checkout.kicker': 'Secure checkout',
      'checkout.title': 'Cart & checkout',
      'checkout.customerTitle': '1. Customer details',
      'checkout.deliveryTitle': '2. Delivery method',
      'checkout.paymentTitle': '3. Payment method',
      'checkout.submit': 'Place order',
      'checkout.itemsTitle': 'Order summary',
      'checkout.clearCart': 'Clear',
      'checkout.applyPromo': 'Apply',
      'checkout.discount': 'Discount',
      'checkout.deliveryFee': 'Shipping',
      'checkout.total': 'Total due',
      'footer.about': 'Precision bicycles and workshop support for city, road, and trail.',
      'footer.pages': 'Pages',
      'footer.contacts': 'Contact',
      'footer.copyright': '© 2026 fast.vilosiped. All rights reserved.',
      'toast.addedCart': 'Added to cart',
      'toast.favAdded': 'Added to favorites',
      'toast.favRemoved': 'Removed from favorites',
      'toast.promoApplied': 'FAST10 promo applied (-10%)',
      'toast.orderCreated': 'Order placed successfully!',
    },
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || 'uz',
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || 'light',
    cart: readJSON(STORAGE_KEYS.CART, []),
    favs: readJSON(STORAGE_KEYS.FAVS, ['fv-aero-01', 'fv-trail-pink-02']),
    compare: readJSON(STORAGE_KEYS.COMPARE, ['fv-aero-01', 'fv-gravel-03']),
    orders: readJSON(STORAGE_KEYS.ORDERS, []),
    promo: localStorage.getItem(STORAGE_KEYS.PROMO) || '',
    view: localStorage.getItem(STORAGE_KEYS.VIEW) || 'grid',
    filters: {
      search: '',
      categories: [],
      maxPrice: 35000000,
      brands: [],
      materials: [],
      size: '',
      color: '',
      inStockOnly: false,
      sort: 'featured',
      page: 1,
      perPage: 6,
    },
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors in restricted contexts
    }
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.uz;
    return dict[key] || I18N.uz[key] || key;
  }

  function formatPrice(amount) {
    const locale = state.lang === 'ru' ? 'ru-RU' : state.lang === 'en' ? 'en-US' : 'uz-UZ';
    const formatted = new Intl.NumberFormat(locale).format(Math.round(amount));
    return `${formatted} UZS`;
  }

  function showToast(message) {
    const region = document.querySelector('[data-toast-region]');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(() => toast.remove(), 2800);
  }

  // Theme & i18n
  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
  }

  function applyLanguage(lang) {
    state.lang = ['uz', 'ru', 'en'].includes(lang) ? lang : 'uz';
    document.documentElement.setAttribute('lang', state.lang);
    localStorage.setItem(STORAGE_KEYS.LANG, state.lang);

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === state.lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[state.lang]?.[key]) el.textContent = I18N[state.lang][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[state.lang]?.[key]) el.setAttribute('placeholder', I18N[state.lang][key]);
    });

    renderAll();
  }

  // Cart & Favorites Mutations
  function addToCart(productId, qty = 1, options = {}) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const size = options.size || product.sizes[0] || 'M';
    const color = options.color || product.colors[0] || 'sky';
    const existing = state.cart.find(
      (item) => item.id === productId && item.size === size && item.color === color
    );
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty, size, color });
    }
    writeJSON(STORAGE_KEYS.CART, state.cart);
    renderBadges();
    renderCartDrawer();
    renderCheckout();
    showToast(`${t('toast.addedCart')}: ${product.name[state.lang] || product.name.uz}`);
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart.splice(index, 1);
    writeJSON(STORAGE_KEYS.CART, state.cart);
    renderBadges();
    renderCartDrawer();
    renderCheckout();
  }

  function toggleFavorite(productId) {
    const idx = state.favs.indexOf(productId);
    if (idx >= 0) {
      state.favs.splice(idx, 1);
      showToast(t('toast.favRemoved'));
    } else {
      state.favs.unshift(productId);
      showToast(t('toast.favAdded'));
    }
    writeJSON(STORAGE_KEYS.FAVS, state.favs);
    renderAll();
  }

  function toggleCompare(productId) {
    const idx = state.compare.indexOf(productId);
    if (idx >= 0) {
      state.compare.splice(idx, 1);
    } else {
      if (state.compare.length >= 3) state.compare.shift();
      state.compare.push(productId);
    }
    writeJSON(STORAGE_KEYS.COMPARE, state.compare);
    renderCompareBar();
    renderCompareTable();
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }

  // Rendering Helpers
  function createProductCard(product) {
    const isFav = state.favs.includes(product.id);
    const title = product.name[state.lang] || product.name.uz;
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-card__media">
        <a href="product.html?id=${encodeURIComponent(product.id)}">
          <img src="${product.image || DEFAULT_IMAGE}" alt="${title}" loading="lazy" />
        </a>
        <button
          type="button"
          class="product-card__fav ${isFav ? 'is-active' : ''}"
          data-toggle-fav="${product.id}"
          aria-label="Sevimlilar"
        >${isFav ? '♥' : '♡'}</button>
      </div>
      <div class="product-card__body">
        <div class="product-card__meta">
          <span class="chip chip--sky">${product.category.toUpperCase()}</span>
          <span>${product.rating} ★</span>
        </div>
        <h3 class="product-card__title">
          <a href="product.html?id=${encodeURIComponent(product.id)}">${title}</a>
        </h3>
        <p class="muted">${product.desc[state.lang] || product.desc.uz}</p>
        <div class="product-card__price">${formatPrice(product.price)}</div>
        <div class="product-card__actions">
          <button type="button" class="btn btn--primary btn--sm flex-1" data-add-cart="${product.id}">
            ${t('common.addCart')}
          </button>
          <button type="button" class="btn btn--ghost btn--sm" data-toggle-compare="${product.id}">
            ${t('common.compare')}
          </button>
        </div>
      </div>
    `;
    return card;
  }

  function renderBadges() {
    const cartCount = state.cart.reduce((acc, i) => acc + i.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => (el.textContent = String(cartCount)));
    document.querySelectorAll('[data-fav-count]').forEach((el) => (el.textContent = String(state.favs.length)));
  }

  function renderCartDrawer() {
    const body = document.querySelector('[data-cart-items]');
    const subtotalEl = document.querySelector('[data-cart-subtotal]');
    if (!body) return;

    if (!state.cart.length) {
      body.innerHTML = `<p class="muted">${t('cart.empty')}</p>`;
    } else {
      body.innerHTML = state.cart
        .map((item, idx) => {
          const p = PRODUCTS.find((x) => x.id === item.id);
          if (!p) return '';
          return `
            <div class="cart-item" style="display:flex;gap:.75rem;align-items:center;padding:.75rem 0;border-bottom:1px solid var(--border-subtle);">
              <img src="${p.image || DEFAULT_IMAGE}" alt="${p.name.uz}" style="width:68px;height:52px;object-fit:cover;border-radius:10px;" />
              <div style="flex:1;min-width:0;">
                <strong style="display:block;">${p.name[state.lang] || p.name.uz}</strong>
                <small class="muted">${item.size} • ${item.color}</small>
                <div style="color:var(--accent-primary);font-weight:700;">${formatPrice(p.price * item.qty)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:.35rem;">
                <button type="button" class="icon-btn" style="width:30px;height:30px;" data-cart-delta="${idx}|-1">−</button>
                <span>${item.qty}</span>
                <button type="button" class="icon-btn" style="width:30px;height:30px;" data-cart-delta="${idx}|1">+</button>
              </div>
            </div>
          `;
        })
        .join('');
    }

    if (subtotalEl) subtotalEl.textContent = formatPrice(getCartSubtotal());
  }

  function renderFeatured(category = 'all') {
    const container = document.querySelector('[data-featured-products]');
    if (!container) return;
    const list =
      category === 'all' ? PRODUCTS.slice(0, 6) : PRODUCTS.filter((p) => p.category === category);
    container.innerHTML = '';
    list.forEach((p) => container.appendChild(createProductCard(p)));
  }

  function renderCatalog() {
    const grid = document.querySelector('[data-catalog-grid]');
    if (!grid) return;

    const totalEl = document.querySelector('[data-catalog-total]');
    const inStockEl = document.querySelector('[data-catalog-instock]');
    const countEl = document.querySelector('[data-results-count]');
    const emptyEl = document.querySelector('[data-catalog-empty]');

    if (totalEl) totalEl.textContent = String(PRODUCTS.length);
    if (inStockEl) inStockEl.textContent = String(PRODUCTS.filter((p) => p.inStock).length);

    const q = state.filters.search.trim().toLowerCase();
    let filtered = PRODUCTS.filter((p) => {
      const name = `${p.name.uz} ${p.name.ru} ${p.name.en} ${p.brand}`.toLowerCase();
      if (q && !name.includes(q)) return false;
      if (state.filters.categories.length && !state.filters.categories.includes(p.category)) return false;
      if (p.price > state.filters.maxPrice) return false;
      if (state.filters.brands.length && !state.filters.brands.includes(p.brand)) return false;
      if (state.filters.materials.length && !state.filters.materials.includes(p.material)) return false;
      if (state.filters.size && !p.sizes.includes(state.filters.size)) return false;
      if (state.filters.color && !p.colors.includes(state.filters.color)) return false;
      if (state.filters.inStockOnly && !p.inStock) return false;
      return true;
    });

    if (state.filters.sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (state.filters.sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (state.filters.sort === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);
    if (state.filters.sort === 'name-asc') {
      filtered.sort((a, b) => (a.name[state.lang] || a.name.uz).localeCompare(b.name[state.lang] || b.name.uz));
    }

    if (countEl) countEl.textContent = String(filtered.length);
    grid.classList.toggle('is-list', state.view === 'list');
    grid.innerHTML = '';

    if (!filtered.length) {
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    const start = (state.filters.page - 1) * state.filters.perPage;
    const pageItems = filtered.slice(start, start + state.filters.perPage);
    pageItems.forEach((p) => grid.appendChild(createProductCard(p)));
  }

  function renderProductDetail() {
    const container = document.querySelector('[data-product-detail]');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || PRODUCTS[0].id;
    const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

    const titleEl = document.querySelector('[data-product-title]');
    const descEl = document.querySelector('[data-product-desc]');
    const priceEl = document.querySelector('[data-product-price]');
    const instEl = document.querySelector('[data-product-installment]');
    const brandEl = document.querySelector('[data-product-brand]');
    const ratingEl = document.querySelector('[data-product-rating]');
    const mainImg = document.querySelector('[data-product-main-image]');
    const crumbEl = document.querySelector('[data-product-breadcrumb]');

    if (titleEl) titleEl.textContent = product.name[state.lang] || product.name.uz;
    if (crumbEl) crumbEl.textContent = product.name[state.lang] || product.name.uz;
    if (descEl) descEl.textContent = product.desc[state.lang] || product.desc.uz;
    if (priceEl) priceEl.textContent = formatPrice(product.price);
    if (instEl) instEl.textContent = `12 oyga bo‘lib to‘lash: ~${formatPrice(product.price / 12)} / oy`;
    if (brandEl) brandEl.textContent = product.brand;
    if (ratingEl) ratingEl.textContent = `${product.rating} ★ (${product.reviews})`;
    if (mainImg) mainImg.src = product.image || DEFAULT_IMAGE;

    const related = document.querySelector('[data-related-products]');
    if (related) {
      related.innerHTML = '';
      PRODUCTS.filter((p) => p.id !== product.id)
        .slice(0, 3)
        .forEach((p) => related.appendChild(createProductCard(p)));
    }

    const addBtn = document.querySelector('[data-product-add-cart]');
    if (addBtn) {
      addBtn.onclick = () => {
        const qtyInput = document.querySelector('[data-product-qty]');
        const size = document.querySelector('[data-product-sizes] .is-active')?.dataset.size || 'M';
        const color = document.querySelector('[data-product-colors] .is-active')?.dataset.color || 'sky';
        addToCart(product.id, Number(qtyInput?.value || 1), { size, color });
      };
    }

    const favBtn = document.querySelector('[data-product-toggle-fav]');
    if (favBtn) {
      const heart = favBtn.querySelector('[data-fav-heart]');
      if (heart) heart.textContent = state.favs.includes(product.id) ? '♥' : '♡';
      favBtn.onclick = () => toggleFavorite(product.id);
    }
  }

  function renderFavorites() {
    const grid = document.querySelector('[data-favorites-grid]');
    const empty = document.querySelector('[data-favorites-empty]');
    if (!grid) return;

    const favProducts = PRODUCTS.filter((p) => state.favs.includes(p.id));
    grid.innerHTML = '';
    if (!favProducts.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    favProducts.forEach((p) => grid.appendChild(createProductCard(p)));
  }

  function renderCompareBar() {
    const bar = document.querySelector('[data-compare-bar]');
    const countEl = document.querySelector('[data-compare-count]');
    if (!bar) return;
    bar.hidden = state.compare.length === 0;
    if (countEl) countEl.textContent = String(state.compare.length);
  }

  function renderCompareTable() {
    const table = document.querySelector('[data-compare-table]');
    if (!table) return;
    const items = PRODUCTS.filter((p) => state.compare.includes(p.id));
    if (items.length < 2) return;

    table.querySelector('thead tr').innerHTML =
      `<th>Parametr</th>` + items.map((p) => `<th>${p.name[state.lang] || p.name.uz}</th>`).join('');
    table.querySelector('tbody').innerHTML = `
      <tr><th>Narx</th>${items.map((p) => `<td>${formatPrice(p.price)}</td>`).join('')}</tr>
      <tr><th>Rama</th>${items.map((p) => `<td>${p.specs.frame}</td>`).join('')}</tr>
      <tr><th>Og‘irligi</th>${items.map((p) => `<td>${p.specs.weight}</td>`).join('')}</tr>
      <tr><th>Tormoz</th>${items.map((p) => `<td>${p.specs.brakes}</td>`).join('')}</tr>
    `;
  }

  function renderCheckout() {
    const container = document.querySelector('[data-checkout-items]');
    if (!container) return;

    const subtotal = getCartSubtotal();
    const discount = state.promo === 'FAST10' ? subtotal * 0.1 : 0;
    const deliveryType = document.querySelector('[data-delivery-option]:checked')?.value || 'courier';
    const deliveryFee = deliveryType === 'regional' && subtotal > 0 ? 150000 : 0;
    const total = Math.max(0, subtotal - discount + deliveryFee);

    container.innerHTML = state.cart.length
      ? state.cart
          .map((item, idx) => {
            const p = PRODUCTS.find((x) => x.id === item.id);
            if (!p) return '';
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:.65rem 0;border-bottom:1px solid var(--border-subtle);">
                <div>
                  <strong>${p.name[state.lang] || p.name.uz}</strong>
                  <div class="muted">${item.size} • ${item.qty} dona</div>
                </div>
                <div style="display:flex;align-items:center;gap:.4rem;">
                  <button type="button" class="icon-btn" style="width:28px;height:28px;" data-cart-delta="${idx}|-1">−</button>
                  <button type="button" class="icon-btn" style="width:28px;height:28px;" data-cart-delta="${idx}|1">+</button>
                </div>
              </div>
            `;
          })
          .join('')
      : `<p class="muted">${t('cart.empty')}</p>`;

    const setText = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val;
    };
    setText('[data-summary-subtotal]', formatPrice(subtotal));
    setText('[data-summary-discount]', `-${formatPrice(discount)}`);
    setText('[data-summary-delivery]', formatPrice(deliveryFee));
    setText('[data-summary-total]', formatPrice(total));

    const historyEl = document.querySelector('[data-order-history]');
    if (historyEl) {
      historyEl.innerHTML = state.orders.length
        ? state.orders
            .map(
              (o) => `
              <div class="card" style="margin-bottom:.85rem;">
                <strong>#${o.id}</strong> • ${o.name} • <span class="text-pink">${formatPrice(o.total)}</span>
                <div class="muted">${o.city} — ${o.address}</div>
              </div>
            `
            )
            .join('')
        : `<p class="muted">Hozircha buyurtmalar tarixi bo‘sh.</p>`;
    }
  }

  function renderAll() {
    renderBadges();
    renderCartDrawer();
    renderFeatured();
    renderCatalog();
    renderProductDetail();
    renderFavorites();
    renderCompareBar();
    renderCompareTable();
    renderCheckout();
  }

  // Global Event Delegation
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('[data-lang]');
      if (langBtn) return applyLanguage(langBtn.dataset.lang);

      if (e.target.closest('[data-theme-toggle]')) {
        return applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      }

      if (e.target.closest('[data-cart-open]')) {
        document.querySelector('[data-cart-drawer]')?.classList.add('is-open');
      }
      if (e.target.closest('[data-cart-close]')) {
        document.querySelector('[data-cart-drawer]')?.classList.remove('is-open');
      }
      if (e.target.closest('[data-nav-toggle]')) {
        document.querySelector('[data-mobile-drawer]')?.classList.add('is-open');
      }
      if (e.target.closest('[data-nav-close]')) {
        document.querySelector('[data-mobile-drawer]')?.classList.remove('is-open');
      }

      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) return addToCart(addBtn.dataset.addCart, 1);

      const favBtn = e.target.closest('[data-toggle-fav]');
      if (favBtn) return toggleFavorite(favBtn.dataset.toggleFav);

      const cmpBtn = e.target.closest('[data-toggle-compare]');
      if (cmpBtn) return toggleCompare(cmpBtn.dataset.toggleCompare);

      const deltaBtn = e.target.closest('[data-cart-delta]');
      if (deltaBtn) {
        const [idx, d] = deltaBtn.dataset.cartDelta.split('|').map(Number);
        return updateCartQty(idx, d);
      }

      const quickTab = e.target.closest('[data-quick-filter]');
      if (quickTab) {
        document.querySelectorAll('[data-quick-filter]').forEach((b) => b.classList.remove('is-active'));
        quickTab.classList.add('is-active');
        renderFeatured(quickTab.dataset.quickFilter);
      }

      const pill = e.target.closest('[data-pill-category]');
      if (pill) {
        const cat = pill.dataset.pillCategory;
        state.filters.categories = cat === 'all' ? [] : [cat];
        renderCatalog();
      }

      const viewBtn = e.target.closest('[data-view-mode]');
      if (viewBtn) {
        state.view = viewBtn.dataset.viewMode;
        localStorage.setItem(STORAGE_KEYS.VIEW, state.view);
        renderCatalog();
      }

      if (e.target.closest('[data-fav-move-all]')) {
        state.favs.forEach((id) => addToCart(id, 1));
      }
      if (e.target.closest('[data-fav-clear]')) {
        state.favs = [];
        writeJSON(STORAGE_KEYS.FAVS, state.favs);
        renderAll();
      }
      if (e.target.closest('[data-compare-clear]')) {
        state.compare = [];
        writeJSON(STORAGE_KEYS.COMPARE, state.compare);
        renderCompareBar();
        renderCompareTable();
      }
      if (e.target.closest('[data-cart-clear]')) {
        state.cart = [];
        writeJSON(STORAGE_KEYS.CART, state.cart);
        renderAll();
      }
    });

    document.addEventListener('input', (e) => {
      if (e.target.matches('[data-filter-search]')) {
        state.filters.search = e.target.value;
        renderCatalog();
      }
      if (e.target.matches('[data-filter-price]')) {
        state.filters.maxPrice = Number(e.target.value);
        const readout = document.querySelector('[data-price-readout]');
        if (readout) readout.textContent = formatPrice(state.filters.maxPrice);
        renderCatalog();
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target.matches('[data-catalog-sort]')) {
        state.filters.sort = e.target.value;
        renderCatalog();
      }
      if (e.target.matches('[data-delivery-option]')) {
        renderCheckout();
      }
    });

    document.addEventListener('submit', (e) => {
      if (e.target.matches('[data-promo-form]')) {
        e.preventDefault();
        const code = (document.querySelector('[data-promo-input]')?.value || '').trim().toUpperCase();
        if (code === 'FAST10') {
          state.promo = code;
          localStorage.setItem(STORAGE_KEYS.PROMO, code);
          showToast(t('toast.promoApplied'));
          renderCheckout();
        }
      }

      if (e.target.matches('[data-checkout-form]')) {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value.trim();
        const phone = form.phone.value.trim();
        const city = form.city.value;
        const address = form.address.value.trim();
        if (!name || !phone || !address) return;

        const subtotal = getCartSubtotal();
        const discount = state.promo === 'FAST10' ? subtotal * 0.1 : 0;
        const order = {
          id: `FV-${Date.now().toString().slice(-6)}`,
          name,
          phone,
          city,
          address,
          total: Math.max(0, subtotal - discount),
        };
        state.orders.unshift(order);
        state.cart = [];
        writeJSON(STORAGE_KEYS.ORDERS, state.orders);
        writeJSON(STORAGE_KEYS.CART, state.cart);

        const receipt = document.querySelector('[data-order-receipt]');
        const summary = document.querySelector('[data-order-receipt-summary]');
        if (receipt) receipt.hidden = false;
        if (summary) summary.textContent = `#${order.id} — ${name} (${formatPrice(order.total)})`;
        showToast(t('toast.orderCreated'));
        renderAll();
      }
    });
  }

  // Boot
  applyTheme(state.theme);
  bindEvents();
  applyLanguage(state.lang);
})();