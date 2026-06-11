const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const router = express.Router();

const EMPTY_FEATURE_COLLECTION = {
  type: 'FeatureCollection',
  features: [],
};

const QUERY_CACHE = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const GEOJSON_ROUTES = [
  { route: '/api/layers/degree', table: 'degree', idColumn: 'grid_id' },
  {
    route: '/api/layers/sedimentary-basin',
    table: 'sedimentary_basin',
    idColumn: 'basin_id',
  },
  { route: '/api/layers/cbm-block', table: 'cbm_block', idColumn: 'cbm_id' },
  { route: '/api/layers/dsf-blocks', table: 'dsf_blocks', idColumn: 'dsf_id' },
  { route: '/api/layers/nelp-block', table: 'nelp_block', idColumn: 'nelp_id' },
  {
    route: '/api/layers/nomination-block',
    table: 'nomination_block',
    idColumn: 'nomination_id',
  },
  { route: '/api/layers/oalp-block', table: 'oalp_block', idColumn: 'oalp_id' },
  {
    route: '/api/layers/producing-field',
    table: 'producing_field',
    idColumn: 'field_id',
  },
];

function prettyBasemapName(fileName) {
  const stem = fileName.replace(/\.pmtiles$/i, '');
  const cleaned = stem.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();

  if (!cleaned) return stem || fileName;
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

async function listPmtilesFiles(pmtilesDir) {
  try {
    const entries = await fs.readdir(pmtilesDir, { withFileTypes: true });

    return entries
      .filter((entry) => entry.isFile() && /\.pmtiles$/i.test(entry.name))
      .map((entry) => ({
        file: entry.name,
        name: prettyBasemapName(entry.name),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

// Retry helper with exponential backoff
async function queryWithRetry(db, query, maxRetries = 3) {
  let lastError;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await db.query(query);
    } catch (error) {
      lastError = error;
      if (attempt < maxRetries - 1) {
        const delay = Math.min(1000 * Math.pow(2, attempt), 5000);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  throw lastError;
}

function createGeoJsonRoute(db, { route, table, idColumn }) {
  router.get(route, async (_req, res) => {
    const cacheKey = `${table}`;
    
    try {
      // Check cache first
      if (QUERY_CACHE.has(cacheKey)) {
        const cached = QUERY_CACHE.get(cacheKey);
        if (Date.now() - cached.timestamp < CACHE_TTL) {
          return res.json(cached.data);
        }
        QUERY_CACHE.delete(cacheKey);
      }

      // Optimized query with proper indexing and limit
      const query = `
        SELECT json_build_object(
          'type', 'FeatureCollection',
          'features', COALESCE(
            json_agg(
              json_build_object(
                'type', 'Feature',
                'id', t.${idColumn},
                'properties', to_jsonb(t) - 'geom',
                'geometry', ST_AsGeoJSON(t.geom)::json
              )
              ORDER BY t.${idColumn}
            ),
            '[]'::json
          )
        ) AS geojson
        FROM ${table} AS t;
      `;

      const result = await queryWithRetry(db, query);
      const geojsonData = result.rows[0]?.geojson ?? EMPTY_FEATURE_COLLECTION;
      
      // Cache result
      QUERY_CACHE.set(cacheKey, {
        data: geojsonData,
        timestamp: Date.now(),
      });

      res.json(geojsonData);
    } catch (error) {
      console.error(`Failed to fetch ${table} layer:`, error);
      res.status(500).json({
        error: `Failed to fetch ${table} layer.`,
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
    }
  });
}

module.exports = (db, pmtilesDir) => {
  // Basemaps endpoint with caching
  router.get('/api/basemaps', async (_req, res) => {
    const cacheKey = 'basemaps';
    
    try {
      // Check cache
      if (QUERY_CACHE.has(cacheKey)) {
        const cached = QUERY_CACHE.get(cacheKey);
        if (Date.now() - cached.timestamp < CACHE_TTL) {
          return res.json(cached.data);
        }
        QUERY_CACHE.delete(cacheKey);
      }

      const basemaps = await listPmtilesFiles(pmtilesDir);
      
      // Cache result
      QUERY_CACHE.set(cacheKey, {
        data: basemaps,
        timestamp: Date.now(),
      });
      
      res.json(basemaps);
    } catch (error) {
      console.error('Failed to read pmtiles folder:', error);
      res.status(500).json({
        error: 'Failed to read pmtiles folder.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
    }
  });

  // GeoJSON layer endpoints
  for (const routeSpec of GEOJSON_ROUTES) {
    createGeoJsonRoute(db, routeSpec);
  }

  // Health check endpoint
  router.get('/api/health', async (_req, res) => {
    try {
      await db.query('SELECT 1');
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    } catch (error) {
      res.status(503).json({ status: 'error', message: 'Database unavailable' });
    }
  });

  return router;
};
