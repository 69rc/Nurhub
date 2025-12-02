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
}

export function AudioPlayer({ 
  audioUrl, 
  ayahNumber, 
  darkMode = false,
  autoPlay = false,
  onPlaybackComplete 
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

  const playSound = async () => {
    try {
      setIsLoading(true);

      // Unload previous sound if exists
      if (sound) {
        await sound.unloadAsync();
      }

      // Check for offline audio first
      const offlinePath = await getOfflineAudioPath(ayahNumber);
      const sourceUri = offlinePath || audioUrl;
      
      if (offlinePath) {
        console.log(`📱 Playing offline audio for ayah ${ayahNumber}`);
        setIsOffline(true);
      } else {
        console.log(`🌐 Streaming audio for ayah ${ayahNumber}`);
        setIsOffline(false);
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
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsLoading(false);
      setIsPlaying(false);
    }
  };

  const pauseSound = async () => {
    if (sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
    }
  };

  const resumeSound = async () => {
    if (sound) {
      await sound.playAsync();
      setIsPlaying(true);
    }
  };

  const stopSound = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setIsPlaying(false);
      setPosition(0);
    }
  };

  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setDuration(status.durationMillis || 0);
      setPosition(status.positionMillis || 0);

      if (status.didJustFinish) {
        setIsPlaying(false);
        setPosition(0);
        if (onPlaybackComplete) {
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
