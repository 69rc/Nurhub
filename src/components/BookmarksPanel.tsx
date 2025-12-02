import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';

interface Bookmark {
  _id: string;
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  ayahText: string;
}

interface BookmarksPanelProps {
  bookmarks: Bookmark[];
  onClose: () => void;
}

export function BookmarksPanel({ bookmarks, onClose }: BookmarksPanelProps) {
  const scrollToAyah = (ayahNumber: number) => {
    // Note: In React Native, we can't use document.getElementById
    // This functionality would need to be implemented differently
    // For now, we'll just close the panel
    onClose();
  };

  return (
    <Modal
      visible={true}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Bookmarks</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView style={styles.scrollView}>
            {bookmarks.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>🔖</Text>
                <Text style={styles.emptyTitle}>No bookmarks yet</Text>
                <Text style={styles.emptySubtitle}>Bookmark ayahs to save them for later</Text>
              </View>
            ) : (
              bookmarks.map((bookmark) => (
                <TouchableOpacity
                  key={bookmark._id}
                  onPress={() => scrollToAyah(bookmark.ayahNumber)}
                  style={styles.bookmarkItem}
                >
                  <View style={styles.bookmarkContent}>
                    <Text style={styles.bookmarkTitle}>
                      {bookmark.surahName} - Ayah {bookmark.ayahNumber}
                    </Text>
                    <Text style={styles.bookmarkText} numberOfLines={2}>
                      {bookmark.ayahText}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    width: '100%',
    maxWidth: 448,
    maxHeight: '80%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  closeButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  closeIcon: {
    fontSize: 16,
    color: '#6b7280',
  },
  scrollView: {
    maxHeight: 384,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6b7280',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 4,
  },
  bookmarkItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  bookmarkContent: {
    flex: 1,
  },
  bookmarkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 4,
  },
  bookmarkText: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Amiri-Regular',
  },
});
