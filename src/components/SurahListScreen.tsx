import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, SafeAreaView } from 'react-native';
import { getAllSurahNames } from '../data/surahMetadata';

interface SurahListScreenProps {
  onSelectSurah: (surahNumber: number) => void;
  onBack: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  onOpenSettings?: () => void;
}

export function SurahListScreen({ 
  onSelectSurah, 
  onBack, 
  darkMode = false,
  onToggleDarkMode,
  onOpenSettings 
}: SurahListScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const allSurahs = getAllSurahNames();

  // Filter surahs based on search
  const filteredSurahs = allSurahs.filter(surah =>
    surah.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    surah.arabicName.includes(searchQuery) ||
    surah.number.toString().includes(searchQuery)
  );

  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  const getSurahColor = (revelationType: string) => {
    return revelationType === 'Meccan' ? '#7c3aed' : '#059669';
  };

  return (
    <SafeAreaView style={containerStyle}>
      {/* Header */}
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
          <Text style={[styles.backText, darkMode && styles.backTextDark]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, darkMode && styles.headerTitleDark]}>
          Holy Quran
        </Text>
        <View style={styles.headerRight}>
          {onOpenSettings && (
            <TouchableOpacity
              onPress={onOpenSettings}
              style={[styles.headerButton, darkMode && styles.headerButtonDark]}
            >
              <Text style={styles.headerButtonIcon}>⚙️</Text>
            </TouchableOpacity>
          )}
          {onToggleDarkMode && (
            <TouchableOpacity
              onPress={onToggleDarkMode}
              style={[styles.headerButton, darkMode && styles.headerButtonDark]}
            >
              <Text style={styles.headerButtonIcon}>{darkMode ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[styles.searchInput, darkMode && styles.searchInputDark]}
          placeholder="Search surahs by name or number..."
          placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Stats */}
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, darkMode && styles.statValueDark]}>
            {filteredSurahs.length}
          </Text>
          <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
            Surahs
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, darkMode && styles.statValueDark]}>
            6,236
          </Text>
          <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
            Total Ayahs
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, darkMode && styles.statValueDark]}>
            30
          </Text>
          <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
            Juz
          </Text>
        </View>
      </View>

      {/* Surah List */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredSurahs.map((surah) => (
          <TouchableOpacity
            key={surah.number}
            style={[styles.surahCard, darkMode && styles.surahCardDark]}
            onPress={() => onSelectSurah(surah.number)}
            activeOpacity={0.7}
          >
            {/* Left: Number Badge */}
            <View style={[
              styles.numberBadge,
              { backgroundColor: getSurahColor(surah.revelationType) }
            ]}>
              <Text style={styles.numberText}>{surah.number}</Text>
            </View>

            {/* Middle: Surah Info */}
            <View style={styles.surahInfo}>
              <Text style={[styles.surahName, darkMode && styles.surahNameDark]}>
                {surah.name}
              </Text>
              <View style={styles.metaContainer}>
                <Text style={[styles.englishName, darkMode && styles.englishNameDark]}>
                  {surah.englishName}
                </Text>
                <Text style={styles.metaDot}>•</Text>
                <Text style={[styles.ayahCount, darkMode && styles.ayahCountDark]}>
                  {surah.numberOfAyahs} ayahs
                </Text>
                <Text style={styles.metaDot}>•</Text>
                <View style={[
                  styles.typeBadge,
                  surah.revelationType === 'Meccan' 
                    ? styles.typeBadgeMeccan 
                    : styles.typeBadgeMedinan
                ]}>
                  <Text style={[
                    styles.typeText,
                    surah.revelationType === 'Meccan'
                      ? styles.typeTextMeccan
                      : styles.typeTextMedinan
                  ]}>
                    {surah.revelationType}
                  </Text>
                </View>
              </View>
            </View>

            {/* Right: Arabic Name */}
            <View style={styles.arabicContainer}>
              <Text style={[styles.arabicName, darkMode && styles.arabicNameDark]}>
                {surah.arabicName}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {filteredSurahs.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={[styles.emptyText, darkMode && styles.emptyTextDark]}>
              No surahs found
            </Text>
            <Text style={[styles.emptySubtext, darkMode && styles.emptySubtextDark]}>
              Try a different search term
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerDark: {
    borderBottomColor: '#374151',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: '#059669',
    marginRight: 4,
  },
  backText: {
    fontSize: 16,
    color: '#059669',
    fontWeight: '600',
  },
  backTextDark: {
    color: '#10b981',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    flex: 1,
    textAlign: 'center',
  },
  headerTitleDark: {
    color: '#f9fafb',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
    minWidth: 60,
  },
  headerButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerButtonDark: {
    backgroundColor: '#374151',
  },
  headerButtonIcon: {
    fontSize: 18,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  searchInputDark: {
    color: '#f9fafb',
    backgroundColor: '#1f2937',
  },
  clearIcon: {
    fontSize: 18,
    color: '#9ca3af',
    padding: 4,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: '#ecfdf5',
    borderRadius: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
  },
  statValueDark: {
    color: '#10b981',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  statLabelDark: {
    color: '#9ca3af',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#d1fae5',
  },
  scrollView: {
    flex: 1,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  surahCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  surahCardDark: {
    backgroundColor: '#1f2937',
  },
  numberBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  numberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 6,
  },
  surahNameDark: {
    color: '#f9fafb',
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  englishName: {
    fontSize: 13,
    color: '#6b7280',
  },
  englishNameDark: {
    color: '#9ca3af',
  },
  metaDot: {
    fontSize: 13,
    color: '#d1d5db',
    marginHorizontal: 6,
  },
  ayahCount: {
    fontSize: 13,
    color: '#6b7280',
  },
  ayahCountDark: {
    color: '#9ca3af',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 4,
  },
  typeBadgeMeccan: {
    backgroundColor: '#ede9fe',
  },
  typeBadgeMedinan: {
    backgroundColor: '#d1fae5',
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  typeTextMeccan: {
    color: '#6b21a8',
  },
  typeTextMedinan: {
    color: '#065f46',
  },
  arabicContainer: {
    marginLeft: 12,
  },
  arabicName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#059669',
  },
  arabicNameDark: {
    color: '#10b981',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 8,
  },
  emptyTextDark: {
    color: '#9ca3af',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9ca3af',
  },
  emptySubtextDark: {
    color: '#6b7280',
  },
});
