import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { getHurufById, getAllHuruf, type HurufLetter } from '../data/hurufData';

interface HurufPracticeScreenProps {
  onBack: () => void;
  onOpenQuiz?: () => void;
  onOpenFlashcards?: () => void;
  darkMode?: boolean;
}

export function HurufPracticeScreen({ onBack, onOpenQuiz, onOpenFlashcards, darkMode = false }: HurufPracticeScreenProps) {
  const [selectedLetters, setSelectedLetters] = useState<number[]>([]);
  const [practiceMode, setPracticeMode] = useState<'joining' | 'pronunciation' | 'quiz'>('joining');
  const allLetters = getAllHuruf();

  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  const toggleLetter = (letterId: number) => {
    if (selectedLetters.includes(letterId)) {
      setSelectedLetters(selectedLetters.filter(id => id !== letterId));
    } else {
      if (selectedLetters.length < 3) {
        setSelectedLetters([...selectedLetters, letterId]);
      }
    }
  };

  const getJoinedForm = () => {
    if (selectedLetters.length === 0) return '';
    
    return selectedLetters.map((id, index) => {
      const letter = getHurufById(id);
      if (!letter) return '';
      
      if (selectedLetters.length === 1) {
        return letter.forms.isolated;
      } else if (index === 0) {
        return letter.forms.initial;
      } else if (index === selectedLetters.length - 1) {
        return letter.forms.final;
      } else {
        return letter.forms.medial;
      }
    }).join('');
  };

  const clearSelection = () => {
    setSelectedLetters([]);
  };

  return (
    <View style={containerStyle}>
      {/* Header */}
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
          <Text style={[styles.backText, darkMode && styles.backTextDark]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, darkMode && styles.headerTitleDark]}>
          Practice Huruf
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Mode Selector */}
        <View style={styles.modeSelector}>
          <TouchableOpacity
            style={[
              styles.modeButton,
              practiceMode === 'joining' && styles.modeButtonActive,
              darkMode && styles.modeButtonDark
            ]}
            onPress={() => setPracticeMode('joining')}
          >
            <Text style={[
              styles.modeButtonText,
              practiceMode === 'joining' && styles.modeButtonTextActive
            ]}>
              ✍️ Joining
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.modeButton,
              practiceMode === 'pronunciation' && styles.modeButtonActive,
              darkMode && styles.modeButtonDark
            ]}
            onPress={() => setPracticeMode('pronunciation')}
          >
            <Text style={[
              styles.modeButtonText,
              practiceMode === 'pronunciation' && styles.modeButtonTextActive
            ]}>
              🗣️ Pronunciation
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.modeButton,
              practiceMode === 'quiz' && styles.modeButtonActive,
              darkMode && styles.modeButtonDark
            ]}
            onPress={() => setPracticeMode('quiz')}
          >
            <Text style={[
              styles.modeButtonText,
              practiceMode === 'quiz' && styles.modeButtonTextActive
            ]}>
              🎯 Quiz
            </Text>
          </TouchableOpacity>
        </View>

        {/* Joining Practice Mode */}
        {practiceMode === 'joining' && (
          <>
            {/* Instructions */}
            <View style={[styles.instructionCard, darkMode && styles.instructionCardDark]}>
              <Text style={styles.instructionIcon}>💡</Text>
              <Text style={[styles.instructionTitle, darkMode && styles.instructionTitleDark]}>
                Letter Joining Practice
              </Text>
              <Text style={[styles.instructionText, darkMode && styles.instructionTextDark]}>
                Select up to 3 letters to see how they join together. Watch how letters change their form based on position!
              </Text>
            </View>

            {/* Joined Result Display */}
            {selectedLetters.length > 0 && (
              <View style={[styles.resultCard, darkMode && styles.resultCardDark]}>
                <Text style={[styles.resultLabel, darkMode && styles.resultLabelDark]}>
                  Joined Form:
                </Text>
                <Text style={[styles.joinedText, darkMode && styles.joinedTextDark]}>
                  {getJoinedForm()}
                </Text>
                <View style={styles.selectedInfo}>
                  {selectedLetters.map((id, index) => {
                    const letter = getHurufById(id);
                    if (!letter) return null;
                    return (
                      <View key={id} style={styles.selectedLetter}>
                        <Text style={[styles.selectedLetterArabic, darkMode && styles.selectedLetterArabicDark]}>
                          {letter.arabic}
                        </Text>
                        <Text style={[styles.selectedLetterName, darkMode && styles.selectedLetterNameDark]}>
                          {letter.name}
                        </Text>
                        <Text style={[styles.positionLabel, darkMode && styles.positionLabelDark]}>
                          {selectedLetters.length === 1 ? 'Isolated' :
                           index === 0 ? 'Initial' :
                           index === selectedLetters.length - 1 ? 'Final' : 'Medial'}
                        </Text>
                      </View>
                    );
                  })}
                </View>
                <TouchableOpacity
                  style={[styles.clearButton, darkMode && styles.clearButtonDark]}
                  onPress={clearSelection}
                >
                  <Text style={styles.clearButtonText}>Clear Selection</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Letter Selection Grid */}
            <Text style={[styles.sectionTitle, darkMode && styles.sectionTitleDark]}>
              Select Letters ({selectedLetters.length}/3)
            </Text>
            <View style={styles.letterGrid}>
              {allLetters.slice(0, 14).map((letter) => (
                <TouchableOpacity
                  key={letter.id}
                  style={[
                    styles.letterButton,
                    selectedLetters.includes(letter.id) && styles.letterButtonSelected,
                    darkMode && styles.letterButtonDark
                  ]}
                  onPress={() => toggleLetter(letter.id)}
                  disabled={!selectedLetters.includes(letter.id) && selectedLetters.length >= 3}
                >
                  <Text style={[
                    styles.letterButtonArabic,
                    selectedLetters.includes(letter.id) && styles.letterButtonArabicSelected,
                    darkMode && styles.letterButtonArabicDark
                  ]}>
                    {letter.arabic}
                  </Text>
                  <Text style={[
                    styles.letterButtonName,
                    selectedLetters.includes(letter.id) && styles.letterButtonNameSelected,
                    darkMode && styles.letterButtonNameDark
                  ]}>
                    {letter.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* Pronunciation Practice Mode */}
        {practiceMode === 'pronunciation' && (
          <>
            <View style={[styles.instructionCard, darkMode && styles.instructionCardDark]}>
              <Text style={styles.instructionIcon}>🗣️</Text>
              <Text style={[styles.instructionTitle, darkMode && styles.instructionTitleDark]}>
                Pronunciation Guide
              </Text>
              <Text style={[styles.instructionText, darkMode && styles.instructionTextDark]}>
                Learn the correct pronunciation of each letter. Pay attention to the articulation points!
              </Text>
            </View>

            {allLetters.slice(0, 10).map((letter) => (
              <View key={letter.id} style={[styles.pronunciationCard, darkMode && styles.pronunciationCardDark]}>
                <View style={styles.pronunciationHeader}>
                  <Text style={[styles.pronunciationArabic, darkMode && styles.pronunciationArabicDark]}>
                    {letter.arabic}
                  </Text>
                  <View style={styles.pronunciationInfo}>
                    <Text style={[styles.pronunciationName, darkMode && styles.pronunciationNameDark]}>
                      {letter.name}
                    </Text>
                    <Text style={[styles.pronunciationTranslit, darkMode && styles.pronunciationTranslitDark]}>
                      {letter.transliteration}
                    </Text>
                  </View>
                </View>
                <View style={styles.pronunciationDetails}>
                  <Text style={[styles.pronunciationLabel, darkMode && styles.pronunciationLabelDark]}>
                    Sound:
                  </Text>
                  <Text style={[styles.pronunciationValue, darkMode && styles.pronunciationValueDark]}>
                    {letter.pronunciation}
                  </Text>
                </View>
                {letter.articulationPoint && (
                  <View style={styles.pronunciationDetails}>
                    <Text style={[styles.pronunciationLabel, darkMode && styles.pronunciationLabelDark]}>
                      Articulation:
                    </Text>
                    <Text style={[styles.pronunciationValue, darkMode && styles.pronunciationValueDark]}>
                      {letter.articulationPoint}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </>
        )}

        {/* Quiz Mode */}
        {practiceMode === 'quiz' && (
          <>
            <View style={[styles.instructionCard, darkMode && styles.instructionCardDark]}>
              <Text style={styles.instructionIcon}>🎯</Text>
              <Text style={[styles.instructionTitle, darkMode && styles.instructionTitleDark]}>
                Test Your Knowledge
              </Text>
              <Text style={[styles.instructionText, darkMode && styles.instructionTextDark]}>
                Take interactive quizzes to test your understanding of Arabic letters!
              </Text>
            </View>

            {onOpenQuiz && (
              <TouchableOpacity
                style={[styles.featureButton, darkMode && styles.featureButtonDark]}
                onPress={onOpenQuiz}
              >
                <Text style={styles.featureIcon}>🎯</Text>
                <View style={styles.featureInfo}>
                  <Text style={[styles.featureName, darkMode && styles.featureNameDark]}>
                    Interactive Quiz
                  </Text>
                  <Text style={[styles.featureDesc, darkMode && styles.featureDescDark]}>
                    Multiple quiz types to test your knowledge
                  </Text>
                </View>
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            )}

            {onOpenFlashcards && (
              <TouchableOpacity
                style={[styles.featureButton, darkMode && styles.featureButtonDark]}
                onPress={onOpenFlashcards}
              >
                <Text style={styles.featureIcon}>🎴</Text>
                <View style={styles.featureInfo}>
                  <Text style={[styles.featureName, darkMode && styles.featureNameDark]}>
                    Flashcards
                  </Text>
                  <Text style={[styles.featureDesc, darkMode && styles.featureDescDark]}>
                    Memorize letters with interactive flashcards
                  </Text>
                </View>
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            )}
          </>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerTitleDark: {
    color: '#f9fafb',
  },
  placeholder: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  modeSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    alignItems: 'center',
  },
  modeButtonDark: {
    backgroundColor: '#374151',
  },
  modeButtonActive: {
    backgroundColor: '#059669',
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  modeButtonTextActive: {
    color: '#ffffff',
  },
  instructionCard: {
    backgroundColor: '#dbeafe',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  instructionCardDark: {
    backgroundColor: '#1e3a8a',
  },
  instructionIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  instructionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  instructionTitleDark: {
    color: '#dbeafe',
  },
  instructionText: {
    fontSize: 14,
    color: '#1e40af',
    lineHeight: 20,
  },
  instructionTextDark: {
    color: '#bfdbfe',
  },
  resultCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultCardDark: {
    backgroundColor: '#1f2937',
  },
  resultLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 12,
  },
  resultLabelDark: {
    color: '#9ca3af',
  },
  joinedText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 20,
  },
  joinedTextDark: {
    color: '#10b981',
  },
  selectedInfo: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  selectedLetter: {
    alignItems: 'center',
  },
  selectedLetterArabic: {
    fontSize: 32,
    color: '#059669',
    marginBottom: 4,
  },
  selectedLetterArabicDark: {
    color: '#10b981',
  },
  selectedLetterName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  selectedLetterNameDark: {
    color: '#f9fafb',
  },
  positionLabel: {
    fontSize: 10,
    color: '#6b7280',
  },
  positionLabelDark: {
    color: '#9ca3af',
  },
  clearButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    backgroundColor: '#ef4444',
    borderRadius: 8,
  },
  clearButtonDark: {
    backgroundColor: '#dc2626',
  },
  clearButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  sectionTitleDark: {
    color: '#f9fafb',
  },
  letterGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  letterButton: {
    width: '30%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  letterButtonDark: {
    backgroundColor: '#1f2937',
  },
  letterButtonSelected: {
    borderColor: '#059669',
    backgroundColor: '#ecfdf5',
  },
  letterButtonArabic: {
    fontSize: 32,
    color: '#111827',
    marginBottom: 4,
  },
  letterButtonArabicDark: {
    color: '#f9fafb',
  },
  letterButtonArabicSelected: {
    color: '#059669',
  },
  letterButtonName: {
    fontSize: 12,
    color: '#6b7280',
  },
  letterButtonNameDark: {
    color: '#9ca3af',
  },
  letterButtonNameSelected: {
    color: '#059669',
    fontWeight: '600',
  },
  pronunciationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  pronunciationCardDark: {
    backgroundColor: '#1f2937',
  },
  pronunciationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  pronunciationArabic: {
    fontSize: 48,
    color: '#059669',
    marginRight: 16,
  },
  pronunciationArabicDark: {
    color: '#10b981',
  },
  pronunciationInfo: {
    flex: 1,
  },
  pronunciationName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  pronunciationNameDark: {
    color: '#f9fafb',
  },
  pronunciationTranslit: {
    fontSize: 16,
    color: '#6b7280',
  },
  pronunciationTranslitDark: {
    color: '#9ca3af',
  },
  pronunciationDetails: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  pronunciationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    width: 100,
  },
  pronunciationLabelDark: {
    color: '#9ca3af',
  },
  pronunciationValue: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  pronunciationValueDark: {
    color: '#f9fafb',
  },
  featureButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featureButtonDark: {
    backgroundColor: '#1f2937',
  },
  featureIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  featureInfo: {
    flex: 1,
  },
  featureName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  featureNameDark: {
    color: '#f9fafb',
  },
  featureDesc: {
    fontSize: 13,
    color: '#6b7280',
  },
  featureDescDark: {
    color: '#9ca3af',
  },
  arrow: {
    fontSize: 24,
    color: '#d1d5db',
  },
});
