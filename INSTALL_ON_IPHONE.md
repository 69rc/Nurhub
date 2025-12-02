# Complete Installation Guide for iPhone 6 (iOS 15)

## 📱 Installing Your Quran App on iPhone 6

This guide will help you install and run your Quran app completely on your iPhone 6 with iOS 15.

---

## ⚠️ Important Compatibility Note

**iPhone 6 with iOS 15 Limitation:**
- iPhone 6 maximum iOS version is **iOS 12.5.7**
- iOS 15 is **NOT available** for iPhone 6
- iPhone 6s and newer support iOS 15

**If you have iPhone 6 (iOS 12.5.7):**
- You can still install the app using Expo Go
- Some features may have limited support

**If you meant iPhone 6s or newer:**
- Full iOS 15 support
- All installation methods work

---

## 🎯 Installation Methods

### Method 1: Using Expo Go (Recommended - Easiest)
**Best for:** Quick testing and development  
**Pros:** Fast, no build required, instant updates  
**Cons:** Requires Expo Go app, limited customization

### Method 2: Development Build
**Best for:** Testing native features  
**Pros:** Full native capabilities  
**Cons:** Requires build process

### Method 3: Production Build (TestFlight)
**Best for:** Final app distribution  
**Pros:** Real app experience, shareable  
**Cons:** Requires Apple Developer account ($99/year)

---

## 📋 Prerequisites

### On Your Computer (Mac Required for iOS)

1. **Install Node.js** (if not already installed)
   ```bash
   # Check if installed
   node --version
   
   # If not installed, download from:
   # https://nodejs.org/
   ```

2. **Install Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

3. **Install EAS CLI** (for builds)
   ```bash
   npm install -g eas-cli
   ```

4. **Xcode** (for development builds - Mac only)
   - Download from Mac App Store
   - Install Command Line Tools:
     ```bash
     xcode-select --install
     ```

### On Your iPhone

1. **Install Expo Go App**
   - Open App Store on your iPhone
   - Search for "Expo Go"
   - Install the app
   - Create an Expo account (free)

---

## 🚀 Method 1: Using Expo Go (Quickest Way)

### Step 1: Prepare Your Project

```bash
# Navigate to your project
cd /Users/bashirmuhammadjibrin/Desktop/complete_quran_mobile_app_-_suratul_baqarah

# Install dependencies
npm install

# Clear cache (recommended)
npm run start:clear
```

### Step 2: Start the Development Server

```bash
# Start Expo
npm start
```

You'll see a QR code in the terminal.

### Step 3: Connect Your iPhone

**Option A: Same WiFi Network (Recommended)**
1. Make sure your iPhone and Mac are on the **same WiFi network**
2. Open **Expo Go** app on your iPhone
3. Tap **"Scan QR Code"**
4. Scan the QR code from your terminal
5. Wait for the app to load

**Option B: Using Tunnel (If different networks)**
```bash
# Start with tunnel
npx expo start --tunnel
```
Then scan the QR code.

### Step 4: Test the App

- The app should load on your iPhone
- You can now use all features
- Changes you make will auto-reload

---

## 🔨 Method 2: Development Build

This creates a standalone app with full native capabilities.

### Step 1: Set Up EAS

```bash
# Login to Expo
eas login

# Configure EAS
eas build:configure
```

### Step 2: Create Development Build

```bash
# Build for iOS development
eas build --profile development --platform ios
```

### Step 3: Install on iPhone

1. After build completes, you'll get a download link
2. Open the link on your iPhone
3. Install the profile (Settings > General > VPN & Device Management)
4. Install the app
5. Trust the developer certificate

### Step 4: Run the App

```bash
# Start development server
npx expo start --dev-client
```

Scan QR code with the development build app.

---

## 📦 Method 3: Production Build (Complete Installation)

This creates a real app you can install permanently.

### Prerequisites

1. **Apple Developer Account** ($99/year)
   - Sign up at: https://developer.apple.com
   - Complete enrollment

2. **Register Your Device**
   - Get your iPhone's UDID:
     - Connect iPhone to Mac
     - Open Finder
     - Click on iPhone
     - Click on device info to reveal UDID
     - Copy UDID
   
   - Register in Apple Developer Portal:
     - Go to: https://developer.apple.com/account/resources/devices
     - Click "+" to add device
     - Enter name and UDID

### Step 1: Configure EAS for Production

Create `eas.json` in your project root:

```json
{
  "cli": {
    "version": ">= 5.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": false
      }
    },
    "production": {
      "ios": {
        "simulator": false
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

### Step 2: Build for TestFlight

```bash
# Login to EAS
eas login

# Build for production
eas build --platform ios --profile production
```

This will:
1. Ask for your Apple ID
2. Create necessary certificates
3. Build the app
4. Upload to App Store Connect

### Step 3: Install via TestFlight

1. **On Your Mac:**
   - Go to: https://appstoreconnect.apple.com
   - Navigate to your app
   - Go to TestFlight tab
   - Add internal testers (yourself)
   - Add your email

2. **On Your iPhone:**
   - Install TestFlight from App Store
   - Check your email for invitation
   - Accept invitation
   - Install the app from TestFlight

### Step 4: Install Permanently

Once installed via TestFlight, the app will:
- Work offline
- Stay on your phone
- Receive updates through TestFlight
- Function like a real App Store app

---

## 🔧 Troubleshooting

### Issue: "Unable to connect to development server"

**Solution:**
```bash
# Try tunnel mode
npx expo start --tunnel

# Or specify host
npx expo start --host tunnel
```

### Issue: "App crashes on iPhone 6"

**Solution:**
Check iOS compatibility in `app.json`:
```json
{
  "expo": {
    "ios": {
      "deploymentTarget": "12.0"
    }
  }
}
```

### Issue: "Certificate errors"

**Solution:**
```bash
# Clear credentials
eas credentials

# Rebuild
eas build --platform ios --clear-cache
```

### Issue: "Expo Go not loading app"

**Solution:**
1. Ensure same WiFi network
2. Disable VPN
3. Check firewall settings
4. Try tunnel mode: `npx expo start --tunnel`

### Issue: "Build fails"

**Solution:**
```bash
# Clear cache
npm run start:clear

# Reinstall dependencies
rm -rf node_modules
npm install

# Try build again
eas build --platform ios --clear-cache
```

---

## 📱 Quick Start Commands

### For Daily Development (Expo Go)
```bash
# Start the app
npm start

# Or with clear cache
npm run start:clear
```

### For Testing Native Features
```bash
# Build development version
eas build --profile development --platform ios

# Run with dev client
npx expo start --dev-client
```

### For Production Installation
```bash
# Build for TestFlight
eas build --platform ios --profile production

# Submit to App Store (optional)
eas submit --platform ios
```

---

## 🎯 Recommended Approach for iPhone 6

Since iPhone 6 runs iOS 12.5.7 (not iOS 15), here's the best approach:

### Option 1: Expo Go (Simplest)
```bash
# 1. Start the server
npm start

# 2. Scan QR code with Expo Go on iPhone
# 3. Use the app
```

**Pros:**
- ✅ Instant setup
- ✅ No build required
- ✅ Free
- ✅ Works on iOS 12.5.7

**Cons:**
- ❌ Requires Expo Go app
- ❌ Limited offline use
- ❌ Some native features limited

### Option 2: Standalone Build (Best for permanent installation)
```bash
# 1. Build the app
eas build --platform ios --profile production

# 2. Install via TestFlight
# 3. App stays on phone permanently
```

**Pros:**
- ✅ Real app experience
- ✅ Full offline support
- ✅ All features work
- ✅ Permanent installation

**Cons:**
- ❌ Requires Apple Developer account ($99/year)
- ❌ Build time (10-30 minutes)
- ❌ More complex setup

---

## 📝 Step-by-Step: Quickest Installation

### For Immediate Testing (5 minutes)

1. **On your Mac:**
   ```bash
   cd /Users/bashirmuhammadjibrin/Desktop/complete_quran_mobile_app_-_suratul_baqarah
   npm install
   npm start
   ```

2. **On your iPhone:**
   - Install "Expo Go" from App Store
   - Open Expo Go
   - Tap "Scan QR Code"
   - Scan the QR code from your Mac terminal

3. **Done!** Your app is now running on your iPhone

### For Permanent Installation (1-2 hours)

1. **Sign up for Apple Developer** ($99/year)
   - https://developer.apple.com

2. **Register your iPhone:**
   - Get UDID from Finder
   - Add to developer portal

3. **Build the app:**
   ```bash
   npm install -g eas-cli
   eas login
   eas build --platform ios
   ```

4. **Install via TestFlight:**
   - Install TestFlight app
   - Accept invitation email
   - Install your Quran app

5. **Done!** App is permanently installed

---

## 🆘 Need Help?

### Common Questions

**Q: Do I need a Mac?**
A: For Expo Go method - No. For builds - Yes (or use EAS Build cloud service).

**Q: Is Apple Developer account required?**
A: Not for Expo Go. Yes for permanent installation.

**Q: Will it work offline?**
A: Expo Go - Limited. Standalone build - Yes, fully.

**Q: Can I share with others?**
A: Expo Go - They need Expo Go app. TestFlight - Yes, up to 10,000 testers.

### Getting More Help

1. **Expo Documentation:** https://docs.expo.dev
2. **EAS Build Guide:** https://docs.expo.dev/build/introduction/
3. **Expo Forums:** https://forums.expo.dev

---

## ✅ Checklist

Before you start, make sure you have:

- [ ] Mac computer (for builds)
- [ ] iPhone 6 (or newer)
- [ ] Same WiFi network for Mac and iPhone
- [ ] Node.js installed
- [ ] Expo Go app installed on iPhone
- [ ] Apple Developer account (for permanent installation)
- [ ] Project dependencies installed (`npm install`)

---

## 🎉 You're Ready!

Choose your installation method and follow the steps above. For the quickest test, use **Method 1: Expo Go**.

For a complete, permanent installation, use **Method 3: Production Build**.

Good luck with your Quran app! 📖🤲
