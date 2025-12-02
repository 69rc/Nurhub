import AsyncStorage from '@react-native-async-storage/async-storage';
import { completeSurahBaqarahData } from '../data/completeSurahBaqarah';

const CACHE_KEY = 'complete_surah_baqarah';
const CACHE_EXPIRY_KEY = 'complete_surah_baqarah_expiry';
const CACHE_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 days

interface Ayah {
  number: number;
  arabic: string;
  translation: string;
  transliteration: string;
  audio?: string;
}

interface SurahData {
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  revelationType: 'Medinan' | 'Meccan';
  numberOfAyahs: number;
  ayahs: Ayah[];
}

/**
 * Fetch complete Surah Al-Baqarah with Arabic, Translation, Transliteration, and Audio
 * Uses Al-Quran Cloud API with multiple editions
 */
async function fetchFromAPI(): Promise<SurahData | null> {
  try {
    console.log('🌐 Fetching Surah Al-Baqarah from API...');
    
    // Fetch Arabic (simple clean text), English translation, and transliteration
    const response = await fetch(
      'https://api.alquran.cloud/v1/surah/2/editions/ar.alafasy,en.sahih,en.transliteration'
    );
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    
    console.log('📦 API Response received');
    console.log('Response code:', data.code);
    console.log('Number of editions:', data.data?.length);
    
    if (data.code !== 200 || !data.data || data.data.length < 3) {
      throw new Error('Invalid API response');
    }

    const [arabicData, translationData, transliterationData] = data.data;
    
    console.log('📖 Arabic edition:', arabicData.edition.identifier);
    console.log('📖 Translation edition:', translationData.edition.identifier);
    console.log('📖 Transliteration edition:', transliterationData.edition.identifier);
    console.log(`✅ Fetched ${arabicData.ayahs.length} ayahs`);
    
    // Log first 3 ayahs to verify data
    console.log('\n=== SAMPLE DATA ===');
    for (let i = 0; i < Math.min(3, arabicData.ayahs.length); i++) {
      console.log(`\nAyah ${i + 1}:`);
      console.log('  Arabic:', arabicData.ayahs[i].text);
      console.log('  Translation:', translationData.ayahs[i].text);
      console.log('  Transliteration:', transliterationData.ayahs[i].text);
    }
    console.log('==================\n');

    // Transform API data to our format
    const transformedData: SurahData = {
      number: arabicData.number,
      name: 'Al-Baqarah',
      arabicName: 'البقرة',
      englishName: arabicData.englishName,
      revelationType: arabicData.revelationType,
      numberOfAyahs: arabicData.numberOfAyahs,
      ayahs: arabicData.ayahs.map((ayah: any, index: number) => ({
        number: ayah.numberInSurah,
        arabic: ayah.text,
        translation: translationData.ayahs[index]?.text || '',
        transliteration: transliterationData.ayahs[index]?.text || '',
        // Audio URL - using the global ayah number
        audio: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayah.number}.mp3`
      }))
    };

    console.log('✅ Successfully transformed API data');
    console.log('Total ayahs in transformed data:', transformedData.ayahs.length);
    
    return transformedData;
  } catch (error) {
    console.error('❌ Error fetching from API:', error);
    return null;
  }
}

/**
 * Get complete Surah Al-Baqarah data with Arabic, Translation, Transliteration, and Audio
 * - First tries to load from cache
 * - If cache is expired or missing, fetches from API
 * - Falls back to local data if API fails
 */
export async function getCompleteSurahBaqarah(): Promise<SurahData> {
  try {
    // Check cache first
    const cachedData = await AsyncStorage.getItem(CACHE_KEY);
    const cacheExpiry = await AsyncStorage.getItem(CACHE_EXPIRY_KEY);

    if (cachedData && cacheExpiry) {
      const expiryTime = parseInt(cacheExpiry, 10);
      if (Date.now() < expiryTime) {
        console.log('✅ Loading Surah from cache');
        const parsed = JSON.parse(cachedData);
        console.log('Cached data has', parsed.ayahs.length, 'ayahs');
        console.log('\n=== CACHED SAMPLE ===');
        console.log('Ayah 1:');
        console.log('  Arabic:', parsed.ayahs[0].arabic);
        console.log('  Translation:', parsed.ayahs[0].translation);
        console.log('  Transliteration:', parsed.ayahs[0].transliteration);
        console.log('  Audio:', parsed.ayahs[0].audio);
        console.log('====================\n');
        return parsed;
      }
    }

    // Cache is expired or missing, fetch from API
    console.log('🌐 Cache expired or missing, fetching from API...');
    const apiData = await fetchFromAPI();

    if (apiData) {
      // Cache the data
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(apiData));
      await AsyncStorage.setItem(CACHE_EXPIRY_KEY, (Date.now() + CACHE_DURATION).toString());
      console.log('✅ Surah data cached successfully');
      return apiData;
    }

    // API failed, use local data
    console.log('⚠️ API failed, using local Surah data');
    console.log('Local data has', completeSurahBaqarahData.ayahs.length, 'ayahs');
    return completeSurahBaqarahData;
  } catch (error) {
    console.error('❌ Error getting Surah data:', error);
    // Fallback to local data
    return completeSurahBaqarahData;
  }
}

/**
 * Get audio URL for a specific ayah
 * @param ayahNumber - Ayah number (1-286)
 * @param reciter - Reciter identifier (default: ar.alafasy)
 */
export function getAyahAudioUrl(ayahNumber: number, reciter: string = 'ar.alafasy'): string {
  // Validate ayah number
  if (ayahNumber < 1 || ayahNumber > 286) {
    console.warn(`Invalid ayah number: ${ayahNumber}`);
    return '';
  }
  
  return `https://cdn.islamic.network/quran/audio/128/${reciter}/${ayahNumber}.mp3`;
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

/**
 * Clear cached Surah data (useful for debugging or forcing refresh)
 */
export async function clearSurahCache(): Promise<void> {
  try {
    await AsyncStorage.removeItem(CACHE_KEY);
    await AsyncStorage.removeItem(CACHE_EXPIRY_KEY);
    console.log('🗑️ Surah cache cleared');
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
}

/**
 * Preload Surah data in the background
 */
export async function preloadSurahData(): Promise<void> {
  try {
    console.log('⏳ Preloading Surah data...');
    await getCompleteSurahBaqarah();
    console.log('✅ Surah data preloaded');
  } catch (error) {
    console.error('Error preloading Surah data:', error);
  }
}

/**
 * Get cache status
 */
export async function getCacheStatus(): Promise<{
  isCached: boolean;
  expiresAt: Date | null;
  daysRemaining: number | null;
}> {
  try {
    const cachedData = await AsyncStorage.getItem(CACHE_KEY);
    const cacheExpiry = await AsyncStorage.getItem(CACHE_EXPIRY_KEY);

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
    console.error('Error getting cache status:', error);
    return {
      isCached: false,
      expiresAt: null,
      daysRemaining: null
    };
  }
}
