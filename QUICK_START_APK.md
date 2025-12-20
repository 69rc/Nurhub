# 🚀 Quick Start - Build APK in 5 Minutes

## ⚡ Fastest Way to Get APK

### Step 1: Install Dependencies (1 minute)
```bash
npm install
```

### Step 2: Install EAS CLI (1 minute)
```bash
npm install -g eas-cli
```

### Step 3: Login to Expo (1 minute)
```bash
eas login
```
*If you don't have an account, create one at https://expo.dev/signup*

### Step 4: Build APK (15-20 minutes)
```bash
eas build --platform android --profile preview
```

### Step 5: Download & Install
1. Wait for build to complete
2. Click the download link in terminal
3. Transfer APK to your Android phone
4. Install and enjoy!

## 🎯 Alternative: Test Immediately (No Build Needed)

### Super Fast Testing (2 minutes)
```bash
# 1. Start the app
npx expo start

# 2. Install "Expo Go" from Play Store on your phone

# 3. Scan the QR code that appears in terminal

# 4. App loads on your phone instantly!
```

## 📱 Commands You'll Use

### Development (Testing)
```bash
npx expo start          # Start development server
```

### Building APK
```bash
eas build --platform android --profile preview
```

### Check Build Status
```bash
eas build:list          # See all your builds
```

## ⚠️ Common Issues & Quick Fixes

### "eas: command not found"
```bash
npm install -g eas-cli
```

### "Not logged in"
```bash
eas login
```

### "Build failed"
```bash
# Make sure you're in the project directory
cd /Users/bashirmuhammadjibrin/Desktop/complete_quran_mobile_app_-_suratul_baqarah

# Try again
eas build --platform android --profile preview
```

## 🎉 That's It!

**For Testing**: Use `npx expo start` + Expo Go app  
**For APK**: Use `eas build --platform android --profile preview`

**Your NurHub app will be ready to install on any Android device! 📱✨**
