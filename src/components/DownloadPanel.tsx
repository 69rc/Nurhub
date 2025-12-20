import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView, Platform, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import {
  downloadAllSurahs,
  getDownloadStatus,
  deleteAllOfflineData,
  getOfflineDataSize,
  getDownloadStatistics,
  DownloadProgress,
  isSurahDownloaded,
  downloadSingleSurah,
  deleteSurahData,
} from '../services/offlineDownloadService';
import { ALL_SURAHS, getSurahMetadata } from '../data/surahMetadata';

interface DownloadPanelProps {
  onClose: () => void;
  darkMode?: boolean;
}

interface SurahDownloadStatus {
  surahNumber: number;
  isDownloaded: boolean;
  isDownloading: boolean;
  progress: number;
  error?: string;
}

export function DownloadPanel({ onClose, darkMode = false }: DownloadPanelProps) {
  const [progress, setProgress] = useState<DownloadProgress | null>(null);
  const [downloadStatus, setDownloadStatus] = useState<any>(null);
  const [dataSize, setDataSize] = useState<any>(null);
  const [statistics, setStatistics] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<'individual' | 'all'>('individual');
  const [surahStatuses, setSurahStatuses] = useState<Map<number, SurahDownloadStatus>>(new Map());
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoadingSurahs, setIsLoadingSurahs] = useState(true);
  const isWeb = Platform.OS === 'web';

  useEffect(() => {
    loadStatus();
    if (activeTab === 'individual') {
      loadSurahStatuses();
    }
  }, [activeTab]);

  const loadStatus = async () => {
    const status = await getDownloadStatus();
    setDownloadStatus(status);
    
    const stats = await getDownloadStatistics();
    setStatistics(stats);
    
    if (stats.downloadedSurahs > 0) {
      const size = await getOfflineDataSize();
      setDataSize(size);
    }
  };

  const loadSurahStatuses = async () => {
    setIsLoadingSurahs(true);
    const statusMap = new Map<number, SurahDownloadStatus>();
    
    for (let i = 1; i <= 114; i++) {
      const isDownloaded = await isSurahDownloaded(i);
      statusMap.set(i, {
        surahNumber: i,
        isDownloaded,
        isDownloading: false,
        progress: 0,
      });
    }
    
    setSurahStatuses(statusMap);
    setIsLoadingSurahs(false);
  };

  const handleDownloadAll = async () => {
    try {
      await downloadAllSurahs((prog) => {
        setProgress(prog);
      });
      
      await loadStatus();
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  const handleDownloadSurah = async (surahNumber: number) => {
    if (isWeb) {
      alert('Offline download is not supported on web browsers');
      return;
    }

    const metadata = getSurahMetadata(surahNumber);
    if (!metadata) return;

    setSurahStatuses(prev => {
      const newMap = new Map(prev);
      newMap.set(surahNumber, {
        surahNumber,
        isDownloaded: false,
        isDownloading: true,
        progress: 0,
      });
      return newMap;
    });

    try {
      await downloadSingleSurah(surahNumber, (current, total) => {
        const progress = Math.round((current / total) * 100);
        setSurahStatuses(prev => {
          const newMap = new Map(prev);
          newMap.set(surahNumber, {
            surahNumber,
            isDownloaded: false,
            isDownloading: true,
            progress,
          });
          return newMap;
        });
      });

      setSurahStatuses(prev => {
        const newMap = new Map(prev);
        newMap.set(surahNumber, {
          surahNumber,
          isDownloaded: true,
          isDownloading: false,
          progress: 100,
        });
        return newMap;
      });

      await loadStatus();
    } catch (error) {
      console.error(`Error downloading Surah ${surahNumber}:`, error);
      setSurahStatuses(prev => {
        const newMap = new Map(prev);
        newMap.set(surahNumber, {
          surahNumber,
          isDownloaded: false,
          isDownloading: false,
          progress: 0,
          error: 'Download failed',
        });
        return newMap;
      });
    }
  };

  const handleDeleteSurah = async (surahNumber: number) => {
    try {
      await deleteSurahData(surahNumber);
      
      setSurahStatuses(prev => {
        const newMap = new Map(prev);
        newMap.set(surahNumber, {
          surahNumber,
          isDownloaded: false,
          isDownloading: false,
          progress: 0,
        });
        return newMap;
      });

      await loadStatus();
    } catch (error) {
      console.error(`Error deleting Surah ${surahNumber}:`, error);
    }
  };

  const handleDeleteAll = async () => {
    try {
      setIsDeleting(true);
      await deleteAllOfflineData();
      setDownloadStatus(null);
      setDataSize(null);
      setStatistics(null);
      setProgress(null);
      await loadStatus();
      await loadSurahStatuses();
    } catch (error) {
      console.error('Delete error:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredSurahs = ALL_SURAHS.filter(surah => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      surah.name.toLowerCase().includes(query) ||
      surah.englishName.toLowerCase().includes(query) ||
      surah.arabicName.includes(query) ||
      surah.number.toString().includes(query)
    );
  });

  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  const cardStyle = [
    styles.card,
    darkMode ? styles.cardDark : styles.cardLight
  ];

  const textStyle = [
    styles.text,
    darkMode ? styles.textDark : styles.textLight
  ];

  return (
    <View style={containerStyle}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>📥 Offline Download</Text>
          {statistics && (
            <Text style={styles.subtitle}>
              {statistics.downloadedSurahs}/114 Surahs Downloaded
            </Text>
          )}
        </View>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Selector */}
      {!isWeb && (
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'individual' && styles.tabActive
            ]}
            onPress={() => setActiveTab('individual')}
          >
            <Text style={[
              styles.tabText,
              activeTab === 'individual' && styles.tabTextActive
            ]}>
              📖 Individual Surahs
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'all' && styles.tabActive
            ]}
            onPress={() => setActiveTab('all')}
          >
            <Text style={[
              styles.tabText,
              activeTab === 'all' && styles.tabTextActive
            ]}>
              📚 Download All
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView style={styles.content}>
        {/* Web Platform Notice */}
        {isWeb && (
          <View style={[cardStyle, styles.warningCard]}>
            <Text style={styles.warningTitle}>🌐 Web Platform Notice</Text>
            <Text style={textStyle}>
              Offline downloads are not supported on web browsers. The app will automatically stream audio from the internet when needed.
            </Text>
            <Text style={[textStyle, styles.warningNote]}>
              💡 For offline functionality, please use the mobile app on iOS or Android.
            </Text>
          </View>
        )}

        {/* Individual Surahs Tab */}
        {activeTab === 'individual' && !isWeb && (
          <>
            {/* Storage Info */}
            {dataSize && dataSize.downloadedSurahs > 0 && (
              <View style={cardStyle}>
                <Text style={[styles.sectionTitle, darkMode && styles.textDark]}>
                  💾 Storage Usage
                </Text>
                <View style={styles.statsRow}>
                  <Text style={textStyle}>Downloaded: {dataSize.downloadedSurahs} Surahs</Text>
                  <Text style={textStyle}>Size: {dataSize.formattedSize}</Text>
                </View>
                <TouchableOpacity
                  style={[styles.deleteButton, isDeleting && styles.buttonDisabled]}
                  onPress={handleDeleteAll}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <ActivityIndicator color="#ffffff" />
                  ) : (
                    <Text style={styles.buttonText}>🗑️ Delete All</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}

            {/* Search Bar */}
            <View style={styles.searchContainer}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                placeholder="Search Surahs..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={[
                  styles.searchInput,
                  darkMode && styles.searchInputDark
                ]}
                placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
              />
            </View>

            {/* Surah List */}
            {isLoadingSurahs ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#059669" />
                <Text style={[textStyle, styles.loadingText]}>Loading Surahs...</Text>
              </View>
            ) : (
              filteredSurahs.map((surah) => {
                const status = surahStatuses.get(surah.number);
                if (!status) return null;

                return (
                  <View key={surah.number} style={[cardStyle, styles.surahCard]}>
                    <View style={styles.surahHeader}>
                      <View style={styles.surahNumber}>
                        <Text style={styles.surahNumberText}>{surah.number}</Text>
                      </View>
                      <View style={styles.surahInfo}>
                        <Text style={[styles.surahName, darkMode && styles.textDark]}>
                          {surah.name}
                        </Text>
                        <Text style={[styles.surahArabic, darkMode && styles.textDark]}>
                          {surah.arabicName}
                        </Text>
                        <Text style={[styles.surahMeta, darkMode && styles.textDark]}>
                          {surah.numberOfAyahs} Ayahs • {surah.revelationType}
                        </Text>
                      </View>
                    </View>

                    {status.isDownloading ? (
                      <View style={styles.downloadingContainer}>
                        <View style={styles.progressBarContainer}>
                          <View 
                            style={[
                              styles.progressBar,
                              { width: `${status.progress}%` }
                            ]} 
                          />
                        </View>
                        <Text style={[styles.progressText, darkMode && styles.textDark]}>
                          Downloading... {status.progress}%
                        </Text>
                      </View>
                    ) : status.isDownloaded ? (
                      <View style={styles.downloadedContainer}>
                        <Text style={styles.downloadedText}>✅ Downloaded</Text>
                        <TouchableOpacity
                          style={styles.deleteButtonSmall}
                          onPress={() => handleDeleteSurah(surah.number)}
                        >
                          <Text style={styles.deleteButtonText}>🗑️ Delete</Text>
                        </TouchableOpacity>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={styles.downloadButton}
                        onPress={() => handleDownloadSurah(surah.number)}
                      >
                        <Text style={styles.buttonText}>📥 Download</Text>
                      </TouchableOpacity>
                    )}

                    {status.error && (
                      <Text style={styles.errorText}>{status.error}</Text>
                    )}
                  </View>
                );
              })
            )}

            {filteredSurahs.length === 0 && !isLoadingSurahs && (
              <View style={styles.emptyContainer}>
                <Text style={[textStyle, styles.emptyText]}>
                  No Surahs found matching "{searchQuery}"
                </Text>
              </View>
            )}
          </>
        )}

        {/* Download All Tab */}
        {activeTab === 'all' && !isWeb && (
          <>
            {/* Download Statistics */}
            {statistics && statistics.downloadedSurahs > 0 && (
              <View style={cardStyle}>
                <Text style={[styles.sectionTitle, darkMode && styles.textDark]}>
                  📊 Download Statistics
                </Text>
                <View style={styles.statsGrid}>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, darkMode && styles.textDark]}>
                      {statistics.downloadedSurahs}
                    </Text>
                    <Text style={[styles.statLabel, darkMode && styles.textDark]}>
                      Surahs Downloaded
                    </Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, darkMode && styles.textDark]}>
                      {statistics.percentageComplete}%
                    </Text>
                    <Text style={[styles.statLabel, darkMode && styles.textDark]}>
                      Complete
                    </Text>
                  </View>
                </View>
                {dataSize && (
                  <View style={styles.sizeInfo}>
                    <Text style={textStyle}>
                      💾 Storage Used: {dataSize.formattedSize}
                    </Text>
                    <Text style={textStyle}>
                      🎵 Audio Files: {dataSize.audioFiles}
                    </Text>
                  </View>
                )}
              </View>
            )}

            {/* Download Status */}
            {downloadStatus?.isComplete ? (
              <View style={cardStyle}>
                <Text style={[styles.sectionTitle, darkMode && styles.textDark]}>
                  ✅ Downloaded for Offline Use
                </Text>
                <Text style={textStyle}>
                  Downloaded: {new Date(downloadStatus.downloadedAt).toLocaleDateString()}
                </Text>
                <Text style={textStyle}>
                  Total Surahs: {statistics?.downloadedSurahs || 0} / 114
                </Text>
                
                <TouchableOpacity
                  style={[styles.deleteButton, isDeleting && styles.buttonDisabled]}
                  onPress={handleDeleteAll}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <ActivityIndicator color="#ffffff" />
                  ) : (
                    <Text style={styles.buttonText}>🗑️ Delete All Offline Data</Text>
                  )}
                </TouchableOpacity>
              </View>
            ) : (
              <View style={cardStyle}>
                <Text style={[styles.sectionTitle, darkMode && styles.textDark]}>
                  📱 Download All Surahs for Offline Use
                </Text>
                <Text style={textStyle}>
                  Download all 114 Surahs of the Quran with Arabic text, transliteration, translation, and audio for complete offline access.
                </Text>
                
                <View style={styles.infoBox}>
                  <Text style={styles.infoText}>📖 Total Surahs: 114</Text>
                  <Text style={styles.infoText}>📊 Total Ayahs: 6,236</Text>
                  <Text style={styles.infoText}>💾 Estimated Size: ~500-700 MB</Text>
                  <Text style={styles.infoText}>⏱️ Estimated Time: 30-60 minutes</Text>
                  <Text style={styles.infoText}>📶 Requires: Stable internet connection</Text>
                </View>

                {statistics && statistics.downloadedSurahs > 0 && (
                  <View style={styles.resumeInfo}>
                    <Text style={[styles.resumeText, darkMode && styles.textDark]}>
                      ℹ️ You have {statistics.downloadedSurahs} Surahs already downloaded. 
                      Clicking download will continue from where you left off.
                    </Text>
                  </View>
                )}

                {!progress?.isDownloading && (
                  <TouchableOpacity
                    style={styles.downloadButton}
                    onPress={handleDownloadAll}
                  >
                    <Text style={styles.buttonText}>
                      {statistics && statistics.downloadedSurahs > 0 
                        ? '📥 Continue Download' 
                        : '📥 Start Download'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {/* Download Progress */}
            {progress?.isDownloading && (
              <View style={cardStyle}>
                <Text style={[styles.sectionTitle, darkMode && styles.textDark]}>
                  ⏳ Downloading...
                </Text>
                
                <View>
                  <Text style={[textStyle, styles.currentSurah]}>
                    📖 Surah {progress.currentSurah}: {progress.currentSurahName}
                  </Text>
                  <Text style={textStyle}>
                    🎵 Audio: {progress.currentAyah} / {progress.totalAyahsInSurah} ayahs
                  </Text>
                  <Text style={textStyle}>
                    📊 Overall: {progress.currentSurah} / {progress.totalSurahs} Surahs
                  </Text>
                  
                  <View style={styles.progressSection}>
                    <Text style={[textStyle, styles.progressLabel]}>Current Surah:</Text>
                    <View style={styles.progressBarContainer}>
                      <View 
                        style={[
                          styles.progressBar,
                          { width: `${(progress.currentAyah / progress.totalAyahsInSurah) * 100}%` }
                        ]} 
                      />
                    </View>
                    <Text style={[textStyle, styles.progressText]}>
                      {Math.round((progress.currentAyah / progress.totalAyahsInSurah) * 100)}%
                    </Text>
                  </View>

                  <View style={styles.progressSection}>
                    <Text style={[textStyle, styles.progressLabel]}>Overall Progress:</Text>
                    <View style={styles.progressBarContainer}>
                      <View 
                        style={[
                          styles.progressBar,
                          styles.progressBarOverall,
                          { width: `${(progress.currentSurah / progress.totalSurahs) * 100}%` }
                        ]} 
                      />
                    </View>
                    <Text style={[textStyle, styles.progressText]}>
                      {Math.round((progress.currentSurah / progress.totalSurahs) * 100)}%
                    </Text>
                  </View>
                  
                  <ActivityIndicator size="large" color="#059669" style={styles.loader} />
                </View>
              </View>
            )}

            {/* Completion Message */}
            {progress?.isComplete && (
              <View style={[cardStyle, styles.successCard]}>
                <Text style={styles.successTitle}>✅ Download Complete!</Text>
                <Text style={textStyle}>
                  All {progress.totalSurahs} Surahs with audio are now available offline.
                </Text>
                <Text style={[textStyle, styles.successNote]}>
                  You can now use the app without internet connection.
                </Text>
              </View>
            )}

            {/* Error Message */}
            {progress?.error && (
              <View style={[cardStyle, styles.errorCard]}>
                <Text style={styles.errorTitle}>❌ Download Failed</Text>
                <Text style={textStyle}>{progress.error}</Text>
                <TouchableOpacity
                  style={styles.retryButton}
                  onPress={handleDownloadAll}
                >
                  <Text style={styles.buttonText}>🔄 Retry Download</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Info Section */}
            <View style={cardStyle}>
              <Text style={[styles.sectionTitle, darkMode && styles.textDark]}>
                ℹ️ About Offline Mode
              </Text>
              <Text style={textStyle}>
                • All 114 Surahs with Arabic text, transliteration, and translation
              </Text>
              <Text style={textStyle}>
                • Complete audio recitation by Sheikh Mishary Rashid Alafasy
              </Text>
              <Text style={textStyle}>
                • Works completely offline after download
              </Text>
              <Text style={textStyle}>
                • Download can be paused and resumed
              </Text>
              <Text style={textStyle}>
                • You can delete offline data anytime to free up space
              </Text>
            </View>
          </>
        )}
      </ScrollView>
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
    zIndex: 1000,
  },
  containerLight: {
    backgroundColor: '#ffffff',
  },
  containerDark: {
    backgroundColor: '#1f2937',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#059669',
    borderBottomWidth: 1,
    borderBottomColor: '#047857',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 12,
    color: '#d1fae5',
    marginTop: 2,
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    margin: 16,
    marginBottom: 0,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#059669',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
  },
  cardLight: {
    backgroundColor: '#f9fafb',
    borderColor: '#e5e7eb',
  },
  cardDark: {
    backgroundColor: '#374151',
    borderColor: '#4b5563',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#059669',
  },
  text: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  textLight: {
    color: '#374151',
  },
  textDark: {
    color: '#d1d5db',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#059669',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sizeInfo: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  infoBox: {
    backgroundColor: '#ecfdf5',
    padding: 12,
    borderRadius: 8,
    marginVertical: 12,
  },
  infoText: {
    fontSize: 13,
    color: '#059669',
    marginBottom: 4,
  },
  resumeInfo: {
    backgroundColor: '#dbeafe',
    padding: 12,
    borderRadius: 8,
    marginVertical: 12,
  },
  resumeText: {
    fontSize: 13,
    color: '#1e40af',
  },
  downloadButton: {
    backgroundColor: '#059669',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  deleteButton: {
    backgroundColor: '#dc2626',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  deleteButtonSmall: {
    backgroundColor: '#dc2626',
    padding: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  retryButton: {
    backgroundColor: '#f59e0b',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  loader: {
    marginVertical: 16,
  },
  currentSurah: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  progressSection: {
    marginTop: 12,
  },
  progressLabel: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '600',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    marginVertical: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#059669',
  },
  progressBarOverall: {
    backgroundColor: '#3b82f6',
  },
  progressText: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
    marginTop: 2,
  },
  successCard: {
    backgroundColor: '#d1fae5',
    borderColor: '#059669',
  },
  successTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
  },
  successNote: {
    fontStyle: 'italic',
    marginTop: 8,
  },
  errorCard: {
    backgroundColor: '#fee2e2',
    borderColor: '#dc2626',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc2626',
    marginBottom: 8,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 12,
    marginTop: 4,
  },
  warningCard: {
    backgroundColor: '#fef3c7',
    borderColor: '#f59e0b',
  },
  warningTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d97706',
    marginBottom: 8,
  },
  warningNote: {
    fontStyle: 'italic',
    marginTop: 8,
    color: '#92400e',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#374151',
  },
  searchInputDark: {
    color: '#d1d5db',
  },
  surahCard: {
    marginBottom: 12,
  },
  surahHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  surahNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  surahNumberText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 2,
  },
  surahArabic: {
    fontSize: 18,
    color: '#059669',
    marginBottom: 2,
  },
  surahMeta: {
    fontSize: 12,
    color: '#6b7280',
  },
  downloadingContainer: {
    gap: 8,
  },
  downloadedContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  downloadedText: {
    color: '#059669',
    fontSize: 14,
    fontWeight: '600',
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
