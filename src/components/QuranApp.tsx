import { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet, ActivityIndicator, SafeAreaView, Platform, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRef } from 'react';
import { getSurah, clearSurahCache as clearUniversalCache } from '../services/universalQuranService';
import { getSurahMetadata } from '../data/surahMetadata';
import { HomeScreen } from './HomeScreen';
import { SurahListScreen } from './SurahListScreen';
import { HurufListScreen } from './HurufListScreen';
import { HurufDetailScreen } from './HurufDetailScreen';
import { HurufPracticeScreen } from './HurufPracticeScreen';
import { HurufQuizScreen } from './HurufQuizScreen';
import { HurufFlashcardsScreen } from './HurufFlashcardsScreen';
import { QuranDictionary } from './QuranDictionary';
import { HadithScreen } from './HadithScreen';
import { AzkarScreen } from './AzkarScreen';
import { SurahHeader } from './SurahHeader';
import { AyahCard } from './AyahCard';
import { BookmarksPanel } from './BookmarksPanel';
import { DebugPanel } from './DebugPanel';
import { DownloadPanel } from './DownloadPanel';
import { SettingsButton } from './SettingsButton';
import { useSettings } from '../contexts/SettingsContext';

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

export function QuranApp() {
  // Navigation state
  const [currentScreen, setCurrentScreen] = useState<'home' | 'surahList' | 'surahReader' | 'hurufList' | 'hurufDetail' | 'hurufPractice' | 'hurufQuiz' | 'hurufFlashcards' | 'dictionary' | 'hadith' | 'azkar'>('home');
  const [currentSection, setCurrentSection] = useState<'quran' | 'hadith' | 'azkar' | 'huruf' | 'dictionary' | null>(null);
  const [currentLetterId, setCurrentLetterId] = useState<number | null>(null);
  
  // Surah state
  const [currentSurah, setCurrentSurah] = useState<number | null>(null);
  const [currentSurahName, setCurrentSurahName] = useState('');
  const [currentSurahData, setCurrentSurahData] = useState<{
    arabicName: string;
    englishName: string;
    revelationType: string;
    numberOfAyahs: number;
  } | null>(null);
  const [currentAyah, setCurrentAyah] = useState<number | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  
  // UI state
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showDebug, setShowDebug] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  
  // Data state
  const { settings, updateSetting } = useSettings();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPlayingAyah, setCurrentPlayingAyah] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Refs
  const scrollViewRef = useRef<ScrollView>(null);

  // Load bookmarks on mount
  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadSurahData = async (surahNumber: number = currentSurah) => {
    try {
      setLoading(true);
      const surahData = await getSurah(surahNumber);
      
      if (surahData) {
        setAyahs(surahData.ayahs);
        setCurrentSurah(surahNumber);
        setCurrentSurahName(surahData.name);
        setCurrentSurahData({
          arabicName: surahData.arabicName,
          englishName: surahData.englishName,
          revelationType: surahData.revelationType,
          numberOfAyahs: surahData.numberOfAyahs,
        });
        
        // Log first ayah for debugging
        console.log('\n=== LOADED DATA CHECK ===');
        console.log('Surah:', surahData.name);
        console.log('Total ayahs:', surahData.ayahs.length);
        if (surahData.ayahs.length > 0) {
          console.log('First ayah:');
          console.log('  Arabic:', surahData.ayahs[0].arabic);
          console.log('  Transliteration:', surahData.ayahs[0].transliteration);
          console.log('  Translation:', surahData.ayahs[0].translation);
          console.log('  Audio:', surahData.ayahs[0].audio);
        }
        console.log('========================\n');
      } else {
        console.error('Failed to load surah data');
      }
    } catch (error) {
      console.error('Error loading Surah data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshData = async () => {
    if (currentSurah) {
      await clearUniversalCache(currentSurah);
      await loadSurahData(currentSurah);
    }
  };

  const handleSelectSection = (section: 'quran' | 'hadith' | 'azkar' | 'huruf' | 'dictionary') => {
    setCurrentSection(section);
    if (section === 'quran') {
      setCurrentScreen('surahList');
    } else if (section === 'huruf') {
      setCurrentScreen('hurufList');
    } else if (section === 'dictionary') {
      setCurrentScreen('dictionary');
    } else if (section === 'hadith') {
      setCurrentScreen('hadith');
    } else if (section === 'azkar') {
      setCurrentScreen('azkar');
    }
  };

  const handleSelectSurah = async (surahNumber: number) => {
    setCurrentScreen('surahReader');
    await loadSurahData(surahNumber);
  };

  const handleBackToSurahList = () => {
    setCurrentScreen('surahList');
    setAyahs([]);
    setCurrentSurah(null);
    setCurrentSurahName('');
    setCurrentSurahData(null);
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setCurrentSection(null);
    setAyahs([]);
    setCurrentSurah(null);
    setCurrentSurahName('');
    setCurrentSurahData(null);
    setCurrentLetterId(null);
  };

  const handleSelectLetter = (letterId: number) => {
    setCurrentLetterId(letterId);
    setCurrentScreen('hurufDetail');
  };

  const handleBackToHurufList = () => {
    setCurrentScreen('hurufList');
    setCurrentLetterId(null);
  };

  const handleOpenHurufPractice = () => {
    setCurrentScreen('hurufPractice');
  };

  const handleOpenHurufQuiz = () => {
    setCurrentScreen('hurufQuiz');
  };

  const handleOpenHurufFlashcards = () => {
    setCurrentScreen('hurufFlashcards');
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

  const saveBookmarks = async (newBookmarks: Bookmark[]) => {
    try {
      await AsyncStorage.setItem('quran_bookmarks', JSON.stringify(newBookmarks));
      setBookmarks(newBookmarks);
    } catch (error) {
      console.error('Error saving bookmarks:', error);
    }
  };

  const toggleDarkMode = () => {
    updateSetting('darkMode', !settings.darkMode);
  };

  const handleAyahPlayback = (ayahNumber: number, isPlaying: boolean) => {
    if (isPlaying) {
      // Stop any currently playing ayah
      setCurrentPlayingAyah(ayahNumber);
      setIsPlaying(true);
    } else {
      // Only clear if this was the playing ayah
      if (currentPlayingAyah === ayahNumber) {
        setCurrentPlayingAyah(null);
        setIsPlaying(false);
      }
    }
    
    // Auto-scroll to playing ayah if enabled
    if (isPlaying && settings.autoScroll && scrollViewRef.current) {
      const ayahIndex = ayahs.findIndex(ayah => ayah.number === ayahNumber);
      if (ayahIndex !== -1) {
        // Scroll to the ayah (approximate position)
        const scrollPosition = ayahIndex * 200; // Approximate height per ayah
        scrollViewRef.current.scrollTo({ y: scrollPosition, animated: true });
      }
    }
  };

  const playNextAyah = () => {
    if (currentPlayingAyah) {
      const currentIndex = ayahs.findIndex(ayah => ayah.number === currentPlayingAyah);
      if (currentIndex !== -1 && currentIndex < ayahs.length - 1) {
        const nextAyah = ayahs[currentIndex + 1];
        // Ensure we maintain playing state
        setIsPlaying(true);
        setCurrentPlayingAyah(nextAyah.number);
      }
    }
  };

  const togglePlayPause = () => {
    if (currentPlayingAyah) {
      setIsPlaying(!isPlaying);
    }
  };

  const handleAyahPlaybackComplete = (ayahNumber: number) => {
    console.log('Ayah completed:', ayahNumber, 'Auto-play enabled:', settings.autoPlay);
    
    // Auto-play next ayah if enabled
    if (settings.autoPlay) {
      const currentIndex = ayahs.findIndex(ayah => ayah.number === ayahNumber);
      console.log('Current index:', currentIndex, 'Total ayahs:', ayahs.length);
      
      if (currentIndex !== -1 && currentIndex < ayahs.length - 1) {
        const nextAyah = ayahs[currentIndex + 1];
        console.log('Playing next ayah:', nextAyah.number);
        
        setTimeout(() => {
          setIsPlaying(true);
          setCurrentPlayingAyah(nextAyah.number);
        }, 1000); // Increased delay
      } else {
        // No more ayahs, stop playing
        setCurrentPlayingAyah(null);
        setIsPlaying(false);
      }
    } else {
      // Auto-play disabled, stop
      setCurrentPlayingAyah(null);
      setIsPlaying(false);
    }
  };

  const toggleBookmark = (ayahNumber: number, ayahText: string) => {
    if (!currentSurah) return;
    
    const existingIndex = bookmarks.findIndex(
      b => b.surahNumber === currentSurah && b.ayahNumber === ayahNumber
    );

    let newBookmarks: Bookmark[];
    if (existingIndex >= 0) {
      // Remove bookmark
      newBookmarks = bookmarks.filter((_, index) => index !== existingIndex);
    } else {
      // Add bookmark
      const newBookmark: Bookmark = {
        _id: `${Date.now()}-${ayahNumber}`,
        surahNumber: currentSurah,
        ayahNumber,
        surahName: currentSurahName,
        ayahText,
      };
      newBookmarks = [...bookmarks, newBookmark];
    }
    saveBookmarks(newBookmarks);
  };

  const isBookmarked = (ayahNumber: number) => {
    if (!currentSurah) return false;
    return bookmarks.some(b => b.surahNumber === currentSurah && b.ayahNumber === ayahNumber);
  };

  const containerStyle = [
    styles.container,
    settings.darkMode ? styles.containerDark : styles.containerLight,
    Platform.OS === 'android' ? { paddingTop: StatusBar.currentHeight || 0 } : null
  ];

  const headerStyle = [
    styles.header,
    settings.darkMode ? styles.headerDark : styles.headerLight
  ];

  const buttonStyle = [
    styles.button,
    settings.darkMode ? styles.buttonDark : styles.buttonLight
  ];

  // Show Home Screen
  if (currentScreen === 'home') {
    return (
      <>
        <HomeScreen 
          onSelectSection={handleSelectSection} 
          darkMode={settings.darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
      </>
    );
  }

  // Show Surah List Screen
  if (currentScreen === 'surahList') {
    return (
      <>
        <SurahListScreen
          onSelectSurah={handleSelectSurah}
          onBack={handleBackToHome}
          darkMode={settings.darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
      </>
    );
  }

  // Show Quran Dictionary Screen
  if (currentScreen === 'dictionary') {
    return (
      <QuranDictionary
        onBack={handleBackToHome}
        darkMode={settings.darkMode}
      />
    );
  }

  // Show Hadith Screen
  if (currentScreen === 'hadith') {
    return (
      <HadithScreen
        onBack={handleBackToHome}
        darkMode={settings.darkMode}
      />
    );
  }

  // Show Azkar Screen
  if (currentScreen === 'azkar') {
    return (
      <AzkarScreen
        onBack={handleBackToHome}
        darkMode={settings.darkMode}
      />
    );
  }

  // Show Huruf List Screen
  if (currentScreen === 'hurufList') {
    return (
      <>
        <HurufListScreen
          onSelectLetter={handleSelectLetter}
          onBack={handleBackToHome}
          onOpenPractice={handleOpenHurufPractice}
          darkMode={settings.darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
      </>
    );
  }

  // Show Huruf Detail Screen
  if (currentScreen === 'hurufDetail' && currentLetterId) {
    return (
      <HurufDetailScreen
        letterId={currentLetterId}
        onBack={handleBackToHurufList}
        darkMode={settings.darkMode}
      />
    );
  }

  // Show Huruf Practice Screen
  if (currentScreen === 'hurufPractice') {
    return (
      <HurufPracticeScreen
        onBack={handleBackToHurufList}
        onOpenQuiz={handleOpenHurufQuiz}
        onOpenFlashcards={handleOpenHurufFlashcards}
        darkMode={settings.darkMode}
      />
    );
  }

  // Show Huruf Quiz Screen
  if (currentScreen === 'hurufQuiz') {
    return (
      <HurufQuizScreen
        onBack={handleBackToHurufList}
        darkMode={settings.darkMode}
      />
    );
  }

  // Show Huruf Flashcards Screen
  if (currentScreen === 'hurufFlashcards') {
    return (
      <HurufFlashcardsScreen
        onBack={handleBackToHurufList}
        darkMode={settings.darkMode}
      />
    );
  }

  // Loading state for Surah Reader
  if (loading) {
    const metadata = currentSurah ? getSurahMetadata(currentSurah) : null;
    return (
      <SafeAreaView style={[containerStyle, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#059669" />
        <Text style={styles.loadingText}>Loading {metadata?.name || 'Surah'}...</Text>
        <Text style={styles.loadingSubtext}>Fetching {metadata?.numberOfAyahs || ''} ayahs...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={containerStyle}>
      {/* Sticky Header Controls */}
      <View
        style={[
          styles.headerSpacer,
          settings.darkMode ? styles.headerSpacerDark : styles.headerSpacerLight
        ]}
      >
        <View style={headerStyle}>
          <View style={styles.buttonRow}>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                onPress={handleBackToSurahList}
                style={[buttonStyle, styles.backButtonStyle]}
              >
                <Text style={styles.buttonIcon}>‹</Text>
              </TouchableOpacity>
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
            </View>
            <View style={styles.buttonGroup}>
              <SettingsButton size={20} />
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
        </View>
      </View>
      {/* end header spacer */}

      <ScrollView ref={scrollViewRef} style={styles.scrollView} contentContainerStyle={styles.contentContainer}>

        {/* Bookmarks Panel */}
        {showBookmarks && (
          <BookmarksPanel
            bookmarks={bookmarks}
            onClose={() => setShowBookmarks(false)}
          />
        )}

        {/* Surah Header */}
        {currentSurahData && (
          <SurahHeader
            surahNumber={currentSurah || undefined}
            surahName={currentSurahName}
            arabicName={currentSurahData.arabicName}
            englishName={currentSurahData.englishName}
            revelationType={currentSurahData.revelationType}
            numberOfAyahs={currentSurahData.numberOfAyahs}
            darkMode={settings.darkMode}
          />
        )}

        {/* Current Surah Info */}
        {currentSurah && (
          <View style={[styles.currentSurahInfo, settings.darkMode && styles.currentSurahInfoDark]}>
            <Text style={[styles.currentSurahText, settings.darkMode && styles.currentSurahTextDark]}>
              {currentSurahName} (Surah {currentSurah})
            </Text>
            <TouchableOpacity
              onPress={handleBackToSurahList}
              style={[styles.changeSurahButton, settings.darkMode && styles.changeSurahButtonDark]}
            >
              <Text style={[styles.changeSurahButtonText, settings.darkMode && styles.changeSurahButtonTextDark]}>
                Change Surah
              </Text>
            </TouchableOpacity>
          </View>
        )}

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
              isActive={currentPlayingAyah === ayah.number}
              shouldPlay={currentPlayingAyah === ayah.number && isPlaying}
              onPlayAyah={handleAyahPlayback}
              onPlaybackComplete={() => handleAyahPlaybackComplete(ayah.number)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Bottom Audio Controls */}
      {currentPlayingAyah && (
        <View style={[styles.bottomControls, settings.darkMode && styles.bottomControlsDark]}>
          <Text style={[styles.currentAyahText, settings.darkMode && styles.textDark]}>
            Ayah {currentPlayingAyah}
          </Text>
          <View style={styles.controlButtons}>
            <TouchableOpacity onPress={togglePlayPause} style={styles.controlButton}>
              <Text style={styles.controlIcon}>{isPlaying ? '⏸️' : '▶️'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={playNextAyah} style={styles.controlButton}>
              <Text style={styles.controlIcon}>⏭️</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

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
    </SafeAreaView>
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
  headerSpacer: {
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  headerSpacerLight: {
    backgroundColor: '#f9fafb',
  },
  headerSpacerDark: {
    backgroundColor: '#0f172a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    width: '100%',
  },
  buttonGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 14,
    rowGap: 12,
  },
  button: {
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 2,
    marginVertical: 2,
  },
  buttonLight: {
    backgroundColor: '#d1fae5',
  },
  buttonDark: {
    backgroundColor: '#064e3b',
  },
  backButtonStyle: {
    backgroundColor: '#d1fae5',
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
  currentSurahInfo: {
    padding: 16,
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  currentSurahInfoDark: {
    backgroundColor: '#064e3b',
  },
  currentSurahText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
    flex: 1,
  },
  currentSurahTextDark: {
    color: '#d1fae5',
  },
  changeSurahButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#059669',
    borderRadius: 8,
  },
  changeSurahButtonDark: {
    backgroundColor: '#10b981',
  },
  changeSurahButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  changeSurahButtonTextDark: {
    color: '#ffffff',
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  bottomControlsDark: {
    backgroundColor: '#1f2937',
    borderTopColor: '#374151',
  },
  currentAyahText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  controlButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  controlButton: {
    padding: 8,
  },
  controlIcon: {
    fontSize: 24,
  },
});
