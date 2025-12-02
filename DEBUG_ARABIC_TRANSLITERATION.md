# 🔍 Debug: Where is the Arabic and Transliteration?

## The Data IS Being Fetched!

The API call fetches **3 editions** in one request:
1. **Arabic** (quran-uthmani) - Uthmani script
2. **Translation** (en.sahih) - Sahih International English
3. **Transliteration** (en.transliteration) - Roman script

## API Endpoint

```
https://api.alquran.cloud/v1/surah/2/editions/quran-uthmani,en.sahih,en.transliteration
```

## How to Verify the Data

### Step 1: Clear Cache First

```bash
# Stop the app (Ctrl+C)
# Clear cache
rm -rf node_modules/.cache .expo

# Clear AsyncStorage cache
# Add this to your app temporarily or use the function
```

### Step 2: Restart and Check Console

```bash
npm start -- --clear
```

Then press `i` or `a` to launch the app.

### Step 3: Look for These Console Logs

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
✅ Successfully transformed API data
Total ayahs in transformed data: 286
```

## If You See the Data in Console But Not on Screen

### Check 1: Verify AyahCard is Displaying All Fields

The AyahCard component should show:
1. Arabic text (large, right-aligned)
2. Transliteration (italic, smaller)
3. Translation (normal text)

### Check 2: Font Loading

Arabic text requires the Amiri font. Check if fonts are loaded:
```
Font loading status: {"error": null, "loaded": true}
```

### Check 3: Inspect an Ayah Object

Add this to QuranApp.tsx temporarily:
```typescript
useEffect(() => {
  if (ayahs.length > 0) {
    console.log('First ayah data:', ayahs[0]);
  }
}, [ayahs]);
```

You should see:
```javascript
{
  number: 1,
  arabic: "الم",
  translation: "Alif, Lam, Meem.",
  transliteration: "Alif-Laaam-Meeem",
  audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3"
}
```

## Quick Test: Force Fresh API Call

### Option 1: Clear Cache Programmatically

Add a button to clear cache:

```typescript
import { clearSurahCache } from '../services/quranDataService';

// In your component
<TouchableOpacity onPress={async () => {
  await clearSurahCache();
  await loadSurahData(); // Reload
}}>
  <Text>Refresh Data</Text>
</TouchableOpacity>
```

### Option 2: Clear AsyncStorage Manually

Add this code temporarily in QuranApp.tsx:

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

useEffect(() => {
  // Clear cache on mount (TEMPORARY - for debugging only)
  AsyncStorage.removeItem('complete_surah_baqarah');
  AsyncStorage.removeItem('complete_surah_baqarah_expiry');
  loadSurahData();
}, []);
```

## Test the API Directly

### In Browser

Open this URL in your browser:
```
https://api.alquran.cloud/v1/surah/2/editions/quran-uthmani,en.sahih,en.transliteration
```

You should see JSON with 3 arrays of data.

### Expected Response Structure

```json
{
  "code": 200,
  "status": "OK",
  "data": [
    {
      "number": 2,
      "name": "سُورَةُ البَقَرَةِ",
      "edition": {
        "identifier": "quran-uthmani",
        "language": "ar",
        "name": "Uthmani"
      },
      "ayahs": [
        {
          "number": 1,
          "text": "الم",
          "numberInSurah": 1
        }
        // ... 285 more ayahs
      ]
    },
    {
      "edition": {
        "identifier": "en.sahih"
      },
      "ayahs": [
        {
          "text": "Alif, Lam, Meem."
        }
        // ... 285 more
      ]
    },
    {
      "edition": {
        "identifier": "en.transliteration"
      },
      "ayahs": [
        {
          "text": "Alif-Laaam-Meeem"
        }
        // ... 285 more
      ]
    }
  ]
}
```

## Common Issues & Solutions

### Issue 1: Seeing Placeholder Text

**Symptom**: Ayahs show `[Ayah X - Arabic text to be added]`

**Cause**: Using local fallback data instead of API data

**Solution**:
1. Check internet connection
2. Clear cache
3. Check console for API errors
4. Verify API is accessible

### Issue 2: Arabic Shows as Boxes/Question Marks

**Symptom**: Arabic text displays as □□□ or ???

**Cause**: Font not loaded

**Solution**:
1. Check `assets/fonts/Amiri-Regular.ttf` exists
2. Check font loading in console
3. Wait for fonts to load before rendering

### Issue 3: Only English Translation Shows

**Symptom**: Only translation visible, no Arabic or transliteration

**Cause**: 
- API might have failed
- Using old cached data
- Component not rendering all fields

**Solution**:
1. Clear cache
2. Check AyahCard.tsx renders all fields
3. Check console logs

## Verify Component Rendering

### Check AyahCard.tsx

Make sure it has these sections:

```typescript
{/* Arabic Text */}
<Text style={[styles.arabicText, ...]}>
  {ayah.arabic}
</Text>

{/* Transliteration */}
<Text style={[styles.transliterationText, ...]}>
  {ayah.transliteration}
</Text>

{/* Translation */}
<Text style={[styles.translationText, ...]}>
  {ayah.translation}
</Text>
```

## Force API Call (Debugging)

Temporarily modify `getCompleteSurahBaqarah()`:

```typescript
export async function getCompleteSurahBaqarah(): Promise<SurahData> {
  try {
    // SKIP CACHE - ALWAYS FETCH FROM API (for debugging)
    console.log('🌐 Forcing API fetch (debug mode)...');
    const apiData = await fetchFromAPI();

    if (apiData) {
      return apiData;
    }

    // Fallback
    return completeSurahBaqarahData;
  } catch (error) {
    console.error('❌ Error:', error);
    return completeSurahBaqarahData;
  }
}
```

## Expected Visual Result

Each ayah card should look like:

```
┌─────────────────────────────────┐
│ [1]                    [🔖]     │
│                                 │
│        الم ←                    │  (Arabic - right aligned)
│                                 │
│ Alif-Laaam-Meeem                │  (Transliteration - italic)
│                                 │
│ Alif, Lam, Meem.                │  (Translation)
│                                 │
│ [▶️] [⏹️]  ━━━━━  0:00 / 0:45  │  (Audio player)
└─────────────────────────────────┘
```

## Next Steps

1. **Restart the app** with cleared cache
2. **Check console logs** for the debug output
3. **Look at the first ayah** - it should show all three texts
4. **If still not showing**, share the console output

The data IS being fetched correctly from the API. If you're not seeing it, it's likely:
- Using cached old data (clear cache)
- Font not loaded (wait for fonts)
- Component rendering issue (check AyahCard)

**Run the app and check the console logs - they will tell you exactly what's happening!** 🔍
