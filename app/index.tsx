import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';

export default function Index() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Animate logo entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo Section */}
        <Animated.View 
          style={[
            styles.logoContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* App Icon/Logo */}
          <View style={styles.logoCircle}>
            <Text style={styles.logoArabic}>نور</Text>
          </View>
          
          {/* App Name */}
          <Text style={styles.appName}>NurHub</Text>
          <Text style={styles.appTagline}>Your Hub of Islamic Light</Text>
          
          {/* Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>📖</Text>
              <Text style={styles.featureText}>Holy Quran</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🔤</Text>
              <Text style={styles.featureText}>Arabic Letters</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>📚</Text>
              <Text style={styles.featureText}>Hadith</Text>
            </View>
          </View>
        </Animated.View>
        
        {/* Get Started Button */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => router.push('/quran')}
          >
            <Text style={styles.buttonText}>Get Started</Text>
            <Text style={styles.buttonIcon}>→</Text>
          </TouchableOpacity>
          
          {/* Version & Author */}
          <View style={styles.footerInfo}>
            <Text style={styles.authorName}>Bashir Muhammad Jibrin</Text>
            <Text style={styles.version}>Version 1.0.0</Text>
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  logoCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  logoArabic: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'Amiri-Bold',
  },
  appName: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
    letterSpacing: 1,
  },
  appTagline: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 40,
    textAlign: 'center',
  },
  featuresContainer: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 20,
  },
  featureItem: {
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#059669',
    paddingHorizontal: 48,
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  buttonIcon: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  footerInfo: {
    alignItems: 'center',
    marginTop: 16,
    gap: 4,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#059669',
    textAlign: 'center',
  },
  version: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
});
