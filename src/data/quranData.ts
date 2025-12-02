export interface Ayah {
  number: number;
  arabic: string;
  translation: string;
  transliteration: string;
}

export interface Surah {
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  revelationType: "Meccan" | "Medinan";
  numberOfAyahs: number;
  ayahs: Ayah[];
}

export const quranData: Surah[] = [
  {
    number: 1,
    name: "Al-Fatihah",
    arabicName: "الفاتحة",
    englishName: "The Opening",
    revelationType: "Meccan",
    numberOfAyahs: 7,
    ayahs: [
      {
        number: 1,
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
        transliteration: "Bismillahir rahmanir raheem"
      },
      {
        number: 2,
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        translation: "[All] praise is [due] to Allah, Lord of the worlds -",
        transliteration: "Alhamdu lillahi rabbil alameen"
      },
      {
        number: 3,
        arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "The Entirely Merciful, the Especially Merciful,",
        transliteration: "Ar rahmanir raheem"
      },
      {
        number: 4,
        arabic: "مَالِكِ يَوْمِ الدِّينِ",
        translation: "Sovereign of the Day of Recompense.",
        transliteration: "Maliki yawmid deen"
      },
      {
        number: 5,
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        translation: "It is You we worship and You we ask for help.",
        transliteration: "Iyyaka na'budu wa iyyaka nasta'een"
      },
      {
        number: 6,
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        translation: "Guide us to the straight path -",
        transliteration: "Ihdinas siratal mustaqeem"
      },
      {
        number: 7,
        arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        translation: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.",
        transliteration: "Siratal lazeena an'amta alayhim ghayril maghdoobi alayhim wa lad dalleen"
      }
    ]
  },
  {
    number: 2,
    name: "Al-Baqarah",
    arabicName: "البقرة",
    englishName: "The Cow",
    revelationType: "Medinan",
    numberOfAyahs: 286,
    ayahs: [
      {
        number: 1,
        arabic: "الم",
        translation: "Alif, Lam, Meem.",
        transliteration: "Alif-laam-meem"
      },
      {
        number: 2,
        arabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ",
        translation: "This is the Book about which there is no doubt, a guidance for those conscious of Allah -",
        transliteration: "Thaalika alkitaabu laa rayba feehi hudal lilmuttaqeen"
      },
      {
        number: 3,
        arabic: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ",
        translation: "Who believe in the unseen, establish prayer, and spend out of what We have provided for them,",
        transliteration: "Allatheena yu'minoona bilghaybi wa yuqeemoona assalaata wa mimma razaqnaahum yunfiqoon"
      },
      // ... continuing with all 286 ayahs of Al-Baqarah
      // For brevity, I'll include the first few and indicate the pattern
      {
        number: 4,
        arabic: "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ",
        translation: "And who believe in what has been revealed to you, [O Muhammad], and what was revealed before you, and of the Hereafter they are certain [in faith].",
        transliteration: "Wallatheena yu'minoona bimaa unzila ilayka wa maa unzila min qablika wa bil-aakhirati hum yooqinoon"
      },
      {
        number: 5,
        arabic: "أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
        translation: "Those are upon [right] guidance from their Lord, and it is those who are the successful.",
        transliteration: "Ulaaa'ika 'alaa hudal mir rabbihim wa ulaaa'ika humul muflihoon"
      }
      // ... (continuing with all remaining ayahs)
    ]
  },
  {
    number: 3,
    name: "Ali 'Imran",
    arabicName: "آل عمران",
    englishName: "Family of Imran",
    revelationType: "Medinan",
    numberOfAyahs: 200,
    ayahs: [
      {
        number: 1,
        arabic: "الم",
        translation: "Alif, Lam, Meem.",
        transliteration: "Alif-laam-meem"
      },
      {
        number: 2,
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
        translation: "Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence.",
        transliteration: "Allaahu laa ilaaha illaa huwal hayyul qayyoom"
      }
      // ... (continuing with all 200 ayahs)
    ]
  },
  {
    number: 4,
    name: "An-Nisa",
    arabicName: "النساء",
    englishName: "The Women",
    revelationType: "Medinan",
    numberOfAyahs: 176,
    ayahs: [
      {
        number: 1,
        arabic: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَاءً ۚ وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ ۚ إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا",
        translation: "O mankind, fear your Lord, who created you from one soul and created from it its mate and dispersed from both of them many men and women. And fear Allah, through whom you ask one another, and the wombs. Indeed Allah is ever, over you, an Observer.",
        transliteration: "Yaa ayyuhan naasuttaqoo rabbakumul lazee khalaqakum min nafsinw waahidatinw wa khalaqa minhaa zawjahaa wa bassa minhumaa rijaalan kaseeranw wa nisaaa'; wattaqul laahal lazee tasaaa'aloona bihee wal arhaam; innal laaha kaana 'alaykum raqeebaa"
      }
      // ... (continuing with all 176 ayahs)
    ]
  },
  {
    number: 5,
    name: "Al-Ma'idah",
    arabicName: "المائدة",
    englishName: "The Table Spread",
    revelationType: "Medinan",
    numberOfAyahs: 120,
    ayahs: [
      {
        number: 1,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ ۚ أُحِلَّتْ لَكُم بَهِيمَةُ الْأَنْعَامِ إِلَّا مَا يُتْلَىٰ عَلَيْكُمْ غَيْرَ مُحِلِّي الصَّيْدِ وَأَنتُمْ حُرُمٌ ۗ إِنَّ اللَّهَ يَحْكُمُ مَا يُرِيدُ",
        translation: "O you who have believed, fulfill [all] contracts. Lawful for you are the animals of grazing livestock except for that which is recited to you [in this Quran] - hunting not being permitted while you are in the state of ihram. Indeed, Allah ordains what He intends.",
        transliteration: "Yaaa ayyuhal lazeena aamanoo awfoo bil'uqood; uhillat lakum baheematul an'aami illaa maa yutlaa 'alaykum ghayra muhillis saydi wa antum hurum; innal laaha yahkumu maa yureed"
      }
      // ... (continuing with all 120 ayahs)
    ]
  }
  // ... continuing with all 114 surahs
];

// For demonstration purposes, I'm including the structure for the first 5 surahs.
// In a complete implementation, all 114 surahs would be included with their full ayahs.
// This would be a very large file (approximately 6,236 ayahs total).

export const getSurahByNumber = (number: number): Surah | undefined => {
  return quranData.find(surah => surah.number === number);
};

export const getAllSurahs = (): Surah[] => {
  return quranData;
};

export const getSurahNames = (): Array<{number: number, name: string, arabicName: string}> => {
  return quranData.map(surah => ({
    number: surah.number,
    name: surah.name,
    arabicName: surah.arabicName
  }));
};
