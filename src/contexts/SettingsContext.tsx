import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AppSettings {
  arabicFontSize: number;
  translationFontSize: number;
  transliterationFontSize: number;
  darkMode: boolean;
  autoPlay: boolean;
  showTranslation: boolean;
  showTransliteration: boolean;
  playbackSpeed: number;
  notifications: boolean;
  vibration: boolean;
  keepScreenOn: boolean;
  fontSize: number;
  lineSpacing: number;
  wordSpacing: number;
  nightMode: boolean;
  autoScroll: boolean;
  highlightAyah: boolean;
}

interface SettingsContextType {
  settings: AppSettings;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => Promise<void>;
  resetSettings: () => Promise<void>;
  isLoading: boolean;
}

const defaultSettings: AppSettings = {
  arabicFontSize: 24,
  translationFontSize: 16,
  transliterationFontSize: 14,
  darkMode: false,
  autoPlay: false,
  showTranslation: true,
  showTransliteration: true,
  playbackSpeed: 1.0,
  notifications: true,
  vibration: true,
  keepScreenOn: false,
  fontSize: 16,
  lineSpacing: 1.5,
  wordSpacing: 1.0,
  nightMode: false,
  autoScroll: false,
  highlightAyah: true,
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem('appSettings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSetting = async <K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) => {
    try {
      const newSettings = { ...settings, [key]: value };
      await AsyncStorage.setItem('appSettings', JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (error) {
      console.error('Error saving setting:', error);
    }
  };

  const resetSettings = async () => {
    try {
      await AsyncStorage.setItem('appSettings', JSON.stringify(defaultSettings));
      setSettings(defaultSettings);
    } catch (error) {
      console.error('Error resetting settings:', error);
    }
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSetting,
        resetSettings,
        isLoading,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
