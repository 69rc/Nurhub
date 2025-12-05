# Quran App - Expo React Native

A beautiful Quran reading app built with Expo React Native and Convex backend.

## Features

- 📖 Complete Surah Al-Baqarah with Arabic text, translations, and transliterations
- 🔖 Bookmark favorite ayahs
- ⚙️ Customizable font sizes for Arabic, translation, and transliteration
- 🌙 Dark mode support
- 🔐 User authentication with Convex Auth
- 📱 Cross-platform (iOS, Android, Web)

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI
- Convex account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Convex:
   ```bash
   npx convex dev
   ```

4. Update `.env.local` with your Convex deployment URL

5. Start the development server:
   ```bash
   npm start
   ```

### Running on Different Platforms

- **iOS Simulator**: `npm run ios`
- **Android Emulator**: `npm run android`
- **Web Browser**: `npm run web`

## Project Structure

```
├── app/                    # Expo Router pages
├── src/
│   ├── components/         # React Native components
│   ├── data/              # Quran data files
│   └── utils/             # Utility functions
├── convex/                # Convex backend functions
├── assets/                # Images, fonts, and other assets
└── ...config files
```

## Backend (Convex)

The app uses Convex for:
- User authentication
- Bookmark management
- User settings storage
- Real-time data synchronization

## Fonts

The app uses the Amiri font family for Arabic text. Make sure to download the font files and place them in the `assets/fonts/` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
# Nurhub
