import { File, Directory, Paths } from 'expo-file-system';
import * as FileSystemLegacy from 'expo-file-system/legacy';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OFFLINE_DATA_KEY = 'offline_surah_data';
const OFFLINE_AUDIO_DIR = new Directory(Paths.document, 'quran_audio');
const DOWNLOAD_STATUS_KEY = 'download_status';

export interface DownloadProgress {
  totalAyahs: number;
  downloadedAyahs: number;
  currentAyah: number;
  isDownloading: boolean;
  isComplete: boolean;
  dataDownloaded: boolean;
  audioDownloaded: number; // Number of audio files downloaded
  totalAudioSize: number; // Total size in bytes
  downloadedAudioSize: number; // Downloaded size in bytes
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
 * Download Surah data from API and save for offline use
 */
export async function downloadSurahData(): Promise<SurahData> {
  try {
    console.log('📥 Downloading Surah data...');
    
    const response = await fetch(
      'https://api.alquran.cloud/v1/surah/2/editions/ar.alafasy,en.sahih,en.transliteration'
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
        audio: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayah.number}.mp3`
      }))
    };

    // Save to AsyncStorage
    await AsyncStorage.setItem(OFFLINE_DATA_KEY, JSON.stringify(surahData));
    console.log('✅ Surah data downloaded and saved');
    
    return surahData;
  } catch (error) {
    console.error('❌ Error downloading Surah data:', error);
    throw error;
  }
}

/**
 * Download audio file for a specific ayah
 */
async function downloadAudioFile(
  ayahNumber: number,
  audioUrl: string,
  onProgress?: (progress: number) => void
): Promise<string> {
  try {
    // Ensure audio directory exists
    if (!OFFLINE_AUDIO_DIR.exists) {
      OFFLINE_AUDIO_DIR.create({ intermediates: true });
    }

    const fileName = `ayah_${ayahNumber}.mp3`;
    const audioFile = new File(OFFLINE_AUDIO_DIR, fileName);

    // Check if file already exists
    if (audioFile.exists) {
      console.log(`✅ Audio ${ayahNumber} already exists`);
      return audioFile.uri;
    }

    // Download the file
    console.log(`📥 Downloading audio ${ayahNumber}...`);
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
      console.log(`✅ Audio ${ayahNumber} downloaded to ${result.uri}`);
      return result.uri;
    } else {
      throw new Error('Download failed');
    }
  } catch (error) {
    console.error(`❌ Error downloading audio ${ayahNumber}:`, error);
    throw error;
  }
}

/**
 * Download all audio files for the Surah
 */
export async function downloadAllAudio(
  surahData: SurahData,
  onProgress?: (progress: DownloadProgress) => void
): Promise<void> {
  try {
    console.log('📥 Starting audio download for all ayahs...');
    
    const totalAyahs = surahData.ayahs.length;
    let downloadedCount = 0;
    let totalSize = 0;
    let downloadedSize = 0;

    for (let i = 0; i < surahData.ayahs.length; i++) {
      const ayah = surahData.ayahs[i];
      
      if (ayah.audio) {
        try {
          await downloadAudioFile(
            ayah.number,
            ayah.audio,
            (fileProgress) => {
              // Update progress for current file
              if (onProgress) {
                onProgress({
                  totalAyahs,
                  downloadedAyahs: downloadedCount,
                  currentAyah: ayah.number,
                  isDownloading: true,
                  isComplete: false,
                  dataDownloaded: true,
                  audioDownloaded: downloadedCount,
                  totalAudioSize: totalSize,
                  downloadedAudioSize: downloadedSize + (fileProgress * 50000), // Estimate
                });
              }
            }
          );
          
          downloadedCount++;
          downloadedSize += 50000; // Approximate size per file
          
          if (onProgress) {
            onProgress({
              totalAyahs,
              downloadedAyahs: downloadedCount,
              currentAyah: ayah.number,
              isDownloading: true,
              isComplete: false,
              dataDownloaded: true,
              audioDownloaded: downloadedCount,
              totalAudioSize: totalSize,
              downloadedAudioSize: downloadedSize,
            });
          }
        } catch (error) {
          console.error(`Failed to download audio for ayah ${ayah.number}:`, error);
          // Continue with next ayah even if one fails
        }
      }
    }

    // Save download status
    await AsyncStorage.setItem(DOWNLOAD_STATUS_KEY, JSON.stringify({
      isComplete: true,
      downloadedAt: new Date().toISOString(),
      totalAyahs,
      audioDownloaded: downloadedCount,
    }));

    console.log('✅ All audio files downloaded');
    
    if (onProgress) {
      onProgress({
        totalAyahs,
        downloadedAyahs: downloadedCount,
        currentAyah: totalAyahs,
        isDownloading: false,
        isComplete: true,
        dataDownloaded: true,
        audioDownloaded: downloadedCount,
        totalAudioSize: downloadedSize,
        downloadedAudioSize: downloadedSize,
      });
    }
  } catch (error) {
    console.error('❌ Error downloading audio files:', error);
    throw error;
  }
}

/**
 * Download everything (data + audio) for offline use
 */
export async function downloadForOffline(
  onProgress?: (progress: DownloadProgress) => void
): Promise<void> {
  try {
    // Step 1: Download Surah data
    if (onProgress) {
      onProgress({
        totalAyahs: 286,
        downloadedAyahs: 0,
        currentAyah: 0,
        isDownloading: true,
        isComplete: false,
        dataDownloaded: false,
        audioDownloaded: 0,
        totalAudioSize: 0,
        downloadedAudioSize: 0,
      });
    }

    const surahData = await downloadSurahData();

    if (onProgress) {
      onProgress({
        totalAyahs: 286,
        downloadedAyahs: 0,
        currentAyah: 0,
        isDownloading: true,
        isComplete: false,
        dataDownloaded: true,
        audioDownloaded: 0,
        totalAudioSize: 0,
        downloadedAudioSize: 0,
      });
    }

    // Step 2: Download all audio files
    await downloadAllAudio(surahData, onProgress);

    console.log('✅ Offline download complete!');
  } catch (error) {
    console.error('❌ Error in offline download:', error);
    if (onProgress) {
      onProgress({
        totalAyahs: 286,
        downloadedAyahs: 0,
        currentAyah: 0,
        isDownloading: false,
        isComplete: false,
        dataDownloaded: false,
        audioDownloaded: 0,
        totalAudioSize: 0,
        downloadedAudioSize: 0,
        error: error instanceof Error ? error.message : 'Download failed',
      });
    }
    throw error;
  }
}

/**
 * Get offline Surah data
 */
export async function getOfflineSurahData(): Promise<SurahData | null> {
  try {
    const data = await AsyncStorage.getItem(OFFLINE_DATA_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.error('Error getting offline data:', error);
    return null;
  }
}

/**
 * Get local audio file path for an ayah
 */
export async function getOfflineAudioPath(ayahNumber: number): Promise<string | null> {
  try {
    const fileName = `ayah_${ayahNumber}.mp3`;
    const audioFile = new File(OFFLINE_AUDIO_DIR, fileName);
    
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
  totalAyahs?: number;
  audioDownloaded?: number;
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
 * Delete all offline data
 */
export async function deleteOfflineData(): Promise<void> {
  try {
    console.log('🗑️ Deleting offline data...');
    
    // Delete Surah data
    await AsyncStorage.removeItem(OFFLINE_DATA_KEY);
    await AsyncStorage.removeItem(DOWNLOAD_STATUS_KEY);
    
    // Delete audio directory
    if (OFFLINE_AUDIO_DIR.exists) {
      OFFLINE_AUDIO_DIR.delete();
    }
    
    console.log('✅ Offline data deleted');
  } catch (error) {
    console.error('❌ Error deleting offline data:', error);
    throw error;
  }
}

/**
 * Get total size of downloaded audio files
 */
export async function getOfflineDataSize(): Promise<{
  audioFiles: number;
  totalSize: number;
  formattedSize: string;
}> {
  try {
    if (!OFFLINE_AUDIO_DIR.exists) {
      return { audioFiles: 0, totalSize: 0, formattedSize: '0 MB' };
    }

    const items = OFFLINE_AUDIO_DIR.list();
    let totalSize = 0;
    let fileCount = 0;

    for (const item of items) {
      if (item instanceof File) {
        totalSize += item.size || 0;
        fileCount++;
      }
    }

    const sizeInMB = (totalSize / (1024 * 1024)).toFixed(2);
    
    return {
      audioFiles: fileCount,
      totalSize,
      formattedSize: `${sizeInMB} MB`,
    };
  } catch (error) {
    console.error('Error getting offline data size:', error);
    return { audioFiles: 0, totalSize: 0, formattedSize: '0 MB' };
  }
}
