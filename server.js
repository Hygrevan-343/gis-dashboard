require('dotenv').config();

const express = require('express');
const path = require('path');
const pool = require('./config/database');
const createApiRouter = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PMTILES_DIR = path.join(ROOT_DIR, 'pmtiles');

// API routes
const apiRouter = createApiRouter(pool, PMTILES_DIR);
app.use(apiRouter);

// Vendor routing helper
function serveVendor(route, ...segments) {
  app.use(route, express.static(path.join(ROOT_DIR, 'node_modules', ...segments)));
}

// Vendor endpoints
serveVendor('/vendor/maplibre-gl', 'maplibre-gl', 'dist');
serveVendor('/vendor/pmtiles', 'pmtiles', 'dist');
serveVendor('/vendor/split.js', 'split.js', 'dist');
serveVendor('/vendor/sortablejs', 'sortablejs');
serveVendor('/vendor/tippy.js', 'tippy.js', 'dist');
serveVendor('/vendor/lucide', 'lucide', 'dist', 'umd');
serveVendor('/vendor/protomaps-basemaps', '@protomaps', 'basemaps', 'dist');

// Static files
app.use('/assets', express.static(path.join(PUBLIC_DIR, 'assets'), { index: false }));
app.use('/pmtiles', express.static(PMTILES_DIR, { index: false }));
app.use(express.static(PUBLIC_DIR));

// Error handling middleware
app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

const server = app.listen(PORT, () => {
  console.log(`GIS dashboard running at http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    pool.end(() => {
      console.log('Database connections closed');
      process.exit(0);
    });
  });
  setTimeout(() => process.exit(1), 10000);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    pool.end(() => {
      console.log('Database connections closed');
      process.exit(0);
    });
  });
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
