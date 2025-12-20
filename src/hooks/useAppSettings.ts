import { useSettings as useSettingsContext } from '../contexts/SettingsContext';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as ScreenOrientation from 'expo-screen-orientation';

export function useAppSettings() {
  const { settings, updateSetting, resetSettings, isLoading } = useSettingsContext();

  // Apply settings that affect the app globally
  useEffect(() => {
    // Keep screen on setting
    if (settings.keepScreenOn) {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.DEFAULT);
    }
  }, [settings.keepScreenOn]);

  // Helper functions for common operations
  const toggleDarkMode = () => updateSetting('darkMode', !settings.darkMode);
  const toggleTranslation = () => updateSetting('showTranslation', !settings.showTranslation);
  const toggleTransliteration = () => updateSetting('showTransliteration', !settings.showTransliteration);
  const toggleAutoPlay = () => updateSetting('autoPlay', !settings.autoPlay);

  const increaseFontSize = (type: 'arabicFontSize' | 'translationFontSize' | 'transliterationFontSize') => {
    const maxSizes = {
      arabicFontSize: 48,
      translationFontSize: 28,
      transliterationFontSize: 24,
    };
    const currentSize = settings[type];
    const newSize = Math.min(currentSize + 2, maxSizes[type]);
    updateSetting(type, newSize);
  };

  const decreaseFontSize = (type: 'arabicFontSize' | 'translationFontSize' | 'transliterationFontSize') => {
    const minSizes = {
      arabicFontSize: 16,
      translationFontSize: 12,
      transliterationFontSize: 10,
    };
    const currentSize = settings[type];
    const newSize = Math.max(currentSize - 2, minSizes[type]);
    updateSetting(type, newSize);
  };

  const getThemeColors = () => {
    if (settings.darkMode) {
      return {
        background: '#111827',
        surface: '#1f2937',
        card: '#374151',
        text: '#f9fafb',
        textSecondary: '#d1d5db',
        border: '#4b5563',
        primary: '#059669',
        accent: '#10b981',
      };
    }
    return {
      background: '#f9fafb',
      surface: '#ffffff',
      card: '#f3f4f6',
      text: '#111827',
      textSecondary: '#6b7280',
      border: '#e5e7eb',
      primary: '#059669',
      accent: '#10b981',
    };
  };

  const getStatusBarStyle = () => {
    return settings.darkMode ? 'light' : 'dark';
  };

  return {
    settings,
    updateSetting,
    resetSettings,
    isLoading,
    // Helper functions
    toggleDarkMode,
    toggleTranslation,
    toggleTransliteration,
    toggleAutoPlay,
    increaseFontSize,
    decreaseFontSize,
    getThemeColors,
    getStatusBarStyle,
  };
}
