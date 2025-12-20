import { useState, useEffect } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Audio } from 'expo-av';
import { getOfflineAudioPath } from '../services/offlineDownloadService';

interface AudioPlayerProps {
  audioUrl: string;
  ayahNumber: number;
  darkMode?: boolean;
  autoPlay?: boolean;
  onPlaybackComplete?: () => void;
  onPlaybackStateChange?: (isPlaying: boolean) => void;
}

export function AudioPlayer({ 
  audioUrl, 
  ayahNumber, 
  darkMode = false,
  autoPlay = false,
  onPlaybackComplete,
  onPlaybackStateChange
}: AudioPlayerProps) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    // Configure audio mode
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      shouldDuckAndroid: true,
    });

    return () => {
      // Cleanup on unmount
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  useEffect(() => {
    if (autoPlay && audioUrl) {
      playSound();
    }
  }, [autoPlay, audioUrl]);

  // Stop audio when this ayah is no longer active
  useEffect(() => {
    if (!autoPlay && isPlaying && sound) {
      sound.stopAsync();
      setIsPlaying(false);
      onPlaybackStateChange?.(false);
    }
  }, [autoPlay]);

  const playSound = async () => {
    try {
      console.log('🎵 Attempting to play audio:', audioUrl);
      setIsLoading(true);

      // Unload previous sound if exists
      if (sound) {
        await sound.unloadAsync();
      }

      // Extract global ayah number from audio URL
      let globalAyahNumber = ayahNumber; // fallback to provided number
      if (audioUrl) {
        const urlParts = audioUrl.split('/');
        const audioFileName = urlParts[urlParts.length - 1];
        const extractedNumber = parseInt(audioFileName.replace('.mp3', ''));
        if (!isNaN(extractedNumber)) {
          globalAyahNumber = extractedNumber;
        }
      }

      // Check for offline audio first using global ayah number
      const offlinePath = await getOfflineAudioPath(globalAyahNumber);
      const sourceUri = offlinePath || audioUrl;
      
      console.log('🎵 Audio source:', sourceUri);
      
      if (offlinePath) {
        console.log(`📱 Playing offline audio for global ayah ${globalAyahNumber}`);
        setIsOffline(true);
      } else {
        console.log(`🌐 Streaming audio for global ayah ${globalAyahNumber}`);
        setIsOffline(false);
      }

      if (!sourceUri) {
        throw new Error('No audio source available');
      }

      // Create and load new sound
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: sourceUri },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );

      setSound(newSound);
      setIsPlaying(true);
      setIsLoading(false);
      onPlaybackStateChange?.(true);
      console.log('✅ Audio started successfully for ayah:', ayahNumber);
    } catch (error) {
      console.error('❌ Error playing audio:', error);
      console.error('Audio URL was:', audioUrl);
      setIsLoading(false);
      setIsPlaying(false);
      onPlaybackStateChange?.(false);
    }
  };

  const pauseSound = async () => {
    if (sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
      onPlaybackStateChange?.(false);
    }
  };

  const resumeSound = async () => {
    if (sound) {
      await sound.playAsync();
      setIsPlaying(true);
      onPlaybackStateChange?.(true);
    }
  };

  const stopSound = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setIsPlaying(false);
      setPosition(0);
      onPlaybackStateChange?.(false);
    }
  };

  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setDuration(status.durationMillis || 0);
      setPosition(status.positionMillis || 0);

      if (status.didJustFinish) {
        console.log('Audio finished for ayah:', ayahNumber);
        setIsPlaying(false);
        setPosition(0);
        onPlaybackStateChange?.(false);
        if (onPlaybackComplete) {
          console.log('Calling onPlaybackComplete for ayah:', ayahNumber);
          onPlaybackComplete();
        }
      }
    }
  };

  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const buttonStyle = [
    styles.button,
    darkMode ? styles.buttonDark : styles.buttonLight
  ];

  const textStyle = [
    styles.buttonText,
    darkMode ? styles.textDark : styles.textLight
  ];

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        {isLoading ? (
          <ActivityIndicator size="small" color="#059669" />
        ) : (
          <>
            {!isPlaying ? (
              <TouchableOpacity
                onPress={sound ? resumeSound : playSound}
                style={buttonStyle}
              >
                <Text style={styles.icon}>▶️</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={pauseSound}
                style={buttonStyle}
              >
                <Text style={styles.icon}>⏸️</Text>
              </TouchableOpacity>
            )}

            {sound && (
              <TouchableOpacity
                onPress={stopSound}
                style={[buttonStyle, styles.stopButton]}
              >
                <Text style={styles.icon}>⏹️</Text>
              </TouchableOpacity>
            )}
            
            {/* Offline indicator */}
            {isOffline && isPlaying && (
              <View style={styles.offlineIndicator}>
                <Text style={styles.offlineText}>📱</Text>
              </View>
            )}
          </>
        )}
      </View>

      {sound && duration > 0 && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill,
                { width: `${(position / duration) * 100}%` }
              ]} 
            />
          </View>
          <Text style={[styles.timeText, darkMode && styles.textDark]}>
            {formatTime(position)} / {formatTime(duration)}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  button: {
    padding: 8,
    borderRadius: 8,
    minWidth: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLight: {
    backgroundColor: '#d1fae5',
  },
  buttonDark: {
    backgroundColor: '#064e3b',
  },
  stopButton: {
    opacity: 0.7,
  },
  icon: {
    fontSize: 16,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  textLight: {
    color: '#065f46',
  },
  textDark: {
    color: '#d1fae5',
  },
  offlineIndicator: {
    marginLeft: 4,
  },
  offlineText: {
    fontSize: 12,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e5e7eb',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
  },
  timeText: {
    fontSize: 12,
    marginTop: 4,
    color: '#6b7280',
  },
});
