import express from 'express';
import cors from 'cors';
import path from 'path';
import routes from './routes';
import { errorHandler } from './middleware/error.middleware';
import { storageService } from './services/storage.service';
import env from './config/env';
import { logger } from './utils/logger';

const app = express();
const PORT = env.PORT;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Root route - redirect to frontend
app.get('/', (req, res) => {
  res.redirect('http://localhost:8081');
});

// API info route
app.get('/api', (req, res) => {
  res.json({
    message: 'Business Card Manager API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      api: {
        auth: '/api/auth',
        cards: '/api/cards',
        folders: '/api/folders',
        search: '/api/search',
      },
    },
    documentation: 'See README.md for API documentation',
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api', routes);

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, async () => {
  logger.info(`🚀 Server running on http://localhost:${PORT}`);
  logger.info(`📁 Uploads directory: ${env.UPLOADS_DIR}`);
  logger.info(`🌍 Environment: ${env.NODE_ENV}`);
  
  // Ensure uploads directory exists
  await storageService.ensureUploadsDir();
  
  logger.info('✅ Server ready');
});

export default app;

