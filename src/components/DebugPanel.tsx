import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';

interface Ayah {
  number: number;
  arabic: string;
  translation: string;
  transliteration: string;
  audio?: string;
}

interface DebugPanelProps {
  ayahs: Ayah[];
  onClose: () => void;
}

export function DebugPanel({ ayahs, onClose }: DebugPanelProps) {
  const [selectedAyah, setSelectedAyah] = useState(0);

  const ayah = ayahs[selectedAyah];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔍 Debug Panel</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Data Summary</Text>
          <Text style={styles.text}>Total Ayahs Loaded: {ayahs.length}</Text>
          <Text style={styles.text}>Selected Ayah: {selectedAyah + 1}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔢 Select Ayah to Inspect</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={styles.navButton} 
              onPress={() => setSelectedAyah(Math.max(0, selectedAyah - 1))}
            >
              <Text style={styles.navButtonText}>← Prev</Text>
            </TouchableOpacity>
            <Text style={styles.ayahNumber}>Ayah {selectedAyah + 1}</Text>
            <TouchableOpacity 
              style={styles.navButton} 
              onPress={() => setSelectedAyah(Math.min(ayahs.length - 1, selectedAyah + 1))}
            >
              <Text style={styles.navButtonText}>Next →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {ayah && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📖 Arabic Text</Text>
              <Text style={styles.dataText}>
                {ayah.arabic || '❌ NO ARABIC TEXT'}
              </Text>
              <Text style={styles.info}>
                Length: {ayah.arabic?.length || 0} characters
              </Text>
              <Text style={styles.info}>
                Has Arabic: {ayah.arabic ? '✅ YES' : '❌ NO'}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🔤 Transliteration</Text>
              <Text style={styles.dataText}>
                {ayah.transliteration || '❌ NO TRANSLITERATION'}
              </Text>
              <Text style={styles.info}>
                Length: {ayah.transliteration?.length || 0} characters
              </Text>
              <Text style={styles.info}>
                Has Transliteration: {ayah.transliteration ? '✅ YES' : '❌ NO'}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🌍 Translation</Text>
              <Text style={styles.dataText}>
                {ayah.translation || '❌ NO TRANSLATION'}
              </Text>
              <Text style={styles.info}>
                Length: {ayah.translation?.length || 0} characters
              </Text>
              <Text style={styles.info}>
                Has Translation: {ayah.translation ? '✅ YES' : '❌ NO'}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🎵 Audio</Text>
              <Text style={styles.dataText}>
                {ayah.audio || '❌ NO AUDIO URL'}
              </Text>
              <Text style={styles.info}>
                Has Audio: {ayah.audio ? '✅ YES' : '❌ NO'}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🔍 Raw Data (JSON)</Text>
              <Text style={styles.jsonText}>
                {JSON.stringify(ayah, null, 2)}
              </Text>
            </View>
          </>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 First 3 Ayahs Summary</Text>
          {ayahs.slice(0, 3).map((a, i) => (
            <View key={i} style={styles.summaryItem}>
              <Text style={styles.summaryTitle}>Ayah {i + 1}:</Text>
              <Text style={styles.summaryText}>
                Arabic: {a.arabic ? `✅ (${a.arabic.substring(0, 20)}...)` : '❌ Missing'}
              </Text>
              <Text style={styles.summaryText}>
                Transliteration: {a.transliteration ? `✅ (${a.transliteration.substring(0, 20)}...)` : '❌ Missing'}
              </Text>
              <Text style={styles.summaryText}>
                Translation: {a.translation ? `✅ (${a.translation.substring(0, 30)}...)` : '❌ Missing'}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ffffff',
    zIndex: 1000,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#059669',
    borderBottomWidth: 1,
    borderBottomColor: '#047857',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#059669',
  },
  text: {
    fontSize: 14,
    marginBottom: 4,
    color: '#374151',
  },
  dataText: {
    fontSize: 14,
    marginBottom: 8,
    color: '#111827',
    padding: 8,
    backgroundColor: '#ffffff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  info: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  jsonText: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: '#374151',
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  navButton: {
    backgroundColor: '#059669',
    padding: 12,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  navButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  ayahNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
  },
  summaryItem: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#ffffff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#059669',
  },
  summaryText: {
    fontSize: 12,
    color: '#374151',
    marginBottom: 4,
  },
});
