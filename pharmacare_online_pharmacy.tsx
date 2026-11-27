import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search, ShoppingCart, ShieldCheck, Phone, Clock, MapPin,
  HeartPulse, Pill, Stethoscope, Thermometer, Baby, Sparkles,
  Cross, CheckCircle2, AlertTriangle, FileText, Upload, Plus, Minus,
  Trash2, ChevronRight, Star, SlidersHorizontal,
  X, ArrowRight, Package, Truck, Store, CreditCard, Banknote,
  LayoutDashboard, Box, ShoppingBag, Users, Image as ImageIcon,
  LogOut, Edit3, Send, Menu, Award, Lock,
  RefreshCw, Tag, Building2, TrendingUp, Droplets, Sun
} from 'lucide-react';

// ============================================================================
// 1. INITIAL DATA & CONSTANTS (PHARMACARE - UZBEK LATIN)
// ============================================================================

const INITIAL_CATEGORIES = [
  { id: 'ogriq-qoldiruvchi', name: 'Og‘riq qoldiruvchi vositalar', icon: 'Pill', desc: 'Bosh, tish, mushak va bo‘g‘im og‘riqlari uchun' },
  { id: 'shamollash-gripp', name: 'Shamollash va gripp dorilari', icon: 'Thermometer', desc: 'Isitma tushiruvchi, burun spreylari va siroplar' },
  { id: 'vitaminlar-minerallar', name: 'Vitaminlar va minerallar', icon: 'Sparkles', desc: 'Immunitet, energiya va suyak salomatligi uchun' },
  { id: 'yurak-qon-tomir', name: 'Yurak-qon tomir dorilari', icon: 'HeartPulse', desc: 'Yurak faoliyati va qon aylanishini qo‘llab-quvvatlovchi' },
  { id: 'bolalar-uchun', name: 'Bolalar uchun mahsulotlar', icon: 'Baby', desc: 'Kichkintoylar parvarishi va bolalar dorilari' },
  { id: 'teri-parvarishi', name: 'Teri parvarishi', icon: 'Droplets', desc: 'Malhamlar, namlantiruvchi va tiklovchi vositalar' },
  { id: 'gigiyena-mahsulotlari', name: 'Gigiyena mahsulotlari', icon: 'ShieldCheck', desc: 'Og‘iz bo‘shlig‘i va kundalik gigiyena vositalari' },
  { id: 'tibbiy-buyumlar', name: 'Tibbiy buyumlar', icon: 'Stethoscope', desc: 'Tonometr, termometr va birinchi yordam jihozlari' },
  { id: 'kosmetika', name: 'Kosmetika', icon: 'Sun', desc: 'Dermatologik va kundalik parvarish kosmetikasi' },
];

const INITIAL_PRODUCTS = [
  {
    id: 'pc-1',
    name: 'Nurofen Forte 400 mg №12 (Tabletka)',
    category: 'ogriq-qoldiruvchi',
    manufacturer: 'Reckitt Benckiser',
    price: 46000,
    discountPrice: 39500,
    stock: 48,
    rating: 4.9,
    reviewsCount: 164,
    requiresPrescription: false,
    isRecommended: true,
    isBestSeller: true,
    isNew: false,
    packStyle: 'nurofen-box',
    activeIngredient: 'Ibuprofen 400 mg',
    packageInfo: '12 dona qobiq bilan qoplangan tabletka, blisterda, yo‘riqnoma bilan',
    badgeText: 'Tezkor yordam',
    description: 'Bosh og‘rig‘i, migren, tish og‘rig‘i, nevralgiya, mushak va bo‘g‘im og‘riqlari hamda shamollashdagi isitmani kamaytiruvchi yallig‘lanishga qarshi vosita.',
    usage: 'Kattalar va 12 yoshdan oshgan bolalarga kuniga 1 tabletkadan ovqatdan keyin suv bilan ichiladi. Sutkalik maksimal doza — 3 tabletka (1200 mg).'
  },
  {
    id: 'pc-2',
    name: 'Paratsetamol 500 mg №20',
    category: 'ogriq-qoldiruvchi',
    manufacturer: 'Nika Pharm',
    price: 14000,
    discountPrice: null,
    stock: 92,
    rating: 4.8,
    reviewsCount: 210,
    requiresPrescription: false,
    isRecommended: false,
    isBestSeller: true,
    isNew: false,
    packStyle: 'paratsetamol-box',
    activeIngredient: 'Paratsetamol 500 mg',
    packageInfo: '20 dona tabletka (2 blister x 10 tabletka)',
    badgeText: 'Isitma va og‘riq',
    description: 'Yuqori tana harorati va o‘rtacha jadallikdagi og‘riq sindromlarida qo‘llaniladigan ishonchli analgetik-antipiretik preparat.',
    usage: 'Kattalar va 12 yoshdan katta bolalarga 1 tabletkadan kuniga 3-4 mahal, dozalar orasida kamida 4 soat tanaffus bilan.'
  },
  {
    id: 'pc-3',
    name: 'TeraFlyu ExtraTab №10',
    category: 'shamollash-gripp',
    manufacturer: 'GSK Consumer Healthcare',
    price: 52000,
    discountPrice: 44000,
    stock: 56,
    rating: 4.9,
    reviewsCount: 138,
    requiresPrescription: false,
    isRecommended: true,
    isBestSeller: true,
    isNew: false,
    packStyle: 'teraflyu-box',
    activeIngredient: 'Paratsetamol 500 mg + Fenilefrin gidroxlorid 10 mg + Kofein 30 mg',
    packageInfo: '10 dona plyonka qobiqli tabletka',
    badgeText: 'Gripp va tumov',
    description: 'Gripp va O‘RVI alomatlarini — isitma, bosh og‘rig‘i, burun bitishi, tomoq og‘rig‘i va umumiy holsizlikni bartaraf etuvchi majmuaviy vosita.',
    usage: 'Kattalar va 12 yoshdan oshgan bolalarga har 4-6 soatda 1-2 tabletkadan ichiladi. Kuniga 4 tabletkadan oshmasin.'
  },
  {
    id: 'pc-4',
    name: 'Rinonorm 0.1% Burun Spreyi 15 ml',
    category: 'shamollash-gripp',
    manufacturer: 'Unipharm',
    price: 29000,
    discountPrice: 24500,
    stock: 64,
    rating: 4.7,
    reviewsCount: 95,
    requiresPrescription: false,
    isRecommended: false,
    isBestSeller: false,
    isNew: true,
    packStyle: 'rinonorm-spray',
    activeIngredient: 'Ksilometazolin gidroxlorid 1 mg/ml',
    packageInfo: '15 ml dozatorli purkagich flakon',
    badgeText: 'Nafasni yengillashtiradi',
    description: 'O‘tkir rinit, sinusit va allergik tumovda burun shilliq qavati shishini tez kamaytiruvchi va burun orqali nafas olishni tiklovchi sprey.',
    usage: 'Kattalar va 6 yoshdan katta bolalarga har bir burun yo‘liga kuniga 1-3 marta 1 purkashdan. 5-7 kundan ortiq qo‘llash tavsiya etilmaydi.'
  },
  {
    id: 'pc-5',
    name: 'Vitamin D3 2000 ME №60 (Kapsula)',
    category: 'vitaminlar-minerallar',
    manufacturer: 'Solgar / Unipharm',
    price: 112000,
    discountPrice: 92000,
    stock: 74,
    rating: 5.0,
    reviewsCount: 245,
    requiresPrescription: false,
    isRecommended: true,
    isBestSeller: true,
    isNew: false,
    packStyle: 'vitamin-d3-bottle',
    activeIngredient: 'Xolekalsiferol (Vitamin D3) 2000 ME (50 mkg)',
    packageInfo: '60 dona yumshoq jelatin kapsula, shisha idishda',
    badgeText: 'Immunitet',
    description: 'Kalsiy va fosfor so‘rilishini yaxshilovchi, suyak va tishlar mustahkamligini saqlovchi hamda immunitet tizimini qo‘llab-quvvatlovchi D3 vitamini.',
    usage: 'Kattalarga kuniga 1 kapsuladan asosiy ovqat vaqtida bir stakan suv bilan ichish tavsiya etiladi.'
  },
  {
    id: 'pc-6',
    name: 'Magniy B6 Forte №50',
    category: 'vitaminlar-minerallar',
    manufacturer: 'Sanofi',
    price: 98000,
    discountPrice: 84000,
    stock: 41,
    rating: 4.9,
    reviewsCount: 152,
    requiresPrescription: false,
    isRecommended: true,
    isBestSeller: false,
    isNew: true,
    packStyle: 'magniy-box',
    activeIngredient: 'Magniy sitrat / laktat + Piridoksin gidroxlorid (Vitamin B6)',
    packageInfo: '50 dona qobiqli tabletka',
    badgeText: 'Asab va uyqu',
    description: 'Asab tizimi zo‘riqishi, asabiylashish, uyqu buzilishi va mushak tortishishlarida magniy tanqisligini to‘ldiruvchi kompleks.',
    usage: 'Kattalarga kuniga 2-3 tabletkadan ovqat paytida suv bilan qabul qilinadi.'
  },
  {
    id: 'pc-7',
    name: 'Kardiomagnil 75 mg / 15.2 mg №30',
    category: 'yurak-qon-tomir',
    manufacturer: 'Takeda',
    price: 42000,
    discountPrice: null,
    stock: 37,
    rating: 4.9,
    reviewsCount: 118,
    requiresPrescription: true,
    isRecommended: true,
    isBestSeller: true,
    isNew: false,
    packStyle: 'kardiomagnil-box',
    activeIngredient: 'Atsetilsalitsil kislotasi 75 mg + Magniy gidroksidi 15.2 mg',
    packageInfo: '30 dona tabletka, shisha flakonda',
    badgeText: 'Yurak himoyasi',
    description: 'Trombotsitlar agregatsiyasini kamaytiruvchi va yurak-qon tomir asoratlari profilaktikasida shifokor nazoratida qo‘llaniladigan preparat.',
    usage: 'Faqat shifokor ko‘rsatmasiga binoan kuniga 1 marta 75 mg dozada, yaxshisi ovqatdan keyin ichiladi.'
  },
  {
    id: 'pc-8',
    name: 'Panadol Baby Sirop 120 mg/5 ml (100 ml)',
    category: 'bolalar-uchun',
    manufacturer: 'Haleon',
    price: 36000,
    discountPrice: 31000,
    stock: 53,
    rating: 4.9,
    reviewsCount: 176,
    requiresPrescription: false,
    isRecommended: true,
    isBestSeller: true,
    isNew: false,
    packStyle: 'panadol-baby',
    activeIngredient: 'Paratsetamol 120 mg / 5 ml',
    packageInfo: '100 ml flakon, o‘lchov shpritsi bilan',
    badgeText: '3 oydan 12 yoshgacha',
    description: 'Bolalarda tish chiqishidagi og‘riq, emlashdan keyingi isitma va shamollashda haroratni yumshoq tushiruvchi qulupnay ta’mli suspenziya.',
    usage: 'Bola vazniga qarab (10-15 mg/kg) o‘lchov shpritsi yordamida kuniga 4 martagacha, dozalar orasida 4-6 soat saqlanadi.'
  },
  {
    id: 'pc-9',
    name: 'Bepanthen 5% Malham 30 g',
    category: 'teri-parvarishi',
    manufacturer: 'Bayer',
    price: 88000,
    discountPrice: 75000,
    stock: 44,
    rating: 5.0,
    reviewsCount: 189,
    requiresPrescription: false,
    isRecommended: true,
    isBestSeller: true,
    isNew: false,
    packStyle: 'bepanthen-tube',
    activeIngredient: 'Dekspantenol 50 mg/g (Provitamin B5)',
    packageInfo: '30 g alyuminiy tyubik',
    badgeText: 'Teri tiklanishi',
    description: 'Teri mikroshikastlanishlari, quruqlik, quyoshda kuyish va chaqaloqlar terisi bichilishini tez bitiruvchi va namlantiruvchi malham.',
    usage: 'Toza va quruq teriga kuniga 1-2 marta (zaruratga ko‘ra ko‘proq) yupqa qavat qilib surtiladi.'
  },
  {
    id: 'pc-10',
    name: 'Sensodyne Pronamel Tish Pastasi 75 ml',
    category: 'gigiyena-mahsulotlari',
    manufacturer: 'Haleon',
    price: 53000,
    discountPrice: 45000,
    stock: 61,
    rating: 4.8,
    reviewsCount: 104,
    requiresPrescription: false,
    isRecommended: false,
    isBestSeller: true,
    isNew: false,
    packStyle: 'sensodyne-tube',
    activeIngredient: 'Kaliy nitrati 5% + Natriy ftorid',
    packageInfo: '75 ml tyubik',
    badgeText: 'Emal himoyasi',
    description: 'Sezgir tishlarni issiq, sovuq, shirin va nordon ta’sirlardan himoya qiluvchi hamda tish emalini mustahkamlovchi pasta.',
    usage: 'Kuniga 2 mahal (ertalab va kechqurun) 2 daqiqa davomida tishlarni yuving.'
  },
  {
    id: 'pc-11',
    name: 'Omron M2 Basic Avtomatik Tonometr',
    category: 'tibbiy-buyumlar',
    manufacturer: 'Omron Healthcare',
    price: 535000,
    discountPrice: 469000,
    stock: 16,
    rating: 4.9,
    reviewsCount: 147,
    requiresPrescription: false,
    isRecommended: true,
    isBestSeller: true,
    isNew: false,
    packStyle: 'omron-device',
    activeIngredient: 'Intellisense avtomatik bosim o‘lchash tizimi',
    packageInfo: 'Elektron blok, universal manjeta (22-32 sm), batareykalar, g‘ilof',
    badgeText: 'Rasmiy kafolat',
    description: 'Qon bosimi va yurak urish tezligini qulay va aniq o‘lchovchi uy hamda klinika uchun ishonchli avtomatik tonometr.',
    usage: 'Manjetani bilakning yuqori qismiga yurak sathida taqing, tinch holatda o‘tiring va START tugmasini bosing.'
  },
  {
    id: 'pc-12',
    name: 'Birinchi Yordam To‘plami (24 buyum)',
    category: 'tibbiy-buyumlar',
    manufacturer: 'PharmaCare Med',
    price: 142000,
    discountPrice: 118000,
    stock: 29,
    rating: 4.8,
    reviewsCount: 73,
    requiresPrescription: false,
    isRecommended: false,
    isBestSeller: false,
    isNew: true,
    packStyle: 'firstaid-kit',
    activeIngredient: 'Steril bint, leykoplastir, antiseptik salfetka, jgut, qaychi',
    packageInfo: '24 dona tibbiy buyumdan iborat mustahkam quti',
    badgeText: 'Uy va safar uchun',
    description: 'Kutilmagan jarohatlar, shilinish va kesilishlarda birinchi tibbiy yordam ko‘rsatish uchun jamlangan to‘liq aptechka to‘plami.',
    usage: 'Jarohatni avval antiseptik bilan tozalang, so‘ng steril bint yoki plastir yordamida bog‘lang.'
  },
  {
    id: 'pc-13',
    name: 'La Roche-Posay Effaclar Gel 200 ml',
    category: 'kosmetika',
    manufacturer: 'La Roche-Posay',
    price: 230000,
    discountPrice: 196000,
    stock: 25,
    rating: 4.9,
    reviewsCount: 112,
    requiresPrescription: false,
    isRecommended: true,
    isBestSeller: false,
    isNew: true,
    packStyle: 'laroche-bottle',
    activeIngredient: 'Termal suv + Rux PCA (Zinc PCA)',
    packageInfo: '200 ml flakon, dozator bilan',
    badgeText: 'Dermokosmetika',
    description: 'Yog‘lanishga moyil va aknega qarshi parvarish talab qiluvchi terini ortiqcha yog‘ va iflosliklardan yumshoq tozalovchi gel.',
    usage: 'Ertalab va kechqurun nam yuzga ko‘pirtirib surting, massaj qiling va iliq suv bilan yaxshilab yuving.'
  },
  {
    id: 'pc-14',
    name: 'Amoksiklav 625 mg №14 (Retseptli)',
    category: 'shamollash-gripp',
    manufacturer: 'Sandoz',
    price: 92000,
    discountPrice: null,
    stock: 21,
    rating: 4.8,
    reviewsCount: 88,
    requiresPrescription: true,
    isRecommended: false,
    isBestSeller: false,
    isNew: false,
    packStyle: 'amoksiklav-box',
    activeIngredient: 'Amoksitsillin 500 mg + Klavulan kislotasi 125 mg',
    packageInfo: '14 dona plyonka qobiqli tabletka',
    badgeText: 'Antibiotik (Rx)',
    description: 'Bakterial infeksiyalarda shifokor retsepti asosida qo‘llaniladigan beta-laktamaza ingibitorli keng spektrli antibakterial vosita.',
    usage: 'Faqat shifokor tayinlagan sxema va davomiylikda ovqat boshida qabul qilinadi. Mustaqil davolanish mumkin emas.'
  }
];

const INITIAL_ORDERS = [
  {
    id: 'PC-3041',
    customerName: 'Azizbek Karimov',
    phone: '+998 90 123-45-67',
    deliveryMethod: 'delivery',
    district: 'Yunusobod tumani',
    address: 'Toshkent sh., Yunusobod tumani, 4-mavze, 18-uy, 42-xonadon',
    paymentMethod: 'Onlayn to‘lov (Click / Payme / Karta)',
    comments: 'Kuryer kelishidan 10 daqiqa oldin qo‘ng‘iroq qilsin',
    items: [
      { id: 'pc-5', name: 'Vitamin D3 2000 ME №60 (Kapsula)', price: 92000, qty: 1, requiresPrescription: false },
      { id: 'pc-1', name: 'Nurofen Forte 400 mg №12 (Tabletka)', price: 39500, qty: 2, requiresPrescription: false }
    ],
    subtotal: 171000,
    deliveryFee: 0,
    total: 171000,
    status: 'Yetkazib berilmoqda',
    createdAt: '2026-11-27 12:15',
    prescriptionCode: null
  },
  {
    id: 'PC-3038',
    customerName: 'Malika Raximova',
    phone: '+998 93 555-88-99',
    deliveryMethod: 'pickup',
    district: 'Chilonzor tumani',
    address: 'PharmaCare Markaziy dorixona — Bunyodkor shoh ko‘chasi, 15-uy',
    paymentMethod: 'Naqd pul',
    comments: 'Retsept tekshirildi',
    items: [
      { id: 'pc-7', name: 'Kardiomagnil 75 mg / 15.2 mg №30', price: 42000, qty: 2, requiresPrescription: true },
      { id: 'pc-9', name: 'Bepanthen 5% Malham 30 g', price: 75000, qty: 1, requiresPrescription: false }
    ],
    subtotal: 159000,
    deliveryFee: 0,
    total: 159000,
    status: 'Yetkazildi',
    createdAt: '2026-11-26 15:30',
    prescriptionCode: 'RX-UZ-77412'
  }
];

const INITIAL_CUSTOMERS = [
  { id: 'cust-1', name: 'Azizbek Karimov', phone: '+998 90 123-45-67', email: 'azizbek@mail.uz', ordersCount: 3, totalSpent: 412000 },
  { id: 'cust-2', name: 'Malika Raximova', phone: '+998 93 555-88-99', email: 'malika.r@gmail.com', ordersCount: 2, totalSpent: 298000 },
  { id: 'cust-3', name: 'Sardor Tursunov', phone: '+998 99 777-11-22', email: 'sardor.t@inbox.uz', ordersCount: 1, totalSpent: 469000 }
];

const ORDER_STATUSES = [
  'Buyurtma qabul qilindi',
  'Tayyorlanmoqda',
  'Yetkazib berilmoqda',
  'Yetkazildi',
  'Bekor qilindi'
];

const TASHKENT_DISTRICTS = [
  'Yunusobod tumani',
  'Chilonzor tumani',
  'Mirzo Ulug‘bek tumani',
  'Yakkasaroy tumani',
  'Mirobod tumani',
  'Shayxontohur tumani',
  'Sergeli tumani',
  'Olmazor tumani'
];

const POPULAR_BRANDS = [
  { name: 'Bayer', tag: 'Germaniya • Dermatologiya' },
  { name: 'GSK Consumer Healthcare', tag: 'Buyuk Britaniya • Shamollash' },
  { name: 'Omron Healthcare', tag: 'Yaponiya • Tibbiy jihozlar' },
  { name: 'La Roche-Posay', tag: 'Fransiya • Dermokosmetika' },
  { name: 'Sanofi', tag: 'Fransiya • Vitamin va terapiya' },
  { name: 'Reckitt Benckiser', tag: 'Og‘riq va isitma vositalari' },
  { name: 'Haleon', tag: 'Bolalar va gigiyena' },
  { name: 'Takeda', tag: 'Yurak-qon tomir salomatligi' }
];

const formatUZS = (amount) => {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return '';
  return Math.round(Number(amount)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm";
};

// ============================================================================
// 2. VISUAL COMPONENTS (ICONS & PRODUCT PACKAGING ART)
// ============================================================================

const CategoryIcon = ({ name, className = 'w-5 h-5' }) => {
  const icons = {
    Pill: <Pill className={className} />,
    Thermometer: <Thermometer className={className} />,
    Sparkles: <Sparkles className={className} />,
    HeartPulse: <HeartPulse className={className} />,
    Baby: <Baby className={className} />,
    Droplets: <Droplets className={className} />,
    ShieldCheck: <ShieldCheck className={className} />,
    Stethoscope: <Stethoscope className={className} />,
    Sun: <Sun className={className} />,
  };
  return icons[name] || <Pill className={className} />;
};

const ProductVisual = ({ product, size = 'md' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.customImage && !imgFailed) {
    return (
      <div className={`relative w-full ${size === 'lg' ? 'h-72' : 'h-44'} rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center border border-slate-200/70`}>
        <img
          src={product.customImage}
          alt={product.name}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const isLarge = size === 'lg';
  const style = product.packStyle || 'vitamin-d3-bottle';

  const renderArtwork = () => {
    switch (style) {
      case 'nurofen-box':
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full drop-shadow-xs">
            <ellipse cx="120" cy="144" rx="82" ry="8" fill="#0f172a" opacity="0.11" />
            <polygon points="36,28 156,20 156,128 36,136" fill="#dc2626" />
            <polygon points="156,20 184,30 184,120 156,128" fill="#991b1b" />
            <path d="M36,92 Q96,74 156,88 L156,128 L36,136 Z" fill="#ffffff" opacity="0.94" />
            <text x="48" y="50" fill="#ffffff" fontSize="13.5" fontWeight="900">NUROFEN</text>
            <text x="48" y="64" fill="#fef08a" fontSize="9.5" fontWeight="800">FORTE 400 mg</text>
            <text x="48" y="112" fill="#b91c1c" fontSize="11" fontWeight="900">12 TABLETKA</text>
            <g transform="translate(132, 78) rotate(8)">
              <rect x="0" y="0" width="74" height="48" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
              <ellipse cx="20" cy="16" rx="10" ry="6" fill="#ef4444" />
              <ellipse cx="50" cy="16" rx="10" ry="6" fill="#ef4444" />
              <ellipse cx="20" cy="33" rx="10" ry="6" fill="#ef4444" />
              <ellipse cx="50" cy="33" rx="10" ry="6" fill="#ef4444" />
            </g>
          </svg>
        );
      case 'omron-device':
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full drop-shadow-xs">
            <ellipse cx="120" cy="144" rx="84" ry="8" fill="#0f172a" opacity="0.11" />
            <rect x="36" y="38" width="54" height="90" rx="13" fill="#1e293b" />
            <rect x="104" y="24" width="96" height="112" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <rect x="116" y="38" width="72" height="52" rx="7" fill="#bae6fd" stroke="#7dd3fc" strokeWidth="1.5" />
            <text x="124" y="56" fill="#0f172a" fontSize="14" fontWeight="900" fontFamily="monospace">120 / 80</text>
            <text x="124" y="76" fill="#0284c7" fontSize="11" fontWeight="800" fontFamily="monospace">♥ 72 bpm</text>
            <rect x="124" y="102" width="56" height="18" rx="9" fill="#0284c7" />
            <text x="152" y="114" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="900">START</text>
          </svg>
        );
      case 'firstaid-kit':
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full drop-shadow-xs">
            <ellipse cx="120" cy="144" rx="84" ry="8" fill="#0f172a" opacity="0.12" />
            <path d="M98,32 L98,20 Q98,14 104,14 L136,14 Q142,14 142,20 L142,32" fill="none" stroke="#991b1b" strokeWidth="5" />
            <rect x="54" y="32" width="132" height="104" rx="16" fill="#ef4444" />
            <circle cx="120" cy="84" r="28" fill="#ffffff" />
            <rect x="114" y="68" width="12" height="32" rx="2.5" fill="#dc2626" />
            <rect x="104" y="78" width="32" height="12" rx="2.5" fill="#dc2626" />
          </svg>
        );
      case 'bepanthen-tube':
      case 'sensodyne-tube': {
        const isSenso = style === 'sensodyne-tube';
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full drop-shadow-xs">
            <ellipse cx="120" cy="144" rx="82" ry="8" fill="#0f172a" opacity="0.11" />
            <g transform="translate(38, 52) rotate(-12)">
              <rect x="0" y="8" width="12" height="42" rx="2" fill="#cbd5e1" />
              <polygon points="12,8 134,14 134,44 12,50" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <polygon points="12,8 134,14 134,25 12,23" fill={isSenso ? '#0d9488' : '#0284c7'} />
              <text x="24" y="20" fill="#ffffff" fontSize="9" fontWeight="900">
                {isSenso ? 'SENSODYNE' : 'BEPANTHEN'}
              </text>
              <text x="24" y="36" fill="#0f172a" fontSize="8.5" fontWeight="800">
                {isSenso ? 'PRONAMEL 75ml' : 'MALHAM 5% • 30g'}
              </text>
              <rect x="134" y="18" width="22" height="20" rx="4" fill={isSenso ? '#0f766e' : '#0369a1'} />
            </g>
          </svg>
        );
      }
      case 'vitamin-d3-bottle':
      default: {
        const labelMap = {
          'paratsetamol-box': { top: '#0284c7', title: 'PARATSETAMOL', sub: '500 mg №20' },
          'teraflyu-box': { top: '#0d9488', title: 'TERAFLYУ', sub: 'EXTRATAB №10' },
          'rinonorm-spray': { top: '#0284c7', title: 'RINONORM', sub: 'SPREY 0.1%' },
          'vitamin-d3-bottle': { top: '#059669', title: 'VITAMIN D3', sub: '2000 ME №60' },
          'magniy-box': { top: '#0369a1', title: 'MAGNIY B6', sub: 'FORTE №50' },
          'kardiomagnil-box': { top: '#dc2626', title: 'KARDIOMAGNIL', sub: '75 mg №30' },
          'panadol-baby': { top: '#0ea5e9', title: 'PANADOL BABY', sub: 'SIROP 100 ml' },
          'laroche-bottle': { top: '#0284c7', title: 'EFFACLAR', sub: 'GEL 200 ml' },
        };
        const cfg = labelMap[style] || { top: '#059669', title: 'PHARMACARE', sub: 'SERTIFIKATLANGAN' };
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full drop-shadow-xs">
            <ellipse cx="120" cy="144" rx="68" ry="8" fill="#0f172a" opacity="0.12" />
            <rect x="86" y="18" width="68" height="18" rx="5" fill={cfg.top} />
            <rect x="70" y="36" width="100" height="102" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <rect x="70" y="54" width="100" height="58" fill="#f0fdf4" />
            <text x="120" y="78" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">{cfg.title}</text>
            <text x="120" y="96" textAnchor="middle" fill={cfg.top} fontSize="10" fontWeight="800">{cfg.sub}</text>
          </svg>
        );
      }
    }
  };

  return (
    <div
      className={`relative w-full ${
        isLarge ? 'h-72' : 'h-44'
      } rounded-2xl bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/80 flex flex-col items-center justify-between p-3 overflow-hidden select-none border border-slate-200/70`}
    >
      <div className="relative z-10 w-full flex-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        {renderArtwork()}
      </div>
      <div className="relative z-10 w-full flex items-center justify-between gap-2 pt-1">
        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200/80 truncate">
          {product.manufacturer}
        </span>
        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
          {product.activeIngredient?.split('+')[0]?.trim()}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// 3. MAIN PHARMACARE APPLICATION
// ============================================================================

export default function App() {
  // Active View ('home' | 'catalog' | 'checkout' | 'about' | 'contact' | 'admin')
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);

  // Toast Notification
  const [toast, setToast] = useState(null);
  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Persistent State (localStorage simulating database/backend)
  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('pharmacare_categories_v1');
      return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    } catch { return INITIAL_CATEGORIES; }
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('pharmacare_products_v1');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch { return INITIAL_PRODUCTS; }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('pharmacare_orders_v1');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch { return INITIAL_ORDERS; }
  });

  const [customers, setCustomers] = useState(() => {
    try {
      const saved = localStorage.getItem('pharmacare_customers_v1');
      return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
    } catch { return INITIAL_CUSTOMERS; }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('pharmacare_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => { localStorage.setItem('pharmacare_categories_v1', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('pharmacare_products_v1', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('pharmacare_orders_v1', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('pharmacare_customers_v1', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('pharmacare_cart_v1', JSON.stringify(cart)); }, [cart]);

  // Search & Live Suggestions State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  // Catalog Filters & Sorting
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedManufacturer, setSelectedManufacturer] = useState('all');
  const [maxPrice, setMaxPrice] = useState(600000);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'price-asc' | 'price-desc'

  // Prescription Verification Modal State
  const [rxTarget, setRxTarget] = useState(null); // { product, qty }
  const [rxNumberInput, setRxNumberInput] = useState('');
  const [rxConfirmedCheck, setRxConfirmedCheck] = useState(false);
  const [rxFileLabel, setRxFileLabel] = useState('');
  const [rxFormError, setRxFormError] = useState('');
  const [verifiedRxMap, setVerifiedRxMap] = useState({}); // { [productId]: code }

  // Admin Auth State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Order Confirmation State
  const [lastPlacedOrder, setLastPlacedOrder] = useState(null);

  // ============================================================================
  // 4. PRICING, CART & PRESCRIPTION SAFETY LOGIC
  // ============================================================================

  const effectivePrice = (p) => (p.discountPrice && p.discountPrice > 0 && p.discountPrice < p.price ? p.discountPrice : p.price);

  const addToCart = (product, qty = 1) => {
    if (product.stock <= 0) {
      notify("Ushbu mahsulot hozircha sotuvda tugagan", 'error');
      return;
    }

    if (product.requiresPrescription && !verifiedRxMap[product.id]) {
      setRxTarget({ product, qty });
      setRxNumberInput('');
      setRxConfirmedCheck(false);
      setRxFileLabel('');
      setRxFormError('');
      return;
    }

    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: Math.min(product.stock, i.qty + qty) } : i
        );
      }
      return [...prev, { id: product.id, qty: Math.min(product.stock, qty) }];
    });

    notify(`"${product.name}" savatchaga qo‘shildi`);
  };

  const submitPrescriptionVerification = (e) => {
    e.preventDefault();
    const cleaned = rxNumberInput.trim();
    if (!cleaned || cleaned.length < 4) {
      setRxFormError("Iltimos, shifokor retsepti raqamini kiriting (kamida 4 belgi, masalan: RX-UZ-1024).");
      return;
    }
    if (!rxConfirmedCheck) {
      setRxFormError("Iltimos, retsept ma’lumotlarining to‘g‘riligini va shifokor tayinlovini tasdiqlang.");
      return;
    }

    const { product, qty } = rxTarget;
    setVerifiedRxMap((prev) => ({ ...prev, [product.id]: cleaned.toUpperCase() }));
    setRxTarget(null);

    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: Math.min(product.stock, i.qty + qty) } : i
        );
      }
      return [...prev, { id: product.id, qty: Math.min(product.stock, qty) }];
    });

    notify(`Retsept (${cleaned.toUpperCase()}) tasdiqlandi va mahsulot savatchaga qo‘shildi`);
  };

  const changeCartQty = (id, delta) => {
    const prod = products.find((p) => p.id === id);
    if (!prod) return;
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const next = item.qty + delta;
          if (next <= 0) return null;
          if (next > prod.stock) {
            notify(`Omborda faqat ${prod.stock} dona mavjud`, 'warning');
            return { ...item, qty: prod.stock };
          }
          return { ...item, qty: next };
        })
        .filter(Boolean)
    );
  };

  const removeCartItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    notify("Mahsulot savatchadan olib tashlandi", 'info');
  };

  const cartDetailed = useMemo(() => {
    return cart
      .map((item) => {
        const p = products.find((prod) => prod.id === item.id);
        if (!p) return null;
        const unit = effectivePrice(p);
        return { ...p, qty: item.qty, unitPrice: unit, subtotal: unit * item.qty };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = useMemo(() => cartDetailed.reduce((sum, i) => sum + i.qty, 0), [cartDetailed]);
  const cartSubtotal = useMemo(() => cartDetailed.reduce((sum, i) => sum + i.subtotal, 0), [cartDetailed]);
  const deliveryFee = cartSubtotal >= 150000 || cartSubtotal === 0 ? 0 : 15000;
  const cartTotalWithDelivery = cartSubtotal + deliveryFee;

  // ============================================================================
  // 5. SEARCH & CATALOG COMPUTATIONS
  // ============================================================================

  const liveSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => {
        const catTitle = categories.find((c) => c.id === p.category)?.name.toLowerCase() || '';
        return (
          p.name.toLowerCase().includes(q) ||
          p.manufacturer.toLowerCase().includes(q) ||
          p.activeIngredient.toLowerCase().includes(q) ||
          catTitle.includes(q)
        );
      })
      .slice(0, 6);
  }, [searchQuery, products, categories]);

  const manufacturers = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.manufacturer))).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
        if (selectedManufacturer !== 'all' && p.manufacturer !== selectedManufacturer) return false;
        if (effectivePrice(p) > maxPrice) return false;
        if (availableOnly && p.stock <= 0) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          const hit =
            p.name.toLowerCase().includes(q) ||
            p.manufacturer.toLowerCase().includes(q) ||
            p.activeIngredient.toLowerCase().includes(q);
          if (!hit) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return effectivePrice(a) - effectivePrice(b);
        if (sortBy === 'price-desc') return effectivePrice(b) - effectivePrice(a);
        return b.reviewsCount - a.reviewsCount;
      });
  }, [products, selectedCategory, selectedManufacturer, maxPrice, availableOnly, searchQuery, sortBy]);

  const goPage = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goCatalogCategory = (catId = 'all') => {
    setSelectedCategory(catId);
    setActivePage('catalog');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ============================================================================
  // 6. PRODUCT CARD COMPONENT
  // ============================================================================

  const ProductCard = ({ product }) => {
    const hasDiscount = product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price;
    const discountPct = hasDiscount ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;
    const catObj = categories.find((c) => c.id === product.category);
    const hasVerifiedRx = Boolean(verifiedRxMap[product.id]);

    return (
      <div className="group bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-300 shadow-2xs hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-300 flex flex-col justify-between overflow-hidden">
        <div>
          <div className="relative p-3 pb-0">
            <div onClick={() => setDetailProduct(product)} className="cursor-pointer">
              <ProductVisual product={product} />
            </div>

            {/* Discount & Tag Badges */}
            <div className="absolute top-5 left-5 flex flex-col gap-1.5 z-20">
              {hasDiscount && (
                <span className="bg-rose-500 text-white text-xs font-extrabold px-2.5 py-0.5 rounded-lg shadow-2xs">
                  -{discountPct}%
                </span>
              )}
              {product.badgeText && (
                <span className="bg-sky-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-lg shadow-2xs">
                  {product.badgeText}
                </span>
              )}
            </div>

            {/* Prescription Badge */}
            <div className="absolute top-5 right-5 z-20">
              {product.requiresPrescription ? (
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg border ${
                    hasVerifiedRx
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  <FileText className="w-3 h-3" />
                  {hasVerifiedRx ? 'Retsept tasdiqlandi' : 'Retsept talab etiladi'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[11px] font-semibold px-2 py-1 rounded-lg">
                  <CheckCircle2 className="w-3 h-3" />
                  Retseptsiz
                </span>
              )}
            </div>
          </div>

          <div className="p-4 pt-3">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md truncate max-w-[165px]">
                {catObj?.name || 'Dorixona'}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
            </div>

            <h3
              onClick={() => setDetailProduct(product)}
              className="font-bold text-slate-900 text-[15px] leading-snug line-clamp-2 min-h-[42px] group-hover:text-emerald-700 transition-colors cursor-pointer"
            >
              {product.name}
            </h3>

            <p className="text-xs text-slate-500 mt-1 truncate">
              Ishlab chiqaruvchi: <span className="font-semibold text-slate-700">{product.manufacturer}</span>
            </p>

            <div className="mt-2 flex items-center gap-1.5 text-xs">
              {product.stock > 0 ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-emerald-700 font-semibold">Sotuvda bor ({product.stock} dona)</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span className="text-rose-600 font-semibold">Tugagan</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 pt-0 mt-auto">
          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-lg font-extrabold text-slate-900">
                {formatUZS(effectivePrice(product))}
              </span>
              {hasDiscount && (
                <span className="text-xs text-slate-400 line-through font-medium">
                  {formatUZS(product.price)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDetailProduct(product)}
                className="px-3 py-2.5 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50 text-slate-700 hover:text-sky-800 font-bold text-xs transition cursor-pointer"
              >
                Batafsil
              </button>
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => addToCart(product, 1)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-sm shadow-emerald-600/20 transition cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4 shrink-0" />
                <span>Savatchaga qo‘shish</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 7. HOME PAGE ('Bosh sahifa')
  // ============================================================================

  const renderHomePage = () => {
    const recommended = products.filter((p) => p.isRecommended).slice(0, 4);
    const discounted = products.filter((p) => p.discountPrice && p.discountPrice < p.price).slice(0, 4);
    const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

    return (
      <div className="space-y-16 pb-16">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/90 border-b border-slate-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 bg-white border border-emerald-200 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Litsenziyalangan onlayn dorixona • Toshkent bo‘ylab tezkor yetkazish</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                  Sog‘lig‘ingiz <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-sky-600">biz uchun muhim!</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                  <strong>PharmaCare</strong> onlayn dorixonasida sertifikatlangan dori vositalari, vitaminlar, tibbiy buyumlar va dermokosmetikani qulay narxlarda toping. 150 000 so‘mdan yuqori buyurtmalarga yetkazib berish bepul.
                </p>

                {/* Hero Search Input */}
                <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
                  <div className="relative flex-1">
                    <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && goCatalogCategory('all')}
                      placeholder="Dori nomi, ishlab chiqaruvchi yoki ta’sir moddasini kiriting..."
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none text-sm text-slate-800 shadow-xs"
                    />
                  </div>
                  <button
                    onClick={() => goCatalogCategory('all')}
                    className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-600/20 transition cursor-pointer shrink-0"
                  >
                    <span>Katalogga o‘tish</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Secondary CTA Row */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    onClick={() => goPage('about')}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200/80 px-4 py-2.5 rounded-xl transition cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Retseptli dorilar haqida qoidalar</span>
                  </button>
                  <button
                    onClick={() => goPage('contact')}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl transition cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-emerald-600" />
                    <span>Farmatsevt bilan bog‘lanish</span>
                  </button>
                </div>
              </div>

              {/* Hero Right Card */}
              <div className="lg:col-span-5">
                <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-900/5 border border-slate-200/70 space-y-5">
                  <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-700 rounded-2xl p-6 text-white relative overflow-hidden">
                    <span className="inline-block bg-white/20 text-xs font-bold px-3 py-1 rounded-full mb-3">
                      PharmaCare 24/7 Xizmati
                    </span>
                    <h2 className="text-xl font-extrabold leading-snug">
                      Tezkor kuryer va dorixonadan olib ketish
                    </h2>
                    <p className="text-xs sm:text-sm text-white/90 mt-2">
                      Toshkent shahri bo‘ylab o‘rtacha 45 daqiqada yetkazib beramiz yoki yaqin filialdan 15 daqiqada olib keting.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                      <p className="font-extrabold text-emerald-900 text-base">100%</p>
                      <p className="text-emerald-700 font-medium mt-0.5">Sertifikatlangan dorilar</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100">
                      <p className="font-extrabold text-sky-900 text-base">150 000 so‘m+</p>
                      <p className="text-sky-700 font-medium mt-0.5">Bepul yetkazib berish</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ALL 9 POPULAR CATEGORIES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Dorixona yo‘nalishlari</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Mashhur kategoriyalar</h2>
            </div>
            <button
              onClick={() => goCatalogCategory('all')}
              className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              <span>Barcha kategoriyalar</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const itemCount = products.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => goCatalogCategory(cat.id)}
                  className="group bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-emerald-400 shadow-2xs hover:shadow-md transition-all text-left flex items-center gap-4 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <CategoryIcon name={cat.icon} className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors truncate">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{cat.desc}</p>
                    <span className="inline-block mt-1.5 text-[11px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md">
                      {itemCount} ta mahsulot
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* RECOMMENDED PRODUCTS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Farmatsevtlar tanlovi</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Tavsiya etilgan mahsulotlar</h2>
            </div>
            <button
              onClick={() => goCatalogCategory('all')}
              className="text-xs sm:text-sm font-bold text-emerald-700 hover:underline cursor-pointer"
            >
              Hammasini ko‘rish →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommended.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* DISCOUNTED PRODUCTS */}
        <section className="bg-sky-50/60 border-y border-slate-200/70 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-7">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
                  <Tag className="w-3.5 h-3.5" /> Maxsus taklif
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">Chegirmadagi mahsulotlar</h2>
              </div>
              <button
                onClick={() => goCatalogCategory('all')}
                className="text-xs sm:text-sm font-bold text-sky-700 hover:underline cursor-pointer"
              >
                Katalogga o‘tish →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {discounted.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

        {/* NEW ARRIVALS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Yangi kelganlar</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Yangi mahsulotlar</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* POPULAR BRANDS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Rasmiy hamkorlar</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Mashhur brendlar</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {POPULAR_BRANDS.map((br) => (
              <button
                key={br.name}
                onClick={() => {
                  setSelectedManufacturer(br.name);
                  goPage('catalog');
                }}
                className="bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-emerald-400 text-left transition shadow-2xs hover:shadow-md cursor-pointer"
              >
                <p className="font-extrabold text-slate-900 text-sm">{br.name}</p>
                <p className="text-[11px] text-slate-500 mt-1">{br.tag}</p>
              </button>
            ))}
          </div>
        </section>

        {/* BENEFITS OF SHOPPING WITH US */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Sifat kafolati</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Biz bilan xarid qilish afzalliklari</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: 'Rasmiy litsenziya', desc: 'Faqat davlat ro‘yxatidan o‘tgan va sertifikatlangan dori vositalari.' },
              { icon: Truck, title: 'Tezkor yetkazish', desc: 'Toshkent bo‘ylab tezkor kuryer xizmati va dorixonadan olib ketish.' },
              { icon: Stethoscope, title: 'Retsept nazorati', desc: 'Retseptli dorilar uchun xavfsiz va qonuniy tekshiruv tizimi.' },
              { icon: Award, title: 'Qulay narxlar', desc: 'Doimiy aksiyalar, chegirmalar va 150 000 so‘mdan bepul yetkazish.' }
            ].map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-1.5">{b.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CUSTOMER REVIEWS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Tajriba</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Mijozlar fikrlari</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Dilnoza Abdullayeva', city: 'Yunusobod', quote: 'Buyurtmani 40 daqiqada olib kelishdi. Dorilarning yaroqlilik muddati va qadoqlari juda yaxshi.' },
              { name: 'Jasur Mirzayev', city: 'Chilonzor', quote: 'Omron tonometr va vitaminlarni oson topdim. Narxlari ham aniq va shaffof.' },
              { name: 'Madina Xolmatova', city: 'Mirzo Ulug‘bek', quote: 'Bolalar uchun mahsulotlar va teri parvarishi vositalarini doim PharmaCare’dan buyurtma qilaman.' }
            ].map((rev, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
                <div className="flex gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 italic">“{rev.quote}”</p>
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-900">{rev.name}</p>
                  <p className="text-xs text-slate-500">Toshkent, {rev.city}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SUMMARY STRIP */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-emerald-600 to-sky-700 rounded-3xl p-6 sm:p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-extrabold">Savolingiz bormi? Biz bilan bog‘laning!</h3>
              <p className="text-xs sm:text-sm text-white/90">
                Manzil: Toshkent sh., Chilonzor tumani, Bunyodkor shoh ko‘chasi, 15-uy • Tel: +998 71 200-45-67 • 24/7
              </p>
            </div>
            <button
              onClick={() => goPage('contact')}
              className="bg-white text-slate-900 hover:bg-emerald-50 font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition self-start lg:self-center cursor-pointer shrink-0"
            >
              Aloqa sahifasiga o‘tish
            </button>
          </div>
        </section>
      </div>
    );
  };

  // ============================================================================
  // 8. CATALOG PAGE ('Katalog')
  // ============================================================================

  const renderCatalogPage = () => {
    const activeCat = categories.find((c) => c.id === selectedCategory);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <button onClick={() => goPage('home')} className="hover:text-emerald-600 cursor-pointer">Bosh sahifa</button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-semibold text-slate-800">{activeCat ? activeCat.name : 'Katalog'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {activeCat ? activeCat.name : 'Dorilar va tibbiy mahsulotlar katalogi'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-semibold text-slate-500">Saralash:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 outline-none focus:border-emerald-500"
            >
              <option value="popular">Ommabopligi bo‘yicha</option>
              <option value="price-asc">Narx: Arzondan qimmatga</option>
              <option value="price-desc">Narx: Qimmatdan arzonga</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* FILTER SIDEBAR */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                  <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                  Filtrlar
                </span>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedManufacturer('all');
                    setMaxPrice(600000);
                    setAvailableOnly(false);
                    setSearchQuery('');
                    setSortBy('popular');
                  }}
                  className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                >
                  Tozalash
                </button>
              </div>

              {/* Search inside catalog */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Nomi yoki brend</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Masalan: Nurofen, Bayer..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs outline-none focus:border-emerald-500"
                />
              </div>

              {/* Category List */}
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Kategoriyalar</h4>
                <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      selectedCategory === 'all' ? 'bg-emerald-600 text-white' : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Barchasi ({products.length})
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCategory(c.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                        selectedCategory === c.id ? 'bg-emerald-600 text-white' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">{c.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${selectedCategory === c.id ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                        {products.filter((p) => p.category === c.id).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Manufacturer */}
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 mb-1.5">Ishlab chiqaruvchi</h4>
                <select
                  value={selectedManufacturer}
                  onChange={(e) => setSelectedManufacturer(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-emerald-500"
                >
                  <option value="all">Barcha ishlab chiqaruvchilar</option>
                  {manufacturers.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-bold uppercase text-slate-500">Narx chegarasi</span>
                  <span className="font-bold text-emerald-700">{formatUZS(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={600000}
                  step={5000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              {/* Available Only */}
              <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 pt-2 border-t border-slate-100 cursor-pointer">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(e) => setAvailableOnly(e.target.checked)}
                  className="w-4 h-4 rounded accent-emerald-600"
                />
                <span>Faqat sotuvda bor mahsulotlar</span>
              </label>
            </div>
          </aside>

          {/* PRODUCT GRID */}
          <div className="lg:col-span-9">
            <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
              <span>Topilgan mahsulotlar: <strong className="text-slate-900">{filteredProducts.length}</strong> ta</span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
                <p className="text-base font-bold text-slate-900">Mos mahsulot topilmadi</p>
                <p className="text-xs text-slate-500">Boshqa kalit so‘z kiriting yoki filtrlarni tozalang.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedManufacturer('all');
                    setMaxPrice(600000);
                    setAvailableOnly(false);
                    setSearchQuery('');
                  }}
                  className="bg-emerald-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  Filtrlarni tozalash
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 9. ORDER SYSTEM & LIVE STATUS TRACKER ('Buyurtma berish')
  // ============================================================================

  const OrderPage = () => {
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('+998 ');
    const [deliveryMethod, setDeliveryMethod] = useState('delivery'); // 'delivery' | 'pickup'
    const [district, setDistrict] = useState(TASHKENT_DISTRICTS[0]);
    const [address, setAddress] = useState('');
    const [pickupBranch, setPickupBranch] = useState('PharmaCare Markaziy — Bunyodkor shoh ko‘chasi, 15-uy');
    const [paymentMethod, setPaymentMethod] = useState('Naqd pul');
    const [comments, setComments] = useState('');
    const [formErrors, setFormErrors] = useState({});
    const [submittingOrder, setSubmittingOrder] = useState(false);

    // Check if any item in cart requires prescription and lacks verification
    const unverifiedRxItems = useMemo(() => {
      return cartDetailed.filter((item) => item.requiresPrescription && !verifiedRxMap[item.id]);
    }, [cartDetailed, verifiedRxMap]);

    const handleCreateOrder = (e) => {
      e.preventDefault();
      const errs = {};

      if (cartDetailed.length === 0) {
        errs.cart = "Savatchangiz bo‘sh. Avval mahsulot tanlang.";
      }
      if (unverifiedRxItems.length > 0) {
        errs.rx = "Retsept talab etiladigan dorilar uchun retsept raqamini tasdiqlang!";
      }
      if (!fullName.trim() || fullName.trim().length < 3) {
        errs.fullName = "Ism-familiyangizni to‘liq kiriting";
      }
      if (phone.replace(/\D/g, '').length < 9) {
        errs.phone = "Telefon raqamini to‘g‘ri kiriting";
      }
      if (deliveryMethod === 'delivery' && (!address.trim() || address.trim().length < 5)) {
        errs.address = "Yetkazib berish manzilini kiriting";
      }

      if (Object.keys(errs).length > 0) {
        setFormErrors(errs);
        return;
      }

      setSubmittingOrder(true);
      setTimeout(() => {
        const orderCode = 'PC-' + Math.floor(4000 + Math.random() * 5999);
        const firstRxCode = cartDetailed
          .filter((i) => i.requiresPrescription)
          .map((i) => verifiedRxMap[i.id])[0] || null;

        const newOrder = {
          id: orderCode,
          customerName: fullName.trim(),
          phone: phone.trim(),
          deliveryMethod,
          district,
          address: deliveryMethod === 'delivery' ? `${district}, ${address.trim()}` : pickupBranch,
          paymentMethod,
          comments: comments.trim(),
          items: cartDetailed.map((i) => ({
            id: i.id,
            name: i.name,
            price: i.unitPrice,
            qty: i.qty,
            requiresPrescription: i.requiresPrescription
          })),
          subtotal: cartSubtotal,
          deliveryFee,
          total: cartTotalWithDelivery,
          status: 'Buyurtma qabul qilindi',
          createdAt: new Date().toLocaleString('uz-UZ', {
            year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
          }),
          prescriptionCode: firstRxCode
        };

        // Deduct product stock automatically
        setProducts((prev) =>
          prev.map((prod) => {
            const ordered = cartDetailed.find((c) => c.id === prod.id);
            if (!ordered) return prod;
            return { ...prod, stock: Math.max(0, prod.stock - ordered.qty) };
          })
        );

        // Save order
        setOrders((prev) => [newOrder, ...prev]);

        // Update or add customer record
        setCustomers((prev) => {
          const found = prev.find((c) => c.phone === phone.trim());
          if (found) {
            return prev.map((c) =>
              c.phone === phone.trim()
                ? { ...c, name: fullName.trim(), ordersCount: c.ordersCount + 1, totalSpent: c.totalSpent + cartTotalWithDelivery }
                : c
            );
          }
          return [
            {
              id: 'cust-' + Date.now(),
              name: fullName.trim(),
              phone: phone.trim(),
              email: 'mijoz@pharmacare.uz',
              ordersCount: 1,
              totalSpent: cartTotalWithDelivery
            },
            ...prev
          ];
        });

        setCart([]);
        setSubmittingOrder(false);
        setLastPlacedOrder(newOrder);
        notify(`Buyurtma #${orderCode} rasmiylashtirildi`);
      }, 600);
    };

    const progressSteps = ['Buyurtma qabul qilindi', 'Tayyorlanmoqda', 'Yetkazib berilmoqda', 'Yetkazildi'];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 space-y-12">
        {lastPlacedOrder && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-xs font-extrabold uppercase text-emerald-700">Buyurtma tasdiqlandi • #{lastPlacedOrder.id}</span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Rahmat, {lastPlacedOrder.customerName}! Buyurtmangiz qabul qilindi.
                  </h2>
                </div>
              </div>
              <button onClick={() => setLastPlacedOrder(null)} className="p-1.5 rounded-lg hover:bg-emerald-100 cursor-pointer">
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-700">
              Manzil: <strong>{lastPlacedOrder.address}</strong> • To‘lov: <strong>{lastPlacedOrder.paymentMethod}</strong> • Jami: <strong className="text-emerald-700">{formatUZS(lastPlacedOrder.total)}</strong>
            </p>
          </div>
        )}

        {/* ORDER FORM & SUMMARY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleCreateOrder} className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-2xs space-y-6">
            <h1 className="text-2xl font-extrabold text-slate-900">Buyurtma berish formasi</h1>

            {unverifiedRxItems.length > 0 && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs space-y-2">
                <p className="font-extrabold flex items-center gap-1.5 text-amber-800">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Retsept talab etiladigan mahsulotlar tekshirilmagan!
                </p>
                <p>Quyidagi dorilar uchun shifokor retsepti raqamini tasdiqlang:</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {unverifiedRxItems.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => {
                        setRxTarget({ product: item, qty: item.qty });
                        setRxNumberInput('');
                        setRxConfirmedCheck(false);
                        setRxFileLabel('');
                        setRxFormError('');
                      }}
                      className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                    >
                      Retseptni tasdiqlash: {item.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">To‘liq ism-familiya *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Masalan: Dilnoza Abdullayeva"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-sm"
                />
                {formErrors.fullName && <p className="text-xs text-rose-600 mt-1">{formErrors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Telefon raqami *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123-45-67"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-sm"
                />
                {formErrors.phone && <p className="text-xs text-rose-600 mt-1">{formErrors.phone}</p>}
              </div>
            </div>

            {/* Delivery Method */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase text-slate-500">Yetkazib berish usuli</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('delivery')}
                  className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
                    deliveryMethod === 'delivery' ? 'border-emerald-600 bg-emerald-50/40' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                    <Truck className="w-4 h-4 text-emerald-600" />
                    <span>Kuryer orqali yetkazib berish</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Taxminiy vaqt: 30–60 daqiqa</p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
                    deliveryMethod === 'pickup' ? 'border-emerald-600 bg-emerald-50/40' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                    <Store className="w-4 h-4 text-sky-600" />
                    <span>Dorixonadan olib ketish</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Taxminiy vaqt: 15 daqiqada tayyor • Bepul</p>
                </button>
              </div>

              {deliveryMethod === 'delivery' ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tuman</label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                    >
                      {TASHKENT_DISTRICTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Ko‘cha, uy va xonadon *</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Masalan: Amir Temur ko‘chasi, 45-uy, 12-xonadon"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-emerald-500"
                    />
                    {formErrors.address && <p className="text-xs text-rose-600 mt-1">{formErrors.address}</p>}
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Dorixona manzili</label>
                  <select
                    value={pickupBranch}
                    onChange={(e) => setPickupBranch(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                  >
                    <option value="PharmaCare Markaziy — Bunyodkor shoh ko‘chasi, 15-uy">PharmaCare Markaziy — Bunyodkor shoh ko‘chasi, 15-uy</option>
                    <option value="PharmaCare Yunusobod — Amir Temur ko‘chasi, 108-uy">PharmaCare Yunusobod — Amir Temur ko‘chasi, 108-uy</option>
                  </select>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-500">To‘lov usuli</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['Naqd pul', 'Onlayn to‘lov (Click / Payme / Karta)'].map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setPaymentMethod(pm)}
                    className={`p-3.5 rounded-xl border-2 text-left text-xs font-bold flex items-center gap-2.5 cursor-pointer ${
                      paymentMethod === pm ? 'border-emerald-600 bg-emerald-50/40 text-emerald-900' : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    {pm === 'Naqd pul' ? <Banknote className="w-4 h-4 text-emerald-600" /> : <CreditCard className="w-4 h-4 text-sky-600" />}
                    <span>{pm}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Qo‘shimcha izoh</label>
              <textarea
                rows={2}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Kuryer yoki farmatsevt uchun qo‘shimcha izoh..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-emerald-500"
              />
            </div>

            {(formErrors.cart || formErrors.rx) && (
              <p className="text-xs font-bold text-rose-600">{formErrors.cart || formErrors.rx}</p>
            )}

            <button
              type="submit"
              disabled={submittingOrder || cartDetailed.length === 0}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold py-3.5 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 transition cursor-pointer"
            >
              {submittingOrder ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Buyurtma yuborilmoqda...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Buyurtmani rasmiylashtirish ({formatUZS(cartTotalWithDelivery)})</span>
                </>
              )}
            </button>
          </form>

          {/* CART SUMMARY */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs h-fit space-y-5">
            <h3 className="font-extrabold text-slate-900 text-lg">Buyurtma xulosasi</h3>
            {cartDetailed.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">Savatcha bo‘sh. Katalogdan mahsulot qo‘shing.</p>
            ) : (
              <div className="space-y-3">
                {cartDetailed.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                      <p className="text-[11px] text-slate-500">{item.qty} x {formatUZS(item.unitPrice)}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button onClick={() => changeCartQty(item.id, -1)} className="w-6 h-6 rounded bg-white border text-xs font-bold cursor-pointer">-</button>
                      <span className="text-xs font-bold px-1">{item.qty}</span>
                      <button onClick={() => changeCartQty(item.id, 1)} className="w-6 h-6 rounded bg-white border text-xs font-bold cursor-pointer">+</button>
                      <button onClick={() => removeCartItem(item.id)} className="text-slate-400 hover:text-rose-600 ml-1 cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Mahsulotlar summasi:</span>
                <span className="font-bold text-slate-900">{formatUZS(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Yetkazib berish:</span>
                <span className="font-bold text-slate-900">{deliveryFee === 0 ? 'Bepul' : formatUZS(deliveryFee)}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-extrabold text-emerald-700">
                <span>Jami to‘lov:</span>
                <span>{formatUZS(cartTotalWithDelivery)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ORDER STATUS TRACKING SECTION */}
        <section className="space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Jonli nazorat</span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Buyurtmalar holatini kuzatish</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {orders.map((ord) => {
              const stepIndex = progressSteps.indexOf(ord.status);
              const isCancelled = ord.status === 'Bekor qilindi';

              return (
                <div key={ord.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-extrabold text-slate-900 text-sm">#{ord.id}</span>
                      <span className="text-xs text-slate-500 ml-2">• {ord.customerName} ({ord.phone})</span>
                      <p className="text-xs text-slate-500 mt-0.5">{ord.createdAt} • {ord.address}</p>
                    </div>
                    <span
                      className={`text-xs font-extrabold px-2.5 py-1 rounded-full shrink-0 ${
                        isCancelled
                          ? 'bg-rose-100 text-rose-800'
                          : ord.status === 'Yetkazildi'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-sky-100 text-sky-800'
                      }`}
                    >
                      {ord.status}
                    </span>
                  </div>

                  {!isCancelled ? (
                    <div className="grid grid-cols-4 gap-1.5">
                      {progressSteps.map((st, idx) => (
                        <div key={st} className="space-y-1">
                          <div className={`h-1.5 rounded-full ${stepIndex >= idx ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                          <p className={`text-[10px] font-bold leading-tight ${stepIndex >= idx ? 'text-emerald-700' : 'text-slate-400'}`}>
                            {st}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs font-semibold text-rose-600 bg-rose-50 p-2.5 rounded-xl">
                      Ushbu buyurtma bekor qilingan.
                    </p>
                  )}

                  <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-500">{ord.items.map((i) => `${i.name} (${i.qty})`).join(', ')}</span>
                    <span className="font-extrabold text-slate-900 shrink-0 ml-2">{formatUZS(ord.total)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  };

  // ============================================================================
  // 10. ABOUT US ('Biz haqimizda') & CONTACT PAGE ('Aloqa')
  // ============================================================================

  const AboutPage = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16 space-y-12">
      <div className="bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-10 shadow-2xs space-y-5">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">PharmaCare Haqida</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Zamonaviy va mas’uliyatli onlayn dorixona
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          <strong>PharmaCare</strong> — har bir oilaga sifatli, tekshirilgan va xavfsiz dori vositalari hamda sog‘lom turmush mahsulotlarini qulay va tez yetkazib berishga ixtisoslashgan onlayn dorixona platformasi. Biz O‘zbekiston Respublikasi farmatsevtika qonunchiligi va dori vositalarini saqlash hamda berish qoidalariga qat’iy amal qilamiz.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3">
          <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2">
            <h3 className="font-bold text-emerald-950 text-base">Bizning missiyamiz</h3>
            <p className="text-xs sm:text-sm text-emerald-900/80 leading-relaxed">
              Tibbiy yordam va dori vositalarini har bir mijoz uchun shaffof, tez va ishonchli qilish.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-100 space-y-2">
            <h3 className="font-bold text-sky-950 text-base">Sifat kafolati</h3>
            <p className="text-xs sm:text-sm text-sky-900/80 leading-relaxed">
              Mahsulotlar sertifikatlangan yetkazib beruvchilardan qabul qilinadi, harorat va yaroqlilik nazoratidan o‘tadi.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <h3 className="font-bold text-slate-900 text-base">Litsenziya va retsept qoidalari</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Litsenziya № PH-2026-0891. Retseptli dorilar faqat shifokor retsepti ma’lumotlari tasdiqlangach rasmiylashtiriladi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSend = (e) => {
      e.preventDefault();
      if (!name.trim() || !phone.trim() || !message.trim()) return;
      setSubmitted(true);
      setName('');
      setPhone('');
      setMessage('');
      notify("Xabaringiz yuborildi!");
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16 space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Aloqa markazi</span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Biz bilan bog‘laning</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1.5">
            <Phone className="w-5 h-5 text-emerald-600" />
            <p className="text-xs font-bold text-slate-400 uppercase">Telefon</p>
            <p className="text-sm font-extrabold text-slate-900">+998 71 200-45-67</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1.5">
            <Building2 className="w-5 h-5 text-sky-600" />
            <p className="text-xs font-bold text-slate-400 uppercase">Elektron pochta</p>
            <p className="text-sm font-extrabold text-slate-900">info@pharmacare.uz</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1.5">
            <MapPin className="w-5 h-5 text-emerald-600" />
            <p className="text-xs font-bold text-slate-400 uppercase">Manzil</p>
            <p className="text-sm font-bold text-slate-900">Toshkent sh., Chilonzor t., Bunyodkor shoh ko‘chasi, 15</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1.5">
            <Clock className="w-5 h-5 text-sky-600" />
            <p className="text-xs font-bold text-slate-400 uppercase">Ish vaqti</p>
            <p className="text-sm font-bold text-slate-900">24/7 (Har kuni, tanaffussiz)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs flex flex-col">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="text-slate-800">Toshkent xaritasi — PharmaCare Dorixonasi</span>
              <div className="flex items-center gap-4">
                <a href="https://t.me" target="_blank" rel="noreferrer" className="text-sky-600 hover:underline">Telegram</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-rose-600 hover:underline">Instagram</a>
              </div>
            </div>
            <iframe
              title="PharmaCare Toshkent Xaritasi"
              src="https://www.openstreetmap.org/export/embed.html?bbox=69.1800%2C41.2600%2C69.3400%2C41.3600&layer=mapnik&marker=41.3111%2C69.2797"
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
            />
          </div>

          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs">
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">Xabar yuborish</h3>
            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
                <p className="font-bold text-emerald-950 text-sm">Murojaatingiz qabul qilindi!</p>
                <button onClick={() => setSubmitted(false)} className="text-xs font-bold text-emerald-700 underline cursor-pointer">
                  Yangi xabar yozish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Ismingiz *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Telefon raqamingiz *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Xabar *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Yuborish</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 11. ADMIN DASHBOARD ('Admin paneli')
  // ============================================================================

  const AdminDashboard = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginErr, setLoginErr] = useState('');
    const [tab, setTab] = useState('dashboard'); // 'dashboard' | 'products' | 'orders' | 'categories' | 'customers'

    // Product editor modal
    const [editProd, setEditProd] = useState(null);

    // Category form
    const [catTitle, setCatTitle] = useState('');
    const [catSummary, setCatSummary] = useState('');
    const [editingCatId, setEditingCatId] = useState(null);

    const handleAdminAuth = (e) => {
      e.preventDefault();
      if (email.trim() === 'admin@pharmacare.uz' && password === 'admin123') {
        setIsAdminLoggedIn(true);
        setLoginErr('');
        notify("Admin paneliga xush kelibsiz!");
      } else {
        setLoginErr("Noto‘g‘ri login yoki parol. Demo: admin@pharmacare.uz / admin123");
      }
    };

    if (!isAdminLoggedIn) {
      return (
        <div className="max-w-md mx-auto px-4 py-14">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-7 space-y-6">
            <div className="text-center space-y-1.5">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center mx-auto">
                <Lock className="w-7 h-7" />
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900">Admin Paneliga Kirish</h1>
              <p className="text-xs text-slate-500">Mahsulotlar, buyurtmalar, kategoriyalar va mijozlarni boshqarish</p>
            </div>

            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-950 flex items-center justify-between gap-2">
              <div>
                <p><strong>Email:</strong> admin@pharmacare.uz</p>
                <p><strong>Parol:</strong> admin123</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@pharmacare.uz');
                  setPassword('admin123');
                  setLoginErr('');
                }}
                className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer shrink-0"
              >
                Demo to‘ldirish
              </button>
            </div>

            <form onSubmit={handleAdminAuth} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Parol</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-emerald-500"
                />
              </div>
              {loginErr && <p className="text-xs text-rose-600 font-bold">{loginErr}</p>}
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition cursor-pointer"
              >
                Kirish
              </button>
            </form>
          </div>
        </div>
      );
    }

    const totalRevenue = orders
      .filter((o) => o.status !== 'Bekor qilindi')
      .reduce((acc, o) => acc + o.total, 0);

    const handleSaveProductForm = () => {
      if (!editProd.name.trim()) return;
      if (editProd.isNew) {
        const created = {
          ...editProd,
          id: 'pc-' + Date.now(),
          rating: 4.9,
          reviewsCount: 1,
          isRecommended: true,
          isBestSeller: false,
          isNew: true,
        };
        delete created.isNew;
        setProducts((prev) => [created, ...prev]);
        notify("Yangi mahsulot qo‘shildi");
      } else {
        setProducts((prev) => prev.map((p) => (p.id === editProd.id ? editProd : p)));
        notify("Mahsulot yangilandi");
      }
      setEditProd(null);
    };

    const handleCategorySubmit = (e) => {
      e.preventDefault();
      if (!catTitle.trim()) return;
      if (editingCatId) {
        setCategories((prev) =>
          prev.map((c) => (c.id === editingCatId ? { ...c, name: catTitle.trim(), desc: catSummary.trim() || c.desc } : c))
        );
        setEditingCatId(null);
        notify("Kategoriya yangilandi");
      } else {
        setCategories((prev) => [
          ...prev,
          {
            id: catTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now(),
            name: catTitle.trim(),
            icon: 'Pill',
            desc: catSummary.trim() || 'Dorixona kategoriyasi'
          }
        ]);
        notify("Yangi kategoriya qo‘shildi");
      }
      setCatTitle('');
      setCatSummary('');
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 space-y-8">
        {/* Top Admin Header */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase text-emerald-400">PharmaCare Boshqaruv</span>
            <h1 className="text-2xl font-extrabold mt-0.5">Admin Paneli</h1>
          </div>
          <button
            onClick={() => setIsAdminLoggedIn(false)}
            className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl self-start sm:self-center cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Chiqish</span>
          </button>
        </div>

        {/* Admin Sub-Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'dashboard', label: 'Umumiy ko‘rinish', icon: LayoutDashboard },
            { id: 'products', label: `Mahsulotlar (${products.length})`, icon: Box },
            { id: 'orders', label: `Buyurtmalar (${orders.length})`, icon: ShoppingBag },
            { id: 'categories', label: `Kategoriyalar (${categories.length})`, icon: ImageIcon },
            { id: 'customers', label: `Mijozlar (${customers.length})`, icon: Users },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  tab === item.id ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. OVERVIEW STATS & RECENT ORDERS */}
        {tab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
                <p className="text-xs font-bold uppercase text-slate-400">Jami buyurtmalar</p>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">{orders.length} ta</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
                <p className="text-xs font-bold uppercase text-slate-400">Jami mahsulotlar</p>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">{products.length} xil</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
                <p className="text-xs font-bold uppercase text-slate-400">Jami mijozlar</p>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">{customers.length} nafar</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase text-slate-400">Umumiy tushum</p>
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-2xl font-extrabold text-emerald-700 mt-1">{formatUZS(totalRevenue)}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base">So‘nggi buyurtmalar</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                      <th className="p-3">ID</th>
                      <th className="p-3">Mijoz</th>
                      <th className="p-3">Summa</th>
                      <th className="p-3">Holat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id}>
                        <td className="p-3 font-bold">#{o.id}</td>
                        <td className="p-3">{o.customerName}</td>
                        <td className="p-3 font-bold text-emerald-700">{formatUZS(o.total)}</td>
                        <td className="p-3 font-semibold text-sky-700">{o.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. PRODUCT MANAGEMENT */}
        {tab === 'products' && (
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-slate-900 text-lg">Mahsulotlar va zaxiralar</h3>
              <button
                onClick={() =>
                  setEditProd({
                    isNew: true,
                    name: '',
                    category: categories[0]?.id || 'ogriq-qoldiruvchi',
                    manufacturer: '',
                    price: 45000,
                    discountPrice: null,
                    stock: 30,
                    requiresPrescription: false,
                    packStyle: 'vitamin-d3-bottle',
                    customImage: '',
                    activeIngredient: '',
                    packageInfo: 'Qadoqda',
                    badgeText: 'Yangi',
                    description: '',
                    usage: ''
                  })
                }
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Mahsulot qo‘shish</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                    <th className="p-4">Mahsulot</th>
                    <th className="p-4">Narx / Chegirma</th>
                    <th className="p-4">Zaxira</th>
                    <th className="p-4">Retsept</th>
                    <th className="p-4 text-right">Amallar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td className="p-4">
                        <p className="font-bold text-slate-900">{p.name}</p>
                        <p className="text-xs text-slate-500">{p.manufacturer}</p>
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-slate-900">{formatUZS(effectivePrice(p))}</p>
                        {p.discountPrice && <p className="text-[11px] line-through text-slate-400">{formatUZS(p.price)}</p>}
                      </td>
                      <td className="p-4 font-bold">{p.stock} dona</td>
                      <td className="p-4">
                        {p.requiresPrescription ? (
                          <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2 py-0.5 rounded">Retseptli</span>
                        ) : (
                          <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded">Retseptsiz</span>
                        )}
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => setEditProd(p)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Tahrirlash
                        </button>
                        <button
                          onClick={() => {
                            setProducts((prev) => prev.filter((item) => item.id !== p.id));
                            notify("Mahsulot o‘chirildi", 'info');
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 px-2.5 py-1.5 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. ORDER MANAGEMENT */}
        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.map((ord) => (
              <div key={ord.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900">#{ord.id}</span>
                    <span className="font-bold text-slate-700">• {ord.customerName}</span>
                    <span className="text-slate-500">• {ord.phone}</span>
                  </div>
                  <p className="text-slate-600">Manzil: {ord.address}</p>
                  <p className="text-slate-600">Tarkibi: {ord.items.map((i) => `${i.name} (${i.qty})`).join(', ')}</p>
                  {ord.prescriptionCode && (
                    <p className="font-bold text-amber-800">Retsept raqami: {ord.prescriptionCode}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <span className="font-extrabold text-emerald-700 text-sm">{formatUZS(ord.total)}</span>
                  <select
                    value={ord.status}
                    onChange={(e) => {
                      const nextSt = e.target.value;
                      setOrders((prev) => prev.map((o) => (o.id === ord.id ? { ...o, status: nextSt } : o)));
                      notify(`#${ord.id} holati: ${nextSt}`);
                    }}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. CATEGORY MANAGEMENT */}
        {tab === 'categories' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/80 space-y-2.5">
              <h3 className="font-extrabold text-slate-900 text-base mb-3">Mavjud kategoriyalar</h3>
              {categories.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{c.name}</p>
                    <p className="text-[11px] text-slate-500">{c.desc}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingCatId(c.id);
                        setCatTitle(c.name);
                        setCatSummary(c.desc);
                      }}
                      className="text-xs font-bold text-sky-700 px-2.5 py-1 rounded-lg bg-sky-50 cursor-pointer"
                    >
                      Tahrirlash
                    </button>
                    <button
                      onClick={() => {
                        setCategories((prev) => prev.filter((item) => item.id !== c.id));
                        notify("Kategoriya o‘chirildi", 'info');
                      }}
                      className="text-rose-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleCategorySubmit} className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 space-y-4 h-fit">
              <h3 className="font-extrabold text-slate-900 text-base">
                {editingCatId ? 'Kategoriyani tahrirlash' : 'Yangi kategoriya qo‘shish'}
              </h3>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Kategoriya nomi *</label>
                <input
                  type="text"
                  required
                  value={catTitle}
                  onChange={(e) => setCatTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tavsifi</label>
                <input
                  type="text"
                  value={catSummary}
                  onChange={(e) => setCatSummary(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div className="flex gap-2">
                {editingCatId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatId(null);
                      setCatTitle('');
                      setCatSummary('');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 text-xs font-bold cursor-pointer"
                  >
                    Bekor
                  </button>
                )}
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer">
                  {editingCatId ? 'Saqlash' : 'Qo‘shish'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 5. CUSTOMERS MANAGEMENT */}
        {tab === 'customers' && (
          <div className="bg-white rounded-2xl border border-slate-200/80 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                  <th className="p-4">Mijoz F.I.Sh.</th>
                  <th className="p-4">Telefon</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Buyurtmalar soni</th>
                  <th className="p-4">Jami xarid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="p-4 font-bold text-slate-900">{c.name}</td>
                    <td className="p-4">{c.phone}</td>
                    <td className="p-4 text-slate-500">{c.email}</td>
                    <td className="p-4 font-bold text-sky-700">{c.ordersCount} ta</td>
                    <td className="p-4 font-extrabold text-emerald-700">{formatUZS(c.totalSpent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ADMIN PRODUCT ADD / EDIT MODAL */}
        {editProd && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4 my-8">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="font-extrabold text-slate-900 text-base">
                  {editProd.isNew ? 'Yangi mahsulot qo‘shish' : 'Mahsulotni tahrirlash'}
                </h3>
                <button onClick={() => setEditProd(null)} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Mahsulot nomi *</label>
                  <input
                    type="text"
                    value={editProd.name}
                    onChange={(e) => setEditProd({ ...editProd, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kategoriya</label>
                  <select
                    value={editProd.category}
                    onChange={(e) => setEditProd({ ...editProd, category: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ishlab chiqaruvchi</label>
                  <input
                    type="text"
                    value={editProd.manufacturer}
                    onChange={(e) => setEditProd({ ...editProd, manufacturer: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Narxi (so‘m)</label>
                  <input
                    type="number"
                    value={editProd.price}
                    onChange={(e) => setEditProd({ ...editProd, price: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Chegirma narxi (ixtiyoriy)</label>
                  <input
                    type="number"
                    value={editProd.discountPrice || ''}
                    onChange={(e) =>
                      setEditProd({ ...editProd, discountPrice: e.target.value ? Number(e.target.value) : null })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Zaxira soni</label>
                  <input
                    type="number"
                    value={editProd.stock}
                    onChange={(e) => setEditProd({ ...editProd, stock: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Rasm fayli yuklash</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const reader = new FileReader();
                      reader.onload = () => setEditProd({ ...editProd, customImage: reader.result });
                      reader.readAsDataURL(f);
                    }}
                    className="w-full text-[11px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="inline-flex items-center gap-2 font-bold text-amber-900 bg-amber-50 px-3 py-2 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editProd.requiresPrescription}
                      onChange={(e) => setEditProd({ ...editProd, requiresPrescription: e.target.checked })}
                      className="accent-amber-600"
                    />
                    <span>Retsept talab etiladi</span>
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Tavsif</label>
                  <textarea
                    rows={2}
                    value={editProd.description}
                    onChange={(e) => setEditProd({ ...editProd, description: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditProd(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="button"
                  onClick={handleSaveProductForm}
                  className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  Saqlash
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // 12. MAIN LAYOUT SHELL (TOP BAR, HEADER, DRAWERS, MODALS, FOOTER)
  // ============================================================================

  const similarProducts = useMemo(() => {
    if (!detailProduct) return [];
    return products
      .filter((p) => p.category === detailProduct.category && p.id !== detailProduct.id)
      .slice(0, 3);
  }, [detailProduct, products]);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 flex flex-col font-sans antialiased">
      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl text-white text-xs sm:text-sm font-bold ${
              toast.type === 'error'
                ? 'bg-rose-600'
                : toast.type === 'warning'
                ? 'bg-amber-600'
                : toast.type === 'info'
                ? 'bg-slate-800'
                : 'bg-emerald-600'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* TOP UTILITY BAR */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
              <Truck className="w-3.5 h-3.5" />
              Toshkent bo‘ylab yetkazish
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:inline text-slate-300">Litsenziya № PH-2026-0891</span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-amber-300">Retseptli dorilar shifokor retsepti bilan beriladi</span>
          </div>

          <div className="flex items-center gap-4 font-semibold">
            <button onClick={() => goPage('about')} className="hover:text-emerald-400 transition cursor-pointer">
              Biz haqimizda
            </button>
            <button onClick={() => goPage('contact')} className="hover:text-emerald-400 transition cursor-pointer">
              Aloqa
            </button>
            <button onClick={() => goPage('admin')} className="text-amber-400 hover:text-amber-300 transition cursor-pointer">
              Admin
            </button>
          </div>
        </div>
      </div>

      {/* MAIN STICKY HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Menyu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button onClick={() => goPage('home')} className="flex items-center gap-2.5 text-left cursor-pointer">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 to-sky-600 text-white flex items-center justify-center shadow-sm">
                <Cross className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-slate-900">
                  Pharma<span className="text-emerald-600">Care</span>
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 -mt-1">
                  Onlayn Dorixona
                </span>
              </div>
            </button>
          </div>

          {/* LIVE SEARCH WITH SUGGESTIONS */}
          <div ref={searchBoxRef} className="relative flex-1 max-w-xl">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setSearchOpen(false);
                    goCatalogCategory('all');
                  }
                }}
                placeholder="Dori nomi, brend yoki kategoriya bo‘yicha qidirish..."
                className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-slate-100 focus:bg-white border border-transparent focus:border-emerald-500 text-xs sm:text-sm outline-none transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {searchOpen && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden z-50">
                {liveSuggestions.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-500">
                    “{searchQuery}” bo‘yicha natija topilmadi
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {liveSuggestions.map((item) => (
                      <div key={item.id} className="p-3 hover:bg-emerald-50/60 flex items-center justify-between gap-3">
                        <div
                          onClick={() => {
                            setDetailProduct(item);
                            setSearchOpen(false);
                          }}
                          className="min-w-0 flex-1 cursor-pointer"
                        >
                          <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">{item.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {item.manufacturer} • {categories.find((c) => c.id === item.category)?.name}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-extrabold text-emerald-700">{formatUZS(effectivePrice(item))}</span>
                          <button
                            onClick={() => addToCart(item, 1)}
                            className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT ACTION BUTTONS */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => goCatalogCategory('all')}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <span>Katalog</span>
            </button>

            <button
              onClick={() => goPage('order')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200/70 cursor-pointer"
            >
              <Package className="w-4 h-4 text-sky-600" />
              <span>Buyurtmalar</span>
            </button>

            <button
              onClick={() => setCartDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Savatcha</span>
              <span className="bg-white text-emerald-700 text-[11px] font-extrabold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-900/50 flex">
          <div className="w-72 max-w-[85vw] bg-white h-full p-5 space-y-4 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="font-black text-lg text-slate-900">Pharma<span className="text-emerald-600">Care</span></span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-1 text-sm font-bold">
              <button onClick={() => goPage('home')} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-emerald-50">Bosh sahifa</button>
              <button onClick={() => goCatalogCategory('all')} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-emerald-50">Katalog</button>
              <button onClick={() => goPage('order')} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-emerald-50">Buyurtma va kuzatish</button>
              <button onClick={() => goPage('about')} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-emerald-50">Biz haqimizda</button>
              <button onClick={() => goPage('contact')} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-emerald-50">Aloqa</button>
              <button onClick={() => goPage('admin')} className="w-full text-left px-3 py-2.5 rounded-xl text-amber-700 hover:bg-amber-50">Admin Paneli</button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN VIEW */}
      <main className="flex-1">
        {activePage === 'home' && renderHomePage()}
        {activePage === 'catalog' && renderCatalogPage()}
        {activePage === 'order' && <OrderPage />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'admin' && <AdminDashboard />}
      </main>

      {/* PRODUCT DETAILS MODAL ('Mahsulot tafsilotlari') */}
      {detailProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative my-8 space-y-6">
            <button
              onClick={() => setDetailProduct(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5 space-y-3">
                <ProductVisual product={detailProduct} size="lg" />
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-[11px] leading-relaxed">
                  <strong>Ogohlantirish:</strong> Dori vositasi haqidagi ma’lumotlar shifokor yoki farmatsevt maslahatini o‘rnini bosa olmaydi.
                </div>
              </div>

              <div className="md:col-span-7 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                    {categories.find((c) => c.id === detailProduct.category)?.name}
                  </span>
                  {detailProduct.requiresPrescription ? (
                    <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-lg">
                      Retsept talab etiladi
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-sky-800 bg-sky-100 px-2.5 py-1 rounded-lg">
                      Retseptsiz beriladi
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{detailProduct.name}</h2>
                <p className="text-xs text-slate-500">
                  Ishlab chiqaruvchi: <strong className="text-slate-800">{detailProduct.manufacturer}</strong> •{' '}
                  <span className={detailProduct.stock > 0 ? 'text-emerald-700 font-bold' : 'text-rose-600 font-bold'}>
                    {detailProduct.stock > 0 ? `Sotuvda bor (${detailProduct.stock} dona)` : 'Tugagan'}
                  </span>
                </p>

                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-black text-emerald-700">{formatUZS(effectivePrice(detailProduct))}</span>
                  {detailProduct.discountPrice && detailProduct.discountPrice < detailProduct.price && (
                    <span className="text-sm text-slate-400 line-through">{formatUZS(detailProduct.price)}</span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{detailProduct.description}</p>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70 space-y-2 text-xs">
                  <p><strong>Ta’sir etuvchi modda:</strong> {detailProduct.activeIngredient}</p>
                  <p><strong>Qadoq ma’lumoti:</strong> {detailProduct.packageInfo}</p>
                  <p><strong>Qo‘llash usuli:</strong> {detailProduct.usage}</p>
                </div>

                <button
                  disabled={detailProduct.stock <= 0}
                  onClick={() => {
                    addToCart(detailProduct, 1);
                    setDetailProduct(null);
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold py-3.5 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Savatchaga qo‘shish</span>
                </button>
              </div>
            </div>

            {similarProducts.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-extrabold uppercase text-slate-500 mb-3">O‘xshash mahsulotlar</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {similarProducts.map((sim) => (
                    <div
                      key={sim.id}
                      onClick={() => setDetailProduct(sim)}
                      className="p-3 rounded-2xl border border-slate-200 hover:border-emerald-400 cursor-pointer transition"
                    >
                      <p className="text-xs font-bold text-slate-900 line-clamp-1">{sim.name}</p>
                      <p className="text-xs font-extrabold text-emerald-700 mt-1">{formatUZS(effectivePrice(sim))}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PRESCRIPTION VERIFICATION MODAL */}
      {rxTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/65 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-amber-200">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-amber-700">Retsept nazorati</span>
                  <h3 className="text-base font-extrabold text-slate-900">Shifokor retseptini tasdiqlash</h3>
                </div>
              </div>
              <button onClick={() => setRxTarget(null)} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-950">
              <p className="font-bold">{rxTarget.product.name}</p>
              <p className="mt-1 text-amber-800">
                Ushbu dori vositasi retseptli hisoblanadi. Davom etish uchun retsept raqamini kiriting va shifokor tayinlovini tasdiqlang.
              </p>
            </div>

            <form onSubmit={submitPrescriptionVerification} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Retsept raqami *</label>
                <input
                  type="text"
                  value={rxNumberInput}
                  onChange={(e) => setRxNumberInput(e.target.value)}
                  placeholder="Masalan: RX-UZ-1024"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="flex items-center justify-center gap-2 w-full p-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer">
                  <Upload className="w-4 h-4 text-emerald-600" />
                  <span>{rxFileLabel || 'Retsept nusxasini biriktirish (ixtiyoriy)'}</span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setRxFileLabel(f.name);
                    }}
                    className="hidden"
                  />
                </label>
              </div>

              <label className="flex items-start gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rxConfirmedCheck}
                  onChange={(e) => setRxConfirmedCheck(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-emerald-600 rounded"
                />
                <span>Men haqiqiy shifokor retseptiga egaman va dozalash qoidalariga amal qilaman.</span>
              </label>

              {rxFormError && <p className="text-xs font-bold text-rose-600">{rxFormError}</p>}

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRxTarget(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white cursor-pointer"
                >
                  Tasdiqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SLIDE-OVER CART DRAWER ('Savatcha') */}
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex justify-end">
          <div className="w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-slate-900 text-base">Savatcha ({cartCount})</h3>
              </div>
              <button onClick={() => setCartDrawerOpen(false)} className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cartDetailed.length === 0 ? (
                <div className="text-center py-16 space-y-2">
                  <ShoppingCart className="w-9 h-9 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">Savatcha hozircha bo‘sh</p>
                  <p className="text-xs text-slate-500">Katalogdan kerakli mahsulotni qo‘shing</p>
                </div>
              ) : (
                cartDetailed.map((item) => (
                  <div key={item.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2">{item.name}</p>
                      <p className="text-xs font-extrabold text-emerald-700 mt-1">{formatUZS(item.unitPrice)}</p>
                      <div className="flex items-center gap-2 mt-2.5">
                        <div className="inline-flex items-center bg-white border border-slate-200 rounded-lg">
                          <button onClick={() => changeCartQty(item.id, -1)} className="w-7 h-7 flex items-center justify-center cursor-pointer">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold">{item.qty}</span>
                          <button onClick={() => changeCartQty(item.id, 1)} className="w-7 h-7 flex items-center justify-center cursor-pointer">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-4">
                      <button onClick={() => removeCartItem(item.id)} className="text-slate-400 hover:text-rose-600 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-extrabold text-slate-900">{formatUZS(item.subtotal)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartDetailed.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Mahsulotlar:</span>
                    <span className="font-bold text-slate-900">{formatUZS(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Yetkazib berish:</span>
                    <span className="font-bold text-slate-900">{deliveryFee === 0 ? 'Bepul' : formatUZS(deliveryFee)}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-extrabold text-emerald-700">
                    <span>Jami:</span>
                    <span>{formatUZS(cartTotalWithDelivery)}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCartDrawerOpen(false);
                    goPage('order');
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Buyurtma berishga o‘tish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER & MEDICAL DISCLAIMER */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="bg-amber-950/60 border-b border-amber-900/50 py-3 px-4">
          <div className="max-w-7xl mx-auto flex items-center gap-2.5 text-xs text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <p>
              <strong>MUHIM OGOHLANTIRISH:</strong> Saytdagi ma’lumotlar faqat axborot maqsadida taqdim etiladi va shifokor yoki farmatsevt maslahatini o‘rnini bosa olmaydi. Dori vositasini qo‘llashdan oldin yo‘riqnoma bilan tanishing.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <Cross className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-white">Pharma<span className="text-emerald-400">Care</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Sertifikatlangan dori vositalari va sog‘lom turmush mahsulotlari onlayn dorixonasi.
            </p>
            <div className="flex gap-2">
              <a href="https://t.me" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-sky-600 text-white font-bold">Telegram</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-white font-bold">Instagram</a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-3">Bo‘limlar</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => goPage('home')} className="hover:text-emerald-400 cursor-pointer">Bosh sahifa</button></li>
              <li><button onClick={() => goCatalogCategory('all')} className="hover:text-emerald-400 cursor-pointer">Katalog</button></li>
              <li><button onClick={() => goPage('about')} className="hover:text-emerald-400 cursor-pointer">Biz haqimizda</button></li>
              <li><button onClick={() => goPage('contact')} className="hover:text-emerald-400 cursor-pointer">Aloqa</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-3">Kategoriyalar</h4>
            <ul className="space-y-2 text-slate-400">
              {categories.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <button onClick={() => goCatalogCategory(c.id)} className="hover:text-emerald-400 cursor-pointer">
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 text-slate-400">
            <h4 className="text-white font-bold text-sm mb-3">Aloqa</h4>
            <p className="text-slate-200 font-bold">+998 71 200-45-67</p>
            <p>info@pharmacare.uz</p>
            <p>Toshkent sh., Chilonzor t., Bunyodkor shoh ko‘chasi, 15</p>
            <p>Ish vaqti: 24/7</p>
          </div>
        </div>

        <div className="border-t border-slate-800 py-4 px-4 text-center text-xs text-slate-500">
          © 2026 PharmaCare Onlayn Dorixonasi. Barcha huquqlar himoyalangan.
        </div>
      </footer>
    </div>
  );
}