import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { getAllHuruf, type HurufLetter } from '../data/hurufData';

interface HurufFlashcardsScreenProps {
  onBack: () => void;
  darkMode?: boolean;
}

export function HurufFlashcardsScreen({ onBack, darkMode = false }: HurufFlashcardsScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownLetters, setKnownLetters] = useState<number[]>([]);
  const [unknownLetters, setUnknownLetters] = useState<number[]>([]);
  const [showStats, setShowStats] = useState(false);

  const allLetters = getAllHuruf();
  const currentLetter = allLetters[currentIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleKnow = () => {
    if (!knownLetters.includes(currentLetter.id)) {
      setKnownLetters([...knownLetters, currentLetter.id]);
    }
    nextCard();
  };

  const handleDontKnow = () => {
    if (!unknownLetters.includes(currentLetter.id)) {
      setUnknownLetters([...unknownLetters, currentLetter.id]);
    }
    nextCard();
  };

  const nextCard = () => {
    setIsFlipped(false);
    if (currentIndex < allLetters.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowStats(true);
    }
  };

  const previousCard = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownLetters([]);
    setUnknownLetters([]);
    setShowStats(false);
  };

  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  if (showStats) {
    const total = allLetters.length;
    const known = knownLetters.length;
    const unknown = unknownLetters.length;
    const percentage = Math.round((known / total) * 100);

    return (
      <View style={containerStyle}>
        <View style={[styles.header, darkMode && styles.headerDark]}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
            <Text style={[styles.backText, darkMode && styles.backTextDark]}>Back</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, darkMode && styles.headerTitleDark]}>
            Session Complete
          </Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.statsContainer}>
          <View style={[styles.statsCard, darkMode && styles.statsCardDark]}>
            <Text style={styles.statsIcon}>🎉</Text>
            <Text style={[styles.statsTitle, darkMode && styles.statsTitleDark]}>
              Great Work!
            </Text>
            <Text style={[styles.statsPercentage, darkMode && styles.statsPercentageDark]}>
              {percentage}%
            </Text>
            <Text style={[styles.statsSubtitle, darkMode && styles.statsSubtitleDark]}>
              Mastery Level
            </Text>

            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, styles.statKnown]}>
                  {known}
                </Text>
                <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
                  Known
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, styles.statUnknown]}>
                  {unknown}
                </Text>
                <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
                  Need Practice
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, styles.statTotal]}>
                  {total}
                </Text>
                <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>
                  Total
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.restartButton, darkMode && styles.restartButtonDark]}
              onPress={restart}
            >
              <Text style={styles.restartButtonText}>Practice Again</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={containerStyle}>
      {/* Header */}
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
          <Text style={[styles.backText, darkMode && styles.backTextDark]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, darkMode && styles.headerTitleDark]}>
          Flashcards
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <Text style={[styles.progressText, darkMode && styles.progressTextDark]}>
          {currentIndex + 1} / {allLetters.length}
        </Text>
        <View style={[styles.progressBar, darkMode && styles.progressBarDark]}>
          <View 
            style={[
              styles.progressFill,
              { width: `${((currentIndex + 1) / allLetters.length) * 100}%` }
            ]} 
          />
        </View>
      </View>

      {/* Flashcard */}
      <View style={styles.cardContainer}>
        <TouchableOpacity
          style={[styles.flashcard, darkMode && styles.flashcardDark]}
          onPress={handleFlip}
          activeOpacity={0.9}
        >
          {!isFlipped ? (
            // Front: Arabic Letter
            <View style={styles.cardFront}>
              <Text style={[styles.cardLetter, darkMode && styles.cardLetterDark]}>
                {currentLetter.arabic}
              </Text>
              <Text style={[styles.cardHint, darkMode && styles.cardHintDark]}>
                Tap to reveal
              </Text>
            </View>
          ) : (
            // Back: Details
            <View style={styles.cardBack}>
              <Text style={[styles.cardName, darkMode && styles.cardNameDark]}>
                {currentLetter.name}
              </Text>
              <Text style={[styles.cardTranslit, darkMode && styles.cardTranslitDark]}>
                {currentLetter.transliteration}
              </Text>
              <Text style={[styles.cardPronunciation, darkMode && styles.cardPronunciationDark]}>
                {currentLetter.pronunciation}
              </Text>
              <View style={styles.cardForms}>
                <View style={styles.formItem}>
                  <Text style={[styles.formArabic, darkMode && styles.formArabicDark]}>
                    {currentLetter.forms.isolated}
                  </Text>
                  <Text style={[styles.formLabel, darkMode && styles.formLabelDark]}>
                    Isolated
                  </Text>
                </View>
                <View style={styles.formItem}>
                  <Text style={[styles.formArabic, darkMode && styles.formArabicDark]}>
                    {currentLetter.forms.initial}
                  </Text>
                  <Text style={[styles.formLabel, darkMode && styles.formLabelDark]}>
                    Initial
                  </Text>
                </View>
                <View style={styles.formItem}>
                  <Text style={[styles.formArabic, darkMode && styles.formArabicDark]}>
                    {currentLetter.forms.medial}
                  </Text>
                  <Text style={[styles.formLabel, darkMode && styles.formLabelDark]}>
                    Medial
                  </Text>
                </View>
                <View style={styles.formItem}>
                  <Text style={[styles.formArabic, darkMode && styles.formArabicDark]}>
                    {currentLetter.forms.final}
                  </Text>
                  <Text style={[styles.formLabel, darkMode && styles.formLabelDark]}>
                    Final
                  </Text>
                </View>
              </View>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Navigation */}
      <View style={styles.navigation}>
        <TouchableOpacity
          style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}
          onPress={previousCard}
          disabled={currentIndex === 0}
        >
          <Text style={[styles.navButtonText, currentIndex === 0 && styles.navButtonTextDisabled]}>
            ‹ Previous
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton]}
          onPress={nextCard}
        >
          <Text style={styles.navButtonText}>
            {currentIndex === allLetters.length - 1 ? 'Finish' : 'Next ›'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Know/Don't Know Buttons */}
      {isFlipped && (
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.actionButton, styles.dontKnowButton]}
            onPress={handleDontKnow}
          >
            <Text style={styles.actionButtonText}>Need Practice</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.knowButton]}
            onPress={handleKnow}
          >
            <Text style={styles.actionButtonText}>I Know This!</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Stats Preview */}
      <View style={styles.statsPreview}>
        <View style={styles.statsPreviewItem}>
          <Text style={styles.statsPreviewValue}>{knownLetters.length}</Text>
          <Text style={[styles.statsPreviewLabel, darkMode && styles.statsPreviewLabelDark]}>
            Known
          </Text>
        </View>
        <View style={styles.statsPreviewItem}>
          <Text style={[styles.statsPreviewValue, styles.statsPreviewValueUnknown]}>
            {unknownLetters.length}
          </Text>
          <Text style={[styles.statsPreviewLabel, darkMode && styles.statsPreviewLabelDark]}>
            Practice
          </Text>
        </View>
      </View>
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
  progressContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 8,
    textAlign: 'center',
  },
  progressTextDark: {
    color: '#9ca3af',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarDark: {
    backgroundColor: '#374151',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  flashcard: {
    width: '100%',
    height: 400,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  flashcardDark: {
    backgroundColor: '#1f2937',
  },
  cardFront: {
    alignItems: 'center',
  },
  cardLetter: {
    fontSize: 120,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 24,
  },
  cardLetterDark: {
    color: '#10b981',
  },
  cardHint: {
    fontSize: 16,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
  cardHintDark: {
    color: '#6b7280',
  },
  cardBack: {
    alignItems: 'center',
    width: '100%',
  },
  cardName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  cardNameDark: {
    color: '#f9fafb',
  },
  cardTranslit: {
    fontSize: 24,
    color: '#6b7280',
    marginBottom: 16,
  },
  cardTranslitDark: {
    color: '#9ca3af',
  },
  cardPronunciation: {
    fontSize: 16,
    color: '#059669',
    marginBottom: 24,
    textAlign: 'center',
  },
  cardPronunciationDark: {
    color: '#10b981',
  },
  cardForms: {
    flexDirection: 'row',
    gap: 12,
  },
  formItem: {
    alignItems: 'center',
  },
  formArabic: {
    fontSize: 32,
    color: '#059669',
    marginBottom: 4,
  },
  formArabicDark: {
    color: '#10b981',
  },
  formLabel: {
    fontSize: 10,
    color: '#6b7280',
  },
  formLabelDark: {
    color: '#9ca3af',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  navButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
  },
  navButtonDisabled: {
    opacity: 0.3,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
  },
  navButtonTextDisabled: {
    color: '#9ca3af',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  knowButton: {
    backgroundColor: '#059669',
  },
  dontKnowButton: {
    backgroundColor: '#ef4444',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statsPreview: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32,
    paddingBottom: 20,
  },
  statsPreviewItem: {
    alignItems: 'center',
  },
  statsPreviewValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
  },
  statsPreviewValueUnknown: {
    color: '#ef4444',
  },
  statsPreviewLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  statsPreviewLabelDark: {
    color: '#9ca3af',
  },
  statsContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
  },
  statsCardDark: {
    backgroundColor: '#1f2937',
  },
  statsIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  statsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 24,
  },
  statsTitleDark: {
    color: '#f9fafb',
  },
  statsPercentage: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
  },
  statsPercentageDark: {
    color: '#10b981',
  },
  statsSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 32,
  },
  statsSubtitleDark: {
    color: '#9ca3af',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 32,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statKnown: {
    color: '#059669',
  },
  statUnknown: {
    color: '#ef4444',
  },
  statTotal: {
    color: '#6b7280',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  statLabelDark: {
    color: '#9ca3af',
  },
  restartButton: {
    backgroundColor: '#059669',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  restartButtonDark: {
    backgroundColor: '#10b981',
  },
  restartButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
