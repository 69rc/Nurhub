import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput } from 'react-native';
import { getAllHuruf } from '../data/hurufData';

interface HurufListScreenProps {
  onSelectLetter: (letterId: number) => void;
  onBack: () => void;
  onOpenPractice?: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  onOpenSettings?: () => void;
}

export function HurufListScreen({
  onSelectLetter,
  onBack,
  onOpenPractice,
  darkMode = false,
  onToggleDarkMode,
  onOpenSettings
}: HurufListScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const allLetters = getAllHuruf();

  // Filter letters based on search
  const filteredLetters = allLetters.filter(letter =>
    letter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    letter.arabic.includes(searchQuery) ||
    letter.transliteration.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  return (
    <View style={containerStyle}>
      {/* Header */}
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
          <Text style={[styles.backText, darkMode && styles.backTextDark]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, darkMode && styles.headerTitleDark]}>
          Arabic Letters (Huruf)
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
          placeholder="Search letters by name..."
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

      {/* Practice Button */}
      {onOpenPractice && (
        <TouchableOpacity
          style={[styles.practiceButton, darkMode && styles.practiceButtonDark]}
          onPress={onOpenPractice}
        >
          <Text style={styles.practiceButtonIcon}>✍️</Text>
          <Text style={styles.practiceButtonText}>Interactive Practice</Text>
          <Text style={styles.practiceButtonArrow}>›</Text>
        </TouchableOpacity>
      )}

      {/* Stats */}
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, darkMode && styles.statValueDark]}>
            {filteredLetters.length}
          </Text>
          <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
            Letters
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, darkMode && styles.statValueDark]}>
            28
          </Text>
          <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
            Total
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, darkMode && styles.statValueDark]}>
            4
          </Text>
          <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
            Forms
          </Text>
        </View>
      </View>

      {/* Letter Grid */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredLetters.map((letter) => (
          <TouchableOpacity
            key={letter.id}
            style={[styles.letterCard, darkMode && styles.letterCardDark]}
            onPress={() => onSelectLetter(letter.id)}
            activeOpacity={0.7}
          >
            {/* Arabic Letter */}
            <Text style={[styles.arabicLetter, darkMode && styles.arabicLetterDark]}>
              {letter.arabic}
            </Text>

            {/* Letter Name */}
            <Text style={[styles.letterName, darkMode && styles.letterNameDark]}>
              {letter.name}
            </Text>

            {/* Transliteration */}
            <Text style={[styles.transliteration, darkMode && styles.transliterationDark]}>
              {letter.transliteration}
            </Text>

            {/* Type Badge */}
            <View style={[
              styles.typeBadge,
              letter.type === 'vowel' ? styles.vowelBadge : styles.consonantBadge
            ]}>
              <Text style={[
                styles.typeText,
                letter.type === 'vowel' ? styles.vowelText : styles.consonantText
              ]}>
                {letter.type}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {filteredLetters.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={[styles.emptyText, darkMode && styles.emptyTextDark]}>
              No letters found
            </Text>
            <Text style={[styles.emptySubtext, darkMode && styles.emptySubtextDark]}>
              Try a different search term
            </Text>
          </View>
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
    fontSize: 18,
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
  practiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#dbeafe',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  practiceButtonDark: {
    backgroundColor: '#1e3a8a',
  },
  practiceButtonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  practiceButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1e40af',
  },
  practiceButtonArrow: {
    fontSize: 24,
    color: '#1e40af',
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: '#fef3c7',
    borderRadius: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#92400e',
  },
  statValueDark: {
    color: '#fbbf24',
  },
  statLabel: {
    fontSize: 12,
    color: '#78350f',
    marginTop: 4,
  },
  statLabelDark: {
    color: '#fcd34d',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#fde68a',
  },
  scrollView: {
    flex: 1,
  },
  gridContainer: {
    padding: 16,
    paddingBottom: 32,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  letterCard: {
    width: '47%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  letterCardDark: {
    backgroundColor: '#1f2937',
  },
  arabicLetter: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 12,
  },
  arabicLetterDark: {
    color: '#10b981',
  },
  letterName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  letterNameDark: {
    color: '#f9fafb',
  },
  transliteration: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  transliterationDark: {
    color: '#9ca3af',
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
  },
  vowelBadge: {
    backgroundColor: '#dbeafe',
  },
  consonantBadge: {
    backgroundColor: '#fef3c7',
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  vowelText: {
    color: '#1e40af',
  },
  consonantText: {
    color: '#92400e',
  },
  emptyState: {
    width: '100%',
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
