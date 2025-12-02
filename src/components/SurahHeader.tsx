import { View, Text, StyleSheet } from 'react-native';

export function SurahHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.arabicTitle}>سُورَةُ البَقَرَةِ</Text>
        <Text style={styles.englishTitle}>Surah Al-Baqarah</Text>
        <Text style={styles.subtitle}>The Cow • Medinan • 286 Ayahs</Text>
      </View>
      
      <View style={styles.bismillahContainer}>
        <Text style={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
      </View>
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
});
