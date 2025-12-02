# 🚀 Quick Start - Install on iPhone

## ⚠️ IMPORTANT: iPhone 6 Compatibility

**iPhone 6 runs iOS 12.5.7 maximum (NOT iOS 15)**

If you have:
- **iPhone 6** → Maximum iOS 12.5.7 ✅ Can use Expo Go
- **iPhone 6s or newer** → iOS 15 supported ✅ All methods work

---

## 🎯 Fastest Way (5 Minutes)

### Step 1: On Your iPhone
1. Open **App Store**
2. Search for **"Expo Go"**
3. Install the app
4. Open Expo Go and create a free account

### Step 2: On Your Mac
```bash
# Navigate to project
cd /Users/bashirmuhammadjibrin/Desktop/complete_quran_mobile_app_-_suratul_baqarah

# Install dependencies (first time only)
npm install

# Start the app
npm start
```

### Step 3: Connect
1. **Make sure iPhone and Mac are on the SAME WiFi network**
2. A QR code will appear in your terminal
3. Open **Expo Go** on your iPhone
4. Tap **"Scan QR Code"**
5. Scan the QR code
6. Wait for app to load (30-60 seconds)

### Step 4: Done! 🎉
Your Quran app is now running on your iPhone!

---

## 🔧 Alternative: Use the Helper Script

```bash
# Run the installation helper
./install-on-iphone.sh
```

Then choose option 1 for quick start.

---

## 📦 For Permanent Installation

If you want the app to stay on your phone permanently (like a real app):

### Requirements:
- Apple Developer account ($99/year)
- 1-2 hours for setup

### Steps:

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**
   ```bash
   eas login
   ```

3. **Build the app:**
   ```bash
   eas build --platform ios
   ```

4. **Install via TestFlight:**
   - Install TestFlight app on iPhone
   - Check email for invitation
   - Install your Quran app

---

## 🆘 Troubleshooting

### Can't connect to development server?

**Try tunnel mode:**
```bash
npx expo start --tunnel
```

### App not loading?

1. Check WiFi - same network for both devices
2. Disable VPN
3. Restart Expo Go app
4. Clear cache: `npm run start:clear`

### Build failing?

```bash
# Clear everything and try again
rm -rf node_modules
npm install
npm run start:clear
```

---

## 📱 What You Get

### With Expo Go (Quick Method):
✅ Instant testing  
✅ Free  
✅ Auto-reload on changes  
❌ Requires Expo Go app  
❌ Limited offline use  

### With Production Build (Permanent):
✅ Real app experience  
✅ Full offline support  
✅ Stays on phone permanently  
✅ Share with others via TestFlight  
❌ Requires Apple Developer account  
❌ Takes time to build  

---

## 🎯 Recommended for You

**For Testing/Development:**
→ Use Expo Go method (fastest)

**For Daily Use:**
→ Use Production Build (best experience)

---

## 📞 Need Help?

1. Read full guide: `INSTALL_ON_IPHONE.md`
2. Run helper script: `./install-on-iphone.sh`
3. Check Expo docs: https://docs.expo.dev

---

## ✅ Quick Checklist

Before starting:
- [ ] iPhone has Expo Go installed
- [ ] iPhone and Mac on same WiFi
- [ ] Node.js installed on Mac
- [ ] Project dependencies installed (`npm install`)

Then run:
```bash
npm start
```

And scan the QR code with Expo Go!

🎉 **That's it! Enjoy your Quran app!** 📖🤲
