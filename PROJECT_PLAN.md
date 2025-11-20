# Business Card Manager v2 - Project Plan

## Tech Stack Summary

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js (lightweight, flexible for MVP)
- **ORM**: Prisma (type-safe, great migrations, supports SQLite dev + PostgreSQL prod)
- **Database**: SQLite for local dev, PostgreSQL-ready schema
- **Auth**: JWT (jsonwebtoken) with bcrypt for password hashing
- **Validation**: Zod for request validation
- **File Storage**: Local filesystem (uploads/) with abstraction for future S3 migration
- **CORS**: Enabled for mobile app communication

### Frontend
- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation (Stack + Tab navigator)
- **HTTP Client**: Axios with interceptors for auth
- **Storage**: Expo SecureStore for JWT tokens
- **Image Picker**: expo-image-picker
- **Camera**: expo-camera
- **Location**: expo-location (optional)

## Project Structure

```
business-card-manager-v2/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts          # Prisma client instance
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts   # Auth logic
│   │   │   └── cards.controller.ts  # Cards CRUD logic
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts   # JWT verification
│   │   │   └── error.middleware.ts  # Error handling
│   │   ├── routes/
│   │   │   ├── auth.routes.ts       # Auth endpoints
│   │   │   └── cards.routes.ts      # Cards endpoints
│   │   ├── services/
│   │   │   ├── auth.service.ts      # Auth business logic
│   │   │   ├── cards.service.ts     # Cards business logic
│   │   │   └── storage.service.ts   # File storage abstraction
│   │   ├── utils/
│   │   │   ├── validation.ts        # Zod schemas
│   │   │   └── errors.ts            # Custom error classes
│   │   └── server.ts                # Express app setup
│   ├── prisma/
│   │   ├── schema.prisma            # Database schema
│   │   └── migrations/              # Auto-generated migrations
│   ├── uploads/                     # Local image storage
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── client.ts            # Axios instance with interceptors
    │   ├── components/
    │   │   ├── CardItem.tsx          # Card list item component
    │   │   ├── CardForm.tsx          # Reusable card form
    │   │   └── SearchBar.tsx         # Search input component
    │   ├── screens/
    │   │   ├── Auth/
    │   │   │   ├── LoginScreen.tsx
    │   │   │   └── RegisterScreen.tsx
    │   │   ├── Cards/
    │   │   │   ├── CardsListScreen.tsx
    │   │   │   ├── CardDetailScreen.tsx
    │   │   │   └── AddCardScreen.tsx
    │   │   ├── Search/
    │   │   │   └── SearchScreen.tsx
    │   │   └── Profile/
    │   │       └── ProfileScreen.tsx
    │   ├── navigation/
    │   │   └── AppNavigator.tsx      # Navigation setup
    │   ├── hooks/
    │   │   ├── useAuth.ts            # Auth context/hook
    │   │   └── useCards.ts           # Cards data hook
    │   ├── types/
    │   │   └── index.ts              # Shared TypeScript types
    │   └── App.tsx                   # Root component
    ├── app.json                      # Expo config
    ├── package.json
    └── tsconfig.json
```

## Key Design Decisions

1. **Tags**: Store as string array in Prisma (PostgreSQL native array support). Simple for MVP, can normalize later if needed.

2. **Location**: Store lat/lng as nullable floats. For search, implement simple radius search using PostGIS distance calculation (or basic math for SQLite). For MVP, we'll do basic lat/lng filtering.

3. **Image Storage**: Abstracted service pattern - local filesystem now, easy to swap for S3 later.

4. **Search**: SQL LIKE/ILIKE for MVP, schema designed to support Postgres full-text search later.

5. **Pagination**: Offset-based pagination for MVP (limit/offset).

6. **Error Handling**: Consistent error response format with status codes.

## Implementation Order

1. Backend scaffolding + Prisma setup
2. Auth endpoints (register, login, JWT middleware)
3. Cards CRUD endpoints
4. Search endpoint
5. Frontend scaffolding
6. Auth screens
7. Cards list screen
8. Add card screen
9. Card detail/edit screen
10. Search screen
11. Profile screen

