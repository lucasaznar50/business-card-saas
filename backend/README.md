# Business Card Manager - Backend API

Node.js + Express + TypeScript + Prisma backend for the Business Card Manager app.

## Prerequisites

- Node.js v20+ 
- npm or yarn

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set:
   - `DATABASE_URL` - SQLite database path (default: `file:./dev.db`)
   - `JWT_SECRET` - Secret key for JWT tokens (change in production!)
   - `PORT` - Server port (default: 3001)

3. **Set up database:**
   ```bash
   # Generate Prisma client
   npm run prisma:generate
   
   # Run migrations
   npm run prisma:migrate
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:3001`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `GET /api/auth/me` - Get current user (requires auth)

### Business Cards

All card endpoints require authentication (Bearer token in Authorization header).

- `POST /api/cards` - Create card (multipart/form-data)
  - `image` (file) - Business card image
  - `contactName` (string, optional)
  - `company` (string, optional)
  - `jobTitle` (string, optional)
  - `email` (string, optional)
  - `phone` (string, optional)
  - `website` (string, optional)
  - `note` (string, optional)
  - `tags` (JSON array string, optional)
  - `latitude` (number, optional)
  - `longitude` (number, optional)

- `GET /api/cards` - List cards (with pagination)
  - Query params: `page`, `limit`

- `GET /api/cards/:id` - Get single card

- `PUT /api/cards/:id` - Update card
  ```json
  {
    "contactName": "Updated Name",
    "note": "Updated note"
  }
  ```

- `DELETE /api/cards/:id` - Delete card

- `GET /api/cards/search` - Search cards
  - Query params:
    - `q` - Search term (searches name, company, email, phone, note)
    - `startDate` - ISO date string
    - `endDate` - ISO date string
    - `tags` - Comma-separated tags
    - `latitude` - Number
    - `longitude` - Number
    - `radius` - Radius in km (requires lat/lng)
    - `page` - Page number
    - `limit` - Items per page

## Database

Uses Prisma ORM with SQLite for development. The schema is designed to be easily migrated to PostgreSQL for production.

### Models

- **User**: id, name, email, passwordHash, createdAt, updatedAt
- **BusinessCard**: id, userId, imageUrl, contactName, company, jobTitle, email, phone, website, note, tags (JSON), latitude, longitude, createdAt, updatedAt

## File Storage

Images are stored locally in the `uploads/` directory. The `StorageService` is abstracted to allow easy migration to S3 or other cloud storage in the future.

## Development

- `npm run dev` - Start dev server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run prisma:studio` - Open Prisma Studio to view/edit database

## Production Notes

- Change `JWT_SECRET` to a strong random string
- Use PostgreSQL instead of SQLite
- Set up proper file storage (S3, Cloudinary, etc.)
- Add rate limiting
- Add request logging
- Set up proper CORS origins
- Use environment-specific configs

