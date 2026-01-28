# Turf Booking Frontend

React Native mobile app for booking sports venues (turfs, courts) built with Expo Router, TypeScript, and Tailwind CSS (NativeWind).

## Features

- 🔐 Authentication (Login, Register, JWT)
- 🏟️ Venue Search & Discovery
- 📍 Location-based Search
- 📅 Real-time Slot Booking
- 💳 Razorpay Payment Integration
- 👨‍👩‍👧‍👦 Group Match Creation
- ⭐ Reviews & Ratings
- 👤 User Profile Management
- 🔔 Push Notifications (Socket.IO)
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

- **Framework**: React Native (Expo)
- **Navigation**: Expo Router (File-based routing)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (NativeWind)
- **State Management**: Zustand + React Context
- **HTTP Client**: Axios
- **Payment**: Razorpay React Native SDK
- **Maps**: React Native Maps
- **Forms**: React Hook Form
- **Real-time**: Socket.IO Client

## Project Structure

```
turf_booking_frontend/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Authentication screens
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── _layout.tsx
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home
│   │   ├── explore.tsx    # Search/Explore
│   │   ├── bookings.tsx   # User bookings
│   │   ├── profile.tsx    # User profile
│   │   └── _layout.tsx
│   ├── venue/[id].tsx     # Venue detail
│   ├── booking/[id].tsx   # Booking detail
│   └── _layout.tsx        # Root layout
├── src/
│   ├── components/        # Reusable components
│   │   ├── common/        # Common UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── venue/         # Venue-specific components
│   │   │   └── VenueCard.tsx
│   │   └── booking/       # Booking components
│   ├── config/            # Configuration
│   │   ├── api.ts         # API endpoints
│   │   ├── constants.ts   # App constants
│   │   └── theme.ts       # Theme/colors
│   ├── context/           # React Context providers
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   └── SocketContext.tsx
│   ├── hooks/             # Custom hooks
│   │   └── useSocket.ts
│   ├── services/          # API services
│   │   ├── api.service.ts
│   │   ├── auth.service.ts
│   │   ├── venue.service.ts
│   │   ├── booking.service.ts
│   │   ├── payment.service.ts
│   │   └── ...
│   ├── types/             # TypeScript types
│   │   ├── auth.types.ts
│   │   ├── venue.types.ts
│   │   ├── booking.types.ts
│   │   └── ...
│   └── utils/             # Utility functions
│       ├── format.ts
│       └── validation.ts
├── assets/                # Images, fonts, etc.
├── components/            # Legacy components (can be migrated)
└── constants/             # Legacy constants
```

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file (optional):
   ```env
   API_BASE_URL=http://localhost:5000/api/v1
   RAZORPAY_KEY_ID=your_razorpay_key
   GOOGLE_MAPS_API_KEY=your_google_maps_key
   ```

3. **Run Development Server**
   ```bash
   npm start
   # or
   npm run android
   npm run ios
   ```

## Key Features Implementation

### Authentication
- JWT token-based authentication
- Token stored in AsyncStorage
- Automatic token refresh
- Protected routes

### Venue Booking
- Real-time slot availability
- Double-booking prevention
- Booking confirmation flow
- Payment integration

### Group Matches
- Create/join group matches
- Player matching
- Group payment splitting

### Payments
- Razorpay integration
- Payment verification
- Refund support

## Navigation

The app uses Expo Router for file-based routing:

- `/` - Root layout
- `/(auth)/login` - Login screen
- `/(auth)/register` - Registration
- `/(tabs)/` - Main tab navigation
  - `/(tabs)/index` - Home
  - `/(tabs)/explore` - Search venues
  - `/(tabs)/bookings` - User bookings
  - `/(tabs)/profile` - Profile
- `/venue/[id]` - Venue details
- `/booking/[id]` - Booking details

## Styling

The app uses Tailwind CSS via NativeWind:

```tsx
import { View, Text } from 'react-native';

<View className="flex-1 bg-white p-4">
  <Text className="text-xl font-bold text-primary">Hello</Text>
</View>
```

Or use the theme constants:

```tsx
import { COLORS, SPACING } from '@/src/config/theme';

<View style={{ padding: SPACING.lg, backgroundColor: COLORS.white }}>
  <Text style={{ color: COLORS.primary }}>Hello</Text>
</View>
```

## API Integration

All API calls are made through service files in `src/services/`:

```tsx
import { venueService } from '@/src/services/venue.service';

const venues = await venueService.getVenues({ limit: 10 });
```

## State Management

- **Auth State**: React Context (`AuthContext`)
- **Theme State**: React Context (`ThemeContext`)
- **Socket State**: React Context (`SocketContext`)
- **Local State**: React hooks (useState, useEffect)
- **Global State**: Zustand (optional, for complex state)

## Development

- **Linting**: ESLint (Expo config)
- **Type Checking**: TypeScript
- **Code Formatting**: Prettier (recommended)

## Build & Deploy

1. **Build for Production**
   ```bash
   eas build --platform android
   eas build --platform ios
   ```

2. **Submit to Stores**
   ```bash
   eas submit --platform android
   eas submit --platform ios
   ```

## License

ISC
