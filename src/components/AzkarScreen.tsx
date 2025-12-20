import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useState } from 'react';

interface AzkarScreenProps {
  onBack: () => void;
  darkMode?: boolean;
}

interface Dhikr {
  id: number;
  title: string;
  arabic: string;
  transliteration: string;
  english: string;
  benefit: string;
  count?: number;
  category: string;
  reference?: string;
}

// Comprehensive Azkar collection - 30+ Du'as
const AZKAR_COLLECTION: Dhikr[] = [
  // Morning Azkar
  {
    id: 1,
    title: 'Morning Remembrance',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Asbahna wa asbahal-mulku lillah, walhamdulillah',
    english: 'We have entered the morning and the dominion belongs to Allah, and all praise is for Allah',
    benefit: 'Protection and blessings for the day',
    count: 1,
    category: 'Morning',
    reference: 'Muslim'
  },
  {
    id: 2,
    title: 'Ayat al-Kursi',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
    transliteration: 'Allahu la ilaha illa huwal-hayyul-qayyum',
    english: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence',
    benefit: 'Greatest verse in the Quran, protection from harm until evening',
    count: 1,
    category: 'Morning',
    reference: 'Bukhari'
  },
  {
    id: 3,
    title: 'Surah Al-Ikhlas',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ',
    transliteration: 'Qul huwa Allahu ahad, Allahus-samad',
    english: 'Say: He is Allah, the One. Allah, the Eternal Refuge',
    benefit: 'Equals one-third of the Quran in reward',
    count: 3,
    category: 'Morning',
    reference: 'Abu Dawud'
  },
  {
    id: 4,
    title: 'Surah Al-Falaq',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
    transliteration: 'Qul a\'udhu bi rabbil-falaq',
    english: 'Say: I seek refuge in the Lord of daybreak',
    benefit: 'Protection from evil',
    count: 3,
    category: 'Morning',
    reference: 'Abu Dawud'
  },
  {
    id: 5,
    title: 'Surah An-Nas',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    transliteration: 'Qul a\'udhu bi rabbin-nas',
    english: 'Say: I seek refuge in the Lord of mankind',
    benefit: 'Protection from whispers of evil',
    count: 3,
    category: 'Morning',
    reference: 'Abu Dawud'
  },
  {
    id: 6,
    title: 'Morning Protection',
    arabic: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ',
    transliteration: 'Asbahna \'ala fitratil-Islam',
    english: 'We have entered the morning upon the natural religion of Islam',
    benefit: 'Affirming faith in the morning',
    count: 1,
    category: 'Morning',
    reference: 'Ahmad'
  },

  // Evening Azkar
  {
    id: 7,
    title: 'Evening Remembrance',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Amsayna wa amsal-mulku lillah, walhamdulillah',
    english: 'We have entered the evening and the dominion belongs to Allah, and all praise is for Allah',
    benefit: 'Protection and blessings for the night',
    count: 1,
    category: 'Evening',
    reference: 'Muslim'
  },
  {
    id: 8,
    title: 'Evening Protection',
    arabic: 'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ',
    transliteration: 'Amsayna \'ala fitratil-Islam',
    english: 'We have entered the evening upon the natural religion of Islam',
    benefit: 'Affirming faith in the evening',
    count: 1,
    category: 'Evening',
    reference: 'Ahmad'
  },

  // After Prayer
  {
    id: 9,
    title: 'Tasbih',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    english: 'Glory be to Allah',
    benefit: 'Glorifying Allah, fills the scales with good deeds',
    count: 33,
    category: 'After Prayer',
    reference: 'Muslim'
  },
  {
    id: 10,
    title: 'Tahmid',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    english: 'All praise is due to Allah',
    benefit: 'Praising Allah, fills the scales',
    count: 33,
    category: 'After Prayer',
    reference: 'Muslim'
  },
  {
    id: 11,
    title: 'Takbir',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    english: 'Allah is the Greatest',
    benefit: 'Magnifying Allah, strengthens faith',
    count: 34,
    category: 'After Prayer',
    reference: 'Muslim'
  },
  {
    id: 12,
    title: 'Tahlil',
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    transliteration: 'La ilaha illallahu wahdahu la sharika lah',
    english: 'There is no deity except Allah, alone, without partner',
    benefit: 'Affirming Tawhid, sins forgiven even if like sea foam',
    count: 1,
    category: 'After Prayer',
    reference: 'Muslim'
  },

  // Before Sleep
  {
    id: 13,
    title: 'Before Sleep',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allahumma amutu wa ahya',
    english: 'In Your name O Allah, I die and I live',
    benefit: 'Protection during sleep',
    count: 1,
    category: 'Sleep',
    reference: 'Bukhari'
  },
  {
    id: 14,
    title: 'Sleeping Du\'a',
    arabic: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
    transliteration: 'Allahumma qini \'adhabaka yawma tab\'athu \'ibadak',
    english: 'O Allah, protect me from Your punishment on the Day You resurrect Your servants',
    benefit: 'Seeking protection from punishment',
    count: 3,
    category: 'Sleep',
    reference: 'Abu Dawud'
  },
  {
    id: 15,
    title: 'Wiping Hands',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    transliteration: 'Qul huwa Allahu ahad',
    english: 'Recite the three Quls and wipe over your body',
    benefit: 'Protection from all harm',
    count: 3,
    category: 'Sleep',
    reference: 'Bukhari'
  },

  // Upon Waking
  {
    id: 16,
    title: 'Upon Waking',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: 'Alhamdulillahil-ladhi ahyana ba\'da ma amatana wa ilayhin-nushur',
    english: 'Praise be to Allah who gave us life after death and to Him is the resurrection',
    benefit: 'Gratitude for new day',
    count: 1,
    category: 'Morning',
    reference: 'Bukhari'
  },

  // Daily Azkar
  {
    id: 17,
    title: 'Before Eating',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah',
    english: 'In the name of Allah',
    benefit: 'Blessing in food, Satan cannot share the meal',
    count: 1,
    category: 'Daily',
    reference: 'Muslim'
  },
  {
    id: 18,
    title: 'After Eating',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    transliteration: 'Alhamdulillahil-ladhi at\'amana wa saqana wa ja\'alana muslimin',
    english: 'Praise be to Allah who fed us, gave us drink, and made us Muslims',
    benefit: 'Gratitude for sustenance',
    count: 1,
    category: 'Daily',
    reference: 'Abu Dawud'
  },
  {
    id: 19,
    title: 'Entering Home',
    arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    transliteration: 'Bismillahi walajna, wa bismillahi kharajna, wa \'alallahi rabbina tawakkalna',
    english: 'In the name of Allah we enter, in the name of Allah we leave, and upon Allah our Lord we rely',
    benefit: 'Protection for home and family',
    count: 1,
    category: 'Daily',
    reference: 'Abu Dawud'
  },
  {
    id: 20,
    title: 'Leaving Home',
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'Bismillah, tawakkaltu \'alallah, la hawla wa la quwwata illa billah',
    english: 'In the name of Allah, I place my trust in Allah, there is no power nor strength except with Allah',
    benefit: 'Protection when going out, guided and protected',
    count: 1,
    category: 'Daily',
    reference: 'Abu Dawud'
  },
  {
    id: 21,
    title: 'Entering Masjid',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration: 'Allahumma iftah li abwaba rahmatik',
    english: 'O Allah, open for me the doors of Your mercy',
    benefit: 'Seeking Allah\'s mercy',
    count: 1,
    category: 'Daily',
    reference: 'Muslim'
  },
  {
    id: 22,
    title: 'Leaving Masjid',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    transliteration: 'Allahumma inni as\'aluka min fadlik',
    english: 'O Allah, I ask You from Your bounty',
    benefit: 'Seeking Allah\'s favor',
    count: 1,
    category: 'Daily',
    reference: 'Muslim'
  },
  {
    id: 23,
    title: 'Entering Bathroom',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    transliteration: 'Allahumma inni a\'udhu bika minal-khubuthi wal-khaba\'ith',
    english: 'O Allah, I seek refuge in You from male and female evil spirits',
    benefit: 'Protection from evil',
    count: 1,
    category: 'Daily',
    reference: 'Bukhari'
  },
  {
    id: 24,
    title: 'Leaving Bathroom',
    arabic: 'غُفْرَانَكَ',
    transliteration: 'Ghufranaka',
    english: 'I seek Your forgiveness',
    benefit: 'Seeking forgiveness',
    count: 1,
    category: 'Daily',
    reference: 'Abu Dawud'
  },
  {
    id: 25,
    title: 'When it Rains',
    arabic: 'اللَّهُمَّ صَيِّبًا نَافِعًا',
    transliteration: 'Allahumma sayyiban nafi\'a',
    english: 'O Allah, make it beneficial rain',
    benefit: 'Seeking beneficial rain',
    count: 1,
    category: 'Daily',
    reference: 'Bukhari'
  },
  {
    id: 26,
    title: 'Hearing Thunder',
    arabic: 'سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ',
    transliteration: 'Subhanal-ladhi yusabbihur-ra\'du bihamdihi wal-mala\'ikatu min khifatih',
    english: 'Glory be to Him whom the thunder glorifies with His praise, and the angels out of fear of Him',
    benefit: 'Protection from lightning',
    count: 1,
    category: 'Daily',
    reference: 'Malik'
  },
  {
    id: 27,
    title: 'Seeing New Moon',
    arabic: 'اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ',
    transliteration: 'Allahu akbar, Allahumma ahillahu \'alayna bil-amni wal-iman',
    english: 'Allah is the Greatest. O Allah, bring it over us with security and faith',
    benefit: 'Blessing for the new month',
    count: 1,
    category: 'Daily',
    reference: 'Tirmidhi'
  },
  {
    id: 28,
    title: 'When Sneezing',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    english: 'All praise is for Allah',
    benefit: 'Gratitude to Allah',
    count: 1,
    category: 'Daily',
    reference: 'Bukhari'
  },
  {
    id: 29,
    title: 'Reply to Sneeze',
    arabic: 'يَرْحَمُكَ اللَّهُ',
    transliteration: 'Yarhamukallah',
    english: 'May Allah have mercy on you',
    benefit: 'Supplication for the one who sneezed',
    count: 1,
    category: 'Daily',
    reference: 'Bukhari'
  },
  {
    id: 30,
    title: 'When Angry',
    arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    transliteration: 'A\'udhu billahi minash-shaytanir-rajim',
    english: 'I seek refuge in Allah from the accursed Satan',
    benefit: 'Calming anger',
    count: 1,
    category: 'Daily',
    reference: 'Bukhari'
  },
];

const CATEGORIES = ['All', 'Morning', 'Evening', 'After Prayer', 'Sleep', 'Daily'];

export function AzkarScreen({ onBack, darkMode = false }: AzkarScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [counters, setCounters] = useState<{ [key: number]: number }>({});

  const filteredAzkar = AZKAR_COLLECTION.filter(dhikr => 
    selectedCategory === 'All' || dhikr.category === selectedCategory
  );

  const handleIncrement = (id: number, maxCount: number) => {
    setCounters(prev => {
      const current = prev[id] || 0;
      return { ...prev, [id]: current < maxCount ? current + 1 : 0 };
    });
  };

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
          <Text style={styles.headerTitle}>Azkar & Du'a</Text>
          <Text style={styles.headerSubtitle}>
            {filteredAzkar.length} of 30 Remembrances
          </Text>
        </View>
      </View>

      {/* Category Filter */}
      <View style={[styles.filterSection, darkMode && styles.filterSectionDark]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
                darkMode && styles.categoryChipDark,
                selectedCategory === category && darkMode && styles.categoryChipActiveDark
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive,
                darkMode && styles.categoryTextDark
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Azkar List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredAzkar.map(dhikr => (
          <TouchableOpacity
            key={dhikr.id}
            style={cardStyle}
            onPress={() => setExpandedId(expandedId === dhikr.id ? null : dhikr.id)}
            activeOpacity={0.7}
          >
            {/* Title Row */}
            <View style={styles.titleRow}>
              <View style={styles.titleContainer}>
                <Text style={[styles.title, darkMode && styles.titleDark]}>
                  {dhikr.title}
                </Text>
                {dhikr.count && dhikr.count > 1 && (
                  <View style={styles.countBadge}>
                    <Text style={styles.countBadgeText}>×{dhikr.count}</Text>
                  </View>
                )}
              </View>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{dhikr.category}</Text>
              </View>
            </View>

            {/* Arabic */}
            <View style={styles.arabicContainer}>
              <Text style={[styles.arabicText, darkMode && styles.arabicTextDark]}>
                {dhikr.arabic}
              </Text>
            </View>

            {/* Transliteration */}
            <View style={styles.transliterationContainer}>
              <Text style={[styles.transliteration, darkMode && styles.transliterationDark]}>
                {dhikr.transliteration}
              </Text>
            </View>

            {/* English */}
            <View style={styles.englishContainer}>
              <Text style={[styles.englishText, darkMode && styles.englishTextDark]}>
                "{dhikr.english}"
              </Text>
            </View>

            {/* Counter */}
            {dhikr.count && dhikr.count > 1 && (
              <View style={styles.counterSection}>
                <TouchableOpacity
                  style={[
                    styles.counterButton,
                    counters[dhikr.id] === dhikr.count && styles.counterButtonComplete
                  ]}
                  onPress={() => handleIncrement(dhikr.id, dhikr.count!)}
                >
                  <Text style={styles.counterButtonText}>
                    {counters[dhikr.id] || 0} / {dhikr.count}
                  </Text>
                  <Text style={styles.counterIcon}>
                    {counters[dhikr.id] === dhikr.count ? '✓' : '👆'}
                  </Text>
                </TouchableOpacity>
                {counters[dhikr.id] === dhikr.count && (
                  <Text style={styles.completedText}>✓ Completed! May Allah accept it</Text>
                )}
              </View>
            )}

            {/* Expanded Details */}
            {expandedId === dhikr.id && (
              <View style={[styles.benefit, darkMode && styles.benefitDark]}>
                <View style={styles.benefitHeader}>
                  <Text style={styles.benefitIcon}>💡</Text>
                  <Text style={[styles.benefitLabel, darkMode && styles.benefitLabelDark]}>
                    Benefit:
                  </Text>
                </View>
                <Text style={[styles.benefitText, darkMode && styles.benefitTextDark]}>
                  {dhikr.benefit}
                </Text>
                {dhikr.reference && (
                  <View style={styles.referenceContainer}>
                    <Text style={[styles.referenceText, darkMode && styles.referenceTextDark]}>
                      📚 Reference: {dhikr.reference}
                    </Text>
                  </View>
                )}
              </View>
            )}

            {/* Expand Indicator */}
            <View style={styles.expandIndicatorContainer}>
              <View style={styles.expandLine} />
              <Text style={[styles.expandIndicator, darkMode && styles.expandIndicatorDark]}>
                {expandedId === dhikr.id ? '▲ Tap to collapse' : '▼ Tap for benefit'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.footer}>
          <Text style={[styles.footerText, darkMode && styles.footerTextDark]}>
            🤲 30 Daily Remembrances from Authentic Sources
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
    backgroundColor: '#f3e8ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  backIcon: {
    fontSize: 24,
    color: '#7c3aed',
    fontWeight: 'bold',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  filterSection: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  filterSectionDark: {
    backgroundColor: '#1f2937',
    borderBottomColor: '#374151',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  categoryChipDark: {
    backgroundColor: '#374151',
    borderColor: '#4b5563',
  },
  categoryChipActive: {
    backgroundColor: '#7c3aed',
    borderColor: '#7c3aed',
  },
  categoryChipActiveDark: {
    backgroundColor: '#8b5cf6',
    borderColor: '#8b5cf6',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  categoryTextDark: {
    color: '#9ca3af',
  },
  categoryTextActive: {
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
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  titleDark: {
    color: '#a78bfa',
  },
  countBadge: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  countBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#92400e',
  },
  categoryBadge: {
    backgroundColor: '#f3e8ff',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b21a8',
  },
  arabicContainer: {
    marginBottom: 12,
    paddingVertical: 8,
  },
  arabicText: {
    fontSize: 24,
    lineHeight: 42,
    color: '#7c3aed',
    textAlign: 'right',
    fontWeight: '500',
  },
  arabicTextDark: {
    color: '#a78bfa',
  },
  transliterationContainer: {
    marginBottom: 12,
    paddingLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#c4b5fd',
  },
  transliteration: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#6b7280',
    lineHeight: 24,
  },
  transliterationDark: {
    color: '#9ca3af',
  },
  englishContainer: {
    marginBottom: 16,
    backgroundColor: '#faf5ff',
    padding: 12,
    borderRadius: 8,
  },
  englishText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#374151',
    fontStyle: 'italic',
  },
  englishTextDark: {
    color: '#d1d5db',
  },
  counterSection: {
    alignItems: 'center',
    marginVertical: 16,
  },
  counterButton: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  counterButtonComplete: {
    backgroundColor: '#059669',
  },
  counterButtonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  counterIcon: {
    fontSize: 22,
  },
  completedText: {
    color: '#059669',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
  },
  benefit: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  benefitDark: {
    borderTopColor: '#374151',
  },
  benefitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  benefitIcon: {
    fontSize: 16,
  },
  benefitLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  benefitLabelDark: {
    color: '#9ca3af',
  },
  benefitText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 22,
  },
  benefitTextDark: {
    color: '#d1d5db',
  },
  referenceContainer: {
    marginTop: 8,
    backgroundColor: '#eff6ff',
    padding: 8,
    borderRadius: 6,
  },
  referenceText: {
    fontSize: 12,
    color: '#1e40af',
    fontWeight: '500',
  },
  referenceTextDark: {
    color: '#60a5fa',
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
