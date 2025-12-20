# Migration Guide: Single Surah → All Surahs Download

## 🎯 Overview

The offline download service has been upgraded from supporting only **Suratul Baqarah** to supporting **all 114 Surahs** of the Quran.

## 📋 What Changed

### Before (Old Version)
```typescript
// Only downloaded Suratul Baqarah (Surah 2)
await downloadForOffline();

// Only returned Surah 2 data
const data = await getOfflineSurahData();
```

### After (New Version)
```typescript
// Downloads ALL 114 Surahs
await downloadAllSurahs();

// Get specific Surah data
const data = await getOfflineSurahData(2); // Surah number required
```

## 🔄 Breaking Changes

### 1. `getOfflineSurahData()` Now Requires Surah Number

**Old Code:**
```typescript
const surahData = await getOfflineSurahData();
// Always returned Surah 2 (Al-Baqarah)
```

**New Code:**
```typescript
const surahData = await getOfflineSurahData(2); // Specify surah number
// Can get any Surah from 1-114
```

### 2. `getOfflineAudioPath()` Now Uses Global Ayah Number

**Old Code:**
```typescript
const audioPath = await getOfflineAudioPath(1); // Ayah 1 of Surah 2
```

**New Code:**
```typescript
// For Surah 2, Ayah 1, the global ayah number is 8
const audioPath = await getOfflineAudioPath(8);

// Helper function to calculate global ayah number
function getGlobalAyahNumber(surahNumber: number, ayahNumber: number): number {
  let global = 0;
  for (let i = 1; i < surahNumber; i++) {
    const metadata = getSurahMetadata(i);
    if (metadata) global += metadata.numberOfAyahs;
  }
  return global + ayahNumber;
}
```

### 3. Download Progress Structure Changed

**Old Progress:**
```typescript
interface DownloadProgress {
  totalAyahs: number;
  downloadedAyahs: number;
  currentAyah: number;
  // ... other fields
}
```

**New Progress:**
```typescript
interface DownloadProgress {
  currentSurah: number;
  totalSurahs: number;
  currentSurahName: string;
  currentAyah: number;
  totalAyahsInSurah: number;
  overallAyahsDownloaded: number;
  overallTotalAyahs: number;
  // ... other fields
}
```

## ✅ Backward Compatible Functions

These functions still work but have enhanced functionality:

### `downloadForOffline()`
```typescript
// Still works, but now downloads ALL Surahs
await downloadForOffline((progress) => {
  // Progress structure is different (see above)
  console.log(progress);
});
```

### `deleteOfflineData()` → `deleteAllOfflineData()`
```typescript
// Old name still works
await deleteOfflineData();

// New recommended name
await deleteAllOfflineData();
```

## 🆕 New Functions

### Download Specific Surahs
```typescript
// Download a single Surah
await downloadSingleSurah(1, (current, total) => {
  console.log(`Downloading ayah ${current}/${total}`);
});

// Download multiple specific Surahs
await downloadAllSurahs(
  (progress) => console.log(progress),
  [1, 2, 18, 36] // Only these Surahs
);
```

### Check Download Status
```typescript
// Get detailed statistics
const stats = await getDownloadStatistics();
console.log(`Downloaded: ${stats.downloadedSurahs}/${stats.totalSurahs}`);
console.log(`Progress: ${stats.percentageComplete}%`);
console.log(`Downloaded Surahs:`, stats.downloadedSurahsList);

// Check if specific Surah is downloaded
const isDownloaded = await isSurahDownloaded(2);
console.log(`Surah 2 downloaded: ${isDownloaded}`);

// Get list of all downloaded Surahs
const downloaded = await getDownloadedSurahs();
console.log(`Downloaded Surahs:`, downloaded);
```

### Delete Specific Surah
```typescript
// Delete just one Surah's data
await deleteSurahData(2);

// Delete all data
await deleteAllOfflineData();
```

## 📝 Migration Steps

### Step 1: Update Import Statements

**Before:**
```typescript
import {
  downloadForOffline,
  getOfflineSurahData,
  deleteOfflineData
} from './services/offlineDownloadService';
```

**After:**
```typescript
import {
  downloadAllSurahs,
  downloadSingleSurah,
  getOfflineSurahData,
  deleteAllOfflineData,
  getDownloadStatistics,
  isSurahDownloaded
} from './services/offlineDownloadService';
```

### Step 2: Update Download Calls

**Before:**
```typescript
await downloadForOffline((progress) => {
  console.log(`Downloaded ${progress.downloadedAyahs}/${progress.totalAyahs}`);
});
```

**After:**
```typescript
await downloadAllSurahs((progress) => {
  console.log(`Surah ${progress.currentSurah}/${progress.totalSurahs}`);
  console.log(`Current: ${progress.currentSurahName}`);
  console.log(`Ayahs: ${progress.currentAyah}/${progress.totalAyahsInSurah}`);
});
```

### Step 3: Update Data Retrieval

**Before:**
```typescript
const surahData = await getOfflineSurahData();
if (surahData) {
  // Always Surah 2
  console.log(surahData.name);
}
```

**After:**
```typescript
// Get specific Surah
const surahData = await getOfflineSurahData(2);
if (surahData) {
  console.log(surahData.name);
}

// Or loop through all downloaded Surahs
const downloaded = await getDownloadedSurahs();
for (const surahNumber of downloaded) {
  const data = await getOfflineSurahData(surahNumber);
  console.log(data?.name);
}
```

### Step 4: Update Audio Path Retrieval

**Before:**
```typescript
// Ayah number within Surah 2
const audioPath = await getOfflineAudioPath(1);
```

**After:**
```typescript
import { getSurahMetadata } from './data/surahMetadata';

// Calculate global ayah number
function getGlobalAyahNumber(surahNumber: number, ayahNumber: number): number {
  let global = 0;
  for (let i = 1; i < surahNumber; i++) {
    const metadata = getSurahMetadata(i);
    if (metadata) global += metadata.numberOfAyahs;
  }
  return global + ayahNumber;
}

// Use global ayah number
const globalNumber = getGlobalAyahNumber(2, 1); // Surah 2, Ayah 1
const audioPath = await getOfflineAudioPath(globalNumber);
```

### Step 5: Update UI Components

**Before:**
```typescript
<Text>Download Suratul Baqarah</Text>
<Text>286 Ayahs</Text>
```

**After:**
```typescript
<Text>Download All 114 Surahs</Text>
<Text>6,236 Ayahs</Text>

{/* Show statistics */}
<Text>Downloaded: {stats.downloadedSurahs}/114 Surahs</Text>
<Text>Progress: {stats.percentageComplete}%</Text>
```

## 🧪 Testing Your Migration

### Test Checklist

1. **Download Functionality**
   ```typescript
   // Test downloading all Surahs
   await downloadAllSurahs((progress) => {
     console.log('Progress:', progress);
   });
   ```

2. **Data Retrieval**
   ```typescript
   // Test getting different Surahs
   for (let i = 1; i <= 114; i++) {
     const data = await getOfflineSurahData(i);
     console.log(`Surah ${i}:`, data?.name);
   }
   ```

3. **Statistics**
   ```typescript
   // Test statistics
   const stats = await getDownloadStatistics();
   console.log('Stats:', stats);
   ```

4. **Audio Paths**
   ```typescript
   // Test audio for different Surahs
   const audio1 = await getOfflineAudioPath(1); // Al-Fatihah, Ayah 1
   const audio8 = await getOfflineAudioPath(8); // Al-Baqarah, Ayah 1
   console.log('Audio paths:', { audio1, audio8 });
   ```

5. **Deletion**
   ```typescript
   // Test deleting specific Surah
   await deleteSurahData(1);
   
   // Test deleting all
   await deleteAllOfflineData();
   ```

## ⚠️ Important Notes

### Storage Requirements
- **Old**: ~15-20 MB (Surah 2 only)
- **New**: ~500-700 MB (all 114 Surahs)

Make sure users have sufficient storage!

### Download Time
- **Old**: 5-10 minutes
- **New**: 30-60 minutes

Inform users about the longer download time.

### Data Migration
Old downloaded data (Surah 2) will still work, but:
- It's stored under the new key format
- You may want to prompt users to re-download
- Or migrate the data programmatically

### Example Migration Script
```typescript
async function migrateOldData() {
  // Check if old data exists
  const oldData = await AsyncStorage.getItem('offline_surah_data');
  
  if (oldData) {
    // Save under new key
    await AsyncStorage.setItem('offline_surah_2_data', oldData);
    
    // Remove old key
    await AsyncStorage.removeItem('offline_surah_data');
    
    console.log('✅ Migrated old Surah 2 data');
  }
}
```

## 🎉 Benefits of Migration

1. **Complete Quran Access**: All 114 Surahs available offline
2. **Better Progress Tracking**: Know exactly what's downloading
3. **Flexible Downloads**: Download all or specific Surahs
4. **Better Statistics**: See what's downloaded
5. **Improved Management**: Delete specific Surahs or all data

## 📞 Need Help?

If you encounter issues during migration:
1. Check the console for error messages
2. Verify AsyncStorage keys
3. Test with a single Surah first
4. Clear all data and start fresh if needed

## 🚀 Quick Start After Migration

```typescript
import {
  downloadAllSurahs,
  getDownloadStatistics,
  getOfflineSurahData
} from './services/offlineDownloadService';

// Download all Surahs
await downloadAllSurahs((progress) => {
  console.log(`Downloading Surah ${progress.currentSurah}: ${progress.currentSurahName}`);
});

// Check what's downloaded
const stats = await getDownloadStatistics();
console.log(`Downloaded ${stats.downloadedSurahs} Surahs`);

// Get any Surah
const surah = await getOfflineSurahData(1); // Al-Fatihah
console.log(surah?.name);
```

---

**Happy Coding! 🎉 May your migration be smooth and your app be blessed! 🤲**
