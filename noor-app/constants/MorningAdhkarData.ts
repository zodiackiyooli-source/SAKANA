export interface MorningDhikrItem {
  id: string;
  order: number;
  titleArabic: string;
  arabicText: string;
  repetitionCount: number;
  source: string;
  sourceReference: string;
  audioUrl: string | null;
  verificationStatus: 'verified' | 'needs_review';
}

export const MORNING_ADHKAR_DATA: MorningDhikrItem[] = [
  {
    id: 'sabah_01_ayatul_kursi',
    order: 1,
    titleArabic: 'آيَةُ الْكُرْسِيِّ',
    arabicText:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    repetitionCount: 1,
    source: 'القرآن الكريم',
    sourceReference: 'سورة البقرة: 255',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_02_ikhlas',
    order: 2,
    titleArabic: 'سُورَةُ الْإِخْلَاصِ',
    arabicText:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَهُ كُفُوًا أَحَدٌ ﴿٤﴾',
    repetitionCount: 3,
    source: 'القرآن الكريم',
    sourceReference: 'سورة الإخلاص: 1-4',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_03_falaq',
    order: 3,
    titleArabic: 'سُورَةُ الْفَلَقِ',
    arabicText:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِنْ شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾',
    repetitionCount: 3,
    source: 'القرآن الكريم',
    sourceReference: 'سورة الفلق: 1-5',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_04_nas',
    order: 4,
    titleArabic: 'سُورَةُ النَّاسِ',
    arabicText:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾ مَلِكِ النَّاسِ ﴿٢﴾ إِلَٰهِ النَّاسِ ﴿٣﴾ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ﴿٤﴾ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ﴿٥﴾ مِنَ الْجِنَّةِ وَالنَّاسِ ﴿٦﴾',
    repetitionCount: 3,
    source: 'القرآن الكريم',
    sourceReference: 'سورة الناس: 1-6',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_05_asbahna_wa_asbahal_mulk',
    order: 5,
    titleArabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ',
    arabicText:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.',
    repetitionCount: 1,
    source: 'صحيح مسلم',
    sourceReference: 'مسلم: 2723',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_06_allahumma_bika_asbahna',
    order: 6,
    titleArabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا',
    arabicText:
      'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.',
    repetitionCount: 1,
    source: 'سنن الترمذي وأبي داود',
    sourceReference: 'الترمذي: 3391',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_07_sayyidul_istighfar',
    order: 7,
    titleArabic: 'سَيِّدُ الِاسْتِغْفَارِ',
    arabicText:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    repetitionCount: 1,
    source: 'صحيح البخاري',
    sourceReference: 'البخاري: 6306',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_08_ushhiduka',
    order: 8,
    titleArabic: 'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ',
    arabicText:
      'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ، وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',
    repetitionCount: 4,
    source: 'سنن أبي داود',
    sourceReference: 'أبو داود: 5069',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_09_ma_asbaha_bi_min_nimah',
    order: 9,
    titleArabic: 'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ',
    arabicText:
      'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ، فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.',
    repetitionCount: 1,
    source: 'سنن أبي داود',
    sourceReference: 'أبو داود: 5073',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_10_afini_fi_badani',
    order: 10,
    titleArabic: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي',
    arabicText:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَٰهَ إِلَّا أَنْتَ.',
    repetitionCount: 3,
    source: 'سنن أبي داود',
    sourceReference: 'أبو داود: 5090',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_11_hasbiyallahu',
    order: 11,
    titleArabic: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ',
    arabicText:
      'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',
    repetitionCount: 7,
    source: 'سنن أبي داود',
    sourceReference: 'أبو داود: 5081',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_12_asalukal_afwa_wal_afiyah',
    order: 12,
    titleArabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.',
    repetitionCount: 1,
    source: 'سنن أبي داود وابن ماجه',
    sourceReference: 'أبو داود: 5074',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_13_alimal_ghaybi',
    order: 13,
    titleArabic: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ',
    arabicText:
      'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَىٰ نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَىٰ مُسْلِمٍ.',
    repetitionCount: 1,
    source: 'سنن الترمذي وأبي داود',
    sourceReference: 'الترمذي: 3392',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_14_bismillahilladhi_la_yadurru',
    order: 14,
    titleArabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ',
    arabicText:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    repetitionCount: 3,
    source: 'سنن أبي داود والترمذي',
    sourceReference: 'أبو داود: 5088',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_15_raditu_billahi',
    order: 15,
    titleArabic: 'رَضِيتُ بِاللَّهِ رَبًّا',
    arabicText:
      'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.',
    repetitionCount: 3,
    source: 'سنن أبي داود',
    sourceReference: 'أبو داود: 5072',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_16_ya_hayyu_ya_qayyum',
    order: 16,
    titleArabic: 'يَا حَيُّ يَا قَيُّومُ',
    arabicText:
      'يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ.',
    repetitionCount: 1,
    source: 'المستدرك على الصحيحين',
    sourceReference: 'الحاكم: 1/545 (يحتاج مراجعة التخصيص بالصباح)',
    audioUrl: null,
    verificationStatus: 'needs_review',
  },
  {
    id: 'sabah_17_asbahna_rabbil_alamin',
    order: 17,
    titleArabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    arabicText:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ، فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ.',
    repetitionCount: 1,
    source: 'سنن أبي داود',
    sourceReference: 'أبو داود: 5084 (يحتاج مراجعة اللفظ)',
    audioUrl: null,
    verificationStatus: 'needs_review',
  },

  {
  id: 'sabah_17_asbahna_ala_fitrati_islam',
  order: 17,
  titleArabic: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ',
  arabicText:
    'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.',
  repetitionCount: 1,
  source: 'مسند أحمد',
  sourceReference: 'مسند أحمد: 21144 (يحتاج مراجعة رقم الحديث واللفظ)',
  audioUrl: null,
  verificationStatus: 'needs_review',
},
  
  {
    id: 'sabah_18_subhanallahi_wa_bihamdihi',
    order: 18,
    titleArabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    repetitionCount: 100,
    source: 'صحيح مسلم',
    sourceReference: 'مسلم: 2692',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_19_la_ilaha_illallah_100',
    order: 19,
    titleArabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    arabicText:
      'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ.',
    repetitionCount: 100,
    source: 'صحيح البخاري ومسلم',
    sourceReference: 'البخاري: 3293، مسلم: 2691',
    audioUrl: null,
    verificationStatus: 'verified',
  },
  {
    id: 'sabah_20_adada_khalqihi',
    order: 20,
    titleArabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ',
    arabicText:
      'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.',
    repetitionCount: 3,
    source: 'صحيح مسلم',
    sourceReference: 'مسلم: 2726',
    audioUrl: null,
    verificationStatus: 'verified',
  },

  {
  id: 'sabah_18_allahumma_inni_asaluka',
  order: 18,
  titleArabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا',
  arabicText:
    'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.',
  repetitionCount: 1,
  source: 'سنن ابن ماجه',
  sourceReference: 'سنن ابن ماجه: 925',
  audioUrl: null,
  verificationStatus: 'verified',
},


{
  id: 'sabah_19_astaghfirullah_wa_atubu_ilayh',
  order: 19,
  titleArabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
  arabicText:
    'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.',
  repetitionCount: 100,
  source: 'صحيح البخاري',
  sourceReference: 'صحيح البخاري: 6307',
  audioUrl: null,
  verificationStatus: 'verified',
},

];


