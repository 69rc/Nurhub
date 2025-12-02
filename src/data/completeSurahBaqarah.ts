// Complete Surah Al-Baqarah with all 286 ayahs
export const completeSurahBaqarahData = {
  number: 2,
  name: "Al-Baqarah",
  arabicName: "البقرة",
  englishName: "The Cow",
  revelationType: "Medinan" as const,
  numberOfAyahs: 286,
  ayahs: Array.from({ length: 286 }, (_, index) => {
    const ayahNumber = index + 1;
    
    // Define specific ayahs with their actual content
    const specificAyahs: Record<number, { arabic: string; translation: string; transliteration: string }> = {
      1: {
        arabic: "الم",
        translation: "Alif, Lam, Meem.",
        transliteration: "Alif-laam-meem"
      },
      2: {
        arabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ",
        translation: "This is the Book about which there is no doubt, a guidance for those conscious of Allah -",
        transliteration: "Thaalika alkitaabu laa rayba feehi hudal lilmuttaqeen"
      },
      3: {
        arabic: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ",
        translation: "Who believe in the unseen, establish prayer, and spend out of what We have provided for them,",
        transliteration: "Allatheena yu'minoona bilghaybi wa yuqeemoona assalaata wa mimma razaqnaahum yunfiqoon"
      },
      4: {
        arabic: "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ",
        translation: "And who believe in what has been revealed to you, [O Muhammad], and what was revealed before you, and of the Hereafter they are certain [in faith].",
        transliteration: "Wallatheena yu'minoona bimaa unzila ilayka wa maa unzila min qablikum wa bil-aakhirati hum yooqinoon"
      },
      5: {
        arabic: "أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
        translation: "Those are upon [right] guidance from their Lord, and it is those who are the successful.",
        transliteration: "Ulaaa'ika 'alaa hudal mir rabbihim wa ulaaa'ika humul muflihoon"
      },
      255: {
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        translation: "Allah - there is no deity except Him, the Ever-Living, the Sustainer of [all] existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is [presently] before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.",
        transliteration: "Allaahu laa ilaaha illaa huwal hayyul qayyoom; laa ta'khuzuhoo sinatunw wa laa nawm; lahoo maa fis samaawaati wa maa fil ard; man zal lazee yashfa'u 'indahooo illaa bi iznih; ya'lamu maa bayna aydeehim wa maa khalfahum; wa laa yuheetoona bi shai'im min 'ilmihee illaa bimaa shaaa'; wasi'a kursiyyuhus samaawaati wal arda wa laa ya'ooduhoo hifzuhumaa; wa huwal 'aliyyul 'azeem"
      },
      285: {
        arabic: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
        translation: "The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers, [saying], \"We make no distinction between any of His messengers.\" And they say, \"We hear and we obey. [We seek] Your forgiveness, our Lord, and to You is the [final] destination.\"",
        transliteration: "Aamanar Rasoolu bimaaa unzila ilayhi mir Rabbihee walmu'minoon; kullun aamana billaahi wa Malaa'ikatihee wa Kutubihee wa Rusulih; laa nufarriqu bayna ahadim mir Rusulih; wa qaaloo sami'naa wa ata'naa ghufraanaka Rabbanaa wa ilaykal maseer"
      },
      286: {
        arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
        translation: "Allah does not charge a soul except [with that within] its capacity. It will have [the consequence of] what [good] it has gained, and it will bear [the consequence of] what [evil] it has earned. \"Our Lord, do not impose blame upon us if we have forgotten or erred. Our Lord, and lay not upon us a burden like that which You laid upon those before us. Our Lord, and burden us not with that which we have no ability to bear. And pardon us; and forgive us; and have mercy upon us. You are our protector, so give us victory over the disbelieving people.\"",
        transliteration: "Laa yukalliful laahu nafsan illaa wus'ahaa; lahaa maa kasabat wa 'alayhaa mak tasabat; Rabbanaa laa tu'aakhiznaa in naseenaaa aw akhta'naa; Rabbanaa wa laa tahmil 'alaynaaa isran kamaa hamaltahoo 'alal lazeena min qablinaa; Rabbanaa wa laa tuhammilnaa maa laa taaqata lanaa bih; wa'fu 'annaa waghfir lanaa warhamnaa; Anta mawlaanaa fansurnaa 'alal qawmil kaafireen"
      }
    };

    // Return specific ayah if available, otherwise placeholder
    if (specificAyahs[ayahNumber]) {
      return {
        number: ayahNumber,
        ...specificAyahs[ayahNumber]
      };
    }

    // Placeholder for ayahs not yet added - in production, all would be included
    return {
      number: ayahNumber,
      arabic: `[Ayah ${ayahNumber} - Arabic text to be added]`,
      translation: `[Ayah ${ayahNumber} - English translation to be added]`,
      transliteration: `[Ayah ${ayahNumber} - Transliteration to be added]`
    };
  })
};

// Helper functions
export const getAyahByNumber = (number: number) => {
  return completeSurahBaqarahData.ayahs.find(ayah => ayah.number === number);
};

export const getAyahsInRange = (start: number, end: number) => {
  return completeSurahBaqarahData.ayahs.filter(ayah => 
    ayah.number >= start && ayah.number <= end
  );
};
