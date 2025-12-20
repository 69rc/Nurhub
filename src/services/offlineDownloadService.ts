import { File, Directory, Paths } from 'expo-file-system';
import * as FileSystemLegacy from 'expo-file-system/legacy';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { getSurahMetadata, ALL_SURAHS } from '../data/surahMetadata';

const OFFLINE_DATA_PREFIX = 'offline_surah_';
const DOWNLOAD_STATUS_KEY = 'download_status_all_surahs';
const DOWNLOAD_PROGRESS_KEY = 'download_progress';

// Check if we're running on web
const isWeb = Platform.OS === 'web';

// Lazy initialization of audio directory
let _audioDirectory: Directory | null = null;
function getAudioDirectory(): Directory {
  if (isWeb) {
    throw new Error('File system operations are not supported on web platform');
  }
  if (!_audioDirectory) {
    _audioDirectory = new Directory(Paths.document, 'quran_audio');
  }
  return _audioDirectory;
}

export interface DownloadProgress {
  currentSurah: number;
  totalSurahs: number;
  currentSurahName: string;
  currentAyah: number;
  totalAyahsInSurah: number;
  overallAyahsDownloaded: number;
  overallTotalAyahs: number;
  isDownloading: boolean;
  isComplete: boolean;
  downloadedSurahs: number[];
  error?: string;
}

interface SurahData {
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Array<{
    number: number;
    arabic: string;
    translation: string;
    transliteration: string;
    audio?: string;
  }>;
}

/**
 * Get cache key for a specific surah
 */
function getSurahCacheKey(surahNumber: number): string {
  return `${OFFLINE_DATA_PREFIX}${surahNumber}_data`;
}

/**
 * Download Surah data from API and save for offline use
 */
export async function downloadSurahData(surahNumber: number): Promise<SurahData> {
  try {
    console.log(`📥 Downloading Surah ${surahNumber} data...`);
    
    // Validate surah number
    if (surahNumber < 1 || surahNumber > 114) {
      throw new Error(`Invalid surah number: ${surahNumber}`);
    }

    // Get metadata
    const metadata = getSurahMetadata(surahNumber);
    if (!metadata) {
      throw new Error(`Metadata not found for surah ${surahNumber}`);
    }
    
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
    
    const surahData: SurahData = {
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
        audio: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayah.number}.mp3`
      }))
    };

    // Save to AsyncStorage
    await AsyncStorage.setItem(getSurahCacheKey(surahNumber), JSON.stringify(surahData));
    console.log(`✅ Surah ${surahNumber} (${metadata.name}) data downloaded and saved`);
    
    return surahData;
  } catch (error) {
    console.error(`❌ Error downloading Surah ${surahNumber} data:`, error);
    throw error;
  }
}

/**
 * Download audio file for a specific ayah
 */
async function downloadAudioFile(
  globalAyahNumber: number,
  audioUrl: string,
  onProgress?: (progress: number) => void
): Promise<string> {
  if (isWeb) {
    console.warn('Audio download is not supported on web platform');
    return audioUrl; // Return the URL directly for web
  }
  
  try {
    // Ensure audio directory exists
    const audioDir = getAudioDirectory();
    if (!audioDir.exists) {
      audioDir.create({ intermediates: true });
    }

    const fileName = `ayah_${globalAyahNumber}.mp3`;
    const audioFile = new File(audioDir, fileName);

    // Check if file already exists
    if (audioFile.exists) {
      console.log(`✅ Audio ${globalAyahNumber} already exists`);
      return audioFile.uri;
    }

    // Download the file
    console.log(`📥 Downloading audio ${globalAyahNumber}...`);
    const downloadResumable = FileSystemLegacy.createDownloadResumable(
      audioUrl,
      audioFile.uri,
      {},
      (downloadProgress) => {
        const progress = downloadProgress.totalBytesWritten / downloadProgress.totalBytesExpectedToWrite;
        if (onProgress) {
          onProgress(progress);
        }
      }
    );

    const result = await downloadResumable.downloadAsync();
    if (result) {
      console.log(`✅ Audio ${globalAyahNumber} downloaded`);
      return result.uri;
    } else {
      throw new Error('Download failed');
    }
  } catch (error) {
    console.error(`❌ Error downloading audio ${globalAyahNumber}:`, error);
    throw error;
  }
}

/**
 * Download all audio files for a specific Surah
 */
export async function downloadSurahAudio(
  surahData: SurahData,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  if (isWeb) {
    console.warn('Audio download is not supported on web platform');
    return;
  }
  
  try {
    console.log(`📥 Starting audio download for Surah ${surahData.number} (${surahData.name})...`);
    
    const totalAyahs = surahData.ayahs.length;

    for (let i = 0; i < surahData.ayahs.length; i++) {
      const ayah = surahData.ayahs[i];
      
      if (ayah.audio) {
        try {
          // Extract global ayah number from audio URL
          const urlParts = ayah.audio.split('/');
          const audioFileName = urlParts[urlParts.length - 1];
          const globalAyahNumber = parseInt(audioFileName.replace('.mp3', ''));
          
          await downloadAudioFile(globalAyahNumber, ayah.audio);
          
          if (onProgress) {
            onProgress(i + 1, totalAyahs);
          }
        } catch (error) {
          console.error(`Failed to download audio for ayah ${ayah.number}:`, error);
          // Continue with next ayah even if one fails
        }
      }
    }

    console.log(`✅ All audio files downloaded for Surah ${surahData.number}`);
  } catch (error) {
    console.error(`❌ Error downloading audio files for Surah ${surahData.number}:`, error);
    throw error;
  }
}

/**
 * Download all 114 Surahs for offline use
 */
export async function downloadAllSurahs(
  onProgress?: (progress: DownloadProgress) => void,
  surahsToDownload?: number[] // Optional: specify which surahs to download
): Promise<void> {
  if (isWeb) {
    console.warn('Offline download is not supported on web platform');
    if (onProgress) {
      onProgress({
        currentSurah: 0,
        totalSurahs: 114,
        currentSurahName: '',
        currentAyah: 0,
        totalAyahsInSurah: 0,
        overallAyahsDownloaded: 0,
        overallTotalAyahs: 6236,
        isDownloading: false,
        isComplete: false,
        downloadedSurahs: [],
        error: 'Offline download is not supported on web. Audio will stream directly from the internet.',
      });
    }
    return;
  }

  try {
    const surahNumbers = surahsToDownload || Array.from({ length: 114 }, (_, i) => i + 1);
    const downloadedSurahs: number[] = [];
    let overallAyahsDownloaded = 0;
    const overallTotalAyahs = 6236; // Total ayahs in the Quran

    console.log(`📥 Starting download of ${surahNumbers.length} Surahs...`);

    for (let i = 0; i < surahNumbers.length; i++) {
      const surahNumber = surahNumbers[i];
      const metadata = getSurahMetadata(surahNumber);
      
      if (!metadata) {
        console.error(`Metadata not found for Surah ${surahNumber}`);
        continue;
      }

      try {
        // Update progress - downloading data
        if (onProgress) {
          onProgress({
            currentSurah: surahNumber,
            totalSurahs: surahNumbers.length,
            currentSurahName: metadata.name,
            currentAyah: 0,
            totalAyahsInSurah: metadata.numberOfAyahs,
            overallAyahsDownloaded,
            overallTotalAyahs,
            isDownloading: true,
            isComplete: false,
            downloadedSurahs: [...downloadedSurahs],
          });
        }

        // Download Surah data
        const surahData = await downloadSurahData(surahNumber);

        // Download audio files
        await downloadSurahAudio(surahData, (current, total) => {
          if (onProgress) {
            onProgress({
              currentSurah: surahNumber,
              totalSurahs: surahNumbers.length,
              currentSurahName: metadata.name,
              currentAyah: current,
              totalAyahsInSurah: total,
              overallAyahsDownloaded: overallAyahsDownloaded + current,
              overallTotalAyahs,
              isDownloading: true,
              isComplete: false,
              downloadedSurahs: [...downloadedSurahs],
            });
          }
        });

        overallAyahsDownloaded += metadata.numberOfAyahs;
        downloadedSurahs.push(surahNumber);

        console.log(`✅ Surah ${surahNumber} (${metadata.name}) completed`);
      } catch (error) {
        console.error(`Failed to download Surah ${surahNumber}:`, error);
        // Continue with next surah
      }
    }

    // Save download status
    await AsyncStorage.setItem(DOWNLOAD_STATUS_KEY, JSON.stringify({
      isComplete: true,
      downloadedAt: new Date().toISOString(),
      downloadedSurahs,
      totalSurahs: surahNumbers.length,
    }));

    console.log('✅ All Surahs downloaded successfully!');
    
    if (onProgress) {
      onProgress({
        currentSurah: surahNumbers.length,
        totalSurahs: surahNumbers.length,
        currentSurahName: 'Complete',
        currentAyah: 0,
        totalAyahsInSurah: 0,
        overallAyahsDownloaded,
        overallTotalAyahs,
        isDownloading: false,
        isComplete: true,
        downloadedSurahs,
      });
    }
  } catch (error) {
    console.error('❌ Error downloading Surahs:', error);
    if (onProgress) {
      onProgress({
        currentSurah: 0,
        totalSurahs: 114,
        currentSurahName: '',
        currentAyah: 0,
        totalAyahsInSurah: 0,
        overallAyahsDownloaded: 0,
        overallTotalAyahs: 6236,
        isDownloading: false,
        isComplete: false,
        downloadedSurahs: [],
        error: error instanceof Error ? error.message : 'Download failed',
      });
    }
    throw error;
  }
}

/**
 * Download a single Surah for offline use
 */
export async function downloadSingleSurah(
  surahNumber: number,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  return downloadAllSurahs(
    (progress) => {
      if (onProgress && progress.currentSurah === surahNumber) {
        onProgress(progress.currentAyah, progress.totalAyahsInSurah);
      }
    },
    [surahNumber]
  );
}

/**
 * Get offline Surah data
 */
export async function getOfflineSurahData(surahNumber: number): Promise<SurahData | null> {
  try {
    const data = await AsyncStorage.getItem(getSurahCacheKey(surahNumber));
    if (data) {
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.error(`Error getting offline data for Surah ${surahNumber}:`, error);
    return null;
  }
}

/**
 * Get local audio file path for an ayah
 */
export async function getOfflineAudioPath(globalAyahNumber: number): Promise<string | null> {
  if (isWeb) {
    return null; // No offline audio on web
  }
  
  try {
    const audioDir = getAudioDirectory();
    const fileName = `ayah_${globalAyahNumber}.mp3`;
    const audioFile = new File(audioDir, fileName);
    
    if (audioFile.exists) {
      return audioFile.uri;
    }
    return null;
  } catch (error) {
    console.error('Error getting offline audio:', error);
    return null;
  }
}

/**
 * Check download status
 */
export async function getDownloadStatus(): Promise<{
  isComplete: boolean;
  downloadedAt?: string;
  downloadedSurahs?: number[];
  totalSurahs?: number;
} | null> {
  try {
    const status = await AsyncStorage.getItem(DOWNLOAD_STATUS_KEY);
    if (status) {
      return JSON.parse(status);
    }
    return null;
  } catch (error) {
    console.error('Error getting download status:', error);
    return null;
  }
}

/**
 * Get list of downloaded Surahs
 */
export async function getDownloadedSurahs(): Promise<number[]> {
  try {
    const downloadedSurahs: number[] = [];
    
    for (let i = 1; i <= 114; i++) {
      const data = await AsyncStorage.getItem(getSurahCacheKey(i));
      if (data) {
        downloadedSurahs.push(i);
      }
    }
    
    return downloadedSurahs;
  } catch (error) {
    console.error('Error getting downloaded surahs:', error);
    return [];
  }
}

/**
 * Check if a specific Surah is downloaded
 */
export async function isSurahDownloaded(surahNumber: number): Promise<boolean> {
  try {
    const data = await AsyncStorage.getItem(getSurahCacheKey(surahNumber));
    return data !== null;
  } catch (error) {
    console.error(`Error checking if Surah ${surahNumber} is downloaded:`, error);
    return false;
  }
}

/**
 * Delete offline data for a specific Surah
 */
export async function deleteSurahData(surahNumber: number): Promise<void> {
  try {
    console.log(`🗑️ Deleting offline data for Surah ${surahNumber}...`);
    
    // Delete Surah data
    await AsyncStorage.removeItem(getSurahCacheKey(surahNumber));
    
    // Note: We don't delete audio files here as they might be shared across surahs
    // Audio files are deleted only when all offline data is deleted
    
    console.log(`✅ Offline data deleted for Surah ${surahNumber}`);
  } catch (error) {
    console.error(`❌ Error deleting offline data for Surah ${surahNumber}:`, error);
    throw error;
  }
}

/**
 * Delete all offline data
 */
export async function deleteAllOfflineData(): Promise<void> {
  try {
    console.log('🗑️ Deleting all offline data...');
    
    // Delete all Surah data
    for (let i = 1; i <= 114; i++) {
      await AsyncStorage.removeItem(getSurahCacheKey(i));
    }
    
    // Delete download status
    await AsyncStorage.removeItem(DOWNLOAD_STATUS_KEY);
    await AsyncStorage.removeItem(DOWNLOAD_PROGRESS_KEY);
    
    // Delete audio directory (only on native platforms)
    if (!isWeb) {
      const audioDir = getAudioDirectory();
      if (audioDir.exists) {
        audioDir.delete();
      }
    }
    
    console.log('✅ All offline data deleted');
  } catch (error) {
    console.error('❌ Error deleting all offline data:', error);
    throw error;
  }
}

/**
 * Get total size of downloaded data
 */
export async function getOfflineDataSize(): Promise<{
  audioFiles: number;
  totalSize: number;
  formattedSize: string;
  downloadedSurahs: number;
}> {
  if (isWeb) {
    return { audioFiles: 0, totalSize: 0, formattedSize: '0 MB', downloadedSurahs: 0 };
  }
  
  try {
    const audioDir = getAudioDirectory();
    let totalSize = 0;
    let fileCount = 0;

    if (audioDir.exists) {
      const items = audioDir.list();
      for (const item of items) {
        if (item instanceof File) {
          totalSize += item.size || 0;
          fileCount++;
        }
      }
    }

    const downloadedSurahs = await getDownloadedSurahs();
    const sizeInMB = (totalSize / (1024 * 1024)).toFixed(2);
    
    return {
      audioFiles: fileCount,
      totalSize,
      formattedSize: `${sizeInMB} MB`,
      downloadedSurahs: downloadedSurahs.length,
    };
  } catch (error) {
    console.error('Error getting offline data size:', error);
    return { audioFiles: 0, totalSize: 0, formattedSize: '0 MB', downloadedSurahs: 0 };
  }
}

/**
 * Get download progress statistics
 */
export async function getDownloadStatistics(): Promise<{
  totalSurahs: number;
  downloadedSurahs: number;
  remainingSurahs: number;
  percentageComplete: number;
  downloadedSurahsList: number[];
}> {
  const downloadedSurahs = await getDownloadedSurahs();
  const totalSurahs = 114;
  const downloaded = downloadedSurahs.length;
  const remaining = totalSurahs - downloaded;
  const percentage = Math.round((downloaded / totalSurahs) * 100);

  return {
    totalSurahs,
    downloadedSurahs: downloaded,
    remainingSurahs: remaining,
    percentageComplete: percentage,
    downloadedSurahsList: downloadedSurahs,
  };
}

// Legacy compatibility functions (for backward compatibility with existing code)
export async function downloadForOffline(
  onProgress?: (progress: any) => void
): Promise<void> {
  // This now downloads all surahs instead of just Al-Baqarah
  return downloadAllSurahs(onProgress);
}
