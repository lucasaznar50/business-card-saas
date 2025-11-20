# Business Card Manager v2

Full-stack business card management app with Node.js backend and React Native mobile frontend.

## Project Structure

```
business-card-manager-v2/
├── backend/          # Node.js + Express + Prisma API
└── frontend/         # React Native Expo mobile app
```

## Quick Start

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set JWT_SECRET
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Backend runs on `http://localhost:3001`

### Frontend Setup

```bash
cd frontend
npm install
# Create .env file with EXPO_PUBLIC_API_URL=http://localhost:3001/api
npm start
```

See individual README files in `backend/` and `frontend/` directories for detailed setup instructions.

## Features

- ✅ User authentication (JWT)
- ✅ Upload business card images (camera/gallery)
- ✅ Store structured card data (name, company, email, phone, etc.)
- ✅ Add notes and tags
- ✅ Location tagging
- ✅ Search and filter cards
- ✅ Edit and delete cards
- ✅ Responsive mobile UI

## Tech Stack

**Backend:**
- Node.js + TypeScript
- Express.js
- Prisma ORM
- SQLite (dev) / PostgreSQL (prod ready)
- JWT authentication
- Multer for file uploads

**Frontend:**
- React Native
- Expo
- TypeScript
- React Navigation
- Expo SecureStore
- Expo Image Picker & Camera
- Expo Location

## API Documentation

See `backend/README.md` for API endpoint documentation.

## Development Notes

- Backend uses SQLite for local development but schema is PostgreSQL-ready
- File storage is local filesystem (can be swapped for S3)
- Search uses SQL LIKE for MVP (can be upgraded to full-text search)
- Location filtering uses Haversine formula for radius search

## License

MIT

