export type DucoyinCategoryId =
  | 'general'
  | 'morning'
  | 'evening'
  | 'sleep'
  | 'waking'
  | 'distress'
  | 'istighfar'
  | 'rizq'
  | 'afiyah'
  | 'parents'
  | 'travel'
  | 'protection'
  | 'salah'
  | 'quran';

export const DUCOYIN_CATEGORIES: Array<{
  id: DucoyinCategoryId;
  nameSo: string;
  nameAr: string;
}> = [
  { id: 'general', nameSo: 'Ducooyinka guud', nameAr: 'الأدعية العامة' },
  { id: 'morning', nameSo: 'Ducooyinka subaxda', nameAr: 'أدعية الصباح' },
  { id: 'evening', nameSo: 'Ducooyinka fiidkii', nameAr: 'أدعية المساء' },
  { id: 'sleep', nameSo: 'Ducooyinka hurdada', nameAr: 'أدعية النوم' },
  { id: 'waking', nameSo: 'Ducooyinka hurdada laga kaco', nameAr: 'أدعية الاستيقاظ' },
  { id: 'distress', nameSo: 'Walwalka iyo murugada', nameAr: 'أدعية الهم والحزن' },
  { id: 'istighfar', nameSo: 'Ducooyinka cafiska', nameAr: 'أدعية الاستغفار' },
  { id: 'rizq', nameSo: 'Ducooyinka rizqiga', nameAr: 'أدعية الرزق' },
  { id: 'afiyah', nameSo: 'Ducooyinka caafimaadka', nameAr: 'أدعية العافية' },
  { id: 'parents', nameSo: 'Ducooyinka waalidka', nameAr: 'أدعية الوالدين' },
  { id: 'travel', nameSo: 'Ducooyinka safarka', nameAr: 'أدعية السفر' },
  { id: 'protection', nameSo: 'Ducooyinka ilaalinta', nameAr: 'أدعية الحفظ' },
  { id: 'salah', nameSo: 'Ducooyinka salaadda', nameAr: 'أدعية الصلاة' },
  { id: 'quran', nameSo: "Ducooyinka Qur'aanka", nameAr: 'الأدعية القرآنية' },
];

export interface DuaItem {
  id: string;
  categories: DucoyinCategoryId[];
  arabic: string;
  somaliTranslation: string;
  repetition: number | null;
  source: string;
  verificationStatus: 'verified' | 'needs_review';
  audioUrl: string | null;
}

export const DUCOYIN_DATA: DuaItem[] = [
  {
    id: 'dua_rabbana_atina',
    categories: ['general', 'quran'],
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    somaliTranslation:
      'Rabbiyow, adduunka wanaag nagu sii, aakhiradana wanaag nagu sii, cadaabka naartana naga ilaali.',
    repetition: null,
    source: 'Al-Baqarah 2:201; Sahih al-Bukhari 6389',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_parents_quran',
    categories: ['parents', 'quran'],
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    somaliTranslation:
      'Rabbiyow, u naxariiso labadayda waalid sidii ay ii soo koriyeen anigoo yar.',
    repetition: null,
    source: 'Al-Isra 17:24',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_parents_ibrahim',
    categories: ['parents', 'quran', 'istighfar'],
    arabic: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    somaliTranslation:
      'Rabbiyow, ii dambi dhaaf aniga, labadayda waalid, iyo mu’miniinta maalinta xisaabtu istaagto.',
    repetition: null,
    source: 'Ibrahim 14:41',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_rizq_ilman_nafian',
    categories: ['rizq', 'morning', 'salah'],
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    somaliTranslation:
      'Ilaahayow, waxaan ku weydiisanayaa cilmi waxtar leh, risiq xalaal ah oo wanaagsan, iyo camal la aqbalo.',
    repetition: null,
    source: 'Sunan Ibn Majah 925 (Authentic)',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_istighfar_sayyid',
    categories: ['istighfar', 'morning', 'evening'],
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    somaliTranslation:
      'Ilaahayow, adigaa ah Rabbigayga, Ilaah xaq lagu caabudo oo aan adiga ahayn ma jiro. Adigaa i abuuray aniguna addoonkaaga ayaan ahay. Ballankaagii iyo axdigaagii ayaan ku taaganahay intii aan awoodo. Waxaan kaa magan galayaa sharka waxa aan sameeyey, waxaan qirayaa nimcadaada i dul saaran iyo dambigayga ee ii dambi dhaaf, maxaa yeelay cid aan adiga ahayn dambiyada ma dhaafto.',
    repetition: 1,
    source: 'Sahih al-Bukhari 6306',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_distress_yunus',
    categories: ['distress', 'quran'],
    arabic: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    somaliTranslation:
      'Ilaah xaq lagu caabudo ma jiro adiga mooyee, adigaa ceeb ka hufan, aniguna waxaan ka mid noqday kuwa naftooda dulmiyey.',
    repetition: null,
    source: 'Al-Anbiya 21:87; Jami at-Tirmidhi 3505',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_afiyah_dunya_akhirah',
    categories: ['afiyah', 'morning', 'evening', 'protection'],
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
    somaliTranslation:
      'Ilaahayow, waxaan ku weydiisanayaa cafis iyo caafimaad qab adduunka iyo aakhiradaba.',
    repetition: 1,
    source: 'Sunan Abi Dawud 5074; Sunan Ibn Majah 3871',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_travel_subhanalladhi',
    categories: ['travel', 'protection'],
    arabic:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ',
    somaliTranslation:
      'Waxaa ceeb ka hufan Kan noo sakhiray gaadiidkan, innaguna ma aannan awoodin inaan qabanno, xagga Rabbigayaga ayaana u noqonaynaa.',
    repetition: null,
    source: 'Az-Zukhruf 43:13-14; Sahih Muslim 1342',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_waking_up',
    categories: ['waking'],
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    somaliTranslation:
      'Mahad oo dhan waxaa iska leh Alle na soo nooleeyey ka dib markii uu na dhimiyey (hurdada), xaggiisa ayaana loo soo bixi doonaa.',
    repetition: 1,
    source: 'Sahih al-Bukhari 6312',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_sleep_bismika',
    categories: ['sleep'],
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    somaliTranslation: 'Magacaaga ayaan ku dhimanayaa kuna noolaanayaa, Ilaahayow.',
    repetition: 1,
    source: 'Sahih al-Bukhari 6324',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_salah_ainni',
    categories: ['salah', 'general'],
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    somaliTranslation:
      'Ilaahayow, igu caawi xuskaaga, ku mahadnaqiddaada, iyo wanaajinta cibaadadaada.',
    repetition: 1,
    source: 'Sunan Abi Dawud 1522',
    verificationStatus: 'verified',
    audioUrl: null,
  },
  {
    id: 'dua_protection_bismillah',
    categories: ['protection', 'morning', 'evening'],
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    somaliTranslation:
      'Magaca Alle ayaan ku bilaabayaa, Kaasoo uusan waxba dhibin magaciisa dhulka iyo samada midna, waana Maqlaha Ogaalka badan.',
    repetition: 3,
    source: 'Sunan Abi Dawud 5088; Jami at-Tirmidhi 3388',
    verificationStatus: 'verified',
    audioUrl: null,
  },
];
