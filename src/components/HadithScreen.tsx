import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput } from 'react-native';
import { useState } from 'react';

interface HadithScreenProps {
  onBack: () => void;
  darkMode?: boolean;
}

interface Hadith {
  id: number;
  arabic: string;
  english: string;
  narrator: string;
  collection: string;
  book: string;
  number: string;
  grade?: string;
  theme?: string;
}

// Comprehensive Hadith collection - 40 Hadith
const HADITH_COLLECTION: Hadith[] = [
  {
    id: 1,
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    english: 'Actions are judged by intentions, and everyone will get what was intended. Whoever emigrates for the sake of Allah and His Messenger, then his emigration is for Allah and His Messenger.',
    narrator: 'Umar ibn Al-Khattab',
    collection: 'Sahih Bukhari',
    book: 'Book of Revelation',
    number: '1',
    grade: 'Sahih',
    theme: 'Intention'
  },
  {
    id: 2,
    arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    english: 'Whoever believes in Allah and the Last Day should speak good or remain silent.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Bukhari',
    book: 'Book of Good Manners',
    number: '6018',
    grade: 'Sahih',
    theme: 'Speech'
  },
  {
    id: 3,
    arabic: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
    english: 'A Muslim is one from whose tongue and hand the Muslims are safe.',
    narrator: 'Abdullah ibn Amr',
    collection: 'Sahih Bukhari',
    book: 'Book of Faith',
    number: '10',
    grade: 'Sahih',
    theme: 'Character'
  },
  {
    id: 4,
    arabic: 'الدِّينُ النَّصِيحَةُ',
    english: 'Religion is sincerity and sincere advice.',
    narrator: 'Tamim ad-Dari',
    collection: 'Sahih Muslim',
    book: 'Book of Faith',
    number: '55',
    grade: 'Sahih',
    theme: 'Sincerity'
  },
  {
    id: 5,
    arabic: 'مَنْ غَشَّنَا فَلَيْسَ مِنَّا',
    english: 'Whoever deceives us is not one of us.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Faith',
    number: '101',
    grade: 'Sahih',
    theme: 'Honesty'
  },
  {
    id: 6,
    arabic: 'لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
    english: 'None of you truly believes until he loves for his brother what he loves for himself.',
    narrator: 'Anas ibn Malik',
    collection: 'Sahih Bukhari',
    book: 'Book of Faith',
    number: '13',
    grade: 'Sahih',
    theme: 'Brotherhood'
  },
  {
    id: 7,
    arabic: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ',
    english: 'The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Destiny',
    number: '2664',
    grade: 'Sahih',
    theme: 'Strength'
  },
  {
    id: 8,
    arabic: 'مَن صَلَّى الصُّبْحَ فَهُوَ فِي ذِمَّةِ اللَّهِ',
    english: 'Whoever prays Fajr is under the protection of Allah.',
    narrator: 'Jundub ibn Abdullah',
    collection: 'Sahih Muslim',
    book: 'Book of Prayer',
    number: '657',
    grade: 'Sahih',
    theme: 'Prayer'
  },
  {
    id: 9,
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    english: 'The best among you are those who learn the Quran and teach it.',
    narrator: 'Uthman ibn Affan',
    collection: 'Sahih Bukhari',
    book: 'Book of Virtues of the Quran',
    number: '5027',
    grade: 'Sahih',
    theme: 'Knowledge'
  },
  {
    id: 10,
    arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ',
    english: 'Your smile in the face of your brother is charity.',
    narrator: 'Abu Dharr',
    collection: 'Jami at-Tirmidhi',
    book: 'Book of Good Manners',
    number: '1956',
    grade: 'Hasan',
    theme: 'Kindness'
  },
  {
    id: 11,
    arabic: 'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ',
    english: 'The merciful will be shown mercy by the Most Merciful. Be merciful to those on earth and the One in the heavens will have mercy upon you.',
    narrator: 'Abdullah ibn Amr',
    collection: 'Jami at-Tirmidhi',
    book: 'Book of Righteousness',
    number: '1924',
    grade: 'Sahih',
    theme: 'Mercy'
  },
  {
    id: 12,
    arabic: 'مَنْ لَا يَرْحَمْ لَا يُرْحَمْ',
    english: 'Whoever does not show mercy will not be shown mercy.',
    narrator: 'Jarir ibn Abdullah',
    collection: 'Sahih Bukhari',
    book: 'Book of Manners',
    number: '5997',
    grade: 'Sahih',
    theme: 'Mercy'
  },
  {
    id: 13,
    arabic: 'الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا',
    english: 'The believer to another believer is like a building whose different parts enforce each other.',
    narrator: 'Abu Musa Al-Ashari',
    collection: 'Sahih Bukhari',
    book: 'Book of Manners',
    number: '6026',
    grade: 'Sahih',
    theme: 'Unity'
  },
  {
    id: 14,
    arabic: 'مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ كَمَثَلِ الْجَسَدِ',
    english: 'The example of the believers in their affection, mercy, and compassion for each other is that of a body. When any limb aches, the whole body reacts with sleeplessness and fever.',
    narrator: 'Nu\'man ibn Bashir',
    collection: 'Sahih Muslim',
    book: 'Book of Virtue',
    number: '2586',
    grade: 'Sahih',
    theme: 'Unity'
  },
  {
    id: 15,
    arabic: 'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا',
    english: 'Whoever relieves a believer\'s distress of the distressful aspects of this world, Allah will rescue him from a difficulty of the difficulties of the Hereafter.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Remembrance',
    number: '2699',
    grade: 'Sahih',
    theme: 'Helping Others'
  },
  {
    id: 16,
    arabic: 'لَا تَحَاسَدُوا وَلَا تَبَاغَضُوا وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا',
    english: 'Do not envy one another, do not hate one another, and be servants of Allah as brothers.',
    narrator: 'Anas ibn Malik',
    collection: 'Sahih Muslim',
    book: 'Book of Virtue',
    number: '2559',
    grade: 'Sahih',
    theme: 'Brotherhood'
  },
  {
    id: 17,
    arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ',
    english: 'Whoever believes in Allah and the Last Day should honor his guest.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Bukhari',
    book: 'Book of Good Manners',
    number: '6019',
    grade: 'Sahih',
    theme: 'Hospitality'
  },
  {
    id: 18,
    arabic: 'الْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ',
    english: 'Modesty is a branch of faith.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Faith',
    number: '35',
    grade: 'Sahih',
    theme: 'Modesty'
  },
  {
    id: 19,
    arabic: 'الْمُؤْمِنُ مَرْآةُ الْمُؤْمِنِ',
    english: 'The believer is a mirror to the believer.',
    narrator: 'Abu Hurairah',
    collection: 'Sunan Abi Dawud',
    book: 'Book of Manners',
    number: '4918',
    grade: 'Hasan',
    theme: 'Brotherhood'
  },
  {
    id: 20,
    arabic: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ',
    english: 'Fear Allah wherever you are, and follow up a bad deed with a good one and it will wipe it out, and behave well towards people.',
    narrator: 'Abu Dharr & Mu\'adh ibn Jabal',
    collection: 'Jami at-Tirmidhi',
    book: 'Book of Righteousness',
    number: '1987',
    grade: 'Hasan',
    theme: 'Taqwa'
  },
  {
    id: 21,
    arabic: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
    english: 'Purity is half of faith.',
    narrator: 'Abu Malik Al-Ashari',
    collection: 'Sahih Muslim',
    book: 'Book of Purification',
    number: '223',
    grade: 'Sahih',
    theme: 'Purity'
  },
  {
    id: 22,
    arabic: 'الصَّلَاةُ نُورٌ',
    english: 'Prayer is light.',
    narrator: 'Abu Malik Al-Ashari',
    collection: 'Sahih Muslim',
    book: 'Book of Purification',
    number: '223',
    grade: 'Sahih',
    theme: 'Prayer'
  },
  {
    id: 23,
    arabic: 'الصَّبْرُ ضِيَاءٌ',
    english: 'Patience is illumination.',
    narrator: 'Abu Malik Al-Ashari',
    collection: 'Sahih Muslim',
    book: 'Book of Purification',
    number: '223',
    grade: 'Sahih',
    theme: 'Patience'
  },
  {
    id: 24,
    arabic: 'الْقُرْآنُ حُجَّةٌ لَكَ أَوْ عَلَيْكَ',
    english: 'The Quran is a proof for you or against you.',
    narrator: 'Abu Malik Al-Ashari',
    collection: 'Sahih Muslim',
    book: 'Book of Purification',
    number: '223',
    grade: 'Sahih',
    theme: 'Quran'
  },
  {
    id: 25,
    arabic: 'كُلُّ النَّاسِ يَغْدُو فَبَائِعٌ نَفْسَهُ فَمُعْتِقُهَا أَوْ مُوبِقُهَا',
    english: 'All people go out early in the morning and sell themselves, thereby setting themselves free or destroying themselves.',
    narrator: 'Abu Malik Al-Ashari',
    collection: 'Sahih Muslim',
    book: 'Book of Purification',
    number: '223',
    grade: 'Sahih',
    theme: 'Accountability'
  },
  {
    id: 26,
    arabic: 'مَنْ رَأَى مِنْكُمْ مُنْكَرًا فَلْيُغَيِّرْهُ بِيَدِهِ',
    english: 'Whoever among you sees an evil, let him change it with his hand; if he cannot, then with his tongue; if he cannot, then with his heart, and that is the weakest of faith.',
    narrator: 'Abu Sa\'id Al-Khudri',
    collection: 'Sahih Muslim',
    book: 'Book of Faith',
    number: '49',
    grade: 'Sahih',
    theme: 'Justice'
  },
  {
    id: 27,
    arabic: 'الْمُسْلِمُ أَخُو الْمُسْلِمِ لَا يَظْلِمُهُ وَلَا يُسْلِمُهُ',
    english: 'A Muslim is the brother of a Muslim. He neither oppresses him nor humiliates him nor looks down upon him.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Virtue',
    number: '2564',
    grade: 'Sahih',
    theme: 'Brotherhood'
  },
  {
    id: 28,
    arabic: 'لَا تَغْضَبْ',
    english: 'Do not get angry.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Bukhari',
    book: 'Book of Manners',
    number: '6116',
    grade: 'Sahih',
    theme: 'Anger Management'
  },
  {
    id: 29,
    arabic: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
    english: 'The strong person is not the one who can wrestle someone else down. The strong person is the one who can control himself when he is angry.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Bukhari',
    book: 'Book of Manners',
    number: '6114',
    grade: 'Sahih',
    theme: 'Self-Control'
  },
  {
    id: 30,
    arabic: 'إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا',
    english: 'Indeed Allah is Pure and accepts only that which is pure.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Zakat',
    number: '1015',
    grade: 'Sahih',
    theme: 'Purity'
  },
  {
    id: 31,
    arabic: 'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
    english: 'Indeed Allah does not look at your appearance or wealth, but He looks at your hearts and actions.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Virtue',
    number: '2564',
    grade: 'Sahih',
    theme: 'Sincerity'
  },
  {
    id: 32,
    arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
    english: 'Whoever travels a path in search of knowledge, Allah will make easy for him a path to Paradise.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Remembrance',
    number: '2699',
    grade: 'Sahih',
    theme: 'Knowledge'
  },
  {
    id: 33,
    arabic: 'مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ',
    english: 'Whoever Allah wishes good for, He gives him understanding of the religion.',
    narrator: 'Mu\'awiyah',
    collection: 'Sahih Bukhari',
    book: 'Book of Knowledge',
    number: '71',
    grade: 'Sahih',
    theme: 'Knowledge'
  },
  {
    id: 34,
    arabic: 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
    english: 'A good word is charity.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Bukhari',
    book: 'Book of Jihad',
    number: '2989',
    grade: 'Sahih',
    theme: 'Kindness'
  },
  {
    id: 35,
    arabic: 'اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ',
    english: 'Protect yourself from the Fire, even with half a date (in charity).',
    narrator: 'Adi ibn Hatim',
    collection: 'Sahih Bukhari',
    book: 'Book of Zakat',
    number: '1417',
    grade: 'Sahih',
    theme: 'Charity'
  },
  {
    id: 36,
    arabic: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ',
    english: 'The strong believer is better and more beloved to Allah than the weak believer.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Destiny',
    number: '2664',
    grade: 'Sahih',
    theme: 'Strength'
  },
  {
    id: 37,
    arabic: 'احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ',
    english: 'Be eager for what benefits you, seek help from Allah, and do not be incapacitated.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Destiny',
    number: '2664',
    grade: 'Sahih',
    theme: 'Determination'
  },
  {
    id: 38,
    arabic: 'وَإِنْ أَصَابَكَ شَيْءٌ فَلَا تَقُلْ لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا',
    english: 'If something befalls you, do not say: If only I had done such and such. Rather say: Allah has decreed and what He wills, He does.',
    narrator: 'Abu Hurairah',
    collection: 'Sahih Muslim',
    book: 'Book of Destiny',
    number: '2664',
    grade: 'Sahih',
    theme: 'Acceptance'
  },
  {
    id: 39,
    arabic: 'عَجَبًا لِأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ',
    english: 'How wonderful is the affair of the believer, for his affairs are all good. If something good happens to him, he is grateful, and if something bad happens, he is patient.',
    narrator: 'Suhaib',
    collection: 'Sahih Muslim',
    book: 'Book of Asceticism',
    number: '2999',
    grade: 'Sahih',
    theme: 'Contentment'
  },
  {
    id: 40,
    arabic: 'مَنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ',
    english: 'Part of the perfection of one\'s Islam is his leaving that which does not concern him.',
    narrator: 'Abu Hurairah',
    collection: 'Jami at-Tirmidhi',
    book: 'Book of Asceticism',
    number: '2318',
    grade: 'Hasan',
    theme: 'Focus'
  },
];

const COLLECTIONS = ['All', 'Sahih Bukhari', 'Sahih Muslim', 'Jami at-Tirmidhi', 'Sunan Abi Dawud'];

export function HadithScreen({ onBack, darkMode = false }: HadithScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredHadith = HADITH_COLLECTION.filter(hadith => {
    const matchesSearch = !searchQuery || 
      hadith.arabic.includes(searchQuery) ||
      hadith.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hadith.narrator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hadith.theme?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCollection = selectedCollection === 'All' || hadith.collection === selectedCollection;
    
    return matchesSearch && matchesCollection;
  });

  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  const cardStyle = [
    styles.card,
    darkMode ? styles.cardDark : styles.cardLight
  ];

  return (
    <View style={containerStyle}>
      {/* Header */}
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Hadith Collection</Text>
          <Text style={styles.headerSubtitle}>
            {filteredHadith.length} of 40 Hadith
          </Text>
        </View>
      </View>

      {/* Search & Filter */}
      <View style={[styles.searchSection, darkMode && styles.searchSectionDark]}>
        <View style={[styles.searchContainer, darkMode && styles.searchContainerDark]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            placeholder="Search hadith, narrator, or theme..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[styles.searchInput, darkMode && styles.searchInputDark]}
            placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {COLLECTIONS.map(collection => (
            <TouchableOpacity
              key={collection}
              style={[
                styles.filterChip,
                selectedCollection === collection && styles.filterChipActive,
                darkMode && styles.filterChipDark,
                selectedCollection === collection && darkMode && styles.filterChipActiveDark
              ]}
              onPress={() => setSelectedCollection(collection)}
            >
              <Text style={[
                styles.filterText,
                selectedCollection === collection && styles.filterTextActive,
                darkMode && styles.filterTextDark
              ]}>
                {collection}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Hadith List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredHadith.map(hadith => (
          <TouchableOpacity
            key={hadith.id}
            style={cardStyle}
            onPress={() => setExpandedId(expandedId === hadith.id ? null : hadith.id)}
            activeOpacity={0.7}
          >
            {/* Hadith Number Badge */}
            <View style={styles.numberBadge}>
              <Text style={styles.numberText}>#{hadith.id}</Text>
            </View>

            {/* Arabic Text */}
            <View style={styles.arabicContainer}>
              <Text style={[styles.arabicText, darkMode && styles.arabicTextDark]}>
                {hadith.arabic}
              </Text>
            </View>

            {/* English Translation */}
            <View style={styles.englishContainer}>
              <Text style={[styles.englishText, darkMode && styles.englishTextDark]}>
                "{hadith.english}"
              </Text>
            </View>

            {/* Metadata Row */}
            <View style={styles.metadataRow}>
              <View style={styles.narratorBadge}>
                <Text style={styles.narratorIcon}>📖</Text>
                <Text style={styles.narratorText}>{hadith.narrator}</Text>
              </View>
              {hadith.theme && (
                <View style={styles.themeBadge}>
                  <Text style={styles.themeText}>{hadith.theme}</Text>
                </View>
              )}
            </View>

            {/* Grade Badge */}
            {hadith.grade && (
              <View style={[
                styles.gradeBadge,
                hadith.grade === 'Sahih' ? styles.gradeSahih : styles.gradeHasan
              ]}>
                <Text style={styles.gradeIcon}>✓</Text>
                <Text style={styles.gradeText}>{hadith.grade}</Text>
              </View>
            )}

            {/* Expanded Details */}
            {expandedId === hadith.id && (
              <View style={[styles.details, darkMode && styles.detailsDark]}>
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, darkMode && styles.detailLabelDark]}>
                    Collection:
                  </Text>
                  <Text style={[styles.detailValue, darkMode && styles.detailValueDark]}>
                    {hadith.collection}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, darkMode && styles.detailLabelDark]}>
                    Book:
                  </Text>
                  <Text style={[styles.detailValue, darkMode && styles.detailValueDark]}>
                    {hadith.book}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, darkMode && styles.detailLabelDark]}>
                    Number:
                  </Text>
                  <Text style={[styles.detailValue, darkMode && styles.detailValueDark]}>
                    {hadith.number}
                  </Text>
                </View>
              </View>
            )}

            {/* Expand Indicator */}
            <View style={styles.expandIndicatorContainer}>
              <View style={styles.expandLine} />
              <Text style={[styles.expandIndicator, darkMode && styles.expandIndicatorDark]}>
                {expandedId === hadith.id ? '▲ Tap to collapse' : '▼ Tap for details'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {filteredHadith.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={[styles.emptyText, darkMode && styles.emptyTextDark]}>
              No hadith found
            </Text>
            <Text style={[styles.emptySubtext, darkMode && styles.emptySubtextDark]}>
              Try a different search term or collection
            </Text>
          </View>
        )}

        <View style={styles.footer}>
          <Text style={[styles.footerText, darkMode && styles.footerTextDark]}>
            📚 40 Authentic Hadith from Major Collections
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerLight: {
    backgroundColor: '#f9fafb',
  },
  containerDark: {
    backgroundColor: '#111827',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerDark: {
    backgroundColor: '#1f2937',
    borderBottomColor: '#374151',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  backIcon: {
    fontSize: 24,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  searchSection: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  searchSectionDark: {
    backgroundColor: '#1f2937',
    borderBottomColor: '#374151',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchContainerDark: {
    backgroundColor: '#374151',
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 15,
    color: '#374151',
  },
  searchInputDark: {
    color: '#d1d5db',
  },
  clearIcon: {
    fontSize: 18,
    color: '#6b7280',
    padding: 4,
  },
  filterScroll: {
    flexDirection: 'row',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterChipDark: {
    backgroundColor: '#374151',
    borderColor: '#4b5563',
  },
  filterChipActive: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  filterChipActiveDark: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  filterTextDark: {
    color: '#9ca3af',
  },
  filterTextActive: {
    color: '#ffffff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardLight: {
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
  },
  cardDark: {
    backgroundColor: '#1f2937',
    borderColor: '#374151',
  },
  numberBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  numberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  arabicContainer: {
    marginBottom: 16,
    paddingRight: 60,
  },
  arabicText: {
    fontSize: 22,
    lineHeight: 38,
    color: '#2563eb',
    textAlign: 'right',
    fontWeight: '500',
  },
  arabicTextDark: {
    color: '#60a5fa',
  },
  englishContainer: {
    marginBottom: 16,
    paddingLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#2563eb',
  },
  englishText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#374151',
    fontStyle: 'italic',
  },
  englishTextDark: {
    color: '#d1d5db',
  },
  metadataRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  narratorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  narratorIcon: {
    fontSize: 14,
  },
  narratorText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e40af',
  },
  themeBadge: {
    backgroundColor: '#f3e8ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  themeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b21a8',
  },
  gradeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
    marginBottom: 12,
  },
  gradeSahih: {
    backgroundColor: '#d1fae5',
  },
  gradeHasan: {
    backgroundColor: '#fef3c7',
  },
  gradeIcon: {
    fontSize: 14,
  },
  gradeText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  details: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  detailsDark: {
    borderTopColor: '#374151',
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    width: 100,
  },
  detailLabelDark: {
    color: '#9ca3af',
  },
  detailValue: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
  },
  detailValueDark: {
    color: '#d1d5db',
  },
  expandIndicatorContainer: {
    marginTop: 12,
    alignItems: 'center',
  },
  expandLine: {
    width: 40,
    height: 2,
    backgroundColor: '#e5e7eb',
    borderRadius: 1,
    marginBottom: 8,
  },
  expandIndicator: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
  expandIndicatorDark: {
    color: '#6b7280',
  },
  emptyState: {
    alignItems: 'center',
    padding: 60,
    marginTop: 40,
  },
  emptyIcon: {
    fontSize: 72,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  emptyTextDark: {
    color: '#d1d5db',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  emptySubtextDark: {
    color: '#9ca3af',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#6b7280',
    fontStyle: 'italic',
  },
  footerTextDark: {
    color: '#9ca3af',
  },
});
