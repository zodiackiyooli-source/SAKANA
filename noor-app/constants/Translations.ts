export type SupportedLanguage = 'en' | 'ar' | 'so';

export interface TranslationDictionary {
  appName: string;
  arabicName: string;
  tagline: string;
  welcomeIntro: string;
  selectLanguage: string;
  selectTheme: string;
  continue: string;
  startTasbih: string;
  
  // Tasbih Screen
  tapToCount: string;
  target: string;
  reset: string;
  resetConfirmTitle: string;
  resetConfirmMsg: string;
  cancel: string;
  confirm: string;
  customTarget: string;
  setTarget: string;
  completed: string;
  remaining: string;
  sessions: string;
  
  // Completion
  targetReached: string;
  peacefulCelebration: string;
  keepGoing: string;
  backToCounter: string;
  mashaAllah: string;
  
  // Categories & Dhikr
  morningAdhkar: string;
  eveningAdhkar: string;
  afterPrayer: string;
  beforeSleep: string;
  uponWaking: string;
  enteringHome: string;
  leavingHome: string;
  enteringMosque: string;
  leavingMosque: string;
  wudu: string;
  foodDrink: string;
  travel: string;
  istighfar: string;
  tasbihTahmid: string;
  salawat: string;
  quranDua: string;
  sunnahDua: string;
  distressGrief: string;
  searchPlaceholder: string;
  favorites: string;
  allDhikr: string;
  source: string;
  recommendedCount: string;
  viewDetails: string;
  dhikrDetails: string;
  readDhikr: string;
  addedToFavorites: string;
  removedFromFavorites: string;
  
  // Journey
  myJourney: string;
  totalDhikr: string;
  todayDhikr: string;
  weeklyDhikr: string;
  monthlyDhikr: string;
  history: string;
  noHistoryYet: string;

  // Streaks
  currentStreak: string;
  streakDays: string;
  streakTitle: string;
  noStreakYet: string;
  streakMotivation: string;

  // Routine / Playlist Mode
  startMorningRoutine: string;
  startEveningRoutine: string;
  routineProgress: string;
  routineComplete: string;
  routineCompleteMsg: string;
  skipDhikr: string;
  nextDhikr: string;
  dhikrOf: string;
  
  // Share Card
  shareCard: string;
  shareDhikr: string;
  
  // Keep Screen Awake
  keepScreenAwake: string;
  keepScreenAwakeDesc: string;

  // Volume button counting & Audio
  volumeCountEnabled: string;
  volumeCountDesc: string;
  playAudio: string;
  stopAudio: string;

  // Add Your Dhikr
  addYourDhikr: string;
  addYourDhikrDesc: string;
  addNewOne: string;
  noPersonalDhikrYet: string;
  createOwnCollection: string;
  arabicDhikrText: string;
  arabicRequired: string;
  somaliTranslation: string;
  englishTranslation: string;
  transliterationLabel: string;
  targetCount: string;
  sourceReference: string;
  createBtn: string;
  saveChanges: string;
  editDhikr: string;
  deleteDhikr: string;
  deleteConfirmTitle: string;
  deleteConfirmMsg: string;
  optional: string;
  required: string;

  // Personalization & Settings
  personalization: string;
  settings: string;
  vibration: string;
  sound: string;
  completionSound: string;
  arabicFontSize: string;
  showTranslation: string;
  showTransliteration: string;
  dailyReminder: string;
  reminderTime: string;
  aboutNoor: string;
  aboutText: string;
  privacy: string;
  clearData: string;
  clearDataConfirm: string;
  dataCleared: string;
  version: string;
  offlineNotice: string;
  back: string;
}

export const translations: Record<SupportedLanguage, TranslationDictionary> = {
  en: {
    appName: 'SAKAN',
    arabicName: 'سكن',
    tagline: 'A moment of remembrance. A world of peace.',
    welcomeIntro: 'Welcome to your premium spiritual companion for daily Dhikr and Tasbih.',
    selectLanguage: 'Choose Language',
    selectTheme: 'Choose Theme',
    continue: 'Continue',
    startTasbih: 'Begin Tasbih',
    tapToCount: 'Tap anywhere to count',
    target: 'Target',
    reset: 'Reset',
    resetConfirmTitle: 'Reset Counter?',
    resetConfirmMsg: 'Are you sure you want to reset your current count to zero?',
    cancel: 'Cancel',
    confirm: 'Reset',
    customTarget: 'Custom Target',
    setTarget: 'Set Target',
    completed: 'Completed',
    remaining: 'Remaining',
    sessions: 'Sessions',
    targetReached: 'Target Reached',
    peacefulCelebration: 'May Allah accept your remembrance and grant you serenity.',
    keepGoing: 'Keep Going',
    backToCounter: 'Return to Tasbih',
    mashaAllah: 'Māshā\u2019Allāh (ما شاء الله)',
    morningAdhkar: 'Morning Adhkar',
    eveningAdhkar: 'Evening Adhkar',
    afterPrayer: 'After Prayer',
    beforeSleep: 'Before Sleep',
    uponWaking: 'Upon Waking',
    enteringHome: 'Entering Home',
    leavingHome: 'Leaving Home',
    enteringMosque: 'Entering Mosque',
    leavingMosque: 'Leaving Mosque',
    wudu: 'Wudu (Ablution)',
    foodDrink: 'Food & Drink',
    travel: 'Travel',
    istighfar: 'Istighfar',
    tasbihTahmid: 'Tasbih & Tahmid',
    salawat: 'Salawat on Prophet',
    quranDua: 'Quranic Supplications',
    sunnahDua: 'Sunnah Supplications',
    distressGrief: 'Distress & Grief',
    searchPlaceholder: 'Search Arabic, translation, transliteration...',
    favorites: 'Favorites',
    allDhikr: 'All Adhkar',
    source: 'Source',
    recommendedCount: 'Recommended Count',
    viewDetails: 'View Details',
    dhikrDetails: 'Dhikr Details',
    readDhikr: 'Read & Learn',
    addedToFavorites: 'Added to favorites',
    removedFromFavorites: 'Removed from favorites',
    myJourney: 'My Journey',
    totalDhikr: 'Total Remembrance',
    todayDhikr: 'Today',
    weeklyDhikr: 'This Week',
    monthlyDhikr: 'This Month',
    history: 'Recent Activity',
    noHistoryYet: 'No Dhikr recorded yet. Start counting to build your journey.',
    currentStreak: 'Day Streak',
    streakDays: 'days',
    streakTitle: 'Your Spiritual Habit',
    noStreakYet: 'Start your streak today',
    streakMotivation: 'Consistency is the key to nearness.',
    startMorningRoutine: '▶ Start Morning Routine',
    startEveningRoutine: '▶ Start Evening Routine',
    routineProgress: 'Dhikr',
    routineComplete: 'Routine Complete',
    routineCompleteMsg: 'May Allah accept your morning remembrance.',
    skipDhikr: 'Skip',
    nextDhikr: 'Next',
    dhikrOf: 'of',
    shareCard: 'Share',
    shareDhikr: 'Share this Dhikr',
    keepScreenAwake: 'Keep Screen Awake',
    keepScreenAwakeDesc: 'Screen stays on during Tasbih',
    volumeCountEnabled: 'Volume Button Counting',
    volumeCountDesc: 'Count without looking using volume buttons',
    playAudio: 'Listen Recitation',
    stopAudio: 'Stop Recitation',
    addYourDhikr: 'Add Your Dhikr',
    addYourDhikrDesc: 'Create, save, and count your personal Dhikr & supplications.',
    addNewOne: 'Add New One',
    noPersonalDhikrYet: 'No personal Dhikr yet.',
    createOwnCollection: 'Create your own Dhikr collection.',
    arabicDhikrText: 'Arabic Dhikr Text',
    arabicRequired: 'Please enter the Arabic Dhikr text.',
    somaliTranslation: 'Somali Translation',
    englishTranslation: 'English Translation',
    transliterationLabel: 'Transliteration',
    targetCount: 'Target Count',
    sourceReference: 'Source / Reference',
    createBtn: 'CREATE',
    saveChanges: 'SAVE CHANGES',
    editDhikr: 'Edit Dhikr',
    deleteDhikr: 'Delete',
    deleteConfirmTitle: 'Delete Personal Dhikr?',
    deleteConfirmMsg: 'Are you sure you want to delete this Dhikr? This cannot be undone.',
    optional: 'Optional',
    required: 'Required',
    personalization: 'Personalization',
    settings: 'Settings',
    vibration: 'Haptic Feedback',
    sound: 'Tap Audio Click',
    completionSound: 'Target Completion Sound',
    arabicFontSize: 'Arabic Font Size',
    showTranslation: 'Show Translation',
    showTransliteration: 'Show Transliteration',
    dailyReminder: 'Daily Reminder',
    reminderTime: 'Reminder Time',
    aboutNoor: 'About SAKAN',
    aboutText: 'SAKAN (سكن) is a 100% offline-first digital Dhikr companion designed with beauty, serenity, and authenticity.',
    privacy: 'Privacy & Data Protection',
    clearData: 'Reset All Data',
    clearDataConfirm: 'This will permanently remove all your locally saved Dhikr history and statistics. Proceed?',
    dataCleared: 'All data successfully reset.',
    version: 'Version 1.0.0 (Offline Build)',
    offlineNotice: 'Works 100% Offline \u2022 No Account Required',
    back: 'Back',
  },
  ar: {
    appName: 'سكن',
    arabicName: 'سكن',
    tagline: 'لحظة ذكر.. وسكينة تطمئن بها القلوب.',
    welcomeIntro: 'مرحباً بك في رفيقك الرقمي للأذكار والتسبيح اليومي.',
    selectLanguage: 'اختر اللغة',
    selectTheme: 'اختر المظهر',
    continue: 'متابعة',
    startTasbih: 'ابدأ التسبيح',
    tapToCount: 'المس الشاشة للتسبيح',
    target: 'الهدف',
    reset: 'إعادة ضبط',
    resetConfirmTitle: 'تصفير العداد؟',
    resetConfirmMsg: 'هل أنت متأكد من رغبتك في إعادة ضبط العداد الحالي إلى الصفر؟',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    customTarget: 'هدف مخصص',
    setTarget: 'تحديد الهدف',
    completed: 'مكتمل',
    remaining: 'المتبقي',
    sessions: 'الجلسات',
    targetReached: 'تم إتمام الهدف',
    peacefulCelebration: 'تقبل الله ذكرك وطاعتك وشرح صدرك بنور الإيمان.',
    keepGoing: 'مواصلة الذكر',
    backToCounter: 'العودة للمسبحة',
    mashaAllah: 'ما شاء الله تبارك الله',
    morningAdhkar: 'أذكار الصباح',
    eveningAdhkar: 'أذكار المساء',
    afterPrayer: 'أذكار بعد الصلاة',
    beforeSleep: 'أذكار النوم',
    uponWaking: 'أذكار الاستيقاظ',
    enteringHome: 'أذكار دخول المنزل',
    leavingHome: 'أذكار الخروج من المنزل',
    enteringMosque: 'أذكار دخول المسجد',
    leavingMosque: 'أذكار الخروج من المسجد',
    wudu: 'أذكار الوضوء',
    foodDrink: 'أذكار الطعام والشراب',
    travel: 'أذكار السفر',
    istighfar: 'أذكار الاستغفار',
    tasbihTahmid: 'التسبيح والتحميد والتهليل',
    salawat: 'الصلاة على النبي',
    quranDua: 'أدعية من القرآن الكريم',
    sunnahDua: 'أدعية من السنة المطهرة',
    distressGrief: 'أذكار الكرب والحزن',
    searchPlaceholder: 'ابحث في الأذكار، النص، الترجمة...',
    favorites: 'المفضلة',
    allDhikr: 'كل الأذكار',
    source: 'المصدر',
    recommendedCount: 'العدد المستحب',
    viewDetails: 'عرض التفاصيل',
    dhikrDetails: 'تفاصيل الذكر',
    readDhikr: 'قراءة وتدبر',
    addedToFavorites: 'تمت الإضافة للمفضلة',
    removedFromFavorites: 'تمت الإزالة من المفضلة',
    myJourney: 'مسيرتي',
    totalDhikr: 'إجمالي الأذكار',
    todayDhikr: 'اليوم',
    weeklyDhikr: 'هذا الأسبوع',
    monthlyDhikr: 'هذا الشهر',
    history: 'النشاط الأخير',
    noHistoryYet: 'لم يتم تسجيل أي ذكر بعد. ابدأ بالتسبيح الآن.',
    currentStreak: 'يوم متتالي',
    streakDays: 'أيام',
    streakTitle: 'عادتك الروحية',
    noStreakYet: 'ابدأ سلسلتك اليوم',
    streakMotivation: 'المداومة على الذكر مفتاح القرب من الله.',
    startMorningRoutine: '▶ أذكار الصباح',
    startEveningRoutine: '▶ أذكار المساء',
    routineProgress: 'ذكر',
    routineComplete: 'اكتملت الأذكار',
    routineCompleteMsg: 'تقبل الله منك أذكار الصباح.',
    skipDhikr: 'تخطي',
    nextDhikr: 'التالي',
    dhikrOf: 'من',
    shareCard: 'مشاركة',
    shareDhikr: 'شارك هذا الذكر',
    keepScreenAwake: 'إبقاء الشاشة مضاءة',
    keepScreenAwakeDesc: 'الشاشة لا تُطفأ أثناء التسبيح',
    volumeCountEnabled: 'التسبيح بأزرار الصوت',
    volumeCountDesc: 'التسبيح بأزرار الصوت دون النظر للشاشة',
    playAudio: 'استمع للتلاوة',
    stopAudio: 'إيقاف التلاوة',
    addYourDhikr: 'أضف ذكرك',
    addYourDhikrDesc: 'أنشئ واحفظ وسبّح بأذكارك وأدعيتك الخاصة.',
    addNewOne: 'أضف ذكراً جديداً',
    noPersonalDhikrYet: 'لا توجد أذكار شخصية بعد.',
    createOwnCollection: 'أنشئ مجموعة أذكارك الخاصة.',
    arabicDhikrText: 'نص الذكر بالعربية',
    arabicRequired: 'يرجى إدخال نص الذكر بالعربية.',
    somaliTranslation: 'الترجمة الصومالية',
    englishTranslation: 'الترجمة الإنجليزية',
    transliterationLabel: 'النطق بالحروف اللاتينية',
    targetCount: 'العدد المستهدف',
    sourceReference: 'المصدر / المرجع',
    createBtn: 'إنشاء',
    saveChanges: 'حفظ التعديلات',
    editDhikr: 'تعديل الذكر',
    deleteDhikr: 'حذف',
    deleteConfirmTitle: 'حذف الذكر الشخصي؟',
    deleteConfirmMsg: 'هل أنت متأكد من رغبتك في حذف هذا الذكر؟ لا يمكن التراجع عن هذا الإجراء.',
    optional: 'اختياري',
    required: 'مطلوب',
    personalization: 'التخصيص',
    settings: 'الإعدادات',
    vibration: 'الاهتزاز عند اللمس',
    sound: 'صوت النقر الهادئ',
    completionSound: 'صوت إتمام الهدف',
    arabicFontSize: 'حجم الخط العربي',
    showTranslation: 'إظهار الترجمة',
    showTransliteration: 'إظهار النطق بالحروف اللاتينية',
    dailyReminder: 'تذكير يومي',
    reminderTime: 'وقت التذكير',
    aboutNoor: 'عن تطبيق سكن',
    aboutText: 'تطبيق سكن (SAKAN) مصمم ليعمل بدون إنترنت تماماً ليمنحك تجربة تسبيح هادئة وراقية وذات مصادر صحيحة وموثوقة.',
    privacy: 'الخصوصية وحماية البيانات',
    clearData: 'مسح جميع البيانات',
    clearDataConfirm: 'سيتم مسح جميع الإحصائيات وسجل التسبيح المحفوظ محلياً. هل أنت متأكد؟',
    dataCleared: 'تم مسح البيانات بنجاح.',
    version: 'الإصدار 1.0.0 (بدون إنترنت)',
    offlineNotice: 'يعمل 100% دون اتصال بالإنترنت \u2022 لا يتطلب تسجيل دخول',
    back: 'رجوع',
  },
  so: {
    appName: 'SAKAN',
    arabicName: 'سكن',
    tagline: 'Xilli xusid ah. Caalam nabad iyo xasilooni leh.',
    welcomeIntro: 'Ku soo dhowow wehelkaaga dhijitaalka ah ee Dikriga iyo Tasbiixda maalinlaha ah.',
    selectLanguage: 'Dooro Luuqadda',
    selectTheme: 'Dooro Midabka',
    continue: 'Sii wad',
    startTasbih: 'Bilaaw Tasbiixda',
    tapToCount: 'Taabo shaashadda si aad u tiriso',
    target: 'Hadafka',
    reset: 'Dib u celi',
    resetConfirmTitle: 'Ma tirtirtaa tirada?',
    resetConfirmMsg: 'Ma hubtaa inaad dib u bilaabayso tirada hadda oo aad ka dhigayso eber?',
    cancel: 'Jooji',
    confirm: 'Haa, Dib u celi',
    customTarget: 'Hadaf Gaar ah',
    setTarget: 'Qiyaas Hadafka',
    completed: 'Dhammaystiran',
    remaining: 'Hadhay',
    sessions: 'Fadhiyada',
    targetReached: 'Hadafkii Waad Gaadhay',
    peacefulCelebration: 'Ilaahay ha kaa aqbalo dikriga iyo xusidda, qalbina qaboow ha ku siiyo.',
    keepGoing: 'Sii wad',
    backToCounter: 'Ku noqo Tasbiixda',
    mashaAllah: 'Maasha Allah (\u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647)',
    morningAdhkar: 'Adkaarta Subaxda',
    eveningAdhkar: 'Adkaarta Galabta',
    afterPrayer: 'Adkaarta Salaadda Kadib',
    beforeSleep: 'Adkaarta Hurdada',
    uponWaking: 'Adkaarta Toositaanka',
    enteringHome: 'Gelitaanka Guriga',
    leavingHome: 'Ka Bixitaanka Guriga',
    enteringMosque: 'Gelitaanka Masaajidka',
    leavingMosque: 'Ka Bixitaanka Masaajidka',
    wudu: 'Adkaarta Weysada',
    foodDrink: 'Cuntada & Cabidda',
    travel: 'Adkaarta Safarka',
    istighfar: 'Dambi Dhaaf Dalbasho',
    tasbihTahmid: 'Tasbiix & Mahadnaq',
    salawat: 'Saliga Nabiga (NNKH)',
    quranDua: 'Ducooyinka Qur\u2019aanka',
    sunnahDua: 'Ducooyinka Sunnada',
    distressGrief: 'Murugada & Welwelka',
    searchPlaceholder: 'Raadi carabi, micno, xigasho...',
    favorites: 'Kuwa aad jeceshahay',
    allDhikr: 'Dhammaan Adkaarta',
    source: 'Xigasho',
    recommendedCount: 'Tirada Sunnada ah',
    viewDetails: 'Faahfaahin',
    dhikrDetails: 'Faahfaahinta Dikriga',
    readDhikr: 'Akhriso & Baro',
    addedToFavorites: 'Waa lagu daray kuwa aad jeceshahay',
    removedFromFavorites: 'Waa laga saaray kuwa aad jeceshahay',
    myJourney: 'Safarkayga',
    totalDhikr: 'Wadarta Dikriga',
    todayDhikr: 'Maanta',
    weeklyDhikr: 'Toddobaadkan',
    monthlyDhikr: 'Bishan',
    history: 'Taariikhda Dhawaan',
    noHistoryYet: 'Weli wax dikri ah lama diiwaangelin. Bilaaw tasbiixda si safarkaagu u bilowdo.',
    currentStreak: 'Maalin Joogto ah',
    streakDays: 'maalin',
    streakTitle: 'Caadadaada Ruuxiga ah',
    noStreakYet: 'Maanta bilaaw silsiladaada',
    streakMotivation: 'Joogtayntu waa furaha dhowaaqa Ilaahay.',
    startMorningRoutine: '\u25ba Bilaaw Adkaarta Subaxda',
    startEveningRoutine: '\u25ba Bilaaw Adkaarta Galabta',
    routineProgress: 'Dikri',
    routineComplete: 'Adkaarta Waa Dhammaatay',
    routineCompleteMsg: 'Ilaahay ha kaa aqbalo adkaarta subaxda.',
    skipDhikr: 'Boodi',
    nextDhikr: 'Xiga',
    dhikrOf: 'ka mid ah',
    shareCard: 'La wadaag',
    shareDhikr: 'La wadaag Dikrigaan',
    keepScreenAwake: 'Shaashadda Fur Haysii',
    keepScreenAwakeDesc: 'Shaashaddu wey furnaataa intaad tasbiixda samayso',
    volumeCountEnabled: 'Ku Tiri Badhamada Codka',
    volumeCountDesc: 'Tiri adoon eegin shaashadda adigoo isticmaalaya badhamada codka',
    playAudio: 'Dhageyso Akhriska',
    stopAudio: 'Jooji Dhageysiga',
    addYourDhikr: 'Ku Dar Dikrigaaga',
    addYourDhikrDesc: 'Abuur, kaydi, oo tiri dikrigaaga iyo ducooyinkaaga gaarka ah.',
    addNewOne: 'Ku Dar Mid Cusub',
    noPersonalDhikrYet: 'Weli ma jiro dikri gaar ah.',
    createOwnCollection: 'Abuur ururintaada dikriga gaarka ah.',
    arabicDhikrText: 'Qoraalka Dikriga (Carabi)',
    arabicRequired: 'Fadlan geli qoraalka Carabiga ee dikriga.',
    somaliTranslation: 'Turjumaadda Af-Soomaaliga',
    englishTranslation: 'Turjumaadda Ingiriisiga',
    transliterationLabel: 'Ku Dhawaaqa (Transliteration)',
    targetCount: 'Tirada Hadafka',
    sourceReference: 'Xigasho / Tixraac',
    createBtn: 'ABUUR (CREATE)',
    saveChanges: 'KAYDI ISBEDDELKA',
    editDhikr: 'Wax Ka Beddel',
    deleteDhikr: 'Tirtir',
    deleteConfirmTitle: 'Ma tirtirtaa Dikrigaan?',
    deleteConfirmMsg: 'Ma hubtaa inaad tirtirayso dikrigaan gaarka ah? Dib looma soo celin karo.',
    optional: 'Ikhtiyaari',
    required: 'Waa lagama maarmaan',
    personalization: 'Habaynta Muuqalka',
    settings: 'Hagaajinta (Settings)',
    vibration: 'Gariirka Taabashada (Vibration)',
    sound: 'Codka Gujinta (Sound)',
    completionSound: 'Codka Dhammaystirka Hadafka',
    arabicFontSize: 'Baaxadda Farta Carabiga',
    showTranslation: 'Muuji Turjumaadda',
    showTransliteration: 'Muuji Ku Dhawaaqa',
    dailyReminder: 'Xusuusin Maalinle ah',
    reminderTime: 'Waqtiga Xusuusinta',
    aboutNoor: 'Ku Saabsan SAKAN',
    aboutText: 'SAKAN waa wehel dhijitaal ah oo loogu talagalay Tasbiixda iyo Dikriga oo 100% ka shaqeeya offline bilaa internet ah.',
    privacy: 'Xogta iyo Qaanuunka Khaaska ah',
    clearData: 'Tirtir Dhammaan Xogta',
    clearDataConfirm: 'Tani waxay tirtiri doontaa dhammaan tiradii iyo taariikhdii kuu kaydsanayd. Ma hubtaa?',
    dataCleared: 'Dhammaan xogtii si guul leh ayaa loo tirtiray.',
    version: 'Nooca 1.0.0 (Bilaa Internet)',
    offlineNotice: 'Wuxuu 100% ku shaqeeyaa Bilaa Internet \u2022 Uma baahna Koonto',
    back: 'Dib u noqo',
  },
};
