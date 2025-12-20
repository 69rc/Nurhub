import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

interface HomeScreenProps {
  onSelectSection: (section: 'quran' | 'hadith' | 'azkar' | 'huruf' | 'dictionary') => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  onOpenSettings?: () => void;
}

export function HomeScreen({ 
  onSelectSection, 
  darkMode = false,
  onToggleDarkMode,
  onOpenSettings 
}: HomeScreenProps) {
  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  const cardStyle = (color: string) => [
    styles.card,
    darkMode ? styles.cardDark : styles.cardLight,
    { borderLeftColor: color, borderLeftWidth: 4 }
  ];

  return (
    <View style={containerStyle}>
      {/* Top Bar with Settings and Dark Mode */}
      <View style={[styles.topBar, darkMode && styles.topBarDark]}>
        <View style={styles.topBarLeft}>
          <Text style={[styles.appName, darkMode && styles.appNameDark]}>NurHub</Text>
        </View>
        <View style={styles.topBarRight}>
          {onOpenSettings && (
            <TouchableOpacity
              onPress={onOpenSettings}
              style={[styles.topBarButton, darkMode && styles.topBarButtonDark]}
            >
              <Text style={styles.topBarIcon}>⚙️</Text>
            </TouchableOpacity>
          )}
          {onToggleDarkMode && (
            <TouchableOpacity
              onPress={onToggleDarkMode}
              style={[styles.topBarButton, darkMode && styles.topBarButtonDark]}
            >
              <Text style={styles.topBarIcon}>{darkMode ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, darkMode && styles.titleDark]}>
            Islamic Library
          </Text>
          <Text style={[styles.subtitle, darkMode && styles.subtitleDark]}>
            Choose what you want to read
          </Text>
        </View>

        {/* Quran Card */}
        <TouchableOpacity
          style={cardStyle('#059669')}
          onPress={() => onSelectSection('quran')}
          activeOpacity={0.7}
        >
          <View style={styles.cardContent}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>📖</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>
                Holy Quran
              </Text>
              <Text style={[styles.cardSubtitle, darkMode && styles.cardSubtitleDark]}>
                Read all 114 Surahs
              </Text>
              <View style={styles.statsContainer}>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>114</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Surahs</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>6,236</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Ayahs</Text>
                </View>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>

        {/* Hadith Card */}
        <TouchableOpacity
          style={cardStyle('#2563eb')}
          onPress={() => onSelectSection('hadith')}
          activeOpacity={0.7}
        >
          <View style={styles.cardContent}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>📚</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>
                Hadith
              </Text>
              <Text style={[styles.cardSubtitle, darkMode && styles.cardSubtitleDark]}>
                Sayings of Prophet Muhammad ﷺ
              </Text>
              <View style={styles.statsContainer}>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>40</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Hadith</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>4</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Collections</Text>
                </View>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>

        {/* Huruf Card */}
        <TouchableOpacity
          style={cardStyle('#f59e0b')}
          onPress={() => onSelectSection('huruf')}
          activeOpacity={0.7}
        >
          <View style={styles.cardContent}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>🔤</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>
                Arabic Letters (Huruf)
              </Text>
              <Text style={[styles.cardSubtitle, darkMode && styles.cardSubtitleDark]}>
                Learn the 28 Arabic letters
              </Text>
              <View style={styles.statsContainer}>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>28</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Letters</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>4</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Forms</Text>
                </View>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>

        {/* Quran Dictionary Card */}
        <TouchableOpacity
          style={cardStyle('#8b5cf6')}
          onPress={() => onSelectSection('dictionary')}
          activeOpacity={0.7}
        >
          <View style={styles.cardContent}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>📖</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>
                Quran Dictionary
              </Text>
              <Text style={[styles.cardSubtitle, darkMode && styles.cardSubtitleDark]}>
                Search and learn Quranic words
              </Text>
              <View style={styles.statsContainer}>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>1000+</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Words</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>Arabic</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>English</Text>
                </View>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>

        {/* Azkar Card */}
        <TouchableOpacity
          style={cardStyle('#7c3aed')}
          onPress={() => onSelectSection('azkar')}
          activeOpacity={0.7}
        >
          <View style={styles.cardContent}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>🤲</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>
                Azkar & Du'a
              </Text>
              <Text style={[styles.cardSubtitle, darkMode && styles.cardSubtitleDark]}>
                Daily remembrance and supplications
              </Text>
              <View style={styles.statsContainer}>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>30</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Du'as</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={[styles.statNumber, darkMode && styles.statNumberDark]}>6</Text>
                  <Text style={[styles.statLabel, darkMode && styles.statLabelDark]}>Categories</Text>
                </View>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>

        {/* Footer Info */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, darkMode && styles.footerTextDark]}>
            May Allah accept your efforts in seeking knowledge
          </Text>
          <Text style={[styles.footerEmoji]}>🤲</Text>
          
          {/* Author Credit */}
          <View style={styles.authorSection}>
            <Text style={[styles.authorLabel, darkMode && styles.authorLabelDark]}>
              Developed by
            </Text>
            <Text style={[styles.authorName, darkMode && styles.authorNameDark]}>
              Bashir Muhammad Jibrin
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerLight: {
    backgroundColor: '#f9fafb',
  },
  containerDark: {
    backgroundColor: '#111827',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 50,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  topBarDark: {
    backgroundColor: '#1f2937',
    borderBottomColor: '#374151',
  },
  topBarLeft: {
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#059669',
  },
  appNameDark: {
    color: '#10b981',
  },
  topBarRight: {
    flexDirection: 'row',
    gap: 12,
  },
  topBarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBarButtonDark: {
    backgroundColor: '#374151',
  },
  topBarIcon: {
    fontSize: 20,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 20,
    paddingBottom: 60,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  titleDark: {
    color: '#f9fafb',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  subtitleDark: {
    color: '#9ca3af',
  },
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardLight: {
    backgroundColor: '#ffffff',
  },
  cardDark: {
    backgroundColor: '#1f2937',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  icon: {
    fontSize: 32,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  cardTitleDark: {
    color: '#f9fafb',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  cardSubtitleDark: {
    color: '#9ca3af',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#059669',
  },
  statNumberDark: {
    color: '#10b981',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  statLabelDark: {
    color: '#9ca3af',
  },
  arrow: {
    fontSize: 32,
    color: '#d1d5db',
    marginLeft: 8,
  },
  comingSoonBadge: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  comingSoonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92400e',
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 8,
    fontStyle: 'italic',
  },
  footerTextDark: {
    color: '#9ca3af',
  },
  footerEmoji: {
    fontSize: 24,
  },
  authorSection: {
    marginTop: 24,
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    width: '100%',
  },
  authorLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  authorLabelDark: {
    color: '#6b7280',
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
  },
  authorNameDark: {
    color: '#10b981',
  },
});
