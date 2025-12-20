import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput } from 'react-native';
import { useState } from 'react';

interface QuranDictionaryProps {
  onBack: () => void;
  darkMode?: boolean;
}

interface DictionaryWord {
  arabic: string;
  transliteration: string;
  english: string;
  meaning: string;
  examples?: string[];
  category?: string;
}

// Sample Quranic words dictionary
const QURAN_WORDS: DictionaryWord[] = [
  {
    arabic: 'الله',
    transliteration: 'Allah',
    english: 'God',
    meaning: 'The One and Only God, The Creator of all things',
    category: 'Names of Allah',
    examples: ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ']
  },
  {
    arabic: 'الرحمن',
    transliteration: 'Ar-Rahman',
    english: 'The Most Merciful',
    meaning: 'The Most Gracious, The Beneficent',
    category: 'Names of Allah',
    examples: ['الرَّحْمَٰنِ الرَّحِيمِ']
  },
  {
    arabic: 'الرحيم',
    transliteration: 'Ar-Raheem',
    english: 'The Most Compassionate',
    meaning: 'The Most Merciful, The Especially Merciful',
    category: 'Names of Allah',
    examples: ['الرَّحْمَٰنِ الرَّحِيمِ']
  },
  {
    arabic: 'صلاة',
    transliteration: 'Salah',
    english: 'Prayer',
    meaning: 'The ritual prayer performed five times daily',
    category: 'Worship',
    examples: ['وَأَقِيمُوا الصَّلَاةَ']
  },
  {
    arabic: 'زكاة',
    transliteration: 'Zakah',
    english: 'Charity',
    meaning: 'Obligatory charity, purification of wealth',
    category: 'Worship',
    examples: ['وَآتُوا الزَّكَاةَ']
  },
  {
    arabic: 'صوم',
    transliteration: 'Sawm',
    english: 'Fasting',
    meaning: 'Abstaining from food, drink, and other acts from dawn to sunset',
    category: 'Worship',
    examples: ['كُتِبَ عَلَيْكُمُ الصِّيَامُ']
  },
  {
    arabic: 'حج',
    transliteration: 'Hajj',
    english: 'Pilgrimage',
    meaning: 'The annual Islamic pilgrimage to Mecca',
    category: 'Worship',
    examples: ['وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ']
  },
  {
    arabic: 'إيمان',
    transliteration: 'Iman',
    english: 'Faith',
    meaning: 'Belief, faith in Allah and His messengers',
    category: 'Faith',
    examples: ['الَّذِينَ آمَنُوا']
  },
  {
    arabic: 'كفر',
    transliteration: 'Kufr',
    english: 'Disbelief',
    meaning: 'Rejection of faith, disbelief in Allah',
    category: 'Faith',
    examples: ['وَالَّذِينَ كَفَرُوا']
  },
  {
    arabic: 'جنة',
    transliteration: 'Jannah',
    english: 'Paradise',
    meaning: 'The eternal garden of bliss, Heaven',
    category: 'Hereafter',
    examples: ['جَنَّاتٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ']
  },
  {
    arabic: 'نار',
    transliteration: 'Nar',
    english: 'Fire',
    meaning: 'Hellfire, the punishment in the Hereafter',
    category: 'Hereafter',
    examples: ['وَاتَّقُوا النَّارَ']
  },
  {
    arabic: 'قرآن',
    transliteration: 'Quran',
    english: 'Quran',
    meaning: 'The holy book revealed to Prophet Muhammad ﷺ',
    category: 'Scripture',
    examples: ['إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا']
  },
  {
    arabic: 'رسول',
    transliteration: 'Rasul',
    english: 'Messenger',
    meaning: 'A prophet sent by Allah with a message',
    category: 'Prophets',
    examples: ['مُّحَمَّدٌ رَّسُولُ اللَّهِ']
  },
  {
    arabic: 'نبي',
    transliteration: 'Nabi',
    english: 'Prophet',
    meaning: 'A person chosen by Allah to receive revelation',
    category: 'Prophets',
    examples: ['خَاتَمَ النَّبِيِّينَ']
  },
  {
    arabic: 'توبة',
    transliteration: 'Tawbah',
    english: 'Repentance',
    meaning: 'Turning back to Allah, seeking forgiveness',
    category: 'Actions',
    examples: ['وَتُوبُوا إِلَى اللَّهِ']
  },
  {
    arabic: 'صبر',
    transliteration: 'Sabr',
    english: 'Patience',
    meaning: 'Patience, perseverance, steadfastness',
    category: 'Virtues',
    examples: ['وَاصْبِرْ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ']
  },
  {
    arabic: 'شكر',
    transliteration: 'Shukr',
    english: 'Gratitude',
    meaning: 'Thankfulness, appreciation to Allah',
    category: 'Virtues',
    examples: ['وَاشْكُرُوا لِلَّهِ']
  },
  {
    arabic: 'تقوى',
    transliteration: 'Taqwa',
    english: 'God-consciousness',
    meaning: 'Piety, fear of Allah, righteousness',
    category: 'Virtues',
    examples: ['وَاتَّقُوا اللَّهَ']
  },
  {
    arabic: 'رحمة',
    transliteration: 'Rahmah',
    english: 'Mercy',
    meaning: 'Compassion, mercy from Allah',
    category: 'Attributes',
    examples: ['رَحْمَةً لِّلْعَالَمِينَ']
  },
  {
    arabic: 'هدى',
    transliteration: 'Huda',
    english: 'Guidance',
    meaning: 'Divine guidance, the right path',
    category: 'Guidance',
    examples: ['هُدًى لِّلْمُتَّقِينَ']
  },
];

export function QuranDictionary({ onBack, darkMode = false }: QuranDictionaryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(QURAN_WORDS.map(w => w.category).filter(Boolean)));

  const filteredWords = QURAN_WORDS.filter(word => {
    const matchesSearch = !searchQuery || 
      word.arabic.includes(searchQuery) ||
      word.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
      word.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
      word.meaning.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || word.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  const cardStyle = [
    styles.card,
    darkMode ? styles.cardDark : styles.cardLight
  ];

  const textStyle = [
    styles.text,
    darkMode ? styles.textDark : styles.textLight
  ];

  return (
    <View style={containerStyle}>
      {/* Header */}
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Quran Dictionary</Text>
          <Text style={styles.headerSubtitle}>
            {filteredWords.length} words
          </Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={[styles.searchContainer, darkMode && styles.searchContainerDark]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            placeholder="Search Arabic, English, or transliteration..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[
              styles.searchInput,
              darkMode && styles.searchInputDark
            ]}
            placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Category Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          <TouchableOpacity
            style={[
              styles.categoryChip,
              !selectedCategory && styles.categoryChipActive,
              darkMode && styles.categoryChipDark,
              !selectedCategory && darkMode && styles.categoryChipActiveDark
            ]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={[
              styles.categoryText,
              !selectedCategory && styles.categoryTextActive,
              darkMode && styles.categoryTextDark
            ]}>
              All
            </Text>
          </TouchableOpacity>
          {categories.map(category => (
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

      {/* Words List */}
      <ScrollView style={styles.content}>
        {filteredWords.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📖</Text>
            <Text style={[styles.emptyText, darkMode && styles.emptyTextDark]}>
              No words found
            </Text>
            <Text style={[styles.emptySubtext, darkMode && styles.emptySubtextDark]}>
              Try a different search term
            </Text>
          </View>
        ) : (
          filteredWords.map((word, index) => (
            <View key={index} style={cardStyle}>
              {/* Arabic Word */}
              <Text style={[styles.arabicWord, darkMode && styles.arabicWordDark]}>
                {word.arabic}
              </Text>
              
              {/* Transliteration */}
              <Text style={[styles.transliteration, darkMode && styles.transliterationDark]}>
                {word.transliteration}
              </Text>
              
              {/* English */}
              <Text style={[styles.english, darkMode && styles.englishDark]}>
                {word.english}
              </Text>
              
              {/* Meaning */}
              <Text style={[styles.meaning, darkMode && styles.meaningDark]}>
                {word.meaning}
              </Text>
              
              {/* Category Badge */}
              {word.category && (
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{word.category}</Text>
                </View>
              )}
              
              {/* Examples */}
              {word.examples && word.examples.length > 0 && (
                <View style={styles.examplesContainer}>
                  <Text style={[styles.examplesLabel, darkMode && styles.examplesLabelDark]}>
                    Example:
                  </Text>
                  {word.examples.map((example, i) => (
                    <Text key={i} style={[styles.exampleText, darkMode && styles.exampleTextDark]}>
                      {example}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          ))
        )}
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
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  backIcon: {
    fontSize: 24,
    color: '#059669',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#059669',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  searchSection: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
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
    fontSize: 16,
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
  categoryScroll: {
    flexDirection: 'row',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  categoryChipDark: {
    backgroundColor: '#374151',
  },
  categoryChipActive: {
    backgroundColor: '#059669',
  },
  categoryChipActiveDark: {
    backgroundColor: '#10b981',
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
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  cardLight: {
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
  },
  cardDark: {
    backgroundColor: '#1f2937',
    borderColor: '#374151',
  },
  arabicWord: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
    textAlign: 'right',
  },
  arabicWordDark: {
    color: '#10b981',
  },
  transliteration: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  transliterationDark: {
    color: '#d1d5db',
  },
  english: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6b7280',
    marginBottom: 8,
  },
  englishDark: {
    color: '#9ca3af',
  },
  meaning: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 12,
  },
  meaningDark: {
    color: '#d1d5db',
  },
  categoryBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1e40af',
  },
  examplesContainer: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  examplesLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 4,
  },
  examplesLabelDark: {
    color: '#9ca3af',
  },
  exampleText: {
    fontSize: 18,
    color: '#059669',
    textAlign: 'right',
    marginTop: 4,
  },
  exampleTextDark: {
    color: '#10b981',
  },
  text: {
    fontSize: 14,
  },
  textLight: {
    color: '#374151',
  },
  textDark: {
    color: '#d1d5db',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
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
  },
  emptySubtextDark: {
    color: '#9ca3af',
  },
});
