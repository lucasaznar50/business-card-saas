# Business Card Manager - Mobile App

React Native Expo mobile app for the Business Card Manager.

## Prerequisites

- Node.js v20+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone (for testing) or iOS Simulator / Android Emulator

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API URL:**
   
   Create a `.env` file in the frontend directory:
   ```
   EXPO_PUBLIC_API_URL=http://localhost:3001/api
   ```
   
   For physical device testing, use your computer's local IP address:
   ```
   EXPO_PUBLIC_API_URL=http://192.168.1.XXX:3001/api
   ```

3. **Start the app:**
   ```bash
   npm start
   ```
   
   This will open Expo DevTools. You can:
   - Press `i` to open iOS simulator
   - Press `a` to open Android emulator
   - Scan QR code with Expo Go app on your phone

## Features

### Authentication
- Login screen
- Register screen
- Secure token storage using Expo SecureStore

### Cards Management
- **Cards List**: View all your business cards with thumbnails
- **Add Card**: Take photo or pick from gallery, fill in details, add location
- **Card Detail**: View full card details, edit, or delete
- **Search**: Search cards by name, company, email, phone, or notes

### Profile
- View user profile
- Logout

## Project Structure

```
src/
├── api/
│   └── client.ts          # Axios instance with auth interceptors
├── components/
│   ├── CardItem.tsx       # Card list item component
│   └── CardForm.tsx       # Reusable card form
├── hooks/
│   ├── useAuth.ts         # Authentication context/hook
│   └── useCards.ts        # Cards data hook
├── navigation/
│   └── AppNavigator.tsx   # Navigation setup
├── screens/
│   ├── Auth/
│   │   ├── LoginScreen.tsx
│   │   └── RegisterScreen.tsx
│   ├── Cards/
│   │   ├── CardsListScreen.tsx
│   │   ├── CardDetailScreen.tsx
│   │   └── AddCardScreen.tsx
│   ├── Search/
│   │   └── SearchScreen.tsx
│   └── Profile/
│       └── ProfileScreen.tsx
└── types/
    └── index.ts           # TypeScript types
```

## Development

- `npm start` - Start Expo dev server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser (limited functionality)

## Building for Production

See [Expo documentation](https://docs.expo.dev/build/introduction/) for building standalone apps.

