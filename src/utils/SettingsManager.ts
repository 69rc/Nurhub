import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';
import { AppSettings } from '../contexts/SettingsContext';

export class SettingsManager {
  private static readonly SETTINGS_KEY = 'appSettings';
  private static readonly BACKUP_KEY = 'settingsBackup';

  static async exportSettings(): Promise<void> {
    try {
      const settings = await AsyncStorage.getItem(this.SETTINGS_KEY);
      if (!settings) {
        Alert.alert('Error', 'No settings found to export');
        return;
      }

      const exportData = {
        settings: JSON.parse(settings),
        exportDate: new Date().toISOString(),
        appVersion: '1.0.0',
      };

      const fileName = `nurhub-settings-${new Date().toISOString().split('T')[0]}.json`;
      const fileUri = FileSystem.documentDirectory + fileName;

      await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(exportData, null, 2));

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: 'application/json',
          dialogTitle: 'Export NurHub Settings',
        });
      } else {
        Alert.alert('Success', `Settings exported to: ${fileName}`);
      }
    } catch (error) {
      console.error('Export error:', error);
      Alert.alert('Error', 'Failed to export settings');
    }
  }

  static async importSettings(fileUri: string): Promise<boolean> {
    try {
      const fileContent = await FileSystem.readAsStringAsync(fileUri);
      const importData = JSON.parse(fileContent);

      if (!importData.settings) {
        Alert.alert('Error', 'Invalid settings file format');
        return false;
      }

      // Validate settings structure
      const requiredKeys = [
        'arabicFontSize',
        'translationFontSize',
        'transliterationFontSize',
        'darkMode',
      ];

      const hasRequiredKeys = requiredKeys.every(key => 
        key in importData.settings
      );

      if (!hasRequiredKeys) {
        Alert.alert('Error', 'Settings file is missing required data');
        return false;
      }

      // Backup current settings before importing
      await this.createBackup();

      // Import new settings
      await AsyncStorage.setItem(this.SETTINGS_KEY, JSON.stringify(importData.settings));

      Alert.alert('Success', 'Settings imported successfully');
      return true;
    } catch (error) {
      console.error('Import error:', error);
      Alert.alert('Error', 'Failed to import settings');
      return false;
    }
  }

  static async createBackup(): Promise<void> {
    try {
      const settings = await AsyncStorage.getItem(this.SETTINGS_KEY);
      if (settings) {
        const backup = {
          settings: JSON.parse(settings),
          backupDate: new Date().toISOString(),
        };
        await AsyncStorage.setItem(this.BACKUP_KEY, JSON.stringify(backup));
      }
    } catch (error) {
      console.error('Backup error:', error);
    }
  }

  static async restoreBackup(): Promise<boolean> {
    try {
      const backup = await AsyncStorage.getItem(this.BACKUP_KEY);
      if (!backup) {
        Alert.alert('Error', 'No backup found');
        return false;
      }

      const backupData = JSON.parse(backup);
      await AsyncStorage.setItem(this.SETTINGS_KEY, JSON.stringify(backupData.settings));

      Alert.alert('Success', 'Settings restored from backup');
      return true;
    } catch (error) {
      console.error('Restore error:', error);
      Alert.alert('Error', 'Failed to restore backup');
      return false;
    }
  }

  static async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([this.SETTINGS_KEY, this.BACKUP_KEY]);
      Alert.alert('Success', 'All settings data cleared');
    } catch (error) {
      console.error('Clear data error:', error);
      Alert.alert('Error', 'Failed to clear data');
    }
  }

  static async getStorageInfo(): Promise<{
    settingsSize: number;
    backupSize: number;
    totalSize: number;
  }> {
    try {
      const settings = await AsyncStorage.getItem(this.SETTINGS_KEY);
      const backup = await AsyncStorage.getItem(this.BACKUP_KEY);

      const settingsSize = settings ? new Blob([settings]).size : 0;
      const backupSize = backup ? new Blob([backup]).size : 0;

      return {
        settingsSize,
        backupSize,
        totalSize: settingsSize + backupSize,
      };
    } catch (error) {
      console.error('Storage info error:', error);
      return { settingsSize: 0, backupSize: 0, totalSize: 0 };
    }
  }
}
