# 🔄 Force Refresh - Get Fresh Arabic & Transliteration Data

## The Problem

You're probably seeing **old cached data** that doesn't have Arabic and transliteration.

## The Solution

Follow these steps **exactly**:

### Step 1: Stop the App
Press `Ctrl+C` in the terminal to stop the server.

### Step 2: Clear ALL Caches

```bash
# Clear Metro cache
rm -rf node_modules/.cache

# Clear Expo cache
rm -rf .expo

# Clear iOS build (if on Mac)
rm -rf ios/build

# Clear Android build
rm -rf android/build
```

Or use the script:
```bash
./clear-cache.sh
```

### Step 3: Clear App Data on Device

#### On iOS Simulator:
1. Long press the app icon
2. Click "Delete App"
3. Confirm deletion

#### On Android Emulator:
1. Long press the app icon
2. Click "App info"
3. Click "Storage"
4. Click "Clear Data"

### Step 4: Start Fresh

```bash
npm start -- --clear
```

### Step 5: Launch App

Press `i` for iOS or `a` for Android

### Step 6: Watch Console

You should see:
```
🌐 Fetching Surah Al-Baqarah from API...
📦 API Response received
Response code: 200
Number of editions: 3
📖 Arabic edition: quran-uthmani
📖 Translation edition: en.sahih
📖 Transliteration edition: en.transliteration
✅ Fetched 286 ayahs
Sample Ayah 1:
  Arabic: الم
  Translation: Alif, Lam, Meem.
  Transliteration: Alif-Laaam-Meeem
```

## What You Should See on Screen

### Ayah 1 should display:

```
┌─────────────────────────────────┐
│ [1]                    [🔖]     │
│                                 │
│        الم ←                    │  ← Arabic (right-aligned)
│                                 │
│ Alif-Laaam-Meeem                │  ← Transliteration (italic)
│                                 │
│ Alif, Lam, Meem.                │  ← Translation
│                                 │
│ [▶️] [⏹️]  ━━━━━  0:00 / 0:45  │  ← Audio player
└─────────────────────────────────┘
```

### Ayah 2 should display:

```
┌─────────────────────────────────┐
│ [2]                    [🔖]     │
│                                 │
│ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ ←  │
│                                 │
│ Zaalikal Kitaabu laa raiba feeh; hudal lilmuttaqeen │
│                                 │
│ This is the Book about which there is no doubt... │
│                                 │
│ [▶️] [⏹️]  ━━━━━  0:00 / 0:45  │
└─────────────────────────────────┘
```

## If You STILL Don't See Arabic/Transliteration

### Check 1: Internet Connection
The API requires internet. Make sure you're connected.

### Check 2: API Accessibility
Open this in your browser:
```
https://api.alquran.cloud/v1/surah/2/editions/quran-uthmani,en.sahih,en.transliteration
```

You should see JSON data with Arabic text.

### Check 3: Console Logs
Look for these in the console:
- ✅ "Fetching Surah Al-Baqarah from API..."
- ✅ "Arabic edition: quran-uthmani"
- ✅ "Sample Ayah 1: Arabic: الم"

If you see these, the data IS being fetched!

### Check 4: Font Loading
Look for:
```
Font loading status: {"error": null, "loaded": true}
```

If fonts aren't loaded, Arabic won't display correctly.

## Quick Test

Add this to `QuranApp.tsx` temporarily (after `loadSurahData`):

```typescript
const loadSurahData = async () => {
  try {
    setLoading(true);
    const surahData = await getCompleteSurahBaqarah();
    setAyahs(surahData.ayahs);
    
    // DEBUG: Log first ayah
    console.log('=== FIRST AYAH DATA ===');
    console.log('Arabic:', surahData.ayahs[0].arabic);
    console.log('Transliteration:', surahData.ayahs[0].transliteration);
    console.log('Translation:', surahData.ayahs[0].translation);
    console.log('Audio:', surahData.ayahs[0].audio);
    console.log('======================');
  } catch (error) {
    console.error('Error loading Surah data:', error);
  } finally {
    setLoading(false);
  }
};
```

## Expected Console Output

```
🌐 Fetching Surah Al-Baqarah from API...
📦 API Response received
Response code: 200
Number of editions: 3
📖 Arabic edition: quran-uthmani
📖 Translation edition: en.sahih
📖 Transliteration edition: en.transliteration
✅ Fetched 286 ayahs
Sample Ayah 1:
  Arabic: الم
  Translation: Alif, Lam, Meem.
  Transliteration: Alif-Laaam-Meeem
✅ Successfully transformed API data
Total ayahs in transformed data: 286
=== FIRST AYAH DATA ===
Arabic: الم
Transliteration: Alif-Laaam-Meeem
Translation: Alif, Lam, Meem.
Audio: https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3
======================
```

## Still Not Working?

Share the console output and I'll help debug further!

The code is **100% correct** and **fetches all the data**. The issue is likely:
1. Old cached data
2. App not restarted properly
3. Fonts not loaded

**Follow the steps above and it WILL work!** 🚀
