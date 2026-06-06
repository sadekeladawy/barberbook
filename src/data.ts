import { Barber, Service, Review, Appointment } from './types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'The Royal Haircut',
    duration: 45,
    price: 45,
    category: 'haircut',
    description: 'Precision cut suited to your face shape, including consultation, premium shampoo, head massage, razor neck line-up, and styled finish.'
  },
  {
    id: 's2',
    name: 'Executive Scalp Fade',
    duration: 40,
    price: 35,
    category: 'haircut',
    description: 'Ultra-precise beard or hair taper from zero, skin-tight fade using professional foils, hot lather neck cleanup, and custom pomade styling.'
  },
  {
    id: 's3',
    name: 'Signature Hot Towel Shave',
    duration: 45,
    price: 40,
    category: 'shave',
    description: 'Traditional straight razor shave preceded by three pre-shave aromatic hot towels, cooling gel massage, and a luxurious post-shave balm.'
  },
  {
    id: 's4',
    name: 'Beard Sculpt & Razor Detailing',
    duration: 30,
    price: 30,
    category: 'shave',
    description: 'Structured scissor and clipper shaping tailored to jawline with hot-lather straight razor detailing around cheekbones and neck. Completed with premium sandalwood oil.'
  },
  {
    id: 's5',
    name: 'The Sovereign Combo',
    duration: 75,
    price: 70,
    category: 'combo',
    description: 'Our premier experience: The Royal Haircut paired with the Beard Sculpt & Razor Detailing, complete with facial hydration sheet mask.'
  },
  {
    id: 's6',
    name: 'Charcoal Deep Purifying Treatment',
    duration: 25,
    price: 25,
    category: 'treatment',
    description: 'Steam-assisted activated charcoal mask to extract impurities, paired with refreshing clay pore-cleansing and cold-stone facial cooling.'
  },
  {
    id: 's7',
    name: 'Classic Pompadour Styling',
    duration: 20,
    price: 20,
    category: 'styling',
    description: 'Wash, blow-dry styling with custom volume sculpting, parting detailing, and heavy-hold classical matte styling clay application.'
  }
];

export const INITIAL_BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Marcus Vance',
    title: 'Master Grooming Director',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'With over 14 years of workspace experience across London and New York, Marcus specializes in classical tailoring and modern scissor-sculpted styles. Known for his flawless shear control and obsessive attention to detail.',
    rating: 4.9,
    reviewsCount: 342,
    location: 'Downtown Executive Lounge, 4th Avenue',
    coords: { lat: 40.7128, lng: -74.006 },
    services: [
      INITIAL_SERVICES[0], // Royal Haircut
      INITIAL_SERVICES[2], // Hot Towel Shave
      INITIAL_SERVICES[4], // Sovereign Combo
      INITIAL_SERVICES[6]  // Pompadour styling
    ],
    gallery: [
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=500&q=80',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&q=80',
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=500&q=80',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=500&q=80'
    ],
    schedule: [
      { day: 'Monday', isWorking: true, start: '09:00', end: '18:00' },
      { day: 'Tuesday', isWorking: true, start: '09:00', end: '18:00' },
      { day: 'Wednesday', isWorking: true, start: '09:00', end: '18:00' },
      { day: 'Thursday', isWorking: true, start: '09:00', end: '20:00' },
      { day: 'Friday', isWorking: true, start: '09:00', end: '20:00' },
      { day: 'Saturday', isWorking: true, start: '10:00', end: '17:00' },
      { day: 'Sunday', isWorking: false, start: '00:00', end: '00:00' }
    ],
    specialty: ['Classic Scissor Cuts', 'Traditional Hot Towel Shaving', 'Old School Slickbacks'],
    isVerified: true
  },
  {
    id: 'b2',
    name: 'Karim Al-Sayed',
    title: 'Senior Blade Specialist',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    bio: 'Hailing from Beirut with a mastery of Middle Eastern beard styling, Karim leverages a blend of modern design techniques and sharp texturizing razor work to design majestic, structural beard silhouettes.',
    rating: 4.85,
    reviewsCount: 218,
    location: 'Sovereign District, Gold Souk Road',
    coords: { lat: 40.7306, lng: -73.9352 },
    services: [
      INITIAL_SERVICES[1], // Executive Scalp Fade
      INITIAL_SERVICES[3], // Beard Sculpt
      INITIAL_SERVICES[4], // Sovereign Combo
      INITIAL_SERVICES[5]  // Charcoal Mask
    ],
    gallery: [
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&q=80',
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=500&q=80',
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=500&q=80',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=500&q=80'
    ],
    schedule: [
      { day: 'Monday', isWorking: false, start: '00:00', end: '00:00' },
      { day: 'Tuesday', isWorking: true, start: '10:00', end: '20:00' },
      { day: 'Wednesday', isWorking: true, start: '10:00', end: '20:00' },
      { day: 'Thursday', isWorking: true, start: '10:00', end: '21:00' },
      { day: 'Friday', isWorking: true, start: '10:00', end: '21:00' },
      { day: 'Saturday', isWorking: true, start: '09:00', end: '19:00' },
      { day: 'Sunday', isWorking: true, start: '11:00', end: '16:00' }
    ],
    specialty: ['Beard Architectures', 'Skin Tapering', 'Middle Eastern Blade Care'],
    isVerified: true
  },
  {
    id: 'b3',
    name: 'Elena Rostova',
    title: 'Lead Avant-Garde Stylist',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    bio: 'Elena is an award-winning stylist known for bold, contemporary, high-fashion creations. She combines sharp drop fades with custom textures, pompadours, crop tops, and intricate hair carvings.',
    rating: 4.95,
    reviewsCount: 184,
    location: 'Metropolitan Art District, Loft 2B',
    coords: { lat: 40.7589, lng: -73.9851 },
    services: [
      INITIAL_SERVICES[0], // Royal Haircut
      INITIAL_SERVICES[1], // Executive Scalp Fade
      INITIAL_SERVICES[5], // Charcoal Mask
      INITIAL_SERVICES[6]  // Pompadour styling
    ],
    gallery: [
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=500&q=80',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=500&q=80',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&q=80',
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=500&q=80'
    ],
    schedule: [
      { day: 'Monday', isWorking: true, start: '09:00', end: '18:00' },
      { day: 'Tuesday', isWorking: true, start: '09:00', end: '18:00' },
      { day: 'Wednesday', isWorking: true, start: '09:00', end: '18:00' },
      { day: 'Thursday', isWorking: true, start: '09:00', end: '18:00' },
      { day: 'Friday', isWorking: true, start: '09:00', end: '18:00' },
      { day: 'Saturday', isWorking: false, start: '00:00', end: '00:00' },
      { day: 'Sunday', isWorking: false, start: '00:00', end: '00:00' }
    ],
    specialty: ['Drop Fades', 'Avant-Garde Designs', 'Textured Crops'],
    isVerified: true
  },
  {
    id: 'b4',
    name: 'Julian Sterling',
    title: 'Senior Artisan Craftsman',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    bio: 'Julian approaches grooming as a pure fine art. Specializing in low-taper fusions, side-parts, natural wave optimization, and scalp-detox micro-treatments.',
    rating: 4.78,
    reviewsCount: 154,
    location: 'Waterfront Plaza, Suite 410',
    coords: { lat: 40.7061, lng: -73.9969 },
    services: [
      INITIAL_SERVICES[0], // Royal Haircut
      INITIAL_SERVICES[3], // Beard Sculpt
      INITIAL_SERVICES[5], // Charcoal Mask
      INITIAL_SERVICES[6]  // Styling
    ],
    gallery: [
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=500&q=80',
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=500&q=80',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&q=80',
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=500&q=80'
    ],
    schedule: [
      { day: 'Monday', isWorking: true, start: '09:00', end: '17:00' },
      { day: 'Tuesday', isWorking: true, start: '09:00', end: '17:00' },
      { day: 'Wednesday', isWorking: false, start: '00:00', end: '00:00' },
      { day: 'Thursday', isWorking: true, start: '10:00', end: '19:00' },
      { day: 'Friday', isWorking: true, start: '10:00', end: '19:00' },
      { day: 'Saturday', isWorking: true, start: '10:00', end: '18:00' },
      { day: 'Sunday', isWorking: false, start: '00:00', end: '00:00' }
    ],
    specialty: ['Undercuts', 'Natural Hair Detailing', 'Organic Scalp Care'],
    isVerified: false
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    customerName: 'George Clooney',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    rating: 5,
    text: 'Marcus Vance redefined what a premium shave experience is for me. The sandalwood scent and precise heated towel treatments made me feel like royalty. The trim is extraordinarily clean.',
    date: '2026-05-24',
    barberId: 'b1'
  },
  {
    id: 'r2',
    customerName: 'Zayd Mansour',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    rating: 5,
    text: 'Karims beard lining is unmatched. Truly the master architect of high-end facial hair grooming. The tea he served was excellent too!',
    date: '2026-05-29',
    barberId: 'b2'
  },
  {
    id: 'r3',
    customerName: 'Lucas Dupont',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80',
    rating: 5,
    text: 'Elena gave me a drop fade that turning heads everywhere in the design studio. She works with incredible speed and high conceptual precision.',
    date: '2026-06-02',
    barberId: 'b3'
  },
  {
    id: 'r4',
    customerName: 'Maximilian Sterling',
    rating: 4,
    text: 'Great haircut. Julian really took his time on the blend. Definitely returning.',
    date: '2026-06-01',
    barberId: 'b4'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-001',
    barberId: 'b1',
    barberName: 'Marcus Vance',
    barberAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    customerId: 'u2',
    customerName: 'Samir Eldeen',
    customerEmail: 'samir.eldeen@gmail.com',
    customerPhone: '+1 (555) 349-2311',
    date: '2026-06-08',
    time: '11:00',
    services: [INITIAL_SERVICES[0]], // Royal Haircut
    totalAmount: 45,
    paymentMethod: 'stripe',
    paymentStatus: 'paid',
    status: 'upcoming',
    pointsEarned: 45,
    createdAt: '2026-06-05T14:30:00Z'
  },
  {
    id: 'apt-002',
    barberId: 'b2',
    barberName: 'Karim Al-Sayed',
    barberAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80',
    customerId: 'u3',
    customerName: 'David Miller',
    customerEmail: 'david.miller@yahoo.com',
    customerPhone: '+1 (555) 722-1090',
    date: '2026-06-09',
    time: '14:30',
    services: [INITIAL_SERVICES[4]], // Combo
    totalAmount: 70,
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    status: 'upcoming',
    pointsEarned: 70,
    createdAt: '2026-06-05T09:15:00Z'
  },
  {
    id: 'apt-003',
    barberId: 'b1',
    barberName: 'Marcus Vance',
    barberAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    customerId: 'u4',
    customerName: 'Sarah Jenkins',
    customerEmail: 'jenkins.s@outlook.com',
    customerPhone: '+1 (555) 211-5509',
    date: '2026-06-05',
    time: '10:00',
    services: [INITIAL_SERVICES[6]], // Styling
    totalAmount: 20,
    paymentMethod: 'stripe',
    paymentStatus: 'paid',
    status: 'completed',
    pointsEarned: 20,
    createdAt: '2026-06-04T16:00:00Z'
  }
];

export const ARABIC_TRANSLATIONS: Record<string, string> = {
  // Navigation & General
  'logo_name': 'صالون بوك',
  'home': 'الرئيسية',
  'find_barber': 'البحث عن حلاق',
  'services': 'الخدمات',
  'ai_advisor': 'مستشار الذكاء الاصطناعي',
  'dashboard': 'لوحة التحكم',
  'sign_in': 'تسجيل الدخول',
  'sign_up': 'انشاء حساب',
  'sign_out': 'تسجيل الخروج',
  'lang_en': 'English',
  'lang_ar': 'العربية',
  'mode_light': 'الوضع المضيء',
  'mode_dark': 'الوضع المظلم',

  // Hero Section
  'hero_title_gold': 'الملكي الأنيق',
  'hero_title_rest': 'قصات شعر استثنائية للرجل العصري',
  'hero_subtitle': 'احجز أفضل الحلاقين المحترفين في منطقتك عبر الإنترنت. مظهر كلاسيكي فاخر، وتقطيع دقيق مصمم خصيصاً ليناسب شخصيتك الفريدة.',
  'book_now': 'احجز الآن',
  'discover_more': 'اكتشف المزيد',
  'search_barber_placeholder': 'ابحث بالاسم، المدينة، أو الخدمة المطلوب...',
  'where_label': 'أين مكانك؟',
  'select_service': 'اختر الخدمة',
  'price_range': 'نطاق السعر',

  // How it works
  'how_it_works': 'كيف يعمل صالون بوك؟',
  'step_1_title': '١. ابحث عن فنانك',
  'step_1_desc': 'تصفح قائمة الحلاقين المحترفين واقرأ التقييمات وشاهد أعمالهم السابقة.',
  'step_2_title': '٢. حدد الموعد المتاح',
  'step_2_desc': 'اختر الخدمة واليوم والوقت المناسب لجدولك بكل سهولة ويسر.',
  'step_3_title': '٣. مظهر ملكي أنيق',
  'step_3_desc': 'ادفع عبر الإنترنت أو كاش بالصالون واستمتع بترحيب حار ومظهر جديد ورائع.',

  // Promos & loyalty
  'loyalty_title': 'برنامج ولاء صالون بوك الفاخر',
  'loyalty_subtitle': 'اجمع النقاط مع كل حجز واستبدلها بقصات شعر مجانية، مناشف ساخنة مجانية، أو خصومات حصرية!',
  'unlocked_rewards': 'المكافآت المتاحة',

  // AI Assistant Section
  'ai_advisor_title': 'مستشار تسريحات الشعر بالذكاء الاصطناعي',
  'ai_advisor_subtitle': 'اختر ميزات وجهك ونوع شعرك، وسيفوم نموذج Gemini الذكي الخاص بـ Google بتقديم توصية تسريحة شخصية دقيقة لتبهر بها الجميع!',
  'gender_pref': 'النوع المفضل',
  'face_shape': 'شكل الوجه',
  'hair_texture': 'قوام الشعر',
  'vibe_goal': 'أسلوب حياتك والهدف',
  'generate_rec': 'تحليل والحصول على التوصية',

  // Barber Profile & Booking
  'working_hours': 'ساعات العمل',
  'about_me': 'نبذة عني',
  'verified': 'حساب موثق بنجاح',
  'book_appointment': 'حجز موعد جديد',
  'confirm_booking': 'تأكيد عملية الحجز',
  'cancel_booking': 'إلغاء الموعد'
};
