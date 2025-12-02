import { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCompleteSurahBaqarah, clearSurahCache } from '../services/quranDataService';
import { SurahHeader } from './SurahHeader';
import { AyahCard } from './AyahCard';
import { SettingsPanel } from './SettingsPanel';
import { BookmarksPanel } from './BookmarksPanel';
import { DebugPanel } from './DebugPanel';
import { DownloadPanel } from './DownloadPanel';

interface Settings {
  arabicFontSize: number;
  translationFontSize: number;
  transliterationFontSize: number;
  darkMode: boolean;
  autoPlay: boolean;
}

interface Bookmark {
  _id: string;
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  ayahText: string;
}

interface Ayah {
  number: number;
  arabic: string;
  translation: string;
  transliteration: string;
  audio?: string;
}

const DEFAULT_SETTINGS: Settings = {
  arabicFontSize: 24,
  translationFontSize: 16,
  transliterationFontSize: 14,
  darkMode: false,
  autoPlay: false,
};

export function QuranApp() {
  const [currentAyah, setCurrentAyah] = useState<number | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showDebug, setShowDebug] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);

  // Load settings, bookmarks, and Surah data on mount
  useEffect(() => {
    loadSettings();
    loadBookmarks();
    loadSurahData();
  }, []);

  const loadSurahData = async () => {
    try {
      setLoading(true);
      const surahData = await getCompleteSurahBaqarah();
      setAyahs(surahData.ayahs);
      
      // Log first ayah for debugging
      console.log('\n=== LOADED DATA CHECK ===');
      console.log('Total ayahs:', surahData.ayahs.length);
      if (surahData.ayahs.length > 0) {
        console.log('First ayah:');
        console.log('  Arabic:', surahData.ayahs[0].arabic);
        console.log('  Transliteration:', surahData.ayahs[0].transliteration);
        console.log('  Translation:', surahData.ayahs[0].translation);
        console.log('  Audio:', surahData.ayahs[0].audio);
      }
      console.log('========================\n');
    } catch (error) {
      console.error('Error loading Surah data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshData = async () => {
    await clearSurahCache();
    await loadSurahData();
  };

  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem('quran_settings');
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const loadBookmarks = async () => {
    try {
      const savedBookmarks = await AsyncStorage.getItem('quran_bookmarks');
      if (savedBookmarks) {
        setBookmarks(JSON.parse(savedBookmarks));
      }
    } catch (error) {
      console.error('Error loading bookmarks:', error);
    }
  };

  const saveSettings = async (newSettings: Settings) => {
    try {
      await AsyncStorage.setItem('quran_settings', JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const saveBookmarks = async (newBookmarks: Bookmark[]) => {
    try {
      await AsyncStorage.setItem('quran_bookmarks', JSON.stringify(newBookmarks));
      setBookmarks(newBookmarks);
    } catch (error) {
      console.error('Error saving bookmarks:', error);
    }
  };

  const toggleDarkMode = () => {
    const newSettings = { ...settings, darkMode: !settings.darkMode };
    saveSettings(newSettings);
  };

  const updateFontSize = (type: string, size: number) => {
    const newSettings = { ...settings, [type]: size };
    saveSettings(newSettings);
  };

  const toggleBookmark = (ayahNumber: number, ayahText: string) => {
    const existingIndex = bookmarks.findIndex(
      b => b.surahNumber === 2 && b.ayahNumber === ayahNumber
    );

    let newBookmarks: Bookmark[];
    if (existingIndex >= 0) {
      // Remove bookmark
      newBookmarks = bookmarks.filter((_, index) => index !== existingIndex);
    } else {
      // Add bookmark
      const newBookmark: Bookmark = {
        _id: `${Date.now()}-${ayahNumber}`,
        surahNumber: 2,
        ayahNumber,
        surahName: 'Al-Baqarah',
        ayahText,
      };
      newBookmarks = [...bookmarks, newBookmark];
    }
    saveBookmarks(newBookmarks);
  };

  const isBookmarked = (ayahNumber: number) => {
    return bookmarks.some(b => b.surahNumber === 2 && b.ayahNumber === ayahNumber);
  };

  const containerStyle = [
    styles.container,
    settings.darkMode ? styles.containerDark : styles.containerLight
  ];

  const headerStyle = [
    styles.header,
    settings.darkMode ? styles.headerDark : styles.headerLight
  ];

  const buttonStyle = [
    styles.button,
    settings.darkMode ? styles.buttonDark : styles.buttonLight
  ];

  if (loading) {
    return (
      <View style={[containerStyle, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#059669" />
        <Text style={styles.loadingText}>Loading Surah Al-Baqarah...</Text>
        <Text style={styles.loadingSubtext}>Fetching all 286 ayahs...</Text>
      </View>
    );
  }

  return (
    <View style={containerStyle}>
      {/* Sticky Header Controls */}
      <View style={headerStyle}>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            onPress={() => setShowDownload(!showDownload)}
            style={[buttonStyle, styles.downloadButton]}
          >
            <Text style={styles.buttonIcon}>📥</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowDebug(!showDebug)}
            style={[buttonStyle, styles.debugButton]}
          >
            <Text style={styles.buttonIcon}>🔍</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleRefreshData}
            style={buttonStyle}
          >
            <Text style={styles.buttonIcon}>🔄</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowSettings(!showSettings)}
            style={buttonStyle}
          >
            <Text style={styles.buttonIcon}>⚙️</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowBookmarks(!showBookmarks)}
            style={buttonStyle}
          >
            <Text style={styles.buttonIcon}>🔖</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={toggleDarkMode}
            style={buttonStyle}
          >
            <Text style={styles.buttonIcon}>{settings.darkMode ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>

        {/* Settings Panel */}
        {showSettings && (
          <SettingsPanel
            settings={settings}
            onUpdateFontSize={updateFontSize}
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* Bookmarks Panel */}
        {showBookmarks && (
          <BookmarksPanel
            bookmarks={bookmarks}
            onClose={() => setShowBookmarks(false)}
          />
        )}

        {/* Surah Header */}
        <SurahHeader />

        {/* Ayah Count Info */}
        <View style={styles.infoContainer}>
          <Text style={[styles.infoText, settings.darkMode && styles.infoTextDark]}>
            {ayahs.length} ayahs loaded
          </Text>
        </View>

        {/* Ayahs */}
        <View style={styles.ayahsContainer}>
          {ayahs.map((ayah) => (
            <AyahCard
              key={ayah.number}
              ayah={ayah}
              settings={settings}
              isBookmarked={isBookmarked(ayah.number)}
              onToggleBookmark={() => toggleBookmark(ayah.number, ayah.arabic)}
              onPlayAyah={(ayahNumber) => {
                setCurrentAyah(ayahNumber);
              }}
            />
          ))}
        </View>
      </ScrollView>

      {/* Download Panel */}
      {showDownload && (
        <DownloadPanel
          onClose={() => setShowDownload(false)}
          darkMode={settings.darkMode}
        />
      )}

      {/* Debug Panel */}
      {showDebug && (
        <DebugPanel
          ayahs={ayahs}
          onClose={() => setShowDebug(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerLight: {
    backgroundColor: '#f9fafb',
  },
  containerDark: {
    backgroundColor: '#111827',
  },
  contentContainer: {
    maxWidth: 896,
    width: '100%',
    alignSelf: 'center',
    padding: 16,
    paddingTop: 24,
    paddingBottom: 96,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerLight: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerDark: {
    backgroundColor: '#1f2937',
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    padding: 8,
    borderRadius: 8,
  },
  buttonLight: {
    backgroundColor: '#d1fae5',
  },
  buttonDark: {
    backgroundColor: '#064e3b',
  },
  downloadButton: {
    backgroundColor: '#dbeafe',
  },
  debugButton: {
    backgroundColor: '#fef3c7',
  },
  buttonIcon: {
    fontSize: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 18,
    color: '#059669',
    fontWeight: '600',
  },
  loadingSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#6b7280',
  },
  infoContainer: {
    padding: 12,
    backgroundColor: '#ecfdf5',
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '500',
  },
  infoTextDark: {
    color: '#10b981',
  },
  ayahsContainer: {
    gap: 24,
  },
});
