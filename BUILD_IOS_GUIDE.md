# 📱 How to Build iOS App - Complete Guide

## ⚠️ Important iOS Requirements

### You Need:
1. **Apple Developer Account** ($99/year)
   - Required for App Store distribution
   - Required for TestFlight (beta testing)
   - NOT required for development builds with Expo Go

2. **Mac Computer** (for local builds only)
   - NOT required if using EAS Build (cloud builds)
   - EAS Build works from any computer!

## 🚀 Method 1: EAS Build (Recommended - Works on Mac/Windows/Linux)

### Step 1: Build iOS App with EAS

```bash
# Build for testing (simulator/TestFlight)
eas build --platform ios --profile preview

# Build for App Store
eas build --platform ios --profile production
```

### Step 2: Apple Developer Account Setup

During the build, EAS will ask for:
1. **Apple ID** (your developer account email)
2. **App-specific password** (generated from appleid.apple.com)
3. **Bundle Identifier** (already set: com.quranapp.mobile)

### Step 3: Download & Install

**For Testing:**
- Download .ipa file
- Install via TestFlight
- Or use Xcode to install on device

**For Production:**
- Upload to App Store Connect
- Submit for review

## 🎯 Method 2: Development Testing (No Apple Account Needed!)

### Using Expo Go (Fastest)

```bash
# Start development server
npx expo start

# On your iPhone:
# 1. Install "Expo Go" from App Store
# 2. Scan QR code
# 3. App loads instantly!
```

**Advantages:**
- ✅ No Apple Developer Account needed
- ✅ No build time
- ✅ Instant testing
- ✅ Free!

**Limitations:**
- ❌ Can't test native modules outside Expo Go
- ❌ Can't distribute to others
- ❌ Expo Go branding

## 📋 iOS Build Profiles

### Preview Build (Testing)
```bash
eas build --platform ios --profile preview
```
- For internal testing
- TestFlight distribution
- Simulator builds

### Production Build (App Store)
```bash
eas build --platform ios --profile production
```
- For App Store submission
- Optimized and signed
- Ready for review

## 🔧 Update eas.json for iOS

Your current `eas.json` needs iOS configuration:

```json
{
  "cli": {
    "version": ">= 5.2.0",
    "appVersionSource": "remote"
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
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "simulator": false,
        "distribution": "internal"
      },
      "distribution": "internal"
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      },
      "ios": {
        "distribution": "store"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-apple-id@email.com",
        "ascAppId": "your-app-store-connect-app-id"
      }
    }
  }
}
```

## 📱 iOS Build Commands

### Build for Simulator (Mac only)
```bash
eas build --platform ios --profile development
```

### Build for Device Testing
```bash
eas build --platform ios --profile preview
```

### Build for App Store
```bash
eas build --platform ios --profile production
```

### Build Both Platforms
```bash
eas build --platform all --profile preview
```

## 🍎 Apple Developer Account Setup

### Step 1: Create Account
1. Go to https://developer.apple.com
2. Sign up ($99/year)
3. Complete enrollment

### Step 2: Generate App-Specific Password
1. Go to https://appleid.apple.com
2. Sign in
3. Security → App-Specific Passwords
4. Generate new password
5. Save it securely

### Step 3: Create App in App Store Connect
1. Go to https://appstoreconnect.apple.com
2. My Apps → + → New App
3. Fill in details:
   - Name: NurHub
   - Bundle ID: com.quranapp.mobile
   - SKU: nurhub-001
   - Language: English

## 📊 iOS vs Android Comparison

| Feature | iOS | Android |
|---------|-----|---------|
| **Developer Account** | $99/year | $25 one-time |
| **Build Time** | 20-30 min | 15-20 min |
| **Review Time** | 1-3 days | Few hours |
| **Distribution** | App Store only | APK + Play Store |
| **Testing** | TestFlight | Direct APK install |
| **Mac Required** | No (with EAS) | No |

## 🎯 Recommended Workflow for iOS

### For Development & Testing
```bash
# Option 1: Expo Go (fastest, free)
npx expo start
# Scan with Expo Go app

# Option 2: Development build
eas build --platform ios --profile development
```

### For Beta Testing
```bash
# Build for TestFlight
eas build --platform ios --profile preview

# Upload to TestFlight
eas submit --platform ios
```

### For App Store Release
```bash
# Build production version
eas build --platform ios --profile production

# Submit to App Store
eas submit --platform ios --profile production
```

## 🔐 Code Signing (Automatic with EAS)

EAS Build handles code signing automatically:
1. Creates certificates
2. Creates provisioning profiles
3. Signs your app
4. Stores credentials securely

You don't need to manage certificates manually!

## 📱 Testing on iPhone

### Method 1: Expo Go (No Build)
```bash
npx expo start
# Scan QR code with Expo Go app
```

### Method 2: TestFlight (After Build)
1. Build with EAS
2. Upload to TestFlight
3. Invite testers
4. Install via TestFlight app

### Method 3: Direct Install (Mac + Xcode)
1. Build .ipa file
2. Connect iPhone via USB
3. Use Xcode to install
4. Trust developer certificate

## 🚀 Quick Start for iOS

### Without Apple Developer Account
```bash
# Use Expo Go for testing
npx expo start
# Install Expo Go from App Store
# Scan QR code
```

### With Apple Developer Account
```bash
# Build for TestFlight
eas build --platform ios --profile preview

# Follow prompts for Apple ID
# Wait 20-30 minutes
# Download and test
```

## 💰 Cost Breakdown

### Free Option
- ✅ Expo Go testing: Free
- ✅ Development: Free
- ✅ EAS Build: Free tier (limited builds)

### Paid Option
- 💵 Apple Developer: $99/year
- 💵 EAS Build: Free tier or paid plans
- 💵 Total minimum: $99/year

## 📋 iOS Build Checklist

- [ ] Apple Developer Account ($99/year)
- [ ] App-specific password generated
- [ ] Bundle identifier set (com.quranapp.mobile)
- [ ] App created in App Store Connect
- [ ] Icons and screenshots prepared
- [ ] App description written
- [ ] Privacy policy URL ready
- [ ] Support URL ready

## 🎨 iOS App Assets Needed

### App Icon
- 1024x1024 PNG
- No transparency
- No rounded corners (iOS adds them)

### Screenshots (Required for App Store)
- iPhone 6.7" (1290 x 2796)
- iPhone 6.5" (1242 x 2688)
- iPhone 5.5" (1242 x 2208)
- iPad Pro 12.9" (2048 x 2732)

### App Preview Video (Optional)
- 15-30 seconds
- Shows app features
- No audio required

## 🔍 Troubleshooting iOS Builds

### "No Apple Developer Account"
**Solution**: Sign up at https://developer.apple.com

### "Invalid Bundle Identifier"
**Solution**: Make sure it matches in app.json and App Store Connect

### "Code Signing Failed"
**Solution**: Let EAS handle it automatically, or check credentials

### "Build Failed"
**Solution**: Check build logs, ensure app.json is valid

## 📱 iOS Simulator Build (Mac Only)

If you have a Mac and want to test in simulator:

```bash
# Build for simulator
eas build --platform ios --profile development

# Download .app file
# Drag to iOS Simulator
```

## 🌟 Best Practices for iOS

### 1. Start with Expo Go
- Test quickly without building
- Verify features work
- Get feedback

### 2. Use TestFlight for Beta
- Invite up to 10,000 testers
- Get feedback before App Store
- Test on real devices

### 3. Prepare for App Store Review
- Follow Apple guidelines
- Provide demo account if needed
- Respond quickly to feedback

## 🎯 iOS Build Commands Summary

```bash
# Development (Expo Go)
npx expo start

# Build for simulator (Mac)
eas build --platform ios --profile development

# Build for testing (TestFlight)
eas build --platform ios --profile preview

# Build for App Store
eas build --platform ios --profile production

# Submit to App Store
eas submit --platform ios

# Build both iOS and Android
eas build --platform all --profile preview
```

## 📊 Timeline Estimates

### Development Testing
- Expo Go: Instant
- Development build: 20-30 min

### Beta Testing
- Build: 20-30 min
- TestFlight upload: 5-10 min
- TestFlight review: 1-2 hours

### App Store Release
- Build: 20-30 min
- Upload: 5-10 min
- App Store review: 1-3 days
- Total: 1-4 days

## 🎉 Success Path

### Phase 1: Development (Free)
```bash
npx expo start
# Test with Expo Go
```

### Phase 2: Beta Testing ($99)
```bash
eas build --platform ios --profile preview
# Distribute via TestFlight
```

### Phase 3: App Store ($99)
```bash
eas build --platform ios --profile production
eas submit --platform ios
# Wait for review
```

## 🆘 Need Help?

### Resources
- Apple Developer: https://developer.apple.com
- App Store Connect: https://appstoreconnect.apple.com
- EAS Build Docs: https://docs.expo.dev/build/introduction/
- TestFlight: https://developer.apple.com/testflight/

### Common Issues
- **No Mac**: Use EAS Build (cloud builds)
- **No Apple Account**: Use Expo Go for testing
- **Build fails**: Check expo-doctor and build logs
- **Can't install**: Use TestFlight or Expo Go

## ✅ Quick Decision Guide

**Just want to test?**
→ Use Expo Go (free, instant)

**Want to share with testers?**
→ Build with EAS + TestFlight ($99/year)

**Ready for App Store?**
→ Build production + Submit ($99/year)

**Want both iOS and Android?**
→ Build both platforms ($99 + $25 = $124)

---

**Your NurHub app can be built for iOS using EAS Build from any computer! 🍎📱**
