import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput } from 'react-native';
import { getAllHuruf } from '../data/hurufData';
import { SettingsButton } from './SettingsButton';

interface HurufListScreenProps {
  onSelectLetter: (letterId: number) => void;
  onBack: () => void;
  onOpenPractice?: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export function HurufListScreen({
  onSelectLetter,
  onBack,
  onOpenPractice,
  darkMode = false,
  onToggleDarkMode
}: HurufListScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8>(1);
  const allLetters = getAllHuruf();

  // Define comprehensive learning levels
  const levels = {
    1: {
      title: "🟢 Foundation (Recognition)",
      subtitle: "Recognize Arabic letters and sounds",
      description: "28 letters • Letter names • Basic sounds • Reading direction",
      letters: allLetters.slice(0, 7), // First 7 letters for foundation
      skills: ["Identify letters visually", "Hear and repeat sounds", "Match letters"]
    },
    2: {
      title: "🟡 Pronunciation & Makhārij", 
      subtitle: "Pronounce letters correctly",
      description: "Articulation points • Heavy/light letters • Mouth positions",
      letters: allLetters.slice(7, 14), // Next 7 letters focusing on pronunciation
      skills: ["Correct tongue position", "Distinguish heavy vs light", "Audio comparison"]
    },
    3: {
      title: "🟠 Harakāt (Vowels)",
      subtitle: "Read basic Arabic syllables", 
      description: "Short vowels • Fatha, Kasra, Damma • Sukūn • Tanwīn",
      letters: allLetters.slice(14, 21), // Next 7 letters with vowel focus
      skills: ["Combine letters + vowels", "Read syllables", "Simple words"]
    },
    4: {
      title: "🔵 Joining Letters & Writing",
      subtitle: "Read and write words",
      description: "Letter forms • Initial/Medial/Final • Handwriting",
      letters: allLetters.slice(21, 28), // Final letters focusing on joining
      skills: ["Join letters correctly", "Write words clearly", "Word formation"]
    },
    5: {
      title: "🟣 Word & Sentence Reading",
      subtitle: "Read fluently",
      description: "Common words • Simple sentences • Long vowels • Shaddah",
      letters: allLetters, // All letters for fluency practice
      skills: ["Smooth reading", "Recognize patterns", "Basic comprehension"]
    },
    6: {
      title: "🔴 Tajwīd Basics (Qur'an)",
      subtitle: "Correct Qur'anic recitation",
      description: "Noon Sākinah • Mīm Sākinah • Qalqalah • Madd",
      letters: allLetters, // All letters with Tajwīd focus
      skills: ["Apply Tajwīd rules", "Controlled breath", "Ayah recitation"]
    },
    7: {
      title: "🟤 Writing & Dictation",
      subtitle: "Write accurately from sound",
      description: "Spelling rules • Dictation • Common mistakes",
      letters: allLetters, // All letters for writing practice
      skills: ["Write from audio", "Improve accuracy", "Error correction"]
    },
    8: {
      title: "⚫ Advanced Reading & Fluency",
      subtitle: "Natural, confident Arabic",
      description: "Full Qur'an • Classical texts • Rhythm & intonation",
      letters: allLetters, // All letters for advanced practice
      skills: ["Fluent reading", "Confident writing", "Independent learning"]
    }
  };

  const currentLevel = levels[selectedLevel];

  // Filter letters based on search
  const filteredLetters = currentLevel.letters.filter(letter =>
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
          <SettingsButton size={20} />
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

      {/* Level Selector */}
      <View style={[styles.levelContainer, darkMode && styles.levelContainerDark]}>
        <Text style={[styles.levelTitle, darkMode && styles.levelTitleDark]}>Choose Your Level:</Text>
        
        {/* Current Level Display */}
        <View style={[styles.currentLevelCard, darkMode && styles.currentLevelCardDark]}>
          <Text style={[styles.currentLevelTitle, darkMode && styles.currentLevelTitleDark]}>
            {currentLevel.title}
          </Text>
          <Text style={[styles.currentLevelSubtitle, darkMode && styles.currentLevelSubtitleDark]}>
            {currentLevel.subtitle}
          </Text>
          <Text style={[styles.currentLevelDescription, darkMode && styles.currentLevelDescriptionDark]}>
            {currentLevel.description}
          </Text>
        </View>

        {/* Level Navigation */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.levelScroll}>
          {Object.entries(levels).map(([levelNum, level]) => (
            <TouchableOpacity
              key={levelNum}
              style={[
                styles.levelButton,
                selectedLevel === parseInt(levelNum) && styles.levelButtonActive,
                darkMode && styles.levelButtonDark,
                selectedLevel === parseInt(levelNum) && darkMode && styles.levelButtonActiveDark
              ]}
              onPress={() => setSelectedLevel(parseInt(levelNum) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8)}
            >
              <Text style={[
                styles.levelButtonText,
                selectedLevel === parseInt(levelNum) && styles.levelButtonTextActive,
                darkMode && styles.levelButtonTextDark
              ]}>
                {level.title.split(' ')[0]} {levelNum}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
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

      {/* Progress & Skills */}
      <View style={[styles.progressContainer, darkMode && styles.progressContainerDark]}>
        <View style={styles.progressHeader}>
          <Text style={[styles.progressText, darkMode && styles.progressTextDark]}>
            Level {selectedLevel} Progress
          </Text>
          <Text style={[styles.progressCount, darkMode && styles.progressCountDark]}>
            {filteredLetters.length} of {currentLevel.letters.length} letters
          </Text>
        </View>
        
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill,
              { width: `${(filteredLetters.length / currentLevel.letters.length) * 100}%` }
            ]} 
          />
        </View>

        {/* Skills for this level */}
        <View style={styles.skillsContainer}>
          <Text style={[styles.skillsTitle, darkMode && styles.skillsTitleDark]}>Skills to Master:</Text>
          {currentLevel.skills.map((skill, index) => (
            <Text key={index} style={[styles.skillItem, darkMode && styles.skillItemDark]}>
              • {skill}
            </Text>
          ))}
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
  levelContainer: {
    padding: 16,
    backgroundColor: '#f9fafb',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  levelContainerDark: {
    backgroundColor: '#1f2937',
    borderBottomColor: '#374151',
  },
  levelTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  levelTitleDark: {
    color: '#f9fafb',
  },
  levelButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  currentLevelCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#059669',
  },
  currentLevelCardDark: {
    backgroundColor: '#374151',
    borderLeftColor: '#10b981',
  },
  currentLevelTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  currentLevelTitleDark: {
    color: '#f9fafb',
  },
  currentLevelSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 8,
  },
  currentLevelSubtitleDark: {
    color: '#10b981',
  },
  currentLevelDescription: {
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 16,
  },
  currentLevelDescriptionDark: {
    color: '#9ca3af',
  },
  levelScroll: {
    marginTop: 8,
  },
  levelButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginRight: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  levelButtonDark: {
    backgroundColor: '#374151',
    borderColor: '#4b5563',
  },
  levelButtonActive: {
    borderColor: '#059669',
    backgroundColor: '#ecfdf5',
  },
  levelButtonActiveDark: {
    borderColor: '#10b981',
    backgroundColor: '#064e3b',
  },
  levelButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  levelButtonTextDark: {
    color: '#d1d5db',
  },
  levelButtonTextActive: {
    color: '#059669',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  skillsContainer: {
    marginTop: 12,
  },
  skillsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  skillsTitleDark: {
    color: '#f9fafb',
  },
  skillItem: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  skillItemDark: {
    color: '#9ca3af',
  },
  progressContainer: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  progressContainerDark: {
    backgroundColor: '#1f2937',
    borderBottomColor: '#374151',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  progressTextDark: {
    color: '#f9fafb',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
    borderRadius: 3,
  },
  progressCount: {
    fontSize: 12,
    color: '#6b7280',
  },
  progressCountDark: {
    color: '#9ca3af',
  },
});
