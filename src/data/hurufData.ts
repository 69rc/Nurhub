export interface HurufLetter {
  id: number;
  arabic: string;
  name: string;
  transliteration: string;
  pronunciation: string;
  type: 'consonant' | 'vowel';
  joiningType: 'connector' | 'non-connector';
  articulationPoint: string;
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  examples: Array<{
    word: string;
    meaning: string;
    transliteration: string;
  }>;
  joiningExamples: Array<{
    combination: string;
    description: string;
  }>;
  pronunciationTips: string[];
  commonMistakes: string[];
  practiceWords: Array<{
    word: string;
    meaning: string;
    difficulty: 'easy' | 'medium' | 'hard';
  }>;
  audioUrl?: string;
}

export const ARABIC_LETTERS: HurufLetter[] = [
  {
    id: 1,
    arabic: 'ا',
    name: 'Alif',
    transliteration: 'A',
    pronunciation: 'aa (as in "father")',
    type: 'vowel',
    joiningType: 'non-connector',
    articulationPoint: 'Throat (Halq)',
    forms: {
      isolated: 'ا',
      initial: 'ا',
      medial: 'ـا',
      final: 'ـا'
    },
    examples: [
      { word: 'أَب', meaning: 'Father', transliteration: 'Ab' },
      { word: 'إِسْلَام', meaning: 'Islam', transliteration: 'Islam' }
    ],
    joiningExamples: [
      { combination: 'با', description: 'Baa + Alif = "ba"' },
      { combination: 'ما', description: 'Meem + Alif = "ma"' },
      { combination: 'لا', description: 'Laam + Alif = "la" (special form)' }
    ],
    pronunciationTips: [
      'Alif is a long vowel sound, hold it for 2 counts',
      'It does not connect to the letter after it',
      'Can carry hamza (ء) above or below',
      'Silent when it comes after a consonant with fatha'
    ],
    commonMistakes: [
      'Making it too short - it should be a long "aa" sound',
      'Trying to connect it to the next letter',
      'Confusing it with hamza (ء)'
    ],
    practiceWords: [
      { word: 'أَنَا', meaning: 'I/Me', difficulty: 'easy' },
      { word: 'إِيمَان', meaning: 'Faith', difficulty: 'medium' },
      { word: 'اِسْتِغْفَار', meaning: 'Seeking forgiveness', difficulty: 'hard' }
    ],
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3'
  },
  {
    id: 2,
    arabic: 'ب',
    name: 'Baa',
    transliteration: 'B',
    pronunciation: 'b (as in "boy")',
    type: 'consonant',
    forms: {
      isolated: 'ب',
      initial: 'بـ',
      medial: 'ـبـ',
      final: 'ـب'
    },
    examples: [
      { word: 'بَيْت', meaning: 'House', transliteration: 'Bayt' },
      { word: 'كِتَاب', meaning: 'Book', transliteration: 'Kitaab' }
    ]
  },
  {
    id: 3,
    arabic: 'ت',
    name: 'Taa',
    transliteration: 'T',
    pronunciation: 't (as in "tea")',
    type: 'consonant',
    forms: {
      isolated: 'ت',
      initial: 'تـ',
      medial: 'ـتـ',
      final: 'ـت'
    },
    examples: [
      { word: 'تِلْمِيذ', meaning: 'Student', transliteration: 'Tilmeedh' },
      { word: 'بِنْت', meaning: 'Girl', transliteration: 'Bint' }
    ]
  },
  {
    id: 4,
    arabic: 'ث',
    name: 'Thaa',
    transliteration: 'Th',
    pronunciation: 'th (as in "think")',
    type: 'consonant',
    forms: {
      isolated: 'ث',
      initial: 'ثـ',
      medial: 'ـثـ',
      final: 'ـث'
    },
    examples: [
      { word: 'ثَلَاثَة', meaning: 'Three', transliteration: 'Thalaatha' },
      { word: 'حَدِيث', meaning: 'Hadith', transliteration: 'Hadeeth' }
    ]
  },
  {
    id: 5,
    arabic: 'ج',
    name: 'Jeem',
    transliteration: 'J',
    pronunciation: 'j (as in "jump")',
    type: 'consonant',
    forms: {
      isolated: 'ج',
      initial: 'جـ',
      medial: 'ـجـ',
      final: 'ـج'
    },
    examples: [
      { word: 'جَمِيل', meaning: 'Beautiful', transliteration: 'Jameel' },
      { word: 'مَسْجِد', meaning: 'Mosque', transliteration: 'Masjid' }
    ]
  },
  {
    id: 6,
    arabic: 'ح',
    name: 'Haa',
    transliteration: 'H',
    pronunciation: 'h (strong, from throat)',
    type: 'consonant',
    forms: {
      isolated: 'ح',
      initial: 'حـ',
      medial: 'ـحـ',
      final: 'ـح'
    },
    examples: [
      { word: 'حَمْد', meaning: 'Praise', transliteration: 'Hamd' },
      { word: 'صَبَاح', meaning: 'Morning', transliteration: 'Sabaah' }
    ]
  },
  {
    id: 7,
    arabic: 'خ',
    name: 'Khaa',
    transliteration: 'Kh',
    pronunciation: 'kh (as in Scottish "loch")',
    type: 'consonant',
    forms: {
      isolated: 'خ',
      initial: 'خـ',
      medial: 'ـخـ',
      final: 'ـخ'
    },
    examples: [
      { word: 'خَيْر', meaning: 'Good', transliteration: 'Khayr' },
      { word: 'شَيْخ', meaning: 'Sheikh', transliteration: 'Shaykh' }
    ]
  },
  {
    id: 8,
    arabic: 'د',
    name: 'Daal',
    transliteration: 'D',
    pronunciation: 'd (as in "door")',
    type: 'consonant',
    forms: {
      isolated: 'د',
      initial: 'د',
      medial: 'ـد',
      final: 'ـد'
    },
    examples: [
      { word: 'دِين', meaning: 'Religion', transliteration: 'Deen' },
      { word: 'أَحَد', meaning: 'One', transliteration: 'Ahad' }
    ]
  },
  {
    id: 9,
    arabic: 'ذ',
    name: 'Dhaal',
    transliteration: 'Dh',
    pronunciation: 'th (as in "this")',
    type: 'consonant',
    forms: {
      isolated: 'ذ',
      initial: 'ذ',
      medial: 'ـذ',
      final: 'ـذ'
    },
    examples: [
      { word: 'ذِكْر', meaning: 'Remembrance', transliteration: 'Dhikr' },
      { word: 'أُسْتَاذ', meaning: 'Teacher', transliteration: 'Ustaadh' }
    ]
  },
  {
    id: 10,
    arabic: 'ر',
    name: 'Raa',
    transliteration: 'R',
    pronunciation: 'r (rolled)',
    type: 'consonant',
    forms: {
      isolated: 'ر',
      initial: 'ر',
      medial: 'ـر',
      final: 'ـر'
    },
    examples: [
      { word: 'رَحْمَة', meaning: 'Mercy', transliteration: 'Rahmah' },
      { word: 'نُور', meaning: 'Light', transliteration: 'Noor' }
    ]
  },
  {
    id: 11,
    arabic: 'ز',
    name: 'Zaay',
    transliteration: 'Z',
    pronunciation: 'z (as in "zoo")',
    type: 'consonant',
    forms: {
      isolated: 'ز',
      initial: 'ز',
      medial: 'ـز',
      final: 'ـز'
    },
    examples: [
      { word: 'زَكَاة', meaning: 'Charity', transliteration: 'Zakah' },
      { word: 'عَزِيز', meaning: 'Mighty', transliteration: 'Azeez' }
    ]
  },
  {
    id: 12,
    arabic: 'س',
    name: 'Seen',
    transliteration: 'S',
    pronunciation: 's (as in "sun")',
    type: 'consonant',
    forms: {
      isolated: 'س',
      initial: 'سـ',
      medial: 'ـسـ',
      final: 'ـس'
    },
    examples: [
      { word: 'سَلَام', meaning: 'Peace', transliteration: 'Salaam' },
      { word: 'نَاس', meaning: 'People', transliteration: 'Naas' }
    ]
  },
  {
    id: 13,
    arabic: 'ش',
    name: 'Sheen',
    transliteration: 'Sh',
    pronunciation: 'sh (as in "ship")',
    type: 'consonant',
    forms: {
      isolated: 'ش',
      initial: 'شـ',
      medial: 'ـشـ',
      final: 'ـش'
    },
    examples: [
      { word: 'شُكْر', meaning: 'Thanks', transliteration: 'Shukr' },
      { word: 'عَيْش', meaning: 'Life', transliteration: 'Aysh' }
    ]
  },
  {
    id: 14,
    arabic: 'ص',
    name: 'Saad',
    transliteration: 'S',
    pronunciation: 's (emphatic)',
    type: 'consonant',
    forms: {
      isolated: 'ص',
      initial: 'صـ',
      medial: 'ـصـ',
      final: 'ـص'
    },
    examples: [
      { word: 'صَلَاة', meaning: 'Prayer', transliteration: 'Salah' },
      { word: 'خَاص', meaning: 'Special', transliteration: 'Khaas' }
    ]
  },
  {
    id: 15,
    arabic: 'ض',
    name: 'Daad',
    transliteration: 'D',
    pronunciation: 'd (emphatic)',
    type: 'consonant',
    forms: {
      isolated: 'ض',
      initial: 'ضـ',
      medial: 'ـضـ',
      final: 'ـض'
    },
    examples: [
      { word: 'رَمَضَان', meaning: 'Ramadan', transliteration: 'Ramadan' },
      { word: 'أَرْض', meaning: 'Earth', transliteration: 'Ard' }
    ]
  },
  {
    id: 16,
    arabic: 'ط',
    name: 'Taa',
    transliteration: 'T',
    pronunciation: 't (emphatic)',
    type: 'consonant',
    forms: {
      isolated: 'ط',
      initial: 'طـ',
      medial: 'ـطـ',
      final: 'ـط'
    },
    examples: [
      { word: 'طَيِّب', meaning: 'Good', transliteration: 'Tayyib' },
      { word: 'خَطّ', meaning: 'Line', transliteration: 'Khat' }
    ]
  },
  {
    id: 17,
    arabic: 'ظ',
    name: 'Dhaa',
    transliteration: 'Dh',
    pronunciation: 'th (emphatic)',
    type: 'consonant',
    forms: {
      isolated: 'ظ',
      initial: 'ظـ',
      medial: 'ـظـ',
      final: 'ـظ'
    },
    examples: [
      { word: 'ظُلْم', meaning: 'Injustice', transliteration: 'Dhulm' },
      { word: 'حَافِظ', meaning: 'Guardian', transliteration: 'Haafidh' }
    ]
  },
  {
    id: 18,
    arabic: 'ع',
    name: 'Ayn',
    transliteration: 'A',
    pronunciation: 'a (from throat)',
    type: 'consonant',
    forms: {
      isolated: 'ع',
      initial: 'عـ',
      medial: 'ـعـ',
      final: 'ـع'
    },
    examples: [
      { word: 'عِلْم', meaning: 'Knowledge', transliteration: 'Ilm' },
      { word: 'جَمِيع', meaning: 'All', transliteration: 'Jamee' }
    ]
  },
  {
    id: 19,
    arabic: 'غ',
    name: 'Ghayn',
    transliteration: 'Gh',
    pronunciation: 'gh (like French "r")',
    type: 'consonant',
    forms: {
      isolated: 'غ',
      initial: 'غـ',
      medial: 'ـغـ',
      final: 'ـغ'
    },
    examples: [
      { word: 'غَفُور', meaning: 'Forgiving', transliteration: 'Ghafoor' },
      { word: 'بَلَاغ', meaning: 'Message', transliteration: 'Balaagh' }
    ]
  },
  {
    id: 20,
    arabic: 'ف',
    name: 'Faa',
    transliteration: 'F',
    pronunciation: 'f (as in "fun")',
    type: 'consonant',
    forms: {
      isolated: 'ف',
      initial: 'فـ',
      medial: 'ـفـ',
      final: 'ـف'
    },
    examples: [
      { word: 'فَتْح', meaning: 'Victory', transliteration: 'Fath' },
      { word: 'خَوْف', meaning: 'Fear', transliteration: 'Khawf' }
    ]
  },
  {
    id: 21,
    arabic: 'ق',
    name: 'Qaaf',
    transliteration: 'Q',
    pronunciation: 'q (from throat)',
    type: 'consonant',
    forms: {
      isolated: 'ق',
      initial: 'قـ',
      medial: 'ـقـ',
      final: 'ـق'
    },
    examples: [
      { word: 'قُرْآن', meaning: 'Quran', transliteration: 'Quran' },
      { word: 'حَقّ', meaning: 'Truth', transliteration: 'Haqq' }
    ]
  },
  {
    id: 22,
    arabic: 'ك',
    name: 'Kaaf',
    transliteration: 'K',
    pronunciation: 'k (as in "king")',
    type: 'consonant',
    forms: {
      isolated: 'ك',
      initial: 'كـ',
      medial: 'ـكـ',
      final: 'ـك'
    },
    examples: [
      { word: 'كَرِيم', meaning: 'Generous', transliteration: 'Kareem' },
      { word: 'مَلِك', meaning: 'King', transliteration: 'Malik' }
    ]
  },
  {
    id: 23,
    arabic: 'ل',
    name: 'Laam',
    transliteration: 'L',
    pronunciation: 'l (as in "love")',
    type: 'consonant',
    forms: {
      isolated: 'ل',
      initial: 'لـ',
      medial: 'ـلـ',
      final: 'ـل'
    },
    examples: [
      { word: 'لَيْل', meaning: 'Night', transliteration: 'Layl' },
      { word: 'جَمَال', meaning: 'Beauty', transliteration: 'Jamaal' }
    ]
  },
  {
    id: 24,
    arabic: 'م',
    name: 'Meem',
    transliteration: 'M',
    pronunciation: 'm (as in "moon")',
    type: 'consonant',
    forms: {
      isolated: 'م',
      initial: 'مـ',
      medial: 'ـمـ',
      final: 'ـم'
    },
    examples: [
      { word: 'مُحَمَّد', meaning: 'Muhammad', transliteration: 'Muhammad' },
      { word: 'سَلَام', meaning: 'Peace', transliteration: 'Salaam' }
    ]
  },
  {
    id: 25,
    arabic: 'ن',
    name: 'Noon',
    transliteration: 'N',
    pronunciation: 'n (as in "noon")',
    type: 'consonant',
    forms: {
      isolated: 'ن',
      initial: 'نـ',
      medial: 'ـنـ',
      final: 'ـن'
    },
    examples: [
      { word: 'نُور', meaning: 'Light', transliteration: 'Noor' },
      { word: 'إِيمَان', meaning: 'Faith', transliteration: 'Eemaan' }
    ]
  },
  {
    id: 26,
    arabic: 'ه',
    name: 'Haa',
    transliteration: 'H',
    pronunciation: 'h (soft)',
    type: 'consonant',
    forms: {
      isolated: 'ه',
      initial: 'هـ',
      medial: 'ـهـ',
      final: 'ـه'
    },
    examples: [
      { word: 'هُدَى', meaning: 'Guidance', transliteration: 'Huda' },
      { word: 'اللَّه', meaning: 'Allah', transliteration: 'Allah' }
    ]
  },
  {
    id: 27,
    arabic: 'و',
    name: 'Waaw',
    transliteration: 'W',
    pronunciation: 'w (as in "water")',
    type: 'consonant',
    forms: {
      isolated: 'و',
      initial: 'و',
      medial: 'ـو',
      final: 'ـو'
    },
    examples: [
      { word: 'وَقْت', meaning: 'Time', transliteration: 'Waqt' },
      { word: 'دَعْوَة', meaning: 'Call', transliteration: 'Dawah' }
    ]
  },
  {
    id: 28,
    arabic: 'ي',
    name: 'Yaa',
    transliteration: 'Y',
    pronunciation: 'y (as in "yes")',
    type: 'consonant',
    forms: {
      isolated: 'ي',
      initial: 'يـ',
      medial: 'ـيـ',
      final: 'ـي'
    },
    examples: [
      { word: 'يَوْم', meaning: 'Day', transliteration: 'Yawm' },
      { word: 'نَبِي', meaning: 'Prophet', transliteration: 'Nabee' }
    ]
  }
];

export function getAllHuruf(): HurufLetter[] {
  return ARABIC_LETTERS;
}

export function getHurufById(id: number): HurufLetter | undefined {
  return ARABIC_LETTERS.find(letter => letter.id === id);
}

export function searchHuruf(query: string): HurufLetter[] {
  const lowerQuery = query.toLowerCase();
  return ARABIC_LETTERS.filter(letter =>
    letter.name.toLowerCase().includes(lowerQuery) ||
    letter.arabic.includes(query) ||
    letter.transliteration.toLowerCase().includes(lowerQuery)
  );
}
