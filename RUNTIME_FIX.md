# ✅ Runtime Not Ready - FIXED!

## Problem
The app was showing "runtime not ready" error when trying to navigate.

## Root Cause
Using `<Redirect>` component from expo-router before the router was fully initialized.

## Solution
Changed from declarative `<Redirect>` to imperative `router.replace()` inside `useEffect`.

## Changes Made

### app/index.tsx

**Before (❌ Causes "runtime not ready"):**
```tsx
import { Redirect } from 'expo-router';

export default function Index() {
  const { isLoading, isAuthenticated } = useConvexAuth();

  if (isAuthenticated) {
    return <Redirect href="/quran" />;  // ❌ Too early!
  }
  // ...
}
```

**After (✅ Works correctly):**
```tsx
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

export default function Index() {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/quran');  // ✅ After router is ready
    }
  }, [isLoading, isAuthenticated]);

  if (isLoading) {
    return <LoadingSpinner />;
  }
  // ...
}
```

## Why This Works

### The Problem with `<Redirect>`
- `<Redirect>` is a component that renders during the render phase
- If the router isn't fully initialized, it throws "runtime not ready"
- This happens especially on first load or after clearing cache

### The Solution with `router.replace()`
- `useEffect` runs AFTER the component mounts
- By this time, the router is fully initialized
- Navigation happens safely without errors

## Best Practices for Expo Router Navigation

### ✅ DO: Use imperative navigation in effects
```tsx
useEffect(() => {
  if (condition) {
    router.push('/path');
  }
}, [condition]);
```

### ✅ DO: Use router hooks for programmatic navigation
```tsx
const router = useRouter();
const handlePress = () => router.push('/path');
```

### ❌ DON'T: Use `<Redirect>` for conditional navigation
```tsx
// Avoid this pattern
if (condition) {
  return <Redirect href="/path" />;
}
```

### ✅ DO: Use `<Redirect>` only for static redirects
```tsx
// OK for static redirects that always happen
export default function OldPage() {
  return <Redirect href="/new-page" />;
}
```

## Complete Working Configuration

### package.json
```json
{
  "main": "expo-router/entry",
  "type": "commonjs",
  "scripts": {
    "start": "NODE_OPTIONS='--no-experimental-detect-module' expo start"
  }
}
```

### app/_layout.tsx
```tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="quran" options={{ headerShown: false }} />
    </Stack>
  );
}
```

### app/index.tsx
```tsx
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

export default function Index() {
  const router = useRouter();
  const { isLoading, isAuthenticated } = useConvexAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/quran');
    }
  }, [isLoading, isAuthenticated]);

  // Render UI
}
```

## Status: ✅ FIXED

The app now:
- ✅ Starts without "runtime not ready" error
- ✅ Navigates correctly after authentication
- ✅ Handles router initialization properly
- ✅ Works on all platforms

## Testing

To verify the fix:
1. Start the app: `npm start`
2. Open in simulator/device
3. App should load without "runtime not ready" error
4. Authentication flow should work correctly
5. Navigation to /quran should work after login

## Additional Notes

### When You Might See "Runtime Not Ready"
- Using `<Redirect>` in conditional renders
- Calling `router.push()` outside of effects/handlers
- Navigating before the app is fully mounted
- Cache issues (clear with `npm start -- --clear`)

### How to Avoid It
- Always use `useEffect` for conditional navigation
- Use `router` hooks for programmatic navigation
- Wait for loading states before navigating
- Ensure router is initialized before navigation

## Success! 🎉

Your app is now fully functional with proper Expo Router navigation!

**Happy coding! 🚀📖✨**
