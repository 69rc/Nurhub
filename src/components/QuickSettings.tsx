import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSettings } from '../contexts/SettingsContext';

export function QuickSettings() {
  const router = useRouter();
  const { settings, updateSetting } = useSettings();

  const quickActions = [
    {
      title: 'Dark Mode',
      value: settings.darkMode,
      onToggle: () => updateSetting('darkMode', !settings.darkMode),
      icon: settings.darkMode ? '🌙' : '☀️',
    },
    {
      title: 'Translation',
      value: settings.showTranslation,
      onToggle: () => updateSetting('showTranslation', !settings.showTranslation),
      icon: '📖',
    },
    {
      title: 'Transliteration',
      value: settings.showTransliteration,
      onToggle: () => updateSetting('showTransliteration', !settings.showTransliteration),
      icon: '🔤',
    },
    {
      title: 'Auto Play',
      value: settings.autoPlay,
      onToggle: () => updateSetting('autoPlay', !settings.autoPlay),
      icon: '▶️',
    },
  ];

  return (
    <View style={[styles.container, settings.darkMode && styles.containerDark]}>
      <View style={styles.header}>
        <Text style={[styles.title, settings.darkMode && styles.textDark]}>Quick Settings</Text>
        <TouchableOpacity
          onPress={() => router.push('/settings')}
          style={[styles.moreButton, settings.darkMode && styles.moreButtonDark]}
        >
          <Text style={[styles.moreText, settings.darkMode && styles.textDark]}>More</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.grid}>
        {quickActions.map((action, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.quickAction,
              settings.darkMode && styles.quickActionDark,
              action.value && styles.quickActionActive,
            ]}
            onPress={action.onToggle}
          >
            <Text style={styles.actionIcon}>{action.icon}</Text>
            <Text style={[
              styles.actionTitle,
              settings.darkMode && styles.textDark,
              action.value && styles.actionTitleActive,
            ]}>
              {action.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    margin: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  containerDark: {
    backgroundColor: '#1f2937',
    borderColor: '#374151',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  textDark: {
    color: '#f9fafb',
  },
  moreButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  moreButtonDark: {
    backgroundColor: '#374151',
  },
  moreText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickAction: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  quickActionDark: {
    backgroundColor: '#374151',
    borderColor: '#4b5563',
  },
  quickActionActive: {
    backgroundColor: '#ecfdf5',
    borderColor: '#059669',
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6b7280',
    textAlign: 'center',
  },
  actionTitleActive: {
    color: '#059669',
  },
});
