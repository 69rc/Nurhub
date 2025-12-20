import AsyncStorage from '@react-native-async-storage/async-storage';
import { ALL_SURAHS, getSurahMetadata } from '../data/surahMetadata';

const CACHE_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 days

export interface Ayah {
  number: number;
  arabic: string;
  translation: string;
  transliteration: string;
  audio?: string;
}

export interface SurahData {
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  revelationType: 'Medinan' | 'Meccan';
  numberOfAyahs: number;
  ayahs: Ayah[];
}

/**
 * Get cache key for a specific surah
 */
function getCacheKey(surahNumber: number): string {
  return `surah_${surahNumber}_data`;
}

/**
 * Get cache expiry key for a specific surah
 */
function getCacheExpiryKey(surahNumber: number): string {
  return `surah_${surahNumber}_expiry`;
}

/**
 * Fetch surah data from API
 * @param surahNumber - Surah number (1-114)
 */
async function fetchSurahFromAPI(surahNumber: number): Promise<SurahData | null> {
  try {
    console.log(`🌐 Fetching Surah ${surahNumber} from API...`);
    
    // Validate surah number
    if (surahNumber < 1 || surahNumber > 114) {
      throw new Error(`Invalid surah number: ${surahNumber}`);
    }

    // Get metadata
    const metadata = getSurahMetadata(surahNumber);
    if (!metadata) {
      throw new Error(`Metadata not found for surah ${surahNumber}`);
    }

    // Fetch from API with multiple editions
    const response = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/ar.alafasy,en.sahih,en.transliteration`
    );
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.code !== 200 || !data.data || data.data.length < 3) {
      throw new Error('Invalid API response');
    }

    const [arabicData, translationData, transliterationData] = data.data;
    
    console.log(`✅ Fetched ${arabicData.ayahs.length} ayahs for Surah ${metadata.name}`);
    
    // Transform API data to our format
    const transformedData: SurahData = {
      number: arabicData.number,
      name: metadata.name,
      arabicName: metadata.arabicName,
      englishName: metadata.englishName,
      revelationType: arabicData.revelationType,
      numberOfAyahs: arabicData.numberOfAyahs,
      ayahs: arabicData.ayahs.map((ayah: any, index: number) => ({
        number: ayah.numberInSurah,
        arabic: ayah.text,
        translation: translationData.ayahs[index]?.text || '',
        transliteration: transliterationData.ayahs[index]?.text || '',
        // Audio URL using global ayah number
        audio: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayah.number}.mp3`
      }))
    };

    return transformedData;
  } catch (error) {
    console.error(`❌ Error fetching Surah ${surahNumber} from API:`, error);
    return null;
  }
}

/**
 * Get surah data with caching
 * @param surahNumber - Surah number (1-114)
 * @param forceRefresh - Force refresh from API
 */
export async function getSurah(
  surahNumber: number,
  forceRefresh: boolean = false
): Promise<SurahData | null> {
  try {
    // Validate surah number
    if (surahNumber < 1 || surahNumber > 114) {
      console.error(`Invalid surah number: ${surahNumber}`);
      return null;
    }

    const cacheKey = getCacheKey(surahNumber);
    const expiryKey = getCacheExpiryKey(surahNumber);

    // Check cache if not forcing refresh
    if (!forceRefresh) {
      const cachedData = await AsyncStorage.getItem(cacheKey);
      const cacheExpiry = await AsyncStorage.getItem(expiryKey);

      if (cachedData && cacheExpiry) {
        const expiryTime = parseInt(cacheExpiry, 10);
        if (Date.now() < expiryTime) {
          console.log(`✅ Loading Surah ${surahNumber} from cache`);
          return JSON.parse(cachedData);
        }
      }
    }

    // Fetch from API
    console.log(`🌐 Fetching Surah ${surahNumber} from API...`);
    const apiData = await fetchSurahFromAPI(surahNumber);

    if (apiData) {
      // Cache the data
      await AsyncStorage.setItem(cacheKey, JSON.stringify(apiData));
      await AsyncStorage.setItem(expiryKey, (Date.now() + CACHE_DURATION).toString());
      console.log(`✅ Surah ${surahNumber} cached successfully`);
      return apiData;
    }

    return null;
  } catch (error) {
    console.error(`❌ Error getting Surah ${surahNumber}:`, error);
    return null;
  }
}

/**
 * Get multiple surahs at once
 * @param surahNumbers - Array of surah numbers
 */
export async function getMultipleSurahs(surahNumbers: number[]): Promise<SurahData[]> {
  const results: SurahData[] = [];
  
  for (const number of surahNumbers) {
    const surah = await getSurah(number);
    if (surah) {
      results.push(surah);
    }
  }
  
  return results;
}

/**
 * Preload commonly read surahs
 */
export async function preloadCommonSurahs(): Promise<void> {
  const commonSurahs = [1, 2, 18, 36, 55, 67, 112, 113, 114]; // Al-Fatihah, Al-Baqarah, Al-Kahf, Ya-Sin, Ar-Rahman, Al-Mulk, and last 3
  
  console.log('⏳ Preloading common surahs...');
  
  for (const surahNumber of commonSurahs) {
    await getSurah(surahNumber);
  }
  
  console.log('✅ Common surahs preloaded');
}

/**
 * Clear cache for a specific surah
 */
export async function clearSurahCache(surahNumber: number): Promise<void> {
  try {
    await AsyncStorage.removeItem(getCacheKey(surahNumber));
    await AsyncStorage.removeItem(getCacheExpiryKey(surahNumber));
    console.log(`🗑️ Cache cleared for Surah ${surahNumber}`);
  } catch (error) {
    console.error(`Error clearing cache for Surah ${surahNumber}:`, error);
  }
}

/**
 * Clear all surah caches
 */
export async function clearAllSurahCaches(): Promise<void> {
  try {
    console.log('🗑️ Clearing all surah caches...');
    
    for (let i = 1; i <= 114; i++) {
      await clearSurahCache(i);
    }
    
    console.log('✅ All surah caches cleared');
  } catch (error) {
    console.error('Error clearing all caches:', error);
  }
}

/**
 * Get cache status for a surah
 */
export async function getSurahCacheStatus(surahNumber: number): Promise<{
  isCached: boolean;
  expiresAt: Date | null;
  daysRemaining: number | null;
}> {
  try {
    const cachedData = await AsyncStorage.getItem(getCacheKey(surahNumber));
    const cacheExpiry = await AsyncStorage.getItem(getCacheExpiryKey(surahNumber));

    if (!cachedData || !cacheExpiry) {
      return {
        isCached: false,
        expiresAt: null,
        daysRemaining: null
      };
    }

    const expiryTime = parseInt(cacheExpiry, 10);
    const expiresAt = new Date(expiryTime);
    const daysRemaining = Math.ceil((expiryTime - Date.now()) / (1000 * 60 * 60 * 24));

    return {
      isCached: true,
      expiresAt,
      daysRemaining
    };
  } catch (error) {
    console.error(`Error getting cache status for Surah ${surahNumber}:`, error);
    return {
      isCached: false,
      expiresAt: null,
      daysRemaining: null
    };
  }
}

/**
 * Get all cached surahs
 */
export async function getCachedSurahs(): Promise<number[]> {
  const cached: number[] = [];
  
  for (let i = 1; i <= 114; i++) {
    const status = await getSurahCacheStatus(i);
    if (status.isCached) {
      cached.push(i);
    }
  }
  
  return cached;
}

/**
 * Download all surahs for offline use
 * @param onProgress - Progress callback
 */
export async function downloadAllSurahs(
  onProgress?: (current: number, total: number, surahName: string) => void
): Promise<void> {
  console.log('📥 Starting download of all 114 surahs...');
  
  for (let i = 1; i <= 114; i++) {
    const metadata = getSurahMetadata(i);
    if (metadata) {
      console.log(`📥 Downloading Surah ${i}: ${metadata.name}...`);
      await getSurah(i, true); // Force refresh to ensure latest data
      
      if (onProgress) {
        onProgress(i, 114, metadata.name);
      }
    }
  }
  
  console.log('✅ All surahs downloaded!');
}

/**
 * Get download progress
 */
export async function getDownloadProgress(): Promise<{
  downloaded: number;
  total: number;
  percentage: number;
  cachedSurahs: number[];
}> {
  const cachedSurahs = await getCachedSurahs();
  const total = 114;
  const downloaded = cachedSurahs.length;
  const percentage = Math.round((downloaded / total) * 100);
  
  return {
    downloaded,
    total,
    percentage,
    cachedSurahs
  };
}

/**
 * Search ayahs across all cached surahs
 * @param query - Search query
 */
export async function searchAyahs(query: string): Promise<Array<{
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  arabic: string;
  translation: string;
  transliteration: string;
}>> {
  const results: Array<{
    surahNumber: number;
    surahName: string;
    ayahNumber: number;
    arabic: string;
    translation: string;
    transliteration: string;
  }> = [];
  
  const lowerQuery = query.toLowerCase();
  const cachedSurahs = await getCachedSurahs();
  
  for (const surahNumber of cachedSurahs) {
    const surah = await getSurah(surahNumber);
    if (surah) {
      for (const ayah of surah.ayahs) {
        if (
          ayah.arabic.includes(query) ||
          ayah.translation.toLowerCase().includes(lowerQuery) ||
          ayah.transliteration.toLowerCase().includes(lowerQuery)
        ) {
          results.push({
            surahNumber: surah.number,
            surahName: surah.name,
            ayahNumber: ayah.number,
            arabic: ayah.arabic,
            translation: ayah.translation,
            transliteration: ayah.transliteration
          });
        }
      }
    }
  }
  
  return results;
}

/**
 * Get audio URL for any ayah in the Quran
 * @param surahNumber - Surah number (1-114)
 * @param ayahNumber - Ayah number within the surah
 * @param reciter - Reciter identifier
 */
export function getAyahAudioUrl(
  surahNumber: number,
  ayahNumber: number,
  reciter: string = 'ar.alafasy'
): string {
  // Calculate global ayah number
  let globalAyahNumber = 0;
  
  for (let i = 1; i < surahNumber; i++) {
    const metadata = getSurahMetadata(i);
    if (metadata) {
      globalAyahNumber += metadata.numberOfAyahs;
    }
  }
  
  globalAyahNumber += ayahNumber;
  
  return `https://cdn.islamic.network/quran/audio/128/${reciter}/${globalAyahNumber}.mp3`;
}

/**
 * Available reciters
 */
export const RECITERS = {
  ALAFASY: {
    id: 'ar.alafasy',
    name: 'Mishary Rashid Alafasy',
    language: 'Arabic'
  },
  ABDUL_BASIT: {
    id: 'ar.abdulbasitmurattal',
    name: 'Abdul Basit (Murattal)',
    language: 'Arabic'
  },
  HUSARY: {
    id: 'ar.husary',
    name: 'Mahmoud Khalil Al-Hussary',
    language: 'Arabic'
  },
  MINSHAWI: {
    id: 'ar.minshawi',
    name: 'Mohamed Siddiq El-Minshawi',
    language: 'Arabic'
  },
  SUDAIS: {
    id: 'ar.abdurrahmaansudais',
    name: 'Abdul Rahman Al-Sudais',
    language: 'Arabic'
  }
};
