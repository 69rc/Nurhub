import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AudioPlayer } from './AudioPlayer';

interface Ayah {
  number: number;
  arabic: string;
  translation: string;
  transliteration: string;
  audio?: string;
}

interface Settings {
  arabicFontSize: number;
  translationFontSize: number;
  transliterationFontSize: number;
  darkMode: boolean;
  autoPlay: boolean;
}

interface AyahCardProps {
  ayah: Ayah;
  settings: Settings;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onPlayAyah: (ayahNumber: number, isPlaying: boolean) => void;
  onPlaybackComplete?: () => void;
  isActive?: boolean;
  shouldPlay?: boolean;
}

export function AyahCard({ ayah, settings, isBookmarked, onToggleBookmark, onPlayAyah, onPlaybackComplete, isActive = false, shouldPlay = false }: AyahCardProps) {
  const cardStyle = [
    styles.card,
    settings.darkMode ? styles.cardDark : styles.cardLight,
    isActive && (settings.darkMode ? styles.cardActiveDark : styles.cardActive)
  ];

  return (
    <View style={cardStyle}>
      {/* Ayah Number and Actions */}
      <View style={styles.header}>
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{ayah.number}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={onToggleBookmark}
            style={[styles.actionButton, settings.darkMode ? styles.actionButtonDark : styles.actionButtonLight]}
          >
            <Text style={styles.actionIcon}>{isBookmarked ? '🔖' : '📑'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Arabic Text */}
      <Text 
        style={[
          styles.arabicText,
          settings.darkMode ? styles.textDark : styles.textLight,
          { fontSize: settings.arabicFontSize },
          isActive && (settings.darkMode ? styles.textHighlightDark : styles.textHighlightLight)
        ]}
      >
        {ayah.arabic}
      </Text>

      {/* Transliteration */}
      {settings.showTransliteration && (
        <Text 
          style={[
            styles.transliterationText,
            settings.darkMode ? styles.textTertiaryDark : styles.textTertiaryLight,
            { fontSize: settings.transliterationFontSize },
            isActive && (settings.darkMode ? styles.textHighlightDark : styles.textHighlightLight)
          ]}
        >
          {ayah.transliteration}
        </Text>
      )}

      {/* Translation */}
      {settings.showTranslation && (
        <Text 
          style={[
            styles.translationText,
            settings.darkMode ? styles.textSecondaryDark : styles.textSecondaryLight,
            { fontSize: settings.translationFontSize },
            isActive && (settings.darkMode ? styles.textHighlightDark : styles.textHighlightLight)
          ]}
        >
          {ayah.translation}
        </Text>
      )}

      {/* Audio Player */}
      {ayah.audio && (
        <AudioPlayer
          audioUrl={ayah.audio}
          ayahNumber={ayah.number}
          darkMode={settings.darkMode}
          autoPlay={shouldPlay}
          onPlaybackStateChange={(playing) => onPlayAyah(ayah.number, playing)}
          onPlaybackComplete={onPlaybackComplete}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    marginBottom: 16,
  },
  cardLight: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  cardDark: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: '#374151',
  },
  cardActive: {
    borderColor: '#059669',
    shadowColor: '#059669',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cardActiveDark: {
    borderColor: '#10b981',
    shadowColor: '#10b981',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  numberBadge: {
    width: 40,
    height: 40,
    backgroundColor: '#059669',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
  },
  actionButtonLight: {
    backgroundColor: '#f3f4f6',
  },
  actionButtonDark: {
    backgroundColor: '#374151',
  },
  actionIcon: {
    fontSize: 16,
  },
  arabicText: {
    fontFamily: 'Amiri-Regular',
    textAlign: 'right',
    lineHeight: 40,
    marginBottom: 16,
  },
  transliterationText: {
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: 12,
  },
  translationText: {
    lineHeight: 24,
    marginBottom: 12,
  },
  textLight: {
    color: '#111827',
  },
  textDark: {
    color: '#f9fafb',
  },
  textSecondaryLight: {
    color: '#374151',
  },
  textSecondaryDark: {
    color: '#d1d5db',
  },
  textTertiaryLight: {
    color: '#6b7280',
  },
  textTertiaryDark: {
    color: '#9ca3af',
  },
  textHighlightLight: {
    color: '#065f46',
  },
  textHighlightDark: {
    color: '#a7f3d0',
  },
});
