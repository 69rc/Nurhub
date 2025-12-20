import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Slider from '@react-native-community/slider';
import { useSettings } from '../src/contexts/SettingsContext';
import { SettingsManager } from '../src/utils/SettingsManager';

export default function SettingsScreen() {
  const router = useRouter();
  const { settings, updateSetting, resetSettings: resetSettingsContext } = useSettings();

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all settings to default?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: resetSettingsContext,
        },
      ]
    );
  };

  const SettingItem = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={[styles.settingItem, settings.darkMode && styles.settingItemDark]}>
      <Text style={[styles.settingTitle, settings.darkMode && styles.textDark]}>{title}</Text>
      {children}
    </View>
  );

  const SwitchSetting = ({ title, value, onValueChange }: { title: string; value: boolean; onValueChange: (value: boolean) => void }) => (
    <View style={[styles.settingRow, settings.darkMode && styles.settingRowDark]}>
      <Text style={[styles.settingLabel, settings.darkMode && styles.textDark]}>{title}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#767577', true: '#059669' }}
        thumbColor={value ? '#10b981' : '#f4f3f4'}
      />
    </View>
  );

  const SliderSetting = ({ title, value, min, max, step, onValueChange, unit = 'px' }: {
    title: string;
    value: number;
    min: number;
    max: number;
    step: number;
    onValueChange: (value: number) => void;
    unit?: string;
  }) => (
    <SettingItem title={`${title}: ${value}${unit}`}>
      <Slider
        style={styles.slider}
        minimumValue={min}
        maximumValue={max}
        step={step}
        value={value}
        onValueChange={onValueChange}
        minimumTrackTintColor="#059669"
        maximumTrackTintColor={settings.darkMode ? '#374151' : '#d1d5db'}
        thumbTintColor="#059669"
      />
    </SettingItem>
  );

  return (
    <View style={[styles.container, settings.darkMode && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, settings.darkMode && styles.headerDark]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={[styles.backIcon, settings.darkMode && styles.textDark]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, settings.darkMode && styles.textDark]}>Settings</Text>
        <TouchableOpacity onPress={handleResetSettings} style={styles.resetButton}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Theme Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, settings.darkMode && styles.textDark]}>Theme</Text>
          
          <View style={[styles.themeSelector, settings.darkMode && styles.themeSelectorDark]}>
            <TouchableOpacity
              style={[
                styles.themeOption,
                !settings.darkMode && styles.themeOptionActive,
                settings.darkMode && styles.themeOptionDark,
              ]}
              onPress={() => updateSetting('darkMode', false)}
            >
              <Text style={[styles.themeText, !settings.darkMode && styles.themeTextActive]}>☀️ Light</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.themeOption,
                settings.darkMode && styles.themeOptionActive,
                settings.darkMode && styles.themeOptionDark,
              ]}
              onPress={() => updateSetting('darkMode', true)}
            >
              <Text style={[styles.themeText, settings.darkMode && styles.themeTextActive]}>🌙 Dark</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Display Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, settings.darkMode && styles.textDark]}>Display</Text>
          
          <SwitchSetting
            title="Dark Mode"
            value={settings.darkMode}
            onValueChange={(value) => updateSetting('darkMode', value)}
          />
          
          <SwitchSetting
            title="Night Mode"
            value={settings.nightMode}
            onValueChange={(value) => updateSetting('nightMode', value)}
          />
          
          <SwitchSetting
            title="Keep Screen On"
            value={settings.keepScreenOn}
            onValueChange={(value) => updateSetting('keepScreenOn', value)}
          />
        </View>

        {/* Font Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, settings.darkMode && styles.textDark]}>Font Settings</Text>
          
          <SliderSetting
            title="Arabic Font Size"
            value={settings.arabicFontSize}
            min={16}
            max={48}
            step={1}
            onValueChange={(value) => updateSetting('arabicFontSize', Math.round(value))}
          />
          
          <SliderSetting
            title="Translation Font Size"
            value={settings.translationFontSize}
            min={12}
            max={28}
            step={1}
            onValueChange={(value) => updateSetting('translationFontSize', Math.round(value))}
          />
          
          <SliderSetting
            title="Transliteration Font Size"
            value={settings.transliterationFontSize}
            min={10}
            max={24}
            step={1}
            onValueChange={(value) => updateSetting('transliterationFontSize', Math.round(value))}
          />
          
          <SliderSetting
            title="Line Spacing"
            value={settings.lineSpacing}
            min={1.0}
            max={3.0}
            step={0.1}
            onValueChange={(value) => updateSetting('lineSpacing', Math.round(value * 10) / 10)}
            unit="x"
          />
          
          <SliderSetting
            title="Word Spacing"
            value={settings.wordSpacing}
            min={0.5}
            max={2.0}
            step={0.1}
            onValueChange={(value) => updateSetting('wordSpacing', Math.round(value * 10) / 10)}
            unit="x"
          />
        </View>

        {/* Reading Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, settings.darkMode && styles.textDark]}>Reading</Text>
          
          <SwitchSetting
            title="Show Translation"
            value={settings.showTranslation}
            onValueChange={(value) => updateSetting('showTranslation', value)}
          />
          
          <SwitchSetting
            title="Show Transliteration"
            value={settings.showTransliteration}
            onValueChange={(value) => updateSetting('showTransliteration', value)}
          />
          
          <SwitchSetting
            title="Auto Scroll"
            value={settings.autoScroll}
            onValueChange={(value) => updateSetting('autoScroll', value)}
          />
          
          <SwitchSetting
            title="Highlight Current Ayah"
            value={settings.highlightAyah}
            onValueChange={(value) => updateSetting('highlightAyah', value)}
          />
        </View>

        {/* Audio Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, settings.darkMode && styles.textDark]}>Audio</Text>
          
          <SwitchSetting
            title="Auto Play Next Ayah"
            value={settings.autoPlay}
            onValueChange={(value) => updateSetting('autoPlay', value)}
          />
          
          <SliderSetting
            title="Playback Speed"
            value={settings.playbackSpeed}
            min={0.5}
            max={2.0}
            step={0.1}
            onValueChange={(value) => updateSetting('playbackSpeed', Math.round(value * 10) / 10)}
            unit="x"
          />
        </View>

        {/* Notification Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, settings.darkMode && styles.textDark]}>Notifications</Text>
          
          <SwitchSetting
            title="Push Notifications"
            value={settings.notifications}
            onValueChange={(value) => updateSetting('notifications', value)}
          />
          
          <SwitchSetting
            title="Vibration"
            value={settings.vibration}
            onValueChange={(value) => updateSetting('vibration', value)}
          />
        </View>

        {/* Data Management */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, settings.darkMode && styles.textDark]}>Data</Text>
          
          <TouchableOpacity
            style={[styles.actionButton, settings.darkMode && styles.actionButtonDark]}
            onPress={() => SettingsManager.exportSettings()}
          >
            <Text style={[styles.actionButtonText, settings.darkMode && styles.textDark]}>📤 Export Settings</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, settings.darkMode && styles.actionButtonDark]}
            onPress={() => Alert.alert('Import Settings', 'Please select a settings file to import', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Select File', onPress: () => Alert.alert('Info', 'File picker coming soon!') }
            ])}
          >
            <Text style={[styles.actionButtonText, settings.darkMode && styles.textDark]}>📥 Import Settings</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, settings.darkMode && styles.actionButtonDark]}
            onPress={() => SettingsManager.restoreBackup()}
          >
            <Text style={[styles.actionButtonText, settings.darkMode && styles.textDark]}>🔄 Restore Backup</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonDanger]}
            onPress={() => Alert.alert('Clear All Data', 'This will clear all settings and backups. Continue?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear All', style: 'destructive', onPress: () => SettingsManager.clearAllData() }
            ])}
          >
            <Text style={styles.actionButtonDangerText}>🗑️ Clear All Data</Text>
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, settings.darkMode && styles.textDark]}>About</Text>
          
          <View style={[styles.infoItem, settings.darkMode && styles.infoItemDark]}>
            <Text style={[styles.infoLabel, settings.darkMode && styles.textDark]}>App Version</Text>
            <Text style={[styles.infoValue, settings.darkMode && styles.textSecondaryDark]}>1.0.0</Text>
          </View>
          
          <TouchableOpacity
            style={[styles.infoItem, settings.darkMode && styles.infoItemDark]}
            onPress={() => Alert.alert('Privacy Policy', 'Feature coming soon!')}
          >
            <Text style={[styles.infoLabel, settings.darkMode && styles.textDark]}>Privacy Policy</Text>
            <Text style={[styles.infoArrow, settings.darkMode && styles.textSecondaryDark]}>→</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.infoItem, settings.darkMode && styles.infoItemDark]}
            onPress={() => Alert.alert('Terms of Service', 'Feature coming soon!')}
          >
            <Text style={[styles.infoLabel, settings.darkMode && styles.textDark]}>Terms of Service</Text>
            <Text style={[styles.infoArrow, settings.darkMode && styles.textSecondaryDark]}>→</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.infoItem, settings.darkMode && styles.infoItemDark]}
            onPress={() => Alert.alert('Contact Support', 'Email: support@nurhub.app')}
          >
            <Text style={[styles.infoLabel, settings.darkMode && styles.textDark]}>Contact Support</Text>
            <Text style={[styles.infoArrow, settings.darkMode && styles.textSecondaryDark]}>→</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  containerDark: {
    backgroundColor: '#111827',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerDark: {
    backgroundColor: '#1f2937',
    borderBottomColor: '#374151',
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    fontSize: 24,
    color: '#374151',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  resetButton: {
    padding: 8,
  },
  resetText: {
    color: '#dc2626',
    fontSize: 16,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  settingItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  settingItemDark: {
    backgroundColor: '#1f2937',
    borderColor: '#374151',
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  settingRowDark: {
    backgroundColor: '#1f2937',
    borderColor: '#374151',
  },
  settingLabel: {
    fontSize: 16,
    color: '#111827',
    flex: 1,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoItemDark: {
    backgroundColor: '#1f2937',
    borderColor: '#374151',
  },
  infoLabel: {
    fontSize: 16,
    color: '#111827',
  },
  infoValue: {
    fontSize: 16,
    color: '#6b7280',
  },
  textDark: {
    color: '#f9fafb',
  },
  textSecondaryDark: {
    color: '#d1d5db',
  },
  themeSelector: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 4,
    marginBottom: 12,
  },
  themeSelectorDark: {
    backgroundColor: '#374151',
  },
  themeOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  themeOptionActive: {
    backgroundColor: '#059669',
  },
  themeOptionDark: {
    backgroundColor: 'transparent',
  },
  themeText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6b7280',
  },
  themeTextActive: {
    color: '#ffffff',
  },
  actionButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  actionButtonDark: {
    backgroundColor: '#1f2937',
    borderColor: '#374151',
  },
  actionButtonText: {
    fontSize: 16,
    color: '#111827',
  },
  actionButtonDanger: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  actionButtonDangerText: {
    fontSize: 16,
    color: '#dc2626',
  },
  infoArrow: {
    fontSize: 16,
    color: '#6b7280',
  },
  bottomPadding: {
    height: 32,
  },
});
