import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import Slider from '@react-native-community/slider';

interface Settings {
  arabicFontSize: number;
  translationFontSize: number;
  transliterationFontSize: number;
  darkMode: boolean;
}

interface SettingsPanelProps {
  settings: Settings;
  onUpdateFontSize: (type: string, size: number) => void;
  onClose: () => void;
}

export function SettingsPanel({ settings, onUpdateFontSize, onClose }: SettingsPanelProps) {
  return (
    <Modal
      visible={true}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.container, settings.darkMode ? styles.containerDark : styles.containerLight]}>
          {/* Header */}
          <View style={[styles.header, settings.darkMode && styles.headerDark]}>
            <Text style={[styles.title, settings.darkMode ? styles.textDark : styles.textLight]}>
              Settings
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeButton, settings.darkMode ? styles.closeButtonDark : styles.closeButtonLight]}
            >
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          <View style={styles.content}>
            {/* Arabic Font Size */}
            <View style={styles.setting}>
              <Text style={[styles.label, settings.darkMode ? styles.labelDark : styles.labelLight]}>
                Arabic Font Size: {settings.arabicFontSize}px
              </Text>
              <Slider
                style={styles.slider}
                minimumValue={16}
                maximumValue={36}
                step={1}
                value={settings.arabicFontSize}
                onValueChange={(value) => onUpdateFontSize('arabicFontSize', Math.round(value))}
                minimumTrackTintColor="#059669"
                maximumTrackTintColor={settings.darkMode ? '#374151' : '#d1d5db'}
                thumbTintColor="#059669"
              />
            </View>

            {/* Translation Font Size */}
            <View style={styles.setting}>
              <Text style={[styles.label, settings.darkMode ? styles.labelDark : styles.labelLight]}>
                Translation Font Size: {settings.translationFontSize}px
              </Text>
              <Slider
                style={styles.slider}
                minimumValue={12}
                maximumValue={24}
                step={1}
                value={settings.translationFontSize}
                onValueChange={(value) => onUpdateFontSize('translationFontSize', Math.round(value))}
                minimumTrackTintColor="#059669"
                maximumTrackTintColor={settings.darkMode ? '#374151' : '#d1d5db'}
                thumbTintColor="#059669"
              />
            </View>

            {/* Transliteration Font Size */}
            <View style={styles.setting}>
              <Text style={[styles.label, settings.darkMode ? styles.labelDark : styles.labelLight]}>
                Transliteration Font Size: {settings.transliterationFontSize}px
              </Text>
              <Slider
                style={styles.slider}
                minimumValue={10}
                maximumValue={20}
                step={1}
                value={settings.transliterationFontSize}
                onValueChange={(value) => onUpdateFontSize('transliterationFontSize', Math.round(value))}
                minimumTrackTintColor="#059669"
                maximumTrackTintColor={settings.darkMode ? '#374151' : '#d1d5db'}
                thumbTintColor="#059669"
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  container: {
    width: '100%',
    maxWidth: 448,
    maxHeight: '80%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  containerLight: {
    backgroundColor: '#ffffff',
  },
  containerDark: {
    backgroundColor: '#1f2937',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerDark: {
    borderBottomColor: '#374151',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  textLight: {
    color: '#111827',
  },
  textDark: {
    color: '#f9fafb',
  },
  closeButton: {
    padding: 8,
    borderRadius: 8,
  },
  closeButtonLight: {
    backgroundColor: '#f3f4f6',
  },
  closeButtonDark: {
    backgroundColor: '#374151',
  },
  closeIcon: {
    fontSize: 16,
    color: '#6b7280',
  },
  content: {
    padding: 24,
    gap: 24,
  },
  setting: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  labelLight: {
    color: '#374151',
  },
  labelDark: {
    color: '#d1d5db',
  },
  slider: {
    width: '100%',
    height: 40,
  },
});
