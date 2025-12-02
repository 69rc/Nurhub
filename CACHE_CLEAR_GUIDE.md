# Cache Clear Guide

## The Problem
You're seeing an error about old code (with `<Stack>`) even though the file has been updated to use `<Slot>`. This is because Metro bundler is using cached code.

## The Solution

### Option 1: Use the npm script (Recommended)
```bash
npm run start:clear
```

This will start Expo with the `--clear` flag which clears the cache automatically.

### Option 2: Manual cache clear
```bash
# Run the clear cache script
npm run clear-cache

# Then start the app
npm start
```

### Option 3: Full manual clear
```bash
# Clear Metro cache
rm -rf node_modules/.cache

# Clear Expo cache
rm -rf .expo

# Clear watchman (if installed)
watchman watch-del-all

# Start with clear flag
npm start -- --clear
```

## After Clearing Cache

1. **Stop the current Expo server** (press Ctrl+C in the terminal)
2. **Run one of the commands above**
3. **Press 'i' for iOS** or 'a' for Android when the server starts
4. **The app should now load with the updated code**

## What Changed

The `_layout.tsx` file now uses `<Slot />` instead of `<Stack>`:

```tsx
// OLD (causing error)
<Stack screenOptions={{ headerShown: false }}>
  <Stack.Screen name="index" />
  <Stack.Screen name="quran" />
</Stack>

// NEW (should work)
<Slot />
```

This is a simpler approach that avoids the type error with the Stack component.

## If You Still See Errors

1. Make sure you've stopped the old Expo server completely
2. Close the Expo Go app on your device/simulator
3. Clear cache using one of the methods above
4. Restart everything fresh

## Quick Commands Reference

```bash
# Start with clear cache
npm run start:clear

# Start normally
npm start

# Clear cache only
npm run clear-cache

# iOS
npm run ios

# Android
npm run android
```
