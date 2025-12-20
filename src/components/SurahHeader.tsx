import { View, Text, StyleSheet } from 'react-native';

interface SurahHeaderProps {
  surahNumber?: number;
  surahName?: string;
  arabicName?: string;
  englishName?: string;
  revelationType?: string;
  numberOfAyahs?: number;
  darkMode?: boolean;
}

export function SurahHeader({
  surahNumber,
  surahName = 'Al-Baqarah',
  arabicName = 'البقرة',
  englishName = 'The Cow',
  revelationType = 'Medinan',
  numberOfAyahs = 286,
  darkMode = false
}: SurahHeaderProps) {
  // Don't show bismillah for Surah At-Tawbah (9)
  const showBismillah = surahNumber !== 9;

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={[styles.arabicTitle, darkMode && styles.arabicTitleDark]}>
          سُورَةُ {arabicName}
        </Text>
        <Text style={[styles.englishTitle, darkMode && styles.englishTitleDark]}>
          Surah {surahName}
        </Text>
        <Text style={[styles.subtitle, darkMode && styles.subtitleDark]}>
          {englishName} • {revelationType} • {numberOfAyahs} Ayahs
        </Text>
      </View>
      
      {showBismillah && (
        <View style={[styles.bismillahContainer, darkMode && styles.bismillahContainerDark]}>
          <Text style={[styles.bismillah, darkMode && styles.bismillahDark]}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 32,
  },
  titleContainer: {
    marginBottom: 24,
    alignItems: 'center',
  },
  arabicTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
    fontFamily: 'Amiri-Bold',
  },
  englishTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
  },
  bismillahContainer: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    borderRadius: 12,
    padding: 24,
  },
  bismillah: {
    fontSize: 24,
    color: '#047857',
    fontFamily: 'Amiri-Regular',
    lineHeight: 36,
  },
  arabicTitleDark: {
    color: '#10b981',
  },
  englishTitleDark: {
    color: '#f9fafb',
  },
  subtitleDark: {
    color: '#9ca3af',
  },
  bismillahContainerDark: {
    backgroundColor: '#064e3b',
    borderColor: '#065f46',
  },
  bismillahDark: {
    color: '#d1fae5',
  },
});
