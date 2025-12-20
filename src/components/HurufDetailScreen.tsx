import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { getHurufById, type HurufLetter } from '../data/hurufData';
import { audioService } from '../services/audioService';

interface HurufDetailScreenProps {
  letterId: number;
  onBack: () => void;
  darkMode?: boolean;
}

export function HurufDetailScreen({ letterId, onBack, darkMode = false }: HurufDetailScreenProps) {
  const letter = getHurufById(letterId);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handlePlayPronunciation = async () => {
    if (!letter || isPlayingAudio) return;
    
    setIsPlayingAudio(true);
    await audioService.playLetterPronunciation(letter.name, letter.arabic);
    setTimeout(() => setIsPlayingAudio(false), 1000);
  };

  if (!letter) {
    return (
      <View style={[styles.container, darkMode && styles.containerDark]}>
        <Text style={styles.errorText}>Letter not found</Text>
      </View>
    );
  }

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
          {letter.name}
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Letter Display */}
        <View style={[styles.mainCard, darkMode && styles.mainCardDark]}>
          <Text style={[styles.mainLetter, darkMode && styles.mainLetterDark]}>
            {letter.arabic}
          </Text>
          <Text style={[styles.letterTitle, darkMode && styles.letterTitleDark]}>
            {letter.name}
          </Text>
          <Text style={[styles.transliterationLarge, darkMode && styles.transliterationLargeDark]}>
            {letter.transliteration}
          </Text>
          
          {/* Audio Pronunciation Button */}
          <TouchableOpacity
            style={[styles.audioButton, isPlayingAudio && styles.audioButtonPlaying, darkMode && styles.audioButtonDark]}
            onPress={handlePlayPronunciation}
            disabled={isPlayingAudio}
          >
            <Text style={styles.audioIcon}>{isPlayingAudio ? '🔊' : '🎧'}</Text>
            <Text style={[styles.audioButtonText, darkMode && styles.audioButtonTextDark]}>
              {isPlayingAudio ? 'Playing...' : 'Listen to Pronunciation'}
            </Text>
          </TouchableOpacity>
          
          <View style={[
            styles.typeBadgeLarge,
            letter.type === 'vowel' ? styles.vowelBadge : styles.consonantBadge
          ]}>
            <Text style={[
              styles.typeTextLarge,
              letter.type === 'vowel' ? styles.vowelText : styles.consonantText
            ]}>
              {letter.type}
            </Text>
          </View>
        </View>

        {/* Pronunciation */}
        <View style={[styles.section, darkMode && styles.sectionDark]}>
          <Text style={[styles.sectionTitle, darkMode && styles.sectionTitleDark]}>
            🗣️ Pronunciation
          </Text>
          <Text style={[styles.pronunciationText, darkMode && styles.pronunciationTextDark]}>
            {letter.pronunciation}
          </Text>
        </View>

        {/* Letter Forms */}
        <View style={[styles.section, darkMode && styles.sectionDark]}>
          <Text style={[styles.sectionTitle, darkMode && styles.sectionTitleDark]}>
            ✍️ Letter Forms
          </Text>
          <View style={styles.formsGrid}>
            <View style={[styles.formCard, darkMode && styles.formCardDark]}>
              <Text style={[styles.formArabic, darkMode && styles.formArabicDark]}>
                {letter.forms.isolated}
              </Text>
              <Text style={[styles.formLabel, darkMode && styles.formLabelDark]}>
                Isolated
              </Text>
            </View>
            <View style={[styles.formCard, darkMode && styles.formCardDark]}>
              <Text style={[styles.formArabic, darkMode && styles.formArabicDark]}>
                {letter.forms.initial}
              </Text>
              <Text style={[styles.formLabel, darkMode && styles.formLabelDark]}>
                Initial
              </Text>
            </View>
            <View style={[styles.formCard, darkMode && styles.formCardDark]}>
              <Text style={[styles.formArabic, darkMode && styles.formArabicDark]}>
                {letter.forms.medial}
              </Text>
              <Text style={[styles.formLabel, darkMode && styles.formLabelDark]}>
                Medial
              </Text>
            </View>
            <View style={[styles.formCard, darkMode && styles.formCardDark]}>
              <Text style={[styles.formArabic, darkMode && styles.formArabicDark]}>
                {letter.forms.final}
              </Text>
              <Text style={[styles.formLabel, darkMode && styles.formLabelDark]}>
                Final
              </Text>
            </View>
          </View>
        </View>

        {/* Examples */}
        <View style={[styles.section, darkMode && styles.sectionDark]}>
          <Text style={[styles.sectionTitle, darkMode && styles.sectionTitleDark]}>
            📚 Examples
          </Text>
          {letter.examples.map((example, index) => (
            <View key={index} style={[styles.exampleCard, darkMode && styles.exampleCardDark]}>
              <Text style={[styles.exampleArabic, darkMode && styles.exampleArabicDark]}>
                {example.word}
              </Text>
              <Text style={[styles.exampleMeaning, darkMode && styles.exampleMeaningDark]}>
                {example.meaning}
              </Text>
              <Text style={[styles.exampleTranslit, darkMode && styles.exampleTranslitDark]}>
                {example.transliteration}
              </Text>
            </View>
          ))}
        </View>

        {/* Joining Type & Articulation */}
        {(letter.joiningType || letter.articulationPoint) && (
          <View style={[styles.section, darkMode && styles.sectionDark]}>
            <Text style={[styles.sectionTitle, darkMode && styles.sectionTitleDark]}>
              🔗 Letter Properties
            </Text>
            {letter.joiningType && (
              <View style={styles.propertyRow}>
                <Text style={[styles.propertyLabel, darkMode && styles.propertyLabelDark]}>
                  Joining Type:
                </Text>
                <Text style={[styles.propertyValue, darkMode && styles.propertyValueDark]}>
                  {letter.joiningType === 'connector' ? '✅ Connects to next letter' : '❌ Does not connect to next letter'}
                </Text>
              </View>
            )}
            {letter.articulationPoint && (
              <View style={styles.propertyRow}>
                <Text style={[styles.propertyLabel, darkMode && styles.propertyLabelDark]}>
                  Articulation Point:
                </Text>
                <Text style={[styles.propertyValue, darkMode && styles.propertyValueDark]}>
                  {letter.articulationPoint}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Joining Examples */}
        {letter.joiningExamples && letter.joiningExamples.length > 0 && (
          <View style={[styles.section, darkMode && styles.sectionDark]}>
            <Text style={[styles.sectionTitle, darkMode && styles.sectionTitleDark]}>
              ✍️ Joining Examples
            </Text>
            {letter.joiningExamples.map((example, index) => (
              <View key={index} style={[styles.joiningCard, darkMode && styles.joiningCardDark]}>
                <Text style={[styles.joiningArabic, darkMode && styles.joiningArabicDark]}>
                  {example.combination}
                </Text>
                <Text style={[styles.joiningDescription, darkMode && styles.joiningDescriptionDark]}>
                  {example.description}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Pronunciation Tips */}
        {letter.pronunciationTips && letter.pronunciationTips.length > 0 && (
          <View style={[styles.section, darkMode && styles.sectionDark]}>
            <Text style={[styles.sectionTitle, darkMode && styles.sectionTitleDark]}>
              🎯 Pronunciation Tips
            </Text>
            {letter.pronunciationTips.map((tip, index) => (
              <View key={index} style={styles.tipRow}>
                <Text style={styles.tipBullet}>•</Text>
                <Text style={[styles.tipRowText, darkMode && styles.tipRowTextDark]}>
                  {tip}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Common Mistakes */}
        {letter.commonMistakes && letter.commonMistakes.length > 0 && (
          <View style={[styles.warningCard, darkMode && styles.warningCardDark]}>
            <Text style={styles.warningIcon}>⚠️</Text>
            <Text style={[styles.warningTitle, darkMode && styles.warningTitleDark]}>
              Common Mistakes to Avoid
            </Text>
            {letter.commonMistakes.map((mistake, index) => (
              <View key={index} style={styles.tipRow}>
                <Text style={styles.warningBullet}>❌</Text>
                <Text style={[styles.warningText, darkMode && styles.warningTextDark]}>
                  {mistake}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Practice Words */}
        {letter.practiceWords && letter.practiceWords.length > 0 && (
          <View style={[styles.section, darkMode && styles.sectionDark]}>
            <Text style={[styles.sectionTitle, darkMode && styles.sectionTitleDark]}>
              📝 Practice Words
            </Text>
            {letter.practiceWords.map((word, index) => (
              <View key={index} style={[styles.practiceCard, darkMode && styles.practiceCardDark]}>
                <View style={styles.practiceHeader}>
                  <Text style={[styles.practiceArabic, darkMode && styles.practiceArabicDark]}>
                    {word.word}
                  </Text>
                  <View style={[
                    styles.difficultyBadge,
                    word.difficulty === 'easy' && styles.difficultyEasy,
                    word.difficulty === 'medium' && styles.difficultyMedium,
                    word.difficulty === 'hard' && styles.difficultyHard
                  ]}>
                    <Text style={styles.difficultyText}>
                      {word.difficulty.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.practiceMeaning, darkMode && styles.practiceMeaningDark]}>
                  {word.meaning}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Practice Tip */}
        <View style={[styles.tipCard, darkMode && styles.tipCardDark]}>
          <Text style={styles.tipIcon}>💡</Text>
          <Text style={[styles.tipTitle, darkMode && styles.tipTitleDark]}>
            Practice Tip
          </Text>
          <Text style={[styles.tipText, darkMode && styles.tipTextDark]}>
            Practice writing this letter in all four forms: isolated, initial, medial, and final.
            Pay attention to how it connects with other letters!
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
  mainCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  mainCardDark: {
    backgroundColor: '#1f2937',
  },
  mainLetter: {
    fontSize: 96,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 16,
  },
  mainLetterDark: {
    color: '#10b981',
  },
  letterTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  letterTitleDark: {
    color: '#f9fafb',
  },
  transliterationLarge: {
    fontSize: 20,
    color: '#6b7280',
    marginBottom: 16,
  },
  transliterationLargeDark: {
    color: '#9ca3af',
  },
  typeBadgeLarge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 16,
  },
  vowelBadge: {
    backgroundColor: '#dbeafe',
  },
  consonantBadge: {
    backgroundColor: '#fef3c7',
  },
  typeTextLarge: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  vowelText: {
    color: '#1e40af',
  },
  consonantText: {
    color: '#92400e',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionDark: {
    backgroundColor: '#1f2937',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  sectionTitleDark: {
    color: '#f9fafb',
  },
  pronunciationText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  pronunciationTextDark: {
    color: '#d1d5db',
  },
  formsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  formCard: {
    width: '47%',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  formCardDark: {
    backgroundColor: '#111827',
  },
  formArabic: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
  },
  formArabicDark: {
    color: '#10b981',
  },
  formLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  formLabelDark: {
    color: '#9ca3af',
  },
  exampleCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  exampleCardDark: {
    backgroundColor: '#111827',
  },
  exampleArabic: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
  },
  exampleArabicDark: {
    color: '#10b981',
  },
  exampleMeaning: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  exampleMeaningDark: {
    color: '#f9fafb',
  },
  exampleTranslit: {
    fontSize: 14,
    color: '#6b7280',
  },
  exampleTranslitDark: {
    color: '#9ca3af',
  },
  tipCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
  },
  tipCardDark: {
    backgroundColor: '#78350f',
  },
  tipIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#92400e',
    marginBottom: 8,
  },
  tipTitleDark: {
    color: '#fef3c7',
  },
  tipText: {
    fontSize: 14,
    color: '#78350f',
    lineHeight: 20,
  },
  tipTextDark: {
    color: '#fde68a',
  },
  errorText: {
    fontSize: 18,
    color: '#ef4444',
    textAlign: 'center',
    marginTop: 40,
  },
  propertyRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  propertyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    width: 140,
  },
  propertyLabelDark: {
    color: '#9ca3af',
  },
  propertyValue: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  propertyValueDark: {
    color: '#f9fafb',
  },
  joiningCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  joiningCardDark: {
    backgroundColor: '#111827',
  },
  joiningArabic: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#059669',
  },
  joiningArabicDark: {
    color: '#10b981',
  },
  joiningDescription: {
    fontSize: 14,
    color: '#6b7280',
    flex: 1,
    marginLeft: 16,
  },
  joiningDescriptionDark: {
    color: '#9ca3af',
  },
  tipRow: {
    flexDirection: 'row',
    marginBottom: 12,
    paddingRight: 8,
  },
  tipBullet: {
    fontSize: 16,
    color: '#059669',
    marginRight: 12,
    marginTop: 2,
  },
  tipRowText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  tipRowTextDark: {
    color: '#d1d5db',
  },
  warningCard: {
    backgroundColor: '#fef2f2',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  warningCardDark: {
    backgroundColor: '#7f1d1d',
  },
  warningIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  warningTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc2626',
    marginBottom: 12,
  },
  warningTitleDark: {
    color: '#fecaca',
  },
  warningBullet: {
    fontSize: 16,
    marginRight: 12,
    marginTop: 2,
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: '#991b1b',
    lineHeight: 20,
  },
  warningTextDark: {
    color: '#fca5a5',
  },
  practiceCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  practiceCardDark: {
    backgroundColor: '#111827',
  },
  practiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  practiceArabic: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
  },
  practiceArabicDark: {
    color: '#10b981',
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyEasy: {
    backgroundColor: '#d1fae5',
  },
  difficultyMedium: {
    backgroundColor: '#fef3c7',
  },
  difficultyHard: {
    backgroundColor: '#fecaca',
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#111827',
  },
  practiceMeaning: {
    fontSize: 14,
    color: '#6b7280',
  },
  practiceMeaningDark: {
    color: '#9ca3af',
  },
  audioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dbeafe',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    marginVertical: 16,
    gap: 8,
  },
  audioButtonDark: {
    backgroundColor: '#1e3a8a',
  },
  audioButtonPlaying: {
    backgroundColor: '#059669',
  },
  audioIcon: {
    fontSize: 20,
  },
  audioButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e40af',
  },
  audioButtonTextDark: {
    color: '#dbeafe',
  },
});
