# Settings System - Complete Implementation Guide

## Overview
The NurHub app now features a comprehensive settings system with advanced customization options, data management, and user preferences.

## Features Added

### 🎨 **Theme & Display Settings**
- **Dark/Light Mode Toggle**: Complete theme switching with visual indicators
- **Night Mode**: Additional reading mode for low-light conditions
- **Keep Screen On**: Prevents screen from sleeping during reading
- **Theme Selector**: Visual theme picker with emoji indicators

### 📝 **Font & Typography Settings**
- **Arabic Font Size**: 16px - 48px range with live preview
- **Translation Font Size**: 12px - 28px range
- **Transliteration Font Size**: 10px - 24px range
- **Line Spacing**: 1.0x - 3.0x multiplier for better readability
- **Word Spacing**: 0.5x - 2.0x multiplier for Arabic text

### 📖 **Reading Experience**
- **Show/Hide Translation**: Toggle translation visibility
- **Show/Hide Transliteration**: Toggle transliteration display
- **Auto Scroll**: Automatic scrolling during audio playback
- **Highlight Current Ayah**: Visual highlighting of active verse

### 🔊 **Audio Settings**
- **Auto Play**: Automatically play next ayah
- **Playback Speed**: 0.5x - 2.0x speed control
- **Audio Controls**: Enhanced playback experience

### 🔔 **Notification Settings**
- **Push Notifications**: Enable/disable app notifications
- **Vibration**: Haptic feedback control
- **Notification Preferences**: Customizable alert settings

### 💾 **Data Management**
- **Export Settings**: Save settings to JSON file
- **Import Settings**: Restore settings from file
- **Backup & Restore**: Automatic backup before changes
- **Clear All Data**: Complete data reset option
- **Storage Info**: View data usage statistics

### ℹ️ **App Information**
- **Version Display**: Current app version
- **Developer Info**: Team credits
- **Privacy Policy**: Link to privacy information
- **Terms of Service**: Legal information access
- **Contact Support**: Direct support contact

## File Structure

```
├── app/
│   └── settings.tsx                 # Main settings screen
├── src/
│   ├── contexts/
│   │   └── SettingsContext.tsx      # Global settings state
│   ├── components/
│   │   ├── SettingsButton.tsx       # Reusable settings button
│   │   └── QuickSettings.tsx        # Quick access settings panel
│   ├── hooks/
│   │   └── useAppSettings.ts        # Settings hook with helpers
│   └── utils/
│       └── SettingsManager.ts       # Export/import utilities
```

## Usage Examples

### 1. Using Settings in Components
```tsx
import { useSettings } from '../contexts/SettingsContext';

function MyComponent() {
  const { settings, updateSetting } = useSettings();
  
  return (
    <View style={{ backgroundColor: settings.darkMode ? '#111827' : '#ffffff' }}>
      <Text style={{ fontSize: settings.arabicFontSize }}>
        Arabic Text
      </Text>
    </View>
  );
}
```

### 2. Using App Settings Hook
```tsx
import { useAppSettings } from '../hooks/useAppSettings';

function MyComponent() {
  const { 
    settings, 
    toggleDarkMode, 
    getThemeColors,
    increaseFontSize 
  } = useAppSettings();
  
  const colors = getThemeColors();
  
  return (
    <View style={{ backgroundColor: colors.background }}>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Toggle Theme</Text>
      </TouchableOpacity>
    </View>
  );
}
```

### 3. Quick Settings Panel
```tsx
import { QuickSettings } from '../components/QuickSettings';

function HomeScreen() {
  return (
    <ScrollView>
      <QuickSettings />
      {/* Other content */}
    </ScrollView>
  );
}
```

## Navigation Integration

### Adding Settings Button to Any Screen
```tsx
import { SettingsButton } from '../components/SettingsButton';

function MyScreen() {
  return (
    <View>
      <View style={styles.header}>
        <Text>My Screen</Text>
        <SettingsButton />
      </View>
    </View>
  );
}
```

### Programmatic Navigation
```tsx
import { useRouter } from 'expo-router';

function MyComponent() {
  const router = useRouter();
  
  const openSettings = () => {
    router.push('/settings');
  };
  
  return (
    <TouchableOpacity onPress={openSettings}>
      <Text>Open Settings</Text>
    </TouchableOpacity>
  );
}
```

## Settings Categories

### 1. **Theme Settings**
- Dark/Light mode toggle
- Night mode for reading
- Visual theme selector

### 2. **Display Settings**
- Keep screen on option
- Screen brightness controls
- Display preferences

### 3. **Font Settings**
- Arabic font size control
- Translation font size
- Transliteration font size
- Line and word spacing

### 4. **Reading Settings**
- Translation visibility
- Transliteration visibility
- Auto-scroll functionality
- Ayah highlighting

### 5. **Audio Settings**
- Auto-play controls
- Playback speed adjustment
- Audio preferences

### 6. **Notification Settings**
- Push notification toggle
- Vibration controls
- Alert preferences

### 7. **Data Management**
- Settings export/import
- Backup and restore
- Data clearing options

## Advanced Features

### Settings Export/Import
```tsx
import { SettingsManager } from '../utils/SettingsManager';

// Export settings
await SettingsManager.exportSettings();

// Import settings
await SettingsManager.importSettings(fileUri);

// Create backup
await SettingsManager.createBackup();

// Restore backup
await SettingsManager.restoreBackup();
```

### Theme Integration
The settings system automatically applies theme changes throughout the app:
- Status bar style updates
- Component color schemes
- Text color adjustments
- Background color changes

### Persistent Storage
All settings are automatically saved to AsyncStorage and persist across app sessions.

## Customization

### Adding New Settings
1. Update the `AppSettings` interface in `SettingsContext.tsx`
2. Add the setting to `defaultSettings`
3. Add UI controls in `settings.tsx`
4. Update any relevant components

### Custom Theme Colors
Modify the `getThemeColors()` function in `useAppSettings.ts` to customize the color scheme.

## Testing

### Manual Testing Checklist
- [ ] All settings save and persist
- [ ] Theme changes apply immediately
- [ ] Font size changes are visible
- [ ] Export/import functionality works
- [ ] Reset settings restores defaults
- [ ] Navigation works correctly
- [ ] Dark mode applies throughout app

### Settings Validation
The system includes validation for:
- Font size ranges
- Playback speed limits
- Boolean setting types
- Import file format validation

## Performance Considerations

- Settings are loaded once on app start
- Changes are debounced to prevent excessive saves
- Theme changes use React context for efficient updates
- Storage operations are asynchronous and non-blocking

## Future Enhancements

Potential additions:
- Custom color themes
- Font family selection
- Reading goals and statistics
- Cloud settings sync
- Advanced audio settings
- Accessibility options
- Language preferences

## Support

For issues or feature requests related to the settings system:
1. Check the console for error messages
2. Verify AsyncStorage permissions
3. Test on different devices/platforms
4. Contact support through the app settings

---

The settings system is now fully integrated and ready for use throughout the NurHub application!
