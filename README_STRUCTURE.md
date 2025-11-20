# Business Card Manager - Project Structure

## 📁 Project Overview

This is a **monorepo** structure with clearly separated `backend` and `mobile` directories. Each can be developed and deployed independently.

```
business-card-manager/
├── backend/          # Node.js + Express + TypeScript API
├── mobile/           # React Native + Expo mobile app
├── docs/             # Project documentation
└── scripts/          # Shared build/deployment scripts
```

---

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run prisma:migrate
npm run dev
```

### Mobile Setup
```bash
cd mobile
npm install
cp .env.example .env
# Edit .env with API URL
npm start
```

---

## 📂 Detailed Structure

See `PROJECT_STRUCTURE.md` for complete folder structure with explanations.

See `STRUCTURE_TREE.txt` for a visual tree representation.

---

## 🎯 Key Features & Their Locations

### 📧 Email Functionality
- **Backend**: `backend/src/services/email.service.ts` - Email sending logic
- **Backend**: `backend/src/services/cards.service.ts` - Auto-send on card creation
- **Mobile**: `mobile/src/components/EmailButton.tsx` - Manual email trigger

### 🔍 Search Functionality
- **Backend**: `backend/src/services/search.service.ts` - Search algorithm
- **Backend**: `backend/src/controllers/search.controller.ts` - Search endpoint
- **Mobile**: `mobile/src/screens/Search/SearchScreen.tsx` - Search UI
- **Mobile**: `mobile/src/hooks/useSearch.ts` - Search hook

### 📷 OCR Functionality
- **Backend**: `backend/src/services/ocr.service.ts` - Text extraction from images
- **Backend**: `backend/src/services/cards.service.ts` - Auto-extract on upload

---

## 🏗️ Architecture Principles

1. **Separation of Concerns**: Controllers are thin, services contain business logic
2. **Type Safety**: TypeScript throughout for both backend and mobile
3. **Scalability**: Easy to add new features without restructuring
4. **Testability**: Clear separation makes unit/integration testing straightforward
5. **Maintainability**: Consistent patterns and clear folder organization

---

## 📝 Environment Variables

### Backend (.env)
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT tokens
- `PORT` - Server port (default: 3001)
- Email provider config (SendGrid/Mailgun/Gmail/SMTP)

### Mobile (.env)
- `EXPO_PUBLIC_API_URL` - Backend API URL

---

## 🧪 Testing

- **Backend**: `backend/tests/` - Unit and integration tests
- **Mobile**: Tests can be added in `mobile/__tests__/` or alongside components

---

## 📚 Documentation

- `PROJECT_STRUCTURE.md` - Detailed structure explanation
- `STRUCTURE_TREE.txt` - Visual tree representation
- `backend/README.md` - Backend-specific docs
- `mobile/README.md` - Mobile-specific docs
- `backend/EMAIL_SETUP.md` - Email configuration guide

---

## 🔧 Development Scripts

### Backend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio

### Mobile
- `npm start` - Start Expo dev server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser

---

## 🎨 Code Organization

### Backend Layers
1. **Routes** → Define endpoints
2. **Controllers** → Handle requests/responses
3. **Services** → Business logic
4. **Models** → Type definitions
5. **Utils** → Shared utilities

### Mobile Layers
1. **Screens** → Full-page components
2. **Components** → Reusable UI components
3. **Services** → API clients
4. **Hooks** → Custom React hooks
5. **Context** → Global state management
6. **Utils** → Helper functions

---

## 📦 Dependencies

### Backend Core
- Express - Web framework
- Prisma - ORM
- TypeScript - Type safety
- Zod - Validation
- Nodemailer - Email sending
- Tesseract.js - OCR

### Mobile Core
- React Native - Mobile framework
- Expo - Development tooling
- React Navigation - Navigation
- Axios - HTTP client
- TypeScript - Type safety

---

## 🔐 Security Considerations

- JWT authentication (backend)
- Secure token storage (mobile)
- Input validation (Zod schemas)
- File upload validation
- CORS configuration
- Environment variable management

---

## 🚢 Deployment

See `docs/deployment/setup.md` for deployment instructions.

Backend can be deployed to:
- Heroku
- Railway
- AWS/GCP/Azure
- Docker containers

Mobile can be built with:
- Expo EAS Build
- React Native CLI
- App Store / Play Store

---

## 📞 Support

For questions or issues, refer to:
- Backend README: `backend/README.md`
- Mobile README: `mobile/README.md`
- API Documentation: `docs/api/endpoints.md`

