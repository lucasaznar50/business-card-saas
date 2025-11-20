# Business Card Manager - Project Structure

## Overview

This is a monorepo structure with clearly separated `backend` and `mobile` directories. Each can be developed and deployed independently.

```
business-card-manager/
├── backend/                    # Node.js + Express + TypeScript API
├── mobile/                     # React Native + Expo mobile app
├── docs/                       # Project documentation
├── scripts/                    # Shared build/deployment scripts
├── .gitignore                  # Git ignore rules
├── README.md                   # Main project README
└── package.json                # Root package.json (optional, for monorepo tools)
```

---

## Backend Structure (`backend/`)

```
backend/
├── src/
│   ├── config/                 # Configuration files
│   │   ├── database.ts         # Prisma client initialization
│   │   ├── env.ts              # Environment variable validation
│   │   └── constants.ts        # App-wide constants
│   │
│   ├── controllers/            # Request handlers (thin layer)
│   │   ├── auth.controller.ts  # Authentication endpoints
│   │   ├── cards.controller.ts # Business card CRUD endpoints
│   │   └── search.controller.ts # Search/filter endpoints
│   │
│   ├── routes/                 # Express route definitions
│   │   ├── index.ts            # Route aggregator
│   │   ├── auth.routes.ts      # Auth routes
│   │   ├── cards.routes.ts     # Card routes
│   │   └── search.routes.ts    # Search routes
│   │
│   ├── services/               # Business logic layer
│   │   ├── auth.service.ts     # Authentication logic
│   │   ├── cards.service.ts     # Card CRUD operations
│   │   ├── ocr.service.ts      # OCR text extraction (Tesseract.js)
│   │   ├── email.service.ts    # Email sending (Nodemailer)
│   │   ├── search.service.ts   # Search/filter logic
│   │   └── storage.service.ts  # File storage abstraction
│   │
│   ├── middleware/             # Express middleware
│   │   ├── auth.middleware.ts  # JWT authentication
│   │   ├── error.middleware.ts # Error handling
│   │   ├── validation.middleware.ts # Request validation
│   │   └── upload.middleware.ts # File upload handling
│   │
│   ├── models/                 # TypeScript interfaces/types
│   │   ├── user.model.ts       # User type definitions
│   │   ├── card.model.ts       # BusinessCard type definitions
│   │   └── email.model.ts      # EmailLog type definitions
│   │
│   ├── utils/                  # Shared utilities
│   │   ├── errors.ts           # Custom error classes
│   │   ├── validation.ts       # Zod schemas
│   │   ├── logger.ts           # Logging utility
│   │   └── helpers.ts          # Helper functions
│   │
│   └── server.ts               # Express app entry point
│
├── prisma/                     # Prisma ORM files
│   ├── schema.prisma           # Database schema
│   └── migrations/             # Database migrations
│
├── tests/                      # Test files
│   ├── unit/                   # Unit tests
│   │   ├── services/
│   │   ├── utils/
│   │   └── controllers/
│   ├── integration/            # Integration tests
│   │   └── api/
│   └── fixtures/               # Test data/fixtures
│
├── uploads/                    # Uploaded images (gitignored)
├── dist/                       # Compiled JavaScript (gitignored)
│
├── .env.example                # Environment variables template
├── .env                        # Actual env vars (gitignored)
├── .gitignore                  # Git ignore rules
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies and scripts
└── README.md                   # Backend-specific README
```

### Backend Folder Explanations

- **`src/config/`**: Configuration files for database, environment variables, and app constants. Centralized config management.
- **`src/controllers/`**: Thin request handlers that validate input, call services, and format responses. No business logic here.
- **`src/routes/`**: Express route definitions. Maps URLs to controller methods.
- **`src/services/`**: Core business logic. OCR processing, email sending, search algorithms, data transformations.
- **`src/middleware/`**: Express middleware for auth, error handling, validation, file uploads.
- **`src/models/`**: TypeScript type definitions and interfaces (complement to Prisma schema).
- **`src/utils/`**: Reusable utility functions, error classes, validation schemas, logging.
- **`prisma/`**: Database schema and migrations. Prisma generates types from schema.
- **`tests/`**: Unit tests (services/utils), integration tests (API endpoints), test fixtures.

---

## Mobile Structure (`mobile/`)

```
mobile/
├── src/
│   ├── screens/                # Screen components (full pages)
│   │   ├── Auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   └── RegisterScreen.tsx
│   │   ├── Cards/
│   │   │   ├── CardsListScreen.tsx    # List all cards
│   │   │   ├── CardDetailScreen.tsx  # View/edit single card
│   │   │   └── AddCardScreen.tsx      # Add new card (camera/gallery)
│   │   ├── Search/
│   │   │   └── SearchScreen.tsx      # Search/filter interface
│   │   └── Profile/
│   │       └── ProfileScreen.tsx     # User settings, email config
│   │
│   ├── components/             # Reusable UI components
│   │   ├── CardItem.tsx       # Card list item
│   │   ├── CardForm.tsx       # Card input form
│   │   ├── SearchBar.tsx      # Search input component
│   │   ├── ImageUploader.tsx  # Image picker/camera component
│   │   ├── EmailButton.tsx    # Send email button component
│   │   └── LoadingSpinner.tsx # Loading indicator
│   │
│   ├── navigation/            # React Navigation setup
│   │   ├── AppNavigator.tsx   # Main navigation structure
│   │   ├── AuthNavigator.tsx  # Auth flow navigation
│   │   └── MainNavigator.tsx  # Main app navigation (tabs/stack)
│   │
│   ├── services/              # API and external services
│   │   ├── api/
│   │   │   ├── client.ts      # Axios instance with interceptors
│   │   │   ├── cards.api.ts   # Card API methods
│   │   │   ├── auth.api.ts    # Auth API methods
│   │   │   └── search.api.ts  # Search API methods
│   │   └── storage/
│   │       └── secureStorage.ts # Secure token storage
│   │
│   ├── context/               # React Context for state management
│   │   ├── AuthContext.tsx    # Authentication state
│   │   ├── CardsContext.tsx   # Cards data state
│   │   └── ThemeContext.tsx   # Theme/UI preferences
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── useAuth.ts         # Auth hook (uses AuthContext)
│   │   ├── useCards.ts        # Cards data hook
│   │   ├── useSearch.ts       # Search functionality hook
│   │   └── useImagePicker.ts  # Image picker hook
│   │
│   ├── types/                 # TypeScript type definitions
│   │   ├── index.ts           # Main types export
│   │   ├── card.types.ts      # BusinessCard types
│   │   ├── user.types.ts      # User types
│   │   └── api.types.ts       # API response types
│   │
│   ├── utils/                 # Utility functions
│   │   ├── formatters.ts      # Date, phone, email formatters
│   │   ├── validators.ts      # Form validation helpers
│   │   └── helpers.ts          # General helpers
│   │
│   └── assets/                # Static assets
│       ├── images/            # Images, icons
│       ├── fonts/             # Custom fonts (if any)
│       └── icons/             # Icon files
│
├── App.tsx                    # Root component
├── app.json                   # Expo configuration
├── babel.config.js            # Babel configuration
├── tsconfig.json              # TypeScript configuration
├── .env.example               # Environment variables template
├── .env                       # Actual env vars (gitignored)
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies and scripts
└── README.md                  # Mobile-specific README
```

### Mobile Folder Explanations

- **`src/screens/`**: Full-screen components representing different app pages. Organized by feature (Auth, Cards, Search, Profile).
- **`src/components/`**: Reusable UI components used across multiple screens. Keep them generic and composable.
- **`src/navigation/`**: React Navigation setup. Defines navigation structure, routes, and navigation types.
- **`src/services/api/`**: API client layer. Axios instance, API method wrappers, request/response interceptors.
- **`src/context/`**: React Context providers for global state (auth, cards, theme). Alternative to Redux.
- **`src/hooks/`**: Custom React hooks that encapsulate logic (data fetching, form handling, etc.).
- **`src/types/`**: TypeScript type definitions shared across the app. Keeps types consistent.
- **`src/utils/`**: Helper functions for formatting, validation, and general utilities.
- **`src/assets/`**: Static assets like images, icons, fonts.

---

## Additional Folders

```
docs/                           # Project documentation
├── api/                        # API documentation
│   └── endpoints.md            # API endpoint reference
├── architecture/               # Architecture decisions
│   └── decisions.md            # ADR (Architecture Decision Records)
└── deployment/                 # Deployment guides
    └── setup.md                # Deployment instructions

scripts/                        # Build/deployment scripts
├── setup.sh                   # Initial setup script
├── build.sh                    # Build script
└── deploy.sh                   # Deployment script

infrastructure/                 # Infrastructure as code (optional)
├── docker/
│   ├── Dockerfile.backend      # Backend Dockerfile
│   └── Dockerfile.mobile      # Mobile build Dockerfile
└── kubernetes/                 # K8s configs (if needed)
    └── backend-deployment.yaml
```

---

## Key Feature Locations

### OCR Logic
- **Backend**: `backend/src/services/ocr.service.ts`
  - Uses Tesseract.js to extract text from images
  - Parses extracted text to find emails, phones, names, etc.
  - Called automatically when card image is uploaded

### Email Sending Logic
- **Backend**: `backend/src/services/email.service.ts`
  - Handles email sending via Nodemailer
  - Supports multiple providers (SendGrid, Mailgun, Gmail, SMTP)
  - Called automatically when card with email is saved
- **Backend**: `backend/src/services/cards.service.ts`
  - Integrates email sending into card creation flow
- **Mobile**: `mobile/src/components/EmailButton.tsx`
  - UI component to manually trigger email sending
- **Mobile**: `mobile/src/services/api/cards.api.ts`
  - API method to send email from card detail screen

### Search/Filter Logic
- **Backend**: `backend/src/services/search.service.ts`
  - Search algorithm implementation
  - Text search, date filtering, location filtering
- **Backend**: `backend/src/controllers/search.controller.ts`
  - Search endpoint handler
- **Backend**: `backend/src/routes/search.routes.ts`
  - Search API routes
- **Mobile**: `mobile/src/screens/Search/SearchScreen.tsx`
  - Search UI with filters
- **Mobile**: `mobile/src/hooks/useSearch.ts`
  - Search hook that calls API and manages state
- **Mobile**: `mobile/src/services/api/search.api.ts`
  - Search API client methods

---

## Monorepo Configuration

If using npm workspaces (optional):

```json
// Root package.json
{
  "name": "business-card-manager",
  "private": true,
  "workspaces": [
    "backend",
    "mobile"
  ],
  "scripts": {
    "dev:backend": "npm run dev --workspace=backend",
    "dev:mobile": "npm start --workspace=mobile",
    "install:all": "npm install"
  }
}
```

---

## Environment Variables

### Backend (.env)
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/businesscards"

# Server
PORT=3001
NODE_ENV=development

# JWT
JWT_SECRET="your-secret-key"

# File Storage
UPLOADS_DIR="./uploads"

# Email (choose one provider)
SENDGRID_API_KEY=""
MAILGUN_API_KEY=""
GMAIL_USER=""
GMAIL_APP_PASSWORD=""
```

### Mobile (.env)
```env
EXPO_PUBLIC_API_URL="http://localhost:3001/api"
```

---

## Development Workflow

1. **Backend**: `cd backend && npm install && npm run dev`
2. **Mobile**: `cd mobile && npm install && npm start`
3. **Database**: `cd backend && npm run prisma:migrate`

This structure is:
- ✅ Scalable (easy to add new features)
- ✅ Maintainable (clear separation of concerns)
- ✅ Testable (tests organized by type)
- ✅ Type-safe (TypeScript throughout)
- ✅ Production-ready (proper config management)

