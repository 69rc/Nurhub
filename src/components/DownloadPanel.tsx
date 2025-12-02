import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import {
  downloadForOffline,
  getDownloadStatus,
  deleteOfflineData,
  getOfflineDataSize,
  DownloadProgress,
} from '../services/offlineDownloadService';

interface DownloadPanelProps {
  onClose: () => void;
  darkMode?: boolean;
}

export function DownloadPanel({ onClose, darkMode = false }: DownloadPanelProps) {
  const [progress, setProgress] = useState<DownloadProgress | null>(null);
  const [downloadStatus, setDownloadStatus] = useState<any>(null);
  const [dataSize, setDataSize] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = async () => {
    const status = await getDownloadStatus();
    setDownloadStatus(status);
    
    if (status?.isComplete) {
      const size = await getOfflineDataSize();
      setDataSize(size);
    }
  };

  const handleDownload = async () => {
    try {
      await downloadForOffline((prog) => {
        setProgress(prog);
      });
      
      // Reload status after download
      await loadStatus();
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await deleteOfflineData();
      setDownloadStatus(null);
      setDataSize(null);
      setProgress(null);
    } catch (error) {
      console.error('Delete error:', error);
    } finally {
      setIsDeleting(false);
    }
  };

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
        <Text style={styles.title}>📥 Offline Download</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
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
              Total Ayahs: {downloadStatus.totalAyahs}
            </Text>
            <Text style={textStyle}>
              Audio Files: {downloadStatus.audioDownloaded}
            </Text>
            {dataSize && (
              <Text style={textStyle}>
                Storage Used: {dataSize.formattedSize}
              </Text>
            )}
            
            <TouchableOpacity
              style={[styles.deleteButton, isDeleting && styles.buttonDisabled]}
              onPress={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.buttonText}>🗑️ Delete Offline Data</Text>
              )}
            </TouchableOpacity>
          </View>
        ) : (
          <View style={cardStyle}>
            <Text style={[styles.sectionTitle, darkMode && styles.textDark]}>
              📱 Download for Offline Use
            </Text>
            <Text style={textStyle}>
              Download all 286 ayahs with Arabic text, transliteration, translation, and audio for offline access.
            </Text>
            
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>📊 Download Size: ~15-20 MB</Text>
              <Text style={styles.infoText}>🎵 Audio Files: 286 files</Text>
              <Text style={styles.infoText}>⏱️ Estimated Time: 5-10 minutes</Text>
              <Text style={styles.infoText}>📶 Requires: Internet connection</Text>
            </View>

            {!progress?.isDownloading && (
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={handleDownload}
              >
                <Text style={styles.buttonText}>📥 Start Download</Text>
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
            
            {!progress.dataDownloaded ? (
              <View>
                <Text style={textStyle}>📥 Downloading Surah data...</Text>
                <ActivityIndicator size="large" color="#059669" style={styles.loader} />
              </View>
            ) : (
              <View>
                <Text style={textStyle}>
                  🎵 Downloading Audio: {progress.downloadedAyahs} / {progress.totalAyahs}
                </Text>
                <Text style={[textStyle, styles.currentAyah]}>
                  Current: Ayah {progress.currentAyah}
                </Text>
                
                {/* Progress Bar */}
                <View style={styles.progressBarContainer}>
                  <View 
                    style={[
                      styles.progressBar,
                      { width: `${(progress.downloadedAyahs / progress.totalAyahs) * 100}%` }
                    ]} 
                  />
                </View>
                
                <Text style={[textStyle, styles.progressText]}>
                  {Math.round((progress.downloadedAyahs / progress.totalAyahs) * 100)}%
                </Text>
                
                <ActivityIndicator size="large" color="#059669" style={styles.loader} />
              </View>
            )}
          </View>
        )}

        {/* Completion Message */}
        {progress?.isComplete && (
          <View style={[cardStyle, styles.successCard]}>
            <Text style={styles.successTitle}>✅ Download Complete!</Text>
            <Text style={textStyle}>
              All 286 ayahs with audio are now available offline.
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
              onPress={handleDownload}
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
            • All Quran text (Arabic, transliteration, translation) will be saved locally
          </Text>
          <Text style={textStyle}>
            • Audio files will be downloaded to your device
          </Text>
          <Text style={textStyle}>
            • Works completely offline after download
          </Text>
          <Text style={textStyle}>
            • You can delete offline data anytime to free up space
          </Text>
        </View>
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
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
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
  loader: {
    marginVertical: 16,
  },
  currentAyah: {
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 4,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    marginVertical: 12,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#059669',
  },
  progressText: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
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
});
