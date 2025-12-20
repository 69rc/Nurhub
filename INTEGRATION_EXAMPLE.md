# 🔧 Integration Example - All 114 Surahs

## Quick Integration Guide

This guide shows you how to integrate all 114 surahs into your existing Quran app.

---

## 📝 Step-by-Step Integration

### Step 1: Update QuranApp Component

Add surah selection functionality to your main app:

```typescript
// src/components/QuranApp.tsx

import { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { getSurah } from '../services/universalQuranService';
import { SurahSelector } from './SurahSelector';
import { AyahCard } from './AyahCard';
import { SurahHeader } from './SurahHeader';

export function QuranApp() {
  const [currentSurahNumber, setCurrentSurahNumber] = useState(2); // Default: Al-Baqarah
  const [showSurahSelector, setShowSurahSelector] = useState(false);
  const [ayahs, setAyahs] = useState([]);
  const [surahInfo, setSurahInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load surah when component mounts or surah changes
  useEffect(() => {
    loadSurah(currentSurahNumber);
  }, [currentSurahNumber]);

  const loadSurah = async (surahNumber) => {
    try {
      setLoading(true);
      console.log(`Loading Surah ${surahNumber}...`);
      
      const surah = await getSurah(surahNumber);
      
      if (surah) {
        setAyahs(surah.ayahs);
        setSurahInfo({
          number: surah.number,
          name: surah.name,
          arabicName: surah.arabicName,
          englishName: surah.englishName,
          revelationType: surah.revelationType,
          numberOfAyahs: surah.numberOfAyahs
        });
        console.log(`✅ Loaded ${surah.name} with ${surah.ayahs.length} ayahs`);
      }
    } catch (error) {
      console.error('Error loading surah:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSurahChange = (surahNumber) => {
    setCurrentSurahNumber(surahNumber);
    setShowSurahSelector(false);
  };

  const goToNextSurah = () => {
    if (currentSurahNumber < 114) {
      setCurrentSurahNumber(currentSurahNumber + 1);
    }
  };

  const goToPreviousSurah = () => {
    if (currentSurahNumber > 1) {
      setCurrentSurahNumber(currentSurahNumber - 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header with Surah Selector Button */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setShowSurahSelector(true)}
          style={styles.selectorButton}
        >
          <Text style={styles.buttonText}>📖 Select Surah</Text>
        </TouchableOpacity>

        {/* Navigation Buttons */}
        <View style={styles.navigation}>
          <TouchableOpacity
            onPress={goToPreviousSurah}
            disabled={currentSurahNumber === 1}
            style={[styles.navButton, currentSurahNumber === 1 && styles.disabled]}
          >
            <Text>← Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={goToNextSurah}
            disabled={currentSurahNumber === 114}
            style={[styles.navButton, currentSurahNumber === 114 && styles.disabled]}
          >
            <Text>Next →</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Surah Selector Modal */}
      {showSurahSelector && (
        <SurahSelector
          currentSurah={currentSurahNumber}
          onSurahChange={handleSurahChange}
          onClose={() => setShowSurahSelector(false)}
        />
      )}

      {/* Surah Content */}
      <ScrollView style={styles.content}>
        {surahInfo && (
          <View style={styles.surahInfo}>
            <Text style={styles.surahName}>{surahInfo.name}</Text>
            <Text style={styles.arabicName}>{surahInfo.arabicName}</Text>
            <Text style={styles.surahDetails}>
              {surahInfo.englishName} • {surahInfo.numberOfAyahs} ayahs • {surahInfo.revelationType}
            </Text>
          </View>
        )}

        {loading ? (
          <Text style={styles.loading}>Loading...</Text>
        ) : (
          ayahs.map((ayah) => (
            <AyahCard
              key={ayah.number}
              ayah={ayah}
              // ... other props
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  selectorButton: {
    backgroundColor: '#059669',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navButton: {
    padding: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 6,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    flex: 1,
  },
  surahInfo: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  surahName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
  },
  arabicName: {
    fontSize: 32,
    fontFamily: 'Arabic',
    color: '#059669',
    marginVertical: 8,
  },
  surahDetails: {
    fontSize: 14,
    color: '#6b7280',
  },
  loading: {
    textAlign: 'center',
    padding: 20,
    fontSize: 16,
    color: '#6b7280',
  },
});
```

---

### Step 2: Create Download Manager Component

```typescript
// src/components/DownloadAllSurahs.tsx

import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { downloadAllSurahs, getDownloadProgress } from '../services/universalQuranService';

export function DownloadAllSurahs({ onClose }) {
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 114, surahName: '' });
  const [completed, setCompleted] = useState(false);

  const startDownload = async () => {
    setDownloading(true);
    setCompleted(false);

    try {
      await downloadAllSurahs((current, total, surahName) => {
        setProgress({ current, total, surahName });
      });

      setCompleted(true);
      console.log('✅ All surahs downloaded!');
    } catch (error) {
      console.error('Error downloading surahs:', error);
    } finally {
      setDownloading(false);
    }
  };

  const percentage = Math.round((progress.current / progress.total) * 100);

  return (
    <View style={styles.container}>
      <View style={styles.modal}>
        <Text style={styles.title}>Download All Surahs</Text>
        <Text style={styles.subtitle}>
          Download all 114 surahs for offline reading
        </Text>

        {!downloading && !completed && (
          <TouchableOpacity
            onPress={startDownload}
            style={styles.downloadButton}
          >
            <Text style={styles.buttonText}>📥 Start Download</Text>
          </TouchableOpacity>
        )}

        {downloading && (
          <View style={styles.progressContainer}>
            <ActivityIndicator size="large" color="#059669" />
            <Text style={styles.progressText}>
              Downloading {progress.current}/{progress.total}
            </Text>
            <Text style={styles.surahName}>{progress.surahName}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${percentage}%` }]} />
            </View>
            <Text style={styles.percentage}>{percentage}%</Text>
          </View>
        )}

        {completed && (
          <View style={styles.completedContainer}>
            <Text style={styles.completedIcon}>✅</Text>
            <Text style={styles.completedText}>
              All surahs downloaded successfully!
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}
            >
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
          </View>
        )}

        {!downloading && (
          <TouchableOpacity
            onPress={onClose}
            style={styles.cancelButton}
          >
            <Text>Cancel</Text>
          </TouchableOpacity>
        )}
      </View>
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
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 20,
    textAlign: 'center',
  },
  downloadButton: {
    backgroundColor: '#059669',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  progressContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  progressText: {
    fontSize: 16,
    marginTop: 12,
    color: '#374151',
  },
  surahName: {
    fontSize: 14,
    color: '#059669',
    marginTop: 4,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    marginTop: 16,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
  },
  percentage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#059669',
    marginTop: 8,
  },
  completedContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  completedIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  completedText: {
    fontSize: 16,
    color: '#059669',
    marginBottom: 20,
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: '#059669',
    padding: 12,
    borderRadius: 8,
    paddingHorizontal: 32,
  },
  cancelButton: {
    padding: 12,
    alignItems: 'center',
  },
});
```

---

### Step 3: Add to Main App

```typescript
// In your QuranApp component, add:

const [showDownloadManager, setShowDownloadManager] = useState(false);

// In your header buttons:
<TouchableOpacity
  onPress={() => setShowDownloadManager(true)}
  style={styles.button}
>
  <Text>📥 Download All</Text>
</TouchableOpacity>

// In your render:
{showDownloadManager && (
  <DownloadAllSurahs
    onClose={() => setShowDownloadManager(false)}
  />
)}
```

---

## 🎯 Quick Test

Test the integration:

```typescript
// Test loading different surahs
import { getSurah } from '../services/universalQuranService';

// Test Al-Fatihah
const fatihah = await getSurah(1);
console.log(fatihah.name); // "Al-Fatihah"
console.log(fatihah.ayahs.length); // 7

// Test Ya-Sin
const yasin = await getSurah(36);
console.log(yasin.name); // "Ya-Sin"
console.log(yasin.ayahs.length); // 83

// Test An-Nas
const nas = await getSurah(114);
console.log(nas.name); // "An-Nas"
console.log(nas.ayahs.length); // 6
```

---

## 📱 User Flow

1. **User opens app** → Sees Al-Baqarah (default)
2. **User clicks "Select Surah"** → Surah selector opens
3. **User searches/browses** → Finds desired surah
4. **User selects surah** → Surah loads
5. **User reads** → Can navigate to next/previous
6. **User downloads all** → All surahs available offline

---

## ✅ Checklist

- [x] Surah metadata created (all 114 surahs)
- [x] Universal service created
- [x] Surah selector updated
- [ ] Integrate into main app
- [ ] Add download manager
- [ ] Test all surahs
- [ ] Add navigation (prev/next)
- [ ] Add search functionality

---

## 🚀 Next Steps

1. **Copy the code above** into your QuranApp component
2. **Create DownloadAllSurahs** component
3. **Test with different surahs**
4. **Add more features** (search, bookmarks, etc.)

---

## 💡 Tips

1. **Start with common surahs** - Test with Al-Fatihah, Ya-Sin, Al-Mulk
2. **Use caching** - Surahs are cached for 30 days
3. **Download in background** - Use preloadCommonSurahs()
4. **Handle errors** - Always wrap in try-catch
5. **Show loading states** - Users should know when data is loading

---

**You're all set!** 🎉

Your app now supports all 114 surahs of the Holy Quran!
