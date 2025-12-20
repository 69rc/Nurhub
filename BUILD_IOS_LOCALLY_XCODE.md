# 🍎 Build iOS Locally on Mac with Xcode (FREE!)

## ✅ What You Need

- ✅ Mac computer (MacBook, iMac, Mac Mini)
- ✅ Xcode installed (free from App Store)
- ✅ iPhone/iPad for testing
- ✅ USB cable
- ✅ **FREE Apple ID** (no $99 developer account needed!)

## 🚀 Step-by-Step Guide

### Step 1: Install Xcode (if not installed)

```bash
# Option 1: From App Store (Recommended)
# Open App Store → Search "Xcode" → Install

# Option 2: Check if already installed
xcode-select --version

# Option 3: Install command line tools
xcode-select --install
```

**Xcode is large (~15GB), installation takes 30-60 minutes**

### Step 2: Generate iOS Native Project

```bash
# Navigate to your project
cd /Users/bashirmuhammadjibrin/Desktop/complete_quran_mobile_app_-_suratul_baqarah

# Generate native iOS project
npx expo prebuild --platform ios

# This creates an 'ios' folder with Xcode project
```

### Step 3: Install CocoaPods Dependencies

```bash
# Navigate to ios folder
cd ios

# Install dependencies
pod install

# Go back to project root
cd ..
```

### Step 4: Open Project in Xcode

```bash
# Open the workspace (NOT the .xcodeproj!)
open ios/quranapp.xcworkspace
```

**Important**: Always open `.xcworkspace`, not `.xcodeproj`

### Step 5: Configure Signing in Xcode

1. **Select your project** in the left sidebar
2. **Select the target** (quranapp)
3. **Go to "Signing & Capabilities" tab**
4. **Check "Automatically manage signing"**
5. **Select your Team**:
   - Click "Add Account" if needed
   - Sign in with your **FREE Apple ID**
   - Select your personal team (Your Name)

6. **Change Bundle Identifier** (required for free account):
   - Change from: `com.quranapp.mobile`
   - To: `com.yourname.nurhub` (must be unique)

### Step 6: Connect Your iPhone

1. **Connect iPhone** via USB cable
2. **Trust this computer** on iPhone (popup will appear)
3. **Select your device** in Xcode toolbar (top left)
   - Click the device dropdown
   - Select your iPhone

### Step 7: Build and Run

1. **Click the Play button** (▶️) in Xcode toolbar
2. **Wait for build** (first time takes 5-10 minutes)
3. **App installs on your iPhone!**

### Step 8: Trust Developer on iPhone

First time only:
1. **Open Settings** on iPhone
2. **General → VPN & Device Management**
3. **Tap your Apple ID**
4. **Tap "Trust"**
5. **Now open the app!**

## 🎯 Complete Commands Summary

```bash
# 1. Generate iOS project
npx expo prebuild --platform ios

# 2. Install pods
cd ios && pod install && cd ..

# 3. Open in Xcode
open ios/quranapp.xcworkspace

# Then use Xcode GUI to build and run
```

## ⚠️ Free Apple ID Limitations

### What Works ✅
- Install on your own devices (up to 3)
- Test all features
- Debug and develop
- Use for 7 days

### What Doesn't Work ❌
- App expires after 7 days (need to rebuild)
- Can't distribute to others
- Can't use TestFlight
- Can't submit to App Store
- Limited to 3 devices

### Workaround for 7-Day Expiration
```bash
# Every 7 days, rebuild and reinstall:
# 1. Connect iPhone
# 2. Click Play in Xcode
# 3. App refreshes for another 7 days
```

## 🔧 Troubleshooting

### "No signing certificate found"
**Solution:**
1. Xcode → Preferences → Accounts
2. Add your Apple ID
3. Click "Download Manual Profiles"

### "Failed to register bundle identifier"
**Solution:**
Change bundle ID to something unique:
- `com.yourname.nurhub`
- `com.youremail.quranapp`

### "Untrusted Developer"
**Solution:**
Settings → General → VPN & Device Management → Trust

### "Could not launch app"
**Solution:**
1. Clean build: Product → Clean Build Folder (Cmd+Shift+K)
2. Rebuild: Product → Build (Cmd+B)
3. Run again

### "Pod install failed"
**Solution:**
```bash
cd ios
pod deintegrate
pod install
cd ..
```

## 📱 Running on Multiple Devices

With free Apple ID, you can install on up to 3 devices:

```bash
# 1. Connect first device → Build & Run
# 2. Connect second device → Build & Run
# 3. Connect third device → Build & Run
```

## 🔄 Development Workflow

### Daily Development
```bash
# 1. Make code changes
# 2. In Xcode, click Play (▶️)
# 3. App updates on device
# 4. Test and repeat
```

### When App Expires (After 7 Days)
```bash
# 1. Connect iPhone
# 2. Open Xcode
# 3. Click Play (▶️)
# 4. App works for another 7 days
```

## 🆚 Comparison: Free vs Paid

| Feature | Free Apple ID | Paid ($99/year) |
|---------|---------------|-----------------|
| **Install on own device** | ✅ Yes (3 devices) | ✅ Yes (100 devices) |
| **App duration** | 7 days | Permanent |
| **TestFlight** | ❌ No | ✅ Yes |
| **App Store** | ❌ No | ✅ Yes |
| **Share with others** | ❌ No | ✅ Yes |
| **Cost** | Free | $99/year |

## 🎯 When to Use This Method

### Use Free Apple ID When:
- ✅ Testing on your own iPhone
- ✅ Developing and debugging
- ✅ Learning iOS development
- ✅ Not ready to pay $99 yet
- ✅ Just want to see it work

### Upgrade to Paid When:
- 📱 Want to share with others
- 📱 Need TestFlight for beta testing
- 📱 Ready for App Store
- 📱 Tired of 7-day rebuilds
- 📱 Need more than 3 devices

## 📋 Complete Setup Checklist

- [ ] Mac computer available
- [ ] Xcode installed from App Store
- [ ] iPhone connected via USB
- [ ] Free Apple ID ready
- [ ] Project generated: `npx expo prebuild --platform ios`
- [ ] Pods installed: `cd ios && pod install`
- [ ] Xcode opened: `open ios/quranapp.xcworkspace`
- [ ] Signing configured with free Apple ID
- [ ] Bundle ID changed to unique name
- [ ] Device selected in Xcode
- [ ] Build and run successful
- [ ] Developer trusted on iPhone
- [ ] App running on device!

## 🚀 Quick Start Script

Save this as `build-ios-local.sh`:

```bash
#!/bin/bash

echo "🍎 Building iOS app locally..."

# Generate iOS project
echo "📱 Generating iOS project..."
npx expo prebuild --platform ios

# Install pods
echo "📦 Installing CocoaPods..."
cd ios
pod install
cd ..

# Open Xcode
echo "🔨 Opening Xcode..."
open ios/quranapp.xcworkspace

echo "✅ Done! Now:"
echo "1. Select your device in Xcode"
echo "2. Configure signing with your Apple ID"
echo "3. Click Play (▶️) to build and run"
```

Make it executable:
```bash
chmod +x build-ios-local.sh
./build-ios-local.sh
```

## 💡 Pro Tips

### 1. Keep Xcode Updated
```bash
# Check for updates in App Store
# New Xcode = better performance
```

### 2. Use Simulator for Quick Testing
```bash
# In Xcode, select "iPhone 15 Pro" (or any simulator)
# Click Play
# No device needed, instant testing!
```

### 3. Enable Hot Reload
```bash
# In another terminal, run:
npx expo start

# Then in Xcode, build once
# Changes auto-reload without rebuilding!
```

### 4. Debug with Safari
```bash
# 1. Build app in Xcode
# 2. Open Safari → Develop → [Your iPhone] → [Your App]
# 3. Use web inspector to debug!
```

## 🔄 Update Workflow

When you make changes to your code:

### Option 1: Xcode Only
```bash
# Just click Play (▶️) in Xcode
# Rebuilds and installs
```

### Option 2: With Metro Bundler (Faster)
```bash
# Terminal 1: Start Metro
npx expo start

# Xcode: Build once
# Then shake device → Reload
# Changes appear instantly!
```

## 📊 Build Times

| Action | Time |
|--------|------|
| First build | 5-10 minutes |
| Subsequent builds | 1-3 minutes |
| With Metro reload | Instant |
| Pod install | 2-5 minutes |

## 🎉 Success Indicators

You'll know it worked when:
1. ✅ Xcode shows "Build Succeeded"
2. ✅ App icon appears on iPhone
3. ✅ App opens without errors
4. ✅ You see your NurHub logo!

## 🆘 Common Issues

### "Xcode is too old"
```bash
# Update Xcode from App Store
# Or download from developer.apple.com
```

### "Simulator not found"
```bash
# Xcode → Preferences → Components
# Download iOS simulators
```

### "Build failed with Swift errors"
```bash
# Clean build folder: Cmd+Shift+K
# Rebuild: Cmd+B
```

### "App crashes on launch"
```bash
# Check Xcode console for errors
# Usually missing permissions or config
```

## 📱 Testing on Simulator (No iPhone Needed!)

```bash
# 1. Generate project
npx expo prebuild --platform ios

# 2. Install pods
cd ios && pod install && cd ..

# 3. Open Xcode
open ios/quranapp.xcworkspace

# 4. Select simulator (e.g., iPhone 15 Pro)
# 5. Click Play (▶️)
# 6. Simulator opens with your app!
```

**Simulator is FREE and doesn't expire!**

## ✅ Final Checklist

Before building:
- [ ] Xcode installed and updated
- [ ] Project generated with `npx expo prebuild`
- [ ] Pods installed
- [ ] Workspace opened (not project)
- [ ] Signing configured
- [ ] Device/simulator selected
- [ ] Ready to click Play!

## 🎯 Summary

**Free Apple ID Method:**
- ✅ Completely FREE
- ✅ Works on your devices
- ✅ Great for development
- ⚠️ App expires every 7 days
- ⚠️ Can't share with others

**Perfect for:**
- Testing your app
- Development
- Learning
- Before committing to $99/year

---

**Your NurHub app can run on iPhone for FREE using this method! 🍎📱**
