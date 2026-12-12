export type DhikrCategory =
  | 'morning'
  | 'evening'
  | 'prayer'
  | 'sleep'
  | 'waking'
  | 'home_enter'
  | 'home_leave'
  | 'mosque_enter'
  | 'mosque_leave'
  | 'wudu'
  | 'food'
  | 'travel'
  | 'istighfar'
  | 'tasbih_tahmid'
  | 'salawat'
  | 'quran_dua'
  | 'sunnah_dua'
  | 'distress';

export interface DhikrItem {
  id: string;
  category: DhikrCategory;
  arabic: string;
  transliteration: string;
  translationEn: string;
  translationSo: string;
  defaultTarget: number;
  source: string;
  rewardEn?: string;
  rewardSo?: string;
}

export const DHIKR_CATEGORIES_INFO: Array<{
  id: DhikrCategory;
  nameEn: string;
  nameAr: string;
  nameSo: string;
}> = [
  { id: 'morning', nameEn: 'Morning Adhkar', nameAr: 'أذكار الصباح', nameSo: 'Adkaarta Subaxda' },
  { id: 'evening', nameEn: 'Evening Adhkar', nameAr: 'أذكار المساء', nameSo: 'Adkaarta Galabta' },
  { id: 'prayer', nameEn: 'After Prayer', nameAr: 'أذكار بعد الصلاة', nameSo: 'Adkaarta Salaadda Kadib' },
  { id: 'sleep', nameEn: 'Before Sleep', nameAr: 'أذكار النوم', nameSo: 'Adkaarta Hurdada' },
  { id: 'waking', nameEn: 'Upon Waking', nameAr: 'أذكار الاستيقاظ', nameSo: 'Adkaarta Toositaanka' },
  { id: 'home_enter', nameEn: 'Entering Home', nameAr: 'دخول المنزل', nameSo: 'Gelitaanka Guriga' },
  { id: 'home_leave', nameEn: 'Leaving Home', nameAr: 'الخروج من المنزل', nameSo: 'Ka Bixitaanka Guriga' },
  { id: 'mosque_enter', nameEn: 'Entering Mosque', nameAr: 'دخول المسجد', nameSo: 'Gelitaanka Masaajidka' },
  { id: 'mosque_leave', nameEn: 'Leaving Mosque', nameAr: 'الخروج من المسجد', nameSo: 'Ka Bixitaanka Masaajidka' },
  { id: 'wudu', nameEn: 'Wudu (Ablution)', nameAr: 'أذكار الوضوء', nameSo: 'Adkaarta Weysada' },
  { id: 'food', nameEn: 'Food & Drink', nameAr: 'أذكار الطعام', nameSo: 'Adkaarta Cuntada' },
  { id: 'travel', nameEn: 'Travel & Journey', nameAr: 'أذكار السفر', nameSo: 'Adkaarta Safarka' },
  { id: 'istighfar', nameEn: 'Istighfar (Forgiveness)', nameAr: 'أذكار الاستغفار', nameSo: 'Dambi Dhaaf Dalbasho' },
  { id: 'tasbih_tahmid', nameEn: 'Tasbih & Tahmid', nameAr: 'التسبيح والتحميد والتهليل', nameSo: 'Tasbiix iyo Mahadnaq' },
  { id: 'salawat', nameEn: 'Blessings on the Prophet', nameAr: 'الصلاة على النبي', nameSo: 'Saliga Nabiga (NNKH)' },
  { id: 'quran_dua', nameEn: 'Quranic Supplications', nameAr: 'أدعية من القرآن', nameSo: 'Ducooyinka Qur’aanka' },
  { id: 'sunnah_dua', nameEn: 'Sunnah Supplications', nameAr: 'أدعية من السنة', nameSo: 'Ducooyinka Sunnada' },
  { id: 'distress', nameEn: 'During Distress & Grief', nameAr: 'أذكار الكرب والحزن', nameSo: 'Adkaarta Murugada & Welwelka' },
];

export const DHIKR_DATA: DhikrItem[] = [
  // ================= A. MORNING ADHKAR (أذكار الصباح) =================
  {
    id: 'morning_ayatul_kursi',
    category: 'morning',
    arabic:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum...",
    translationEn: 'Allah! There is no deity except Him, the Ever-Living, the Sustainer of all existence...',
    translationSo: 'Ilaahay, ma jiro Ilaah kale oo xaq lagu caabudo Isaga mooyee, Waa Noolaha Taagan...',
    defaultTarget: 1,
    source: 'Surah Al-Baqarah 2:255; Al-Hakim (Authentic by Al-Albani)',
    rewardEn: 'Whoever recites this when he wakes will be protected from jinn until the evening.',
    rewardSo: 'Qofkii akhriya markuu waabariisto wuxuu ka nabadgalayaa jinka ilaa galabta.',
  },
  {
    id: 'morning_muawwidhat',
    category: 'morning',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    transliteration: 'Al-Ikhlas, Al-Falaq, An-Nas (Recited 3 times)',
    translationEn: 'Say: He is Allah, the One... Say: I seek refuge in the Lord of daybreak... Say: I seek refuge in the Lord of mankind...',
    translationSo: 'Qul Huwallahu Ahad, Qul A’oodhu bi Rabbil Falaq, Qul A’oodhu bi Rabbin Naas (3 jeer)',
    defaultTarget: 3,
    source: 'Sunan Abu Dawud 5082, At-Tirmidhi 3575',
    rewardEn: 'Reciting them three times in morning and evening suffices against everything.',
    rewardSo: 'In la akhriyo 3 jeer subaxdii iyo galabtiiba waxay kaaga filan tahay dhibaato kasta.',
  },
  {
    id: 'morning_sayyid_al_istighfar',
    category: 'morning',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration: 'Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana ‘abduka...',
    translationEn: 'O Allah! You are my Lord; there is no true god except You. You created me and I am Your servant...',
    translationSo: 'Allow waxaad tahay Rabbigay, ma jiro Ilaah xaq ah adiga mooyee, adaa i abuuray aniguna waxaan ahay addoonkaaga...',
    defaultTarget: 1,
    source: 'Sahih al-Bukhari 6306',
    rewardEn: 'Chief prayer of repentance. Whoever recites it during the day with conviction and dies before evening is of Paradise.',
    rewardSo: 'Sayidka dambi-dhaaf dalbashada. Qofkii yiraahda isagoo yaqiinsan oo dhinta maalintaas Jannada ayuu galayaa.',
  },
  {
    id: 'morning_asbahna_wa_asbahal_mulk',
    category: 'morning',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'Asbahna wa asbahal-mulku lillah, wal-hamdulillahi...',
    translationEn: 'We have entered upon the morning and the kingdom belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner...',
    translationSo: 'Waxaan waabariisannay iyadoo boqortooyada oo dhami Eebbe leeyahay, mahadna Eebbe leeyahay...',
    defaultTarget: 1,
    source: 'Sahih Muslim 2723',
  },
  {
    id: 'morning_allahumma_bika_asbahna',
    category: 'morning',
    arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
    transliteration: 'Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu, wa ilaykan-nushur',
    translationEn: 'O Allah, by Your leave we have reached the morning and by Your leave we reach the evening, by You we live and by You we die, and unto You is our resurrection.',
    translationSo: 'Allow adiga dartiid ayaan ku waabariisannay, dartiidna ku galbaysannay, adigaana nagu nooleeya naguna dila, xaggaagana waa soo noqoshada.',
    defaultTarget: 1,
    source: 'Sunan at-Tirmidhi 3391 (Sahih)',
  },
  {
    id: 'morning_bismillahilladhi',
    category: 'morning',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillahilladhi la yadurru ma‘asmihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami‘ul-‘Alim',
    translationEn: 'In the Name of Allah with Whose Name nothing can cause harm in the earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    translationSo: 'Magaca Eebbe ee aan magaciisa waxba ku waxyeelloobayn arlada iyo cirka toona, waana Maqlaha Wax kasta Og.',
    defaultTarget: 3,
    source: 'Sunan Abi Dawud 5088, Jami` at-Tirmidhi 3388',
    rewardEn: 'Whoever says it three times in morning will not be afflicted by any calamity until evening.',
    rewardSo: 'Qofkii 3 jeer subaxdii yiraahda wax musiibo ah ma helaan ilaa galabta.',
  },
  {
    id: 'morning_raditu_billahi',
    category: 'morning',
    arabic: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    transliteration: 'Raditu billahi Rabban, wa bil-Islami dinan, wa bi-Muhammadin sallallahu ‘alayhi wa sallama Nabiyya',
    translationEn: 'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace and blessings be upon him) as my Prophet.',
    translationSo: 'Waxaan raalli kaga noqday Eebbe inuu Rabbigay yahay, Islaamka diin ahaan, Nabi Muxammadna (NNKH) nabi ahaan.',
    defaultTarget: 3,
    source: 'Musnad Ahmad 18967, Abu Dawud 5072 (Sahih)',
    rewardEn: 'Allah promises to please whoever says this three times in the morning and evening.',
    rewardSo: 'Eebbe wuxuu ballanqaaday inuu raalligaliyo qofkii 3 jeer subax iyo galabba yiraahda.',
  },
  {
    id: 'morning_subhanallah_wa_bihamdihi_100',
    category: 'morning',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'Subhanallahi wa bihamdihi',
    translationEn: 'Glory be to Allah and His is all the praise.',
    translationSo: 'Eebbe ayaa hufan oo nasahan isagaana mahad oo dhan leh.',
    defaultTarget: 100,
    source: 'Sahih Muslim 2692',
    rewardEn: 'No one will bring anything better on the Day of Judgment except one who said the same or more.',
    rewardSo: 'Ma jiro qof la imanaya Maalinta Qiyaame wax ka fadli badan qof yiri sidan oo kale ama ka badan.',
  },
  {
    id: 'morning_ya_hayyu_ya_qayyum',
    category: 'morning',
    arabic: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
    transliteration: 'Ya Hayyu Ya Qayyumu birahmatika astaghith, aslih li sha’ni kullahu, wa la takilni ila nafsi tarfata ‘ayn',
    translationEn: 'O Ever-Living, O Sustainer, by Your mercy I seek assistance. Rectify for me all of my affairs and do not leave me to myself even for the blink of an eye.',
    translationSo: 'Yaa Xayyu yaa Qayyuwm, naxariistaada ayaan ku kaalmo dalbanayaa, noolaynta iyo habaynta arrimahayga oo dhan ii hagaaji...',
    defaultTarget: 1,
    source: 'Al-Hakim 1/545, An-Nasa’i (Hasan by Al-Albani)',
  },

  // ================= B. EVENING ADHKAR (أذكار المساء) =================
  {
    id: 'evening_ayatul_kursi',
    category: 'evening',
    arabic:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum...",
    translationEn: 'Allah! There is no deity except Him, the Ever-Living, the Sustainer of all existence...',
    translationSo: 'Ilaahay, ma jiro Ilaah kale oo xaq lagu caabudo Isaga mooyee, Waa Noolaha Taagan...',
    defaultTarget: 1,
    source: 'Al-Hakim 1/562 (Sahih by Al-Albani)',
    rewardEn: 'Whoever says it when reaching the evening will be protected from jinn until morning.',
    rewardSo: 'Qofkii akhriya galabtiiba wuxuu ka nabadgalayaa jinka ilaa subaxda.',
  },
  {
    id: 'evening_muawwidhat',
    category: 'evening',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    transliteration: 'Al-Ikhlas, Al-Falaq, An-Nas (Recited 3 times)',
    translationEn: 'Say: He is Allah, the One... Say: I seek refuge in the Lord of daybreak... Say: I seek refuge in the Lord of mankind...',
    translationSo: 'Qul Huwallahu Ahad, Qul A’oodhu bi Rabbil Falaq, Qul A’oodhu bi Rabbin Naas (3 jeer)',
    defaultTarget: 3,
    source: 'Sunan Abu Dawud 5082, At-Tirmidhi 3575',
  },
  {
    id: 'evening_sayyid_al_istighfar',
    category: 'evening',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration: 'Allahumma Anta Rabbi la ilaha illa Anta...',
    translationEn: 'O Allah! You are my Lord; there is no true god except You...',
    translationSo: 'Allow waxaad tahay Rabbigay, ma jiro Ilaah xaq ah adiga mooyee...',
    defaultTarget: 1,
    source: 'Sahih al-Bukhari 6306',
    rewardEn: 'Whoever recites it in the evening with conviction and dies that night enters Paradise.',
    rewardSo: 'Qofkii yiraahda galabtiiba isagoo rumeysan oo habeenkaas dhinta Jannada ayuu galayaa.',
  },
  {
    id: 'evening_amsayna_wa_amsal_mulk',
    category: 'evening',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'Amsayna wa amsal-mulku lillah, wal-hamdulillahi...',
    translationEn: 'We have reached the evening and the kingdom belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone...',
    translationSo: 'Waxaan galbaysannay iyadoo boqortooyada oo dhan Eebbe leeyahay, mahadna Eebbe leeyahay...',
    defaultTarget: 1,
    source: 'Sahih Muslim 2723',
  },
  {
    id: 'evening_audhu_bikalimatillah',
    category: 'evening',
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: 'A‘udhu bi kalimatil-lahit-tammati min sharri ma khalaq',
    translationEn: 'I seek refuge in the Perfect Words of Allah from the evil of what He has created.',
    translationSo: 'Waxaan ku magangalayaa erayada Eebbe ee kaamilka ah sharka waxa uu abuuray.',
    defaultTarget: 3,
    source: 'Sahih Muslim 2709',
    rewardEn: 'Whoever says it three times in the evening will not be harmed by any poison or sting that night.',
    rewardSo: 'Qofkii 3 jeer galabtii akhriya wax qaniinyo sun leh habeenkaas ma dhibaateeyaan.',
  },
  {
    id: 'evening_bismillahilladhi',
    category: 'evening',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillahilladhi la yadurru ma‘asmihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami‘ul-‘Alim',
    translationEn: 'In the Name of Allah with Whose Name nothing can cause harm in the earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    translationSo: 'Magaca Eebbe ee aan magaciisa waxba ku waxyeelloobayn arlada iyo cirka toona...',
    defaultTarget: 3,
    source: 'Sunan Abi Dawud 5088',
  },

  // ================= 1. AFTER PRAYER (أذكار بعد الصلاة) =================
  {
    id: 'prayer_istighfar_3',
    category: 'prayer',
    arabic: 'أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration: 'Astaghfirullah (3x), Allahumma Antas-Salam wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram',
    translationEn: 'I seek the forgiveness of Allah (three times). O Allah, You are Peace and from You comes peace. Blessed are You, O Owner of majesty and honor.',
    translationSo: 'Waxaan Eebbe waydiisanayaa dambi-dhaaf (3 jeer). Allow waxaad tahay Nabadgalyo nabadgalyaduna xaggaaga ayay ka timaaddaa...',
    defaultTarget: 1,
    source: 'Sahih Muslim 591',
  },
  {
    id: 'prayer_tasbih_33',
    category: 'prayer',
    arabic: 'سُبْحَانَ اللَّهِ (٣٣) ، الْحَمْدُ لِلَّهِ (٣٣) ، اللَّهُ أَكْبَرُ (٣٣)',
    transliteration: 'Subhanallah (33x), Alhamdulillah (33x), Allahu Akbar (33x)',
    translationEn: 'Glory be to Allah (33), Praise be to Allah (33), Allah is the Greatest (33).',
    translationSo: 'Subxaanallaah (33), Alxamdulillaah (33), Allaahu Akbar (33).',
    defaultTarget: 33,
    source: 'Sahih Muslim 597',
    rewardEn: 'Followed by sealing the hundred with: La ilaha illallah wahdahu la sharika lah... all sins forgiven even if like the foam of the sea.',
    rewardSo: 'Haddii lagu xiro Laa ilaaha illallaah wahdahu laa shariika lah... dunuubta oo dhan waa la dhaafaa.',
  },
  {
    id: 'prayer_tahlil_seal',
    category: 'prayer',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu, wa Huwa ‘ala kulli shay’in Qadir',
    translationEn: 'None has the right to be worshipped except Allah alone, without partner. To Him belongs all sovereignty and praise, and He is over all things capable.',
    translationSo: 'Ma jiro Ilaah xaq lagu caabudo Eebbe kaliya mooyee, wax shariik ah ma laha, boqortooyada iyo mahadna isagaa leh...',
    defaultTarget: 1,
    source: 'Sahih Muslim 597',
  },

  // ================= 2. BEFORE SLEEP (أذكار النوم) =================
  {
    id: 'sleep_bismika_rabbi',
    category: 'sleep',
    arabic: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
    transliteration: 'Bismika Rabbi wada‘tu janbi wa bika arfa‘uh, in amsakta nafsi farhamha, wa in arsaltaha fahfazha...',
    translationEn: 'In Your Name my Lord, I put down my side and by You I raise it up. If You take my soul, have mercy upon it...',
    translationSo: 'Magacaaga Rabbigay ayaan dhinacayga ku dhigay, magacaagana ku qaadayaa...',
    defaultTarget: 1,
    source: 'Sahih al-Bukhari 6320, Sahih Muslim 2714',
  },
  {
    id: 'sleep_tasbih_fatima',
    category: 'sleep',
    arabic: 'سُبْحَانَ اللَّهِ (٣٣)، وَالْحَمْدُ لِلَّهِ (٣٣)، وَاللَّهُ أَكْبَرُ (٣٤)',
    transliteration: 'Subhanallah (33), Alhamdulillah (33), Allahu Akbar (34)',
    translationEn: 'Tasbih of Fatima: Subhanallah (33), Alhamdulillah (33), Allahu Akbar (34) before sleeping.',
    translationSo: 'Tasbiixda Faadumo: Subxaanallaah (33), Alxamdulillaah (33), Allaahu Akbar (34) hurdada ka hor.',
    defaultTarget: 34,
    source: 'Sahih al-Bukhari 3705, Sahih Muslim 2727',
    rewardEn: 'Better for you than a servant in strength and ease.',
    rewardSo: 'Waxay idiin roontahay adeege aad heshaan xoog iyo fudayd ahaanba.',
  },

  // ================= 3. UPON WAKING UP (أذكار الاستيقاظ) =================
  {
    id: 'waking_alhamdulillah',
    category: 'waking',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: 'Alhamdulillahil-ladhi ahyana ba‘da ma amatana wa ilayhin-nushur',
    translationEn: 'All praise is for Allah Who gave us life after having caused us to die, and unto Him is the resurrection.',
    translationSo: 'Mahad idilkeed waxaa leh Eebbihii na nooleeyay kadib markuu na dilay, xaggiisana waa soo noqoshada.',
    defaultTarget: 1,
    source: 'Sahih al-Bukhari 6312, Sahih Muslim 2711',
  },

  // ================= 4. ENTERING HOME (أذكار دخول المنزل) =================
  {
    id: 'home_enter_dhikr',
    category: 'home_enter',
    arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا',
    transliteration: 'Bismillahi walajna, wa bismillahi kharajna, wa ‘ala Rabbina tawakkalna',
    translationEn: 'In the name of Allah we enter, and in the name of Allah we leave, and upon our Lord we place our trust.',
    translationSo: 'Magaca Eebbe ayaan ku galnay, magaca Eebbena ku baxnay, Rabbigeenna ayaana talo saaranay.',
    defaultTarget: 1,
    source: 'Sunan Abu Dawud 5096 (Abu Malik al-Ash’ari)',
  },

  // ================= 5. LEAVING HOME (أذكار الخروج من المنزل) =================
  {
    id: 'home_leave_dhikr',
    category: 'home_leave',
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'Bismillahi tawakkaltu ‘alallahi, wa la hawla wa la quwwata illa billah',
    translationEn: 'In the name of Allah, I place my trust in Allah, and there is no power and no might except with Allah.',
    translationSo: 'Magaca Eebbe ayaan ku baxayaa, Eebbe ayaan talo saartay, mana jirto xeelad iyo awood midna Eebbe la’aantii.',
    defaultTarget: 1,
    source: 'Sunan Abu Dawud 5095, At-Tirmidhi 3426 (Sahih)',
    rewardEn: 'It is said to him: You are guided, defended and protected, and the devils turn away from him.',
    rewardSo: 'Waxaa la yiraahdaa: Waa lagu hanuuniyay, waa lagu kaafiyay, waana lagu ilaaliyay, shaydaankuna wuu ka fogaadaa.',
  },

  // ================= 6. ENTERING MOSQUE (أذكار دخول المسجد) =================
  {
    id: 'mosque_enter_dhikr',
    category: 'mosque_enter',
    arabic: 'بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration: 'Bismillahi was-salatu was-salamu ‘ala Rasulillah, Allahummaftah li abwaba rahmatik',
    translationEn: 'In the name of Allah, and peace and blessings upon the Messenger of Allah. O Allah, open for me the gates of Your mercy.',
    translationSo: 'Magaca Eebbe, naxariis iyo nabadgalyo dushiisa ha ahaato Rasuulka Eebbe. Allow ii fur albaabbada naxariistaada.',
    defaultTarget: 1,
    source: 'Sahih Muslim 713',
  },

  // ================= 7. LEAVING MOSQUE (أذكار الخروج من المسجد) =================
  {
    id: 'mosque_leave_dhikr',
    category: 'mosque_leave',
    arabic: 'بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    transliteration: 'Bismillahi was-salatu was-salamu ‘ala Rasulillah, Allahumma inni as’aluka min fadlik',
    translationEn: 'In the name of Allah, and peace and blessings upon the Messenger of Allah. O Allah, I ask You from Your bounty.',
    translationSo: 'Magaca Eebbe, naxariis iyo nabadgalyo dushiisa ha ahaato Rasuulka Eebbe. Allow waxaan ku weydiisanayaa fadligaaga.',
    defaultTarget: 1,
    source: 'Sahih Muslim 713',
  },

  // ================= 8. WUDU (أذكار الوضوء) =================
  {
    id: 'wudu_ashhadu',
    category: 'wudu',
    arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
    transliteration: 'Ashhadu an la ilaha illallahu wahdahu la sharika lah, wa ashhadu anna Muhammadan ‘abduhu wa rasuluh...',
    translationEn: 'I testify that none has the right to be worshipped except Allah alone without partner, and Muhammad is His slave and Messenger. O Allah, make me of the repentant and make me of the purified.',
    translationSo: 'Waxaan qirayaa inaan Ilaah xaq lagu caabudo jirin Eebbe kaliya mooyee, Nabi Muxammadna yahay addoonkiisii iyo Rasuulkiisii...',
    defaultTarget: 1,
    source: 'Sahih Muslim 234, Jami` at-Tirmidhi 55',
    rewardEn: 'All eight gates of Paradise are opened for him to enter whichever he wills.',
    rewardSo: 'Siddeeda albaab ee Jannada ayaa loo furaa si uu kii doono uga galo.',
  },

  // ================= 9. FOOD & DRINK (أذكار الطعام) =================
  {
    id: 'food_bismillah',
    category: 'food',
    arabic: 'بِسْمِ اللَّهِ (فَإِنْ نَسِيَ: بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ)',
    transliteration: 'Bismillah (If forgotten: Bismillahi awwalahu wa akhirahu)',
    translationEn: 'In the name of Allah (If forgotten at start: In the name of Allah at its beginning and end).',
    translationSo: 'Magaca Eebbe (Haddii la iloobana: Bismillaahi awwalahu wa aakhirahu).',
    defaultTarget: 1,
    source: 'Sunan Abi Dawud 3767, Jami` at-Tirmidhi 1858',
  },
  {
    id: 'food_after',
    category: 'food',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration: 'Alhamdulillahil-ladhi at‘amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah',
    translationEn: 'All praise is for Allah Who fed me this and provided it for me without any power or strength from myself.',
    translationSo: 'Mahad idilkeed waxaa leh Eebbihii i quudiyay kan oo igu arzaaqay anigoon tabar iyo awood midna lahayn.',
    defaultTarget: 1,
    source: 'Jami` at-Tirmidhi 3458 (Hasan/Sahih)',
    rewardEn: 'All of his previous sins are forgiven.',
    rewardSo: 'Dunuubtiisii hore oo dhan waa loo dhaafaa.',
  },

  // ================= 10. TRAVEL (أذكار السفر) =================
  {
    id: 'travel_supplication',
    category: 'travel',
    arabic: 'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    transliteration: 'Allahu Akbar (3x), Subhanalladhi sakh-khara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun',
    translationEn: 'Allah is the Greatest (3x). Glory to Him Who has subjected this to us, and we could never have achieved it by ourselves, and indeed to our Lord we shall return.',
    translationSo: 'Allaahu Akbar (3 jeer). Waxaa hufan oo nasahan Eebbihii noo sakhiray kan innagoon awood u lahayn, xagga Rabbigeennana waan u noqonaynaa.',
    defaultTarget: 1,
    source: 'Surah Az-Zukhruf 43:13-14; Sahih Muslim 1342',
  },

  // ================= 11. ISTIGHFAR (أذكار الاستغفار) =================
  {
    id: 'istighfar_astaghfirullah_100',
    category: 'istighfar',
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullah wa atubu ilayh',
    translationEn: 'I seek Allah’s forgiveness and repent unto Him.',
    translationSo: 'Waxaan Eebbe waydiisanayaa dambi-dhaaf, xaggiisana waan u toobad keenayaa.',
    defaultTarget: 100,
    source: 'Sahih al-Bukhari 6307, Sahih Muslim 2702',
    rewardEn: 'The Prophet (ﷺ) said: By Allah, I seek Allah’s forgiveness and turn to Him more than 70 times a day.',
    rewardSo: 'Nabigu (NNKH) wuxuu dambi dhaaf dalban jiray maalinkii in ka badan 70 jeer.',
  },

  // ================= 12. TASBIH, TAHMID & TAHLIL (التسبيح والتحميد والتهليل) =================
  {
    id: 'tasbih_four_phrases',
    category: 'tasbih_tahmid',
    arabic: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ',
    transliteration: 'Subhanallah, wal-hamdulillah, wa la ilaha illallah, wallahu Akbar',
    translationEn: 'Glory be to Allah, all praise is due to Allah, there is no true god except Allah, and Allah is the Greatest.',
    translationSo: 'Hufnaan waxaa leh Eebbe, mahadna Eebbe ayaa leh, ma jiro Ilaah xaq lagu caabudo Eebbe mooyee, Eebbana waa weyn yahay.',
    defaultTarget: 100,
    source: 'Sahih Muslim 2137',
    rewardEn: 'The most beloved words to Allah are four: Subhanallah, Alhamdulillah, La ilaha illallah, Allahu Akbar.',
    rewardSo: 'Hadallada ugu jecel Eebbe agtiisa waa afar: Subxaanallaah, Alxamdulillaah, Laa ilaaha illallaah, Allaahu Akbar.',
  },
  {
    id: 'tasbih_subhanallahil_azeem',
    category: 'tasbih_tahmid',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    transliteration: 'Subhanallahi wa bihamdihi, Subhanallahil-‘Azeem',
    translationEn: 'Glory be to Allah and His is the praise; Glory be to Allah the Supreme.',
    translationSo: 'Eebbe ayaa nasahan isagaana mahad leh; Eebbe ayaa weyn oo nasahan.',
    defaultTarget: 100,
    source: 'Sahih al-Bukhari 6405, Sahih Muslim 2694',
    rewardEn: 'Two phrases light on the tongue, heavy on the scale, beloved to the Most Merciful.',
    rewardSo: 'Laba eray oo carabka ku fudud, miisaankana ku culus, Allaha Raxmaankana jecel yahay.',
  },
  {
    id: 'tasbih_la_hawla',
    category: 'tasbih_tahmid',
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'La hawla wa la quwwata illa billah',
    translationEn: 'There is no might and no power except with Allah.',
    translationSo: 'Itaal iyo awood midna ma jiro Eebbe la’aantii.',
    defaultTarget: 100,
    source: 'Sahih al-Bukhari 4205, Sahih Muslim 2704',
    rewardEn: 'One of the treasures of Paradise.',
    rewardSo: 'Waa mid ka mid ah khasnadaha Jannada.',
  },

  // ================= 13. SALAWAT (الصلاة على النبي) =================
  {
    id: 'salawat_nabawi',
    category: 'salawat',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad, kama sallayta ‘ala Ibrahim wa ‘ala ali Ibrahim...',
    translationEn: 'O Allah, send blessings upon Muhammad and upon the family of Muhammad, as You sent blessings upon Ibrahim and upon the family of Ibrahim, indeed You are Praiseworthy, Glorious...',
    translationSo: 'Allow ku sali Nabi Muxammad iyo ehelkiisa sidii aad ugu saliday Nabi Ibraahiim iyo ehelkiisii...',
    defaultTarget: 10,
    source: 'Sahih al-Bukhari 3370, Sahih Muslim 405',
    rewardEn: 'Whoever sends blessings upon me once, Allah sends blessings upon him ten times.',
    rewardSo: 'Qofkii hal mar igu saliya, Eebbe toban jeer ayuu ku saliyaa.',
  },
  {
    id: 'salawat_short',
    category: 'salawat',
    arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
    transliteration: 'Allahumma salli wa sallim ‘ala Nabiyyina Muhammad',
    translationEn: 'O Allah, send peace and blessings upon our Prophet Muhammad.',
    translationSo: 'Allow naxariis iyo nabadgalyo dushooda yeel Nabiigeenna Muxammad.',
    defaultTarget: 100,
    source: 'At-Tabarani (Hasan narration)',
    rewardEn: 'Whoever says it 10 times in morning and evening will obtain my intercession on the Day of Judgment.',
    rewardSo: 'Qofkii 10 jeer subaxdii iyo 10 jeer galabtiiba yiraahda wuxuu heli doonaa shafeecadayda Maalinta Qiyaame.',
  },

  // ================= 14. QURANIC SUPPLICATIONS (أدعية من القرآن) =================
  {
    id: 'quran_rabbana_atina',
    category: 'quran_dua',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar',
    translationEn: 'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.',
    translationSo: 'Rabbiyow na sii adduunyada wanaag, aakhirana wanaag, nagana badbaadi cadaabka naarta.',
    defaultTarget: 33,
    source: 'Surah Al-Baqarah 2:201; Sahih al-Bukhari 6389',
    rewardEn: 'The most frequent supplication of the Prophet (peace and blessings be upon him).',
    rewardSo: 'Ducada ugu badan ee Nabigu (NNKH) uu ku ducaysan jiray.',
  },
  {
    id: 'quran_rabbi_ishrah_li',
    category: 'quran_dua',
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',
    transliteration: 'Rabbishrah li sadri, wa yassir li amri, wahlul ‘uqdatan min lisani, yafqahu qawli',
    translationEn: 'My Lord, expand for me my chest, and ease for me my task, and untie the knot from my tongue that they may understand my speech.',
    translationSo: 'Rabbigayow ii waasici laabtayda, ii fududee amarkayga, fur fur furaha carrabkayga si ay hadalkayga u fahmaan.',
    defaultTarget: 3,
    source: 'Surah Ta-Ha 20:25-28',
  },

  // ================= 15. SUNNAH SUPPLICATIONS (أدعية من السنة) =================
  {
    id: 'sunnah_allahumma_inni_as_aluka_huda',
    category: 'sunnah_dua',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',
    transliteration: 'Allahumma inni as’alukal-huda wat-tuqa wal-‘afafa wal-ghina',
    translationEn: 'O Allah, I ask You for guidance, piety, chastity, and self-sufficiency.',
    translationSo: 'Allow waxaan ku weydiisanayaa hanuun, dhowrsanaan, dhawrsoonaan iyo hodannimo.',
    defaultTarget: 3,
    source: 'Sahih Muslim 2721',
  },
  {
    id: 'sunnah_ya_muqallib_al_qulub',
    category: 'sunnah_dua',
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    transliteration: 'Ya Muqallibal-qulub thabbit qalbi ‘ala dinik',
    translationEn: 'O Turner of the hearts, make my heart firm upon Your religion.',
    translationSo: 'Ilaaha quluubta gaddiyaay, ku sug qalbigayga diintaada.',
    defaultTarget: 7,
    source: 'Jami` at-Tirmidhi 2140 (Sahih)',
  },

  // ================= 16. DISTRESS & GRIEF (أذكار الكرب والحزن) =================
  {
    id: 'distress_dhun_nun',
    category: 'distress',
    arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: 'La ilaha illa Anta subhanaka inni kuntu minaz-zalimin',
    translationEn: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    translationSo: 'Ma jiro Ilaah xaq lagu caabudo adiga mooyee, hufnaan baa kuu sugnaatay, aniguna waxaan ka mid ahaa kuwa dulmiga geystay.',
    defaultTarget: 33,
    source: 'Surah Al-Anbiya 21:87; Jami` at-Tirmidhi 3505',
    rewardEn: 'No Muslim suppliant ever calls upon Allah with this in distress without being answered.',
    rewardSo: 'Qofkii Muslim ah ee dhibaataysan oo ku baryootama ducadan Eebbe wuu ka ajiibaa.',
  },
  {
    id: 'distress_hasbunallah',
    category: 'distress',
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    transliteration: 'Hasbunallahu wa ni‘mal-Wakil',
    translationEn: 'Allah is sufficient for us, and He is the best Disposer of affairs.',
    translationSo: 'Eebbe ayaa nagu filan, isagaana ugu fiican wakiil la talo saarto.',
    defaultTarget: 100,
    source: 'Surah Ali ‘Imran 3:173; Sahih al-Bukhari 4563',
  },
  {
    id: 'distress_karb_dua',
    category: 'distress',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ',
    transliteration: 'La ilaha illallahul-‘Azimul-Halim, la ilaha illallahu Rabbul-‘Arshil-‘Azim, la ilaha illallahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-‘Arshil-Karim',
    translationEn: 'There is no god except Allah, the Magnificent, the Forbearing. There is no god except Allah, Lord of the Magnificent Throne...',
    translationSo: 'Ma jiro Ilaah xaq ah Eebbe weyn ee dulqaadka badan mooyee, ma jiro Ilaah xaq ah Eebbe Carshiga weyn leh mooyee...',
    defaultTarget: 3,
    source: 'Sahih al-Bukhari 6346, Sahih Muslim 2730',
  },
];
