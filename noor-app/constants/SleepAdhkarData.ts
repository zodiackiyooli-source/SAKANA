export type SleepDhikr = {
  id: string;
  title: string;
  titleArabic: string;
  arabic: string;
  transliteration?: string;
  somaliTranslation: string;
  category: 'preparation' | 'quran' | 'tasbih_fatimah' | 'supplication' | 'optional';
  repetition: number | null;
  repetitionUnit?: 'times' | 'rounds';
  instructions?: string;
  reference: string;
  verificationStatus: 'verified' | 'needs_review';
  audioUrl?: string;
  sortOrder: number;
};

export const sleepAdhkar: {
  preparation: SleepDhikr[];
  quran: SleepDhikr[];
  tasbihFatimah: SleepDhikr[];
  supplications: SleepDhikr[];
  optionalRecitations: SleepDhikr[];
} = {
  preparation: [
    {
      id: 'sleep_prep_01_wudu',
      title: 'Perform Wudu',
      titleArabic: 'الْوُضُوءُ',
      arabic: 'إِذَا أَتَيْتَ مَضْجَعَكَ فَتَوَضَّأْ وُضُوءَكَ لِلصَّلَاةِ',
      somaliTranslation: 'Waxaa Sunnah ah in qofku weysaysto ka hor inta uusan seexan.',
      category: 'preparation',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Sahih al-Bukhari 247; Sahih Muslim 2710',
      verificationStatus: 'verified',
      sortOrder: 1,
    },
    {
      id: 'sleep_prep_02_right_side',
      title: 'Sleep on the Right Side',
      titleArabic: 'النَّوْمُ عَلَى الشِّقِّ الْأَيْمَنِ',
      arabic: 'ثُمَّ اضْطَجِعْ عَلَى شِقِّكَ الْأَيْمَنِ',
      somaliTranslation: 'Waxaa Sunnah ah in qofku dhinaca midig u seexdo.',
      category: 'preparation',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Sahih al-Bukhari 247; Sahih Muslim 2710',
      verificationStatus: 'verified',
      sortOrder: 2,
    },
    {
      id: 'sleep_prep_03_dust_bed',
      title: 'Dust the Bed',
      titleArabic: 'نَفْضُ الْفِرَاشِ',
      arabic: 'فَلْيَنْفُضْ فِرَاشَهُ بِدَاخِلَةِ إِزَارِهِ ثَلَاثَ مَرَّاتٍ',
      somaliTranslation:
        'Ka hor intaadan sariirta jiifsan, iska hubi oo ka jaf meesha aad seexanayso saddex jeer.',
      category: 'preparation',
      repetition: 3,
      repetitionUnit: 'times',
      reference: 'Sahih al-Bukhari 6320; Sahih Muslim 2714',
      verificationStatus: 'verified',
      sortOrder: 3,
    },
  ],

  quran: [
    {
      id: 'sleep_quran_01_ayatul_kursi',
      title: 'Ayatul Kursi',
      titleArabic: 'آيَةُ الْكُرْسِيِّ',
      arabic:
        'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.',
      transliteration:
        "Allah, la ilaha illa Huwal-Hayyul-Qayyum. La ta'khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa'u 'indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum. Wa la yuhituna bi-shay'im-min 'ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard. Wa la ya'uduhu hifdhuhuma wa Huwal-'Aliyyul-'Adheem.",
      somaliTranslation:
        'Alle mooyee Ilaah kale ma jiro, waa Noolaha aan dhiman, ee wax walba maamula. Lulmo iyo hurdo midna ma qabato. Isagaa iska leh waxa samooyinka iyo dhulka ku sugan. Ma jiro cid agtiisa shafeeco ka samayn karta idankiisa mooyee. Wuxuu og yahay waxa hortooda iyo waxa gadaashooda ah. Cilmigiisa waxba ma koobi karaan wuxuu doono mooyee. Kursigiisu wuxuu koobay samooyinka iyo dhulka, ilaalintooduna kuma cusla. Isagaa Sarreeya, Weyn.',
      category: 'quran',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Quran 2:255; Sahih al-Bukhari 2311',
      verificationStatus: 'verified',
      sortOrder: 1,
    },
    {
      id: 'sleep_quran_02_baqarah_last_two',
      title: 'Last Two Verses of Surah Al-Baqarah',
      titleArabic: 'آخِرُ آيَتَيْنِ مِنْ سُورَةِ الْبَقَرَةِ',
      arabic:
        'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ.\n\nلَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ.',
      somaliTranslation:
        'Rasuulku wuxuu rumeeyey waxa looga soo dejiyey xagga Rabbigiis iyo mu’miniintuba. Dhammaantood waxay rumeeyeen Alle, malaa’igtiisa, kutubtiisa iyo rusushiisa; ma kala soocno mid ka mid ah rusushiisa. Waxayna yiraahdeen: Waan maqalnay waana adeecnay, dambi dhaafkaaga ayaan weydiisanaynaa Rabbiyow, xaggaaga ayaana loo soo noqonayaa. Alle kuma kallifo naf wax ka baxsan awooddeeda; waxay leedahay wanaagga ay kasbatay, waxaana korkeeda ah xumaanta ay kasbatay. Rabbiyow, ha noo qaban haddaan hilmaanno ama qaldanno. Rabbiyow, ha na saarin culays la mid ah kii aad saartay kuwii naga horreeyey. Rabbiyow, ha na saarin wax aannan awood u lahayn. Naga cafi, noo dambi dhaaf, noona naxariiso. Adigaa gargaarahayaga ah ee noo gargaar qoomka gaalada ah.',
      category: 'quran',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Quran 2:285–286; Sahih al-Bukhari 5009; Sahih Muslim 808',
      verificationStatus: 'verified',
      sortOrder: 2,
    },
    {
      id: 'sleep_quran_03_three_quls',
      title: 'The Three Quls (Al-Ikhlas, Al-Falaq, An-Nas)',
      titleArabic: 'الْمُعَوِّذَاتُ الثَّلَاثُ',
      arabic:
        'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ.\n\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ.\n\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ.',
      somaliTranslation:
        '1. Waxaad dhahdaa: Isagu waa Alle Keliya, Alle waa kan loo baahan yahay, ma dhalin lamana dhalin, wax u dhigmaana ma jiro.\n2. Waxaad dhahdaa: Waxaan ka magan galayaa Rabbiga waaberiga, sharka waxa uu abuuray...\n3. Waxaad dhahdaa: Waxaan ka magan galayaa Rabbiga dadka, Boqorka dadka, Ilaaha dadka...',
      category: 'quran',
      repetition: 3,
      repetitionUnit: 'rounds',
      instructions:
        'Labada calaacalood isku keen, si khafiif ah ugu afuuf, akhri Al-Ikhlas, Al-Falaq, iyo An-Nas, kadibna jirkaaga mari adigoo ka bilaabaya madaxa iyo wejiga. Ku celi 3 wareeg.',
      reference: 'Sahih al-Bukhari 5017',
      verificationStatus: 'verified',
      sortOrder: 3,
    },
  ],

  tasbihFatimah: [
    {
      id: 'sleep_fatimah_01_subhanallah',
      title: 'SubhanAllah',
      titleArabic: 'سُبْحَانَ اللَّهِ',
      arabic: 'سُبْحَانَ اللَّهِ',
      transliteration: 'SubhanAllah',
      somaliTranslation: 'Alle ayaa ceeb oo dhan ka hufan.',
      category: 'tasbih_fatimah',
      repetition: 33,
      repetitionUnit: 'times',
      reference: 'Sahih al-Bukhari 3113; Sahih Muslim 2727',
      verificationStatus: 'verified',
      sortOrder: 1,
    },
    {
      id: 'sleep_fatimah_02_alhamdulillah',
      title: 'Alhamdulillah',
      titleArabic: 'الْحَمْدُ لِلَّهِ',
      arabic: 'الْحَمْدُ لِلَّهِ',
      transliteration: 'Alhamdulillah',
      somaliTranslation: 'Mahad oo dhan Alle ayaa iska leh.',
      category: 'tasbih_fatimah',
      repetition: 33,
      repetitionUnit: 'times',
      reference: 'Sahih al-Bukhari 3113; Sahih Muslim 2727',
      verificationStatus: 'verified',
      sortOrder: 2,
    },
    {
      id: 'sleep_fatimah_03_allahuakbar',
      title: 'Allahu Akbar',
      titleArabic: 'اللَّهُ أَكْبَرُ',
      arabic: 'اللَّهُ أَكْبَرُ',
      transliteration: 'Allahu Akbar',
      somaliTranslation: 'Alle ayaa ugu weyn.',
      category: 'tasbih_fatimah',
      repetition: 34,
      repetitionUnit: 'times',
      reference: 'Sahih al-Bukhari 3113; Sahih Muslim 2727',
      verificationStatus: 'verified',
      sortOrder: 3,
    },
  ],

  supplications: [
    {
      id: 'sleep_dua_01_bismika',
      title: 'Main Bedtime Supplication',
      titleArabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
      arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.',
      transliteration: 'Bismika Allahumma amutu wa ahya.',
      somaliTranslation: 'Magacaaga ayaan ku dhimanayaa kuna noolaanayaa, Ilaahayow.',
      category: 'supplication',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Sahih al-Bukhari 6324',
      verificationStatus: 'verified',
      sortOrder: 1,
    },
    {
      id: 'sleep_dua_02_wadaatu_janbi',
      title: 'Supplication When Lying Down',
      titleArabic: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي',
      arabic:
        'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.',
      transliteration:
        "Bismika Rabbi wada'tu janbi, wa bika arfa'uhu, fa-in amsakta nafsi farhamha, wa-in arsaltaha fahfadhha bima tahfadhu bihi 'ibadakas-salihin.",
      somaliTranslation:
        'Rabbiyow, magacaaga ayaan dhinacayga u dhigay. Adiga ayaan ku kacayaa. Haddii aad naftayda qabato, u naxariiso; haddii aad sii dayso, ku ilaali sida aad u ilaaliso addoomadaada wanaagsan.',
      category: 'supplication',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Sahih al-Bukhari 6320; Sahih Muslim 2714',
      verificationStatus: 'verified',
      sortOrder: 2,
    },
    {
      id: 'sleep_dua_03_qini_adhabaka',
      title: 'Protection from Punishment',
      titleArabic: 'اللَّهُمَّ قِنِي عَذَابَكَ',
      arabic: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.',
      transliteration: "Allahumma qini 'adhabaka yawma tab'athu 'ibadak.",
      somaliTranslation:
        'Ilaahayow, iga ilaali cadaabkaaga maalinta aad addoomadaada soo bixinayso.',
      category: 'supplication',
      repetition: 3,
      repetitionUnit: 'times',
      reference: "Jami' at-Tirmidhi 3398 (needs grading verification)",
      verificationStatus: 'needs_review',
      sortOrder: 3,
    },
    {
      id: 'sleep_dua_04_alimal_ghaybi',
      title: 'Seeking Refuge from Evil',
      titleArabic: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ',
      arabic:
        'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَىٰ نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَىٰ مُسْلِمٍ.',
      transliteration:
        "Allahumma 'alimal-ghaybi wash-shahadah, fatiras-samawati wal-ard, Rabba kulli shay'in wa malikah. Ash-hadu an la ilaha illa Ant. A'udhu bika min sharri nafsi, wa min sharrish-shaytani wa shirkihi, wa an aqtarifa 'ala nafsi su'an aw ajurrahu ila Muslim.",
      somaliTranslation:
        'Ilaahayow, kan og waxa qarsoon iyo waxa muuqda, abuuraha samooyinka iyo dhulka, Rabbiga wax kasta iyo mulkigooda lehow, waxaan qirayaa inuusan jirin Ilaah xaq lagu caabudo oo adiga mooyee. Waxaan kaa magan galayaa sharka naftayda, sharka Shaydaanka iyo shirkigiisa, iyo inaan naftayda xumaan u geysto ama Muslim kale ugu jiido.',
      category: 'supplication',
      repetition: 1,
      repetitionUnit: 'times',
      reference: "Jami' at-Tirmidhi 3529 (needs grading/wording verification)",
      verificationStatus: 'needs_review',
      sortOrder: 4,
    },
    {
      id: 'sleep_dua_05_alhamdulillah_atamana',
      title: 'Praise Before Sleeping',
      titleArabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا',
      arabic:
        'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ.',
      transliteration:
        "Alhamdu lillahil-ladhi at'amana wa saqana, wa kafana wa awana, fa-kam mimman la kafiya lahu wa la mu'wiya.",
      somaliTranslation:
        'Mahad waxaa iska leh Alle na quudiyey, na waraabiyey, nagu filnaaday, hoyna na siiyey. Imisa qof ayaa aan haysan cid ku filan ama hoy siisa.',
      category: 'supplication',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Sahih Muslim 2715',
      verificationStatus: 'verified',
      sortOrder: 5,
    },
    {
      id: 'sleep_dua_06_rabbas_samawati',
      title: 'Longer Supplication Before Sleep',
      titleArabic: 'اللَّهُمَّ رَبَّ السَّمَاوَاتِ وَرَبَّ الْأَرْضِ',
      arabic:
        'اللَّهُمَّ رَبَّ السَّمَاوَاتِ وَرَبَّ الْأَرْضِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَىٰ، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ، اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ.',
      transliteration:
        "Allahumma Rabbas-samawati wa Rabbal-ard wa Rabbal-'Arshil-'Adhim, Rabbana wa Rabba kulli shay', Faliqal-habbi wan-nawa, wa Munzilat-Tawrati wal-Injili wal-Furqan. A'udhu bika min sharri kulli shay'in Anta akhidhun binasiyatih. Allahumma Antal-Awwalu falaysa qablaka shay', wa Antal-Akhiru falaysa ba'daka shay', wa Antadh-Dhahiru falaysa fawqaka shay', wa Antal-Batinu falaysa dunaka shay'. Iqdi 'annad-dayna wa aghnina minal-faqr.",
      somaliTranslation:
        'Ilaahayow, Rabbiga samooyinka, dhulka iyo Carshiga weynow, Rabbigayaga iyo Rabbiga wax kasta lehow, kan miraha iyo iniinaha kala dillaaciya, kan soo dejiyey Tawreedda, Injiilka iyo Furqaanow, waxaan kaa magan galayaa sharka wax kasta oo aad adigu maamusho. Ilaahayow, adigaa ugu horreeya, wax kaa horreeyana ma jiraan; adigaa ugu dambeeya, wax kaa dambeeyana ma jiraan; adigaa muuqda, wax kaa sarreeyana ma jiraan; adigaa qarsoon, wax kaa hooseeyana ma jiraan. Deynta naga gud oo faqriga naga hodmi.',
      category: 'supplication',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Sahih Muslim 2713',
      verificationStatus: 'verified',
      sortOrder: 6,
    },
  ],

  optionalRecitations: [
    {
      id: 'sleep_opt_01_kafirun',
      title: 'Surah Al-Kafirun',
      titleArabic: 'سُورَةُ الْكَافِرُونَ',
      arabic:
        'قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ.',
      somaliTranslation:
        'Waxaad dhahdaa: Kuwa gaalada ahow, ma caabudo waxa aad caabudaysaan, idinkuna ma caabuddaan Kan aan caabudo... Diintiinna ayaad leedihiin, aniguna diintayda ayaan leeyahay.',
      category: 'optional',
      repetition: 1,
      repetitionUnit: 'times',
      reference: 'Quran 109; Sunan Abi Dawud 5055',
      verificationStatus: 'verified',
      sortOrder: 1,
    },
    {
      id: 'sleep_opt_02_sajdah',
      title: 'Surah As-Sajdah (Chapter 32)',
      titleArabic: 'سُورَةُ السَّجْدَةِ',
      arabic: 'سُورَةُ السَّجْدَةِ (كاملةً - ٣٠ آية)',
      somaliTranslation: 'Akhriska Suuradda As-Sajdah (32) ka hor hurdada (Ikhtiyaari).',
      category: 'optional',
      repetition: null,
      reference: "Quran 32; Jami' at-Tirmidhi 3402",
      verificationStatus: 'verified',
      sortOrder: 2,
    },
    {
      id: 'sleep_opt_03_mulk',
      title: 'Surah Al-Mulk (Chapter 67)',
      titleArabic: 'سُورَةُ الْمُلْكِ',
      arabic: 'سُورَةُ الْمُلْكِ (كاملةً - ٣٠ آية)',
      somaliTranslation: 'Akhriska Suuradda Al-Mulk (67) ka hor hurdada (Ikhtiyaari).',
      category: 'optional',
      repetition: null,
      reference: 'Quran 67 (needs bedtime narration grading verification)',
      verificationStatus: 'needs_review',
      sortOrder: 3,
    },
  ],
};
