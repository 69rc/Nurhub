# 📱 How to Build and Run APK - Complete Guide

## 🎯 Quick Start

### Option 1: Development Build (Fastest)
```bash
# Install dependencies first
npm install

# Start the development server
npx expo start

# Then scan QR code with Expo Go app on your Android phone
```

### Option 2: Build APK (Production)
```bash
# Build APK using EAS
npx eas build --platform android --profile preview
```

## 📋 Prerequisites

### 1. Install Node.js
- Download from: https://nodejs.org/
- Version: 16.x or higher
- Verify: `node --version`

### 2. Install Expo CLI
```bash
npm install -g expo-cli
npm install -g eas-cli
```

### 3. Create Expo Account
- Go to: https://expo.dev/signup
- Create a free account
- Login: `eas login`

## 🚀 Method 1: Development Build (Recommended for Testing)

### Step 1: Install Dependencies
```bash
cd /Users/bashirmuhammadjibrin/Desktop/complete_quran_mobile_app_-_suratul_baqarah
npm install
```

### Step 2: Start Development Server
```bash
npx expo start
```

### Step 3: Run on Android
**Option A: Using Expo Go App**
1. Install "Expo Go" from Google Play Store
2. Scan the QR code from terminal
3. App will load on your phone

**Option B: Using Android Emulator**
1. Press `a` in the terminal
2. Android emulator will open with your app

## 🏗️ Method 2: Build APK File

### Step 1: Configure EAS Build

Create `eas.json` in your project root:
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  }
}
```

### Step 2: Update app.json

Make sure your `app.json` has proper configuration:
```json
{
  "expo": {
    "name": "NurHub",
    "slug": "nurhub-islamic-app",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#059669"
    },
    "android": {
      "package": "com.bashirjibrin.nurhub",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#059669"
      }
    }
  }
}
```

### Step 3: Build APK
```bash
# Login to Expo
eas login

# Configure the project
eas build:configure

# Build APK
eas build --platform android --profile preview
```

### Step 4: Download APK
1. Wait for build to complete (10-20 minutes)
2. You'll get a download link
3. Download the APK file
4. Transfer to your Android phone

### Step 5: Install APK
1. Enable "Install from Unknown Sources" on your phone
2. Open the APK file
3. Tap "Install"
4. Open NurHub app!

## 🔧 Method 3: Local Build (Advanced)

### Prerequisites
- Android Studio installed
- Java JDK 11 or higher
- Android SDK configured

### Step 1: Install Android Studio
1. Download from: https://developer.android.com/studio
2. Install Android SDK
3. Set up environment variables

### Step 2: Generate Android Project
```bash
npx expo prebuild --platform android
```

### Step 3: Build APK Locally
```bash
cd android
./gradlew assembleRelease
```

### Step 4: Find APK
```
android/app/build/outputs/apk/release/app-release.apk
```

## 📱 Quick Commands Reference

### Development
```bash
# Start development server
npx expo start

# Start with clear cache
npx expo start --clear

# Run on Android
npx expo start --android

# Run on iOS (Mac only)
npx expo start --ios
```

### Building
```bash
# Build APK (preview)
eas build --platform android --profile preview

# Build AAB (production)
eas build --platform android --profile production

# Check build status
eas build:list

# Download latest build
eas build:download
```

### Troubleshooting
```bash
# Clear cache
npx expo start --clear

# Reset dependencies
rm -rf node_modules
npm install

# Clear Metro bundler cache
npx expo start --clear
```

## 🎯 Recommended Workflow

### For Development & Testing
```bash
1. npm install
2. npx expo start
3. Use Expo Go app to test
```

### For Sharing with Others
```bash
1. eas login
2. eas build --platform android --profile preview
3. Download APK
4. Share APK file
```

### For Production Release
```bash
1. Update version in app.json
2. eas build --platform android --profile production
3. Upload to Google Play Store
```

## 📦 Build Profiles Explained

### Preview Profile (APK)
- **Use for**: Testing, sharing with testers
- **File type**: APK
- **Size**: Larger (~50-100 MB)
- **Installation**: Direct install on any Android device
- **Command**: `eas build --platform android --profile preview`

### Production Profile (AAB)
- **Use for**: Google Play Store
- **File type**: Android App Bundle
- **Size**: Smaller, optimized
- **Installation**: Only through Play Store
- **Command**: `eas build --platform android --profile production`

## 🔍 Troubleshooting Common Issues

### Issue 1: "Expo Go" not connecting
**Solution:**
```bash
# Make sure phone and computer are on same WiFi
# Restart expo server
npx expo start --clear
```

### Issue 2: Build fails
**Solution:**
```bash
# Check eas.json exists
# Verify app.json configuration
# Try: eas build:configure
```

### Issue 3: APK won't install
**Solution:**
- Enable "Install from Unknown Sources"
- Check Android version (minimum 5.0)
- Uninstall old version first

### Issue 4: App crashes on startup
**Solution:**
```bash
# Build with development client
eas build --platform android --profile preview
```

## 📱 Testing on Physical Device

### Method 1: Expo Go (Easiest)
1. Install Expo Go from Play Store
2. Run `npx expo start`
3. Scan QR code
4. App loads instantly

### Method 2: APK Installation
1. Build APK: `eas build --platform android --profile preview`
2. Download APK to phone
3. Install APK
4. Run standalone app

### Method 3: USB Debugging
1. Enable Developer Options on phone
2. Enable USB Debugging
3. Connect phone via USB
4. Run `npx expo start --android`

## 🎨 App Icons & Splash Screen

### Create Icons
1. **Icon**: 1024x1024 PNG
2. **Adaptive Icon**: 1024x1024 PNG (foreground)
3. **Splash Screen**: 1284x2778 PNG

### Update app.json
```json
{
  "expo": {
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "backgroundColor": "#059669"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#059669"
      }
    }
  }
}
```

## 📊 Build Size Optimization

### Reduce APK Size
```json
// app.json
{
  "expo": {
    "android": {
      "enableProguardInReleaseBuilds": true,
      "enableShrinkResourcesInReleaseBuilds": true
    }
  }
}
```

### Remove Unused Dependencies
```bash
npm prune
```

## 🚀 Publishing to Google Play Store

### Step 1: Create Google Play Console Account
- Cost: $25 one-time fee
- URL: https://play.google.com/console

### Step 2: Build Production AAB
```bash
eas build --platform android --profile production
```

### Step 3: Upload to Play Store
1. Create new app in Play Console
2. Upload AAB file
3. Fill in app details
4. Submit for review

## 📝 Version Management

### Update Version
```json
// app.json
{
  "expo": {
    "version": "1.0.1",  // User-facing version
    "android": {
      "versionCode": 2   // Increment for each build
    }
  }
}
```

### Build New Version
```bash
# Update version in app.json first
eas build --platform android --profile preview
```

## 🎯 Quick Start Summary

**Fastest way to test:**
```bash
npm install
npx expo start
# Scan QR with Expo Go app
```

**Build APK to share:**
```bash
eas login
eas build --platform android --profile preview
# Download and share APK
```

**Production release:**
```bash
eas build --platform android --profile production
# Upload to Play Store
```

## 📞 Need Help?

### Resources
- Expo Docs: https://docs.expo.dev/
- EAS Build: https://docs.expo.dev/build/introduction/
- React Native: https://reactnative.dev/

### Common Commands
```bash
# Check Expo version
expo --version

# Update Expo
npm install -g expo-cli

# Check build status
eas build:list

# View build logs
eas build:view [build-id]
```

## ✅ Checklist Before Building

- [ ] All dependencies installed (`npm install`)
- [ ] App runs in development (`npx expo start`)
- [ ] app.json configured correctly
- [ ] eas.json created
- [ ] Logged into Expo (`eas login`)
- [ ] Icons and splash screen added
- [ ] Version number updated

## 🎉 Success!

Once you have your APK:
1. ✅ Transfer to Android phone
2. ✅ Enable "Unknown Sources"
3. ✅ Install APK
4. ✅ Open NurHub
5. ✅ Enjoy your Islamic app!

**May Allah bless your efforts in creating this beneficial app! 🤲📱**

---

**Your App**: NurHub - Islamic Library  
**Developer**: Bashir Muhammad Jibrin  
**Platform**: Android  
**Status**: Ready to Build! 🚀
