import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../contexts/SettingsContext';

interface SettingsButtonProps {
  size?: number;
  color?: string;
}

export function SettingsButton({ size = 24, color }: SettingsButtonProps) {
  const router = useRouter();
  const { settings } = useSettings();
  
  const iconColor = color || (settings.darkMode ? '#f9fafb' : '#374151');

  return (
    <TouchableOpacity
      style={[styles.button, settings.darkMode && styles.buttonDark]}
      onPress={() => router.push('/settings')}
    >
      <Ionicons name="settings-outline" size={size} color={iconColor} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  buttonDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});
