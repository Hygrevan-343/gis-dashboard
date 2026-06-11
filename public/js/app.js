(() => {
  const DEFAULT_VIEW = {
    center: [78.177888, 22.737557],
    zoom: 4,
  };

  const EMPTY_FEATURE_COLLECTION = {
    type: 'FeatureCollection',
    features: [],
  };

  const LAYER_CONFIGS = [
    {
      key: 'NOMINATION_BLOCK',
      label: 'NOMINATION_BLOCK',
      endpoint: '/api/layers/nomination-block',
      sourceId: 'nomination-block-source',
      mapLayerId: 'nomination-block-layer',
      geometryType: 'fill',
      popupTitle: 'Nomination Block',
      popupFields: [
        { key: 'blk_name', label: 'blk_name' },
        { key: 'basin', label: 'basin' },
        { key: 'operator', label: 'operator' },
        { key: 'status', label: 'status' },
        { key: 'validity', label: 'validity' },
      ],
      paint: {
        'fill-color': '#b8e84a',
        'fill-opacity': 0.82,
        'fill-outline-color': '#6d8d0f',
      },
      legend: {
        type: 'single',
        label: 'NOMINATION_BLOCK',
        swatchStyle: 'background: #b8e84a; border: 1px solid #6d8d0f;',
      },
    },
    {
      key: 'NELP_BLOCK',
      label: 'NELP_BLOCK',
      endpoint: '/api/layers/nelp-block',
      sourceId: 'nelp-block-source',
      mapLayerId: 'nelp-block-layer',
      geometryType: 'fill',
      popupTitle: 'NELP Block',
      popupFields: [
        { key: 'block_name', label: 'block_name' },
        { key: 'basin_name', label: 'basin_name' },
        { key: 'category', label: 'category' },
        { key: 'status', label: 'status' },
        { key: 'operator', label: 'operator' },
        { key: 'validity', label: 'validity' },
        { key: 'bid_round', label: 'bid_round' },
      ],
      paint: {
        'fill-color': '#8a9a1a',
        'fill-opacity': 0.82,
        'fill-outline-color': '#55610f',
      },
      legend: {
        type: 'single',
        label: 'NELP_BLOCK',
        swatchStyle: 'background: #8a9a1a; border: 1px solid #55610f;',
      },
    },
    {
      key: 'PRODUCING_FIELD',
      label: 'PRODUCING_FIELD',
      endpoint: '/api/layers/producing-field',
      sourceId: 'producing-field-source',
      mapLayerId: 'producing-field-layer',
      geometryType: 'fill',
      popupTitle: 'Producing Field',
      popupFields: [
        { key: 'field_name', label: 'field_name' },
        { key: 'basin', label: 'basin' },
        { key: 'operator', label: 'operator' },
        { key: 'validity', label: 'validity' },
        { key: 'fields_nel', label: 'fields_nel' },
      ],
      paint: {
        'fill-color': '#f2a3a3',
        'fill-opacity': 0.82,
        'fill-outline-color': '#c97f7f',
      },
      legend: {
        type: 'single',
        label: 'PRODUCING_FIELD',
        swatchStyle: 'background: #f2a3a3; border: 1px solid #c97f7f;',
      },
    },
    {
      key: 'CBM_BLOCK',
      label: 'CBM_BLOCK',
      endpoint: '/api/layers/cbm-block',
      sourceId: 'cbm-block-source',
      mapLayerId: 'cbm-block-layer',
      geometryType: 'fill',
      popupTitle: 'CBM Block',
      popupFields: [
        { key: 'cbm_block', label: 'cbm_block' },
        { key: 'basin_name', label: 'basin_name' },
        { key: 'state', label: 'state' },
        { key: 'operator', label: 'operator' },
        { key: 'cbm_round', label: 'cbm_round' },
        { key: 'status', label: 'status' },
        { key: 'validity', label: 'validity' },
      ],
      paint: {
        'fill-color': '#c7c7c7',
        'fill-opacity': 0.82,
        'fill-outline-color': '#6b7280',
      },
      legend: {
        type: 'single',
        label: 'CBM_BLOCK',
        swatchStyle: 'background: #c7c7c7; border: 1px solid #6b7280;',
      },
    },
    {
      key: 'DSF_BLOCKS',
      label: 'DSF_BLOCKS',
      endpoint: '/api/layers/dsf-blocks',
      sourceId: 'dsf-blocks-source',
      mapLayerId: 'dsf-blocks-layer',
      geometryType: 'fill',
      popupTitle: 'DSF Blocks',
      popupFields: [
        { key: 'dsf_name', label: 'dsf_name' },
        { key: 'block_name', label: 'block_name' },
        { key: 'basin_name', label: 'basin_name' },
        { key: 'basinal_ar', label: 'basinal_ar' },
        { key: 'operator', label: 'operator' },
        { key: 'bid_round', label: 'bid_round' },
        { key: 'validity', label: 'validity' },
      ],
      paint: {
        'fill-color': '#6bba17',
        'fill-opacity': 0.82,
        'fill-outline-color': '#2f6f0f',
      },
      legend: {
        type: 'single',
        label: 'DSF_BLOCKS',
        swatchStyle: 'background: #6bba17; border: 1px solid #2f6f0f;',
      },
    },
    {
      key: 'OALP_BLOCK',
      label: 'OALP_BLOCK',
      endpoint: '/api/layers/oalp-block',
      sourceId: 'oalp-block-source',
      mapLayerId: 'oalp-block-layer',
      geometryType: 'fill',
      popupTitle: 'OALP Block',
      popupFields: [
        { key: 'block_name', label: 'block_name' },
        { key: 'basin_name', label: 'basin_name' },
        { key: 'category', label: 'category' },
        { key: 'basinal_ar', label: 'basinal_ar' },
        { key: 'operator', label: 'operator' },
        { key: 'bid_round', label: 'bid_round' },
      ],
      paint: {
        'fill-color': '#e1a81b',
        'fill-opacity': 0.82,
        'fill-outline-color': '#a16a00',
      },
      legend: {
        type: 'single',
        label: 'OALP_BLOCK',
        swatchStyle: 'background: #e1a81b; border: 1px solid #a16a00;',
      },
    },
    {
      key: 'DEGREE_1X1',
      label: 'DEGREE_1X1',
      endpoint: '/api/layers/degree',
      sourceId: 'degree-source',
      mapLayerId: 'degree-layer',
      geometryType: 'line',
      popupTitle: 'Degree Grid',
      popupFields: [{ key: 'grid_id', label: 'grid_id' }],
      paint: {
        'line-color': '#b100a8',
        'line-width': ['interpolate', ['linear'], ['zoom'], 4, 0.35, 7, 0.55, 10, 0.9, 13, 1.3, 15, 1.8],
        'line-opacity': 1,
      },
      legend: {
        type: 'single',
        label: 'DEGREE_1X1',
        swatchStyle: 'border: 2px solid #b100a8; background: transparent;',
      },
    },
    {
      key: 'SEDIMENTARY_BASIN',
      label: 'SEDIMENTARY_BASIN',
      endpoint: '/api/layers/sedimentary-basin',
      sourceId: 'sedimentary-basin-source',
      mapLayerId: 'sedimentary-basin-layer',
      geometryType: 'fill',
      popupTitle: 'Sedimentary Basin',
      popupFields: [
        { key: 'basin_name', label: 'basin_name' },
        { key: 'category', label: 'category' },
      ],
      paint: {
        'fill-color': [
          'match',
          ['get', 'category'],
          'CATEGORY-I',
          '#d9f5cf',
          'CATEGORY-II',
          '#fde68a',
          'CATEGORY-III',
          '#f9d5ec',
          '#e2e8f0',
        ],
        'fill-opacity': 0.75,
        'fill-outline-color': '#2f7d32',
      },
      legend: {
        type: 'group',
        label: 'SEDIMENTARY_BASIN',
        items: [
          { label: 'CATEGORY-I', swatchStyle: 'background: #d9f5cf; border: 1px solid #a3b18a;' },
          { label: 'CATEGORY-II', swatchStyle: 'background: #fde68a; border: 1px solid #d4a017;' },
          { label: 'CATEGORY-III', swatchStyle: 'background: #f9d5ec; border: 1px solid #d48ab6;' },
        ],
      },
    },
  ];

  const state = {
    map: null,
    basemaps: [],
    activeBasemapFile: null,
    layerData: new Map(),
    degreeFitDone: false,
  };

  function ensurePmtilesProtocol() {
    if (ensurePmtilesProtocol.done) return;
    const protocol = new window.pmtiles.Protocol();
    window.maplibregl.addProtocol('pmtiles', protocol.tile);
    ensurePmtilesProtocol.done = true;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => {
      switch (ch) {
        case '&':
          return '&amp;';
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '"':
          return '&quot;';
        case "'":
          return '&#39;';
        default:
          return ch;
      }
    });
  }

  function getLayerConfigByKey(key) {
    return LAYER_CONFIGS.find((layer) => layer.key === key) || null;
  }

  function getLayerConfigByMapLayerId(mapLayerId) {
    return LAYER_CONFIGS.find((layer) => layer.mapLayerId === mapLayerId) || null;
  }

  function prettyFromFileName(fileName) {
    const stem = fileName.replace(/\.pmtiles$/i, '');
    const cleaned = stem.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!cleaned) return stem || fileName;
    return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  function getBasemapUrl(fileName) {
    return `${window.location.origin}/pmtiles/${encodeURIComponent(fileName)}`;
  }

  function createBlankStyle() {
    return {
      version: 8,
      name: 'Blank',
      sources: {},
      layers: [
        {
          id: 'background',
          type: 'background',
          paint: {
            'background-color': '#f8fafc',
          },
        },
      ],
    };
  }

  function createBasemapStyle(fileName) {
    if (!fileName || !window.basemaps?.layers || !window.basemaps?.namedFlavor) {
      return createBlankStyle();
    }

    const flavor = window.basemaps.namedFlavor('light');

    return {
      version: 8,
      glyphs: '/assets/fonts/{fontstack}/{range}.pbf',
      sprite: `${window.location.origin}/assets/sprites/v4/light`,
      sources: {
        protomaps: {
          type: 'vector',
          url: `pmtiles://${getBasemapUrl(fileName)}`,
          attribution:
            '<a href="https://protomaps.com">Protomaps</a> © <a href="https://openstreetmap.org">OpenStreetMap</a>',
        },
      },
      layers: window.basemaps.layers('protomaps', flavor, { lang: 'en' }),
    };
  }

  function buildMap(initialBasemapFile) {
    const map = new window.maplibregl.Map({
      container: 'map-pane',
      style: createBasemapStyle(initialBasemapFile),
      center: DEFAULT_VIEW.center,
      zoom: DEFAULT_VIEW.zoom,
      attributionControl: false,
    });

    map.addControl(
      new window.maplibregl.NavigationControl({
        showCompass: false,
      }),
      'bottom-right'
    );

    map.addControl(new window.maplibregl.AttributionControl({ compact: true }), 'bottom-left');

    try {
      map.addControl(
        new window.maplibregl.GeolocateControl({
          positionOptions: { enableHighAccuracy: true },
          trackUserLocation: true,
          showUserHeading: true,
        }),
        'bottom-right'
      );
    } catch {
      // optional
    }

    map.on('click', handleMapClick);
    map.on('mousemove', handleMapMouseMove);
    map.on('mouseleave', () => {
      if (state.map) state.map.getCanvas().style.cursor = '';
    });

    const mapPane = document.getElementById('map-pane');
    if (window.ResizeObserver && mapPane) {
      const observer = new ResizeObserver(() => map.resize());
      observer.observe(mapPane);
    } else {
      window.addEventListener('resize', () => map.resize());
    }

    return map;
  }

  const requestCache = new Map();
  const requestInFlight = new Map();
  const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

  async function fetchJson(url, maxRetries = 3) {
    const cacheKey = url;
    const now = Date.now();

    // Return cached result if available
    if (requestCache.has(cacheKey)) {
      const { data, timestamp } = requestCache.get(cacheKey);
      if (now - timestamp < CACHE_TTL) {
        return data;
      }
      requestCache.delete(cacheKey);
    }

    // Return existing request if one is in flight (deduplication)
    if (requestInFlight.has(cacheKey)) {
      return requestInFlight.get(cacheKey);
    }

    // Create request with retry logic
    const requestPromise = (async () => {
      let lastError;
      
      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${url}`);
          }
          const data = await response.json();
          
          // Cache on success
          requestCache.set(cacheKey, { data, timestamp: now });
          return data;
        } catch (error) {
          lastError = error;
          if (attempt < maxRetries - 1) {
            // Exponential backoff: 1s, 2s, 4s
            const delay = Math.min(1000 * Math.pow(2, attempt), 5000);
            await new Promise(resolve => setTimeout(resolve, delay));
          }
        }
      }
      
      throw lastError;
    })();

    // Store in-flight request
    requestInFlight.set(cacheKey, requestPromise);

    try {
      const result = await requestPromise;
      return result;
    } finally {
      requestInFlight.delete(cacheKey);
    }
  }

  async function fetchBasemaps() {
    return fetchJson('/api/basemaps');
  }

  async function fetchLayerData(layer) {
    return fetchJson(layer.endpoint);
  }

  function renderLayerList() {
    const layerList = document.getElementById('layer-list');
    if (!layerList) return;

    layerList.innerHTML = LAYER_CONFIGS.map((layer) => `
      <li class="layer-row" data-layer-key="${layer.key}">
        <button
          type="button"
          class="layer-drag"
          aria-label="Drag layer"
          data-tippy-content="Drag to reorder"
        >
          <i data-lucide="grip-vertical" class="h-4 w-4"></i>
        </button>

        <label class="flex min-w-0 flex-1 items-center gap-3">
          <input
            type="checkbox"
            class="layer-visibility h-4 w-4 rounded border-slate-300"
            checked
          />
          <span class="min-w-0 truncate font-medium text-slate-800">${escapeHtml(layer.label)}</span>
        </label>

        <label class="flex min-w-[8.5rem] flex-col gap-1 text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">
          Opacity
          <input
            type="range"
            class="layer-opacity w-full accent-slate-700"
            min="0"
            max="100"
            value="100"
          />
        </label>
      </li>
    `).join('');
  }

  function renderLegend() {
    const legend = document.getElementById('legend');
    if (!legend) return;

    legend.innerHTML = LAYER_CONFIGS.map((layer) => {
      if (layer.legend?.type === 'group') {
        const items = layer.legend.items.map((item) => `
          <div class="flex items-center gap-2 pl-5 text-[0.72rem] text-slate-700">
            <span class="h-3 w-3 shrink-0 rounded-sm" style="${escapeHtml(item.swatchStyle)}"></span>
            <span class="truncate">${escapeHtml(item.label)}</span>
          </div>
        `).join('');

        return `
          <section class="rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2">
            <div class="text-[0.63rem] font-semibold uppercase tracking-[0.22em] text-slate-600">
              ${escapeHtml(layer.legend.label)}
            </div>
            <div class="mt-2 space-y-2">
              ${items}
            </div>
          </section>
        `;
      }

      return `
        <section class="rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2">
          <div class="flex items-center gap-2 text-[0.72rem] text-slate-700">
            <span class="h-3 w-3 shrink-0 rounded-sm" style="${escapeHtml(layer.legend.swatchStyle)}"></span>
            <span class="truncate font-medium">${escapeHtml(layer.legend.label)}</span>
          </div>
        </section>
      `;
    }).join('');
  }

  function populateBasemapSelect(basemaps) {
    const select = document.getElementById('basemap-select');
    if (!select) return;

    select.innerHTML = '';

    if (!basemaps.length) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = 'No PMTiles files found';
      option.selected = true;
      option.disabled = true;
      select.appendChild(option);
      select.disabled = true;
      return;
    }

    select.disabled = false;

    for (const basemap of basemaps) {
      const option = document.createElement('option');
      option.value = basemap.file;
      option.textContent = basemap.name || prettyFromFileName(basemap.file);
      select.appendChild(option);
    }

    select.value = basemaps[0].file;

    select.addEventListener('change', async () => {
      await switchBasemap(select.value);
    });
  }

  function bindSidebarEvents() {
    const layerList = document.getElementById('layer-list');
    if (!layerList) return;

    layerList.addEventListener('change', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;

      const row = target.closest('[data-layer-key]');
      if (!row) return;

      const layerKey = row.getAttribute('data-layer-key');
      if (!layerKey) return;

      if (target.classList.contains('layer-visibility')) {
        syncLayerVisibility(layerKey);
      }
    });

    layerList.addEventListener('input', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;

      const row = target.closest('[data-layer-key]');
      if (!row) return;

      const layerKey = row.getAttribute('data-layer-key');
      if (!layerKey) return;

      if (target.classList.contains('layer-opacity')) {
        syncLayerOpacity(layerKey);
      }
    });
  }

  function getLayerControls(layerKey) {
    const row = document.querySelector(`[data-layer-key="${layerKey}"]`);
    if (!row) return null;

    const checkbox = row.querySelector('.layer-visibility');
    const range = row.querySelector('.layer-opacity');

    return { row, checkbox, range };
  }

  function getSidebarLayerOrder() {
    const layerList = document.getElementById('layer-list');
    if (!layerList) return [];

    return [...layerList.querySelectorAll('[data-layer-key]')]
      .map((row) => row.getAttribute('data-layer-key'))
      .filter(Boolean);
  }

  function applyLayerOrderFromSidebar() {
    if (!state.map) return;

    const orderedKeys = getSidebarLayerOrder();
    const orderedLayerIds = orderedKeys
      .map((key) => getLayerConfigByKey(key))
      .filter(Boolean)
      .map((layer) => layer.mapLayerId)
      .reverse();

    for (const layerId of orderedLayerIds) {
      if (state.map.getLayer(layerId)) {
        state.map.moveLayer(layerId);
      }
    }
  }

  function syncLayerVisibility(layerKey) {
    const layer = getLayerConfigByKey(layerKey);
    const controls = getLayerControls(layerKey);
    if (!layer || !controls?.checkbox || !state.map?.getLayer(layer.mapLayerId)) return;

    state.map.setLayoutProperty(
      layer.mapLayerId,
      'visibility',
      controls.checkbox.checked ? 'visible' : 'none'
    );
  }

  function syncLayerOpacity(layerKey) {
    const layer = getLayerConfigByKey(layerKey);
    const controls = getLayerControls(layerKey);
    if (!layer || !controls?.range || !state.map?.getLayer(layer.mapLayerId)) return;

    const opacity = Math.max(0, Math.min(1, Number(controls.range.value) / 100));

    if (layer.geometryType === 'line') {
      state.map.setPaintProperty(layer.mapLayerId, 'line-opacity', opacity);
      return;
    }

    state.map.setPaintProperty(layer.mapLayerId, 'fill-opacity', opacity);
  }

  function syncAllLayerStates() {
    for (const layer of LAYER_CONFIGS) {
      syncLayerVisibility(layer.key);
      syncLayerOpacity(layer.key);
    }
  }

  function buildOverlayLayersIfMissing() {
    if (!state.map) return;

    for (const layer of LAYER_CONFIGS) {
      if (!state.map.getSource(layer.sourceId)) {
        state.map.addSource(layer.sourceId, {
          type: 'geojson',
          data: state.layerData.get(layer.key) || EMPTY_FEATURE_COLLECTION,
        });
      }

      if (!state.map.getLayer(layer.mapLayerId)) {
        state.map.addLayer({
          id: layer.mapLayerId,
          type: layer.geometryType,
          source: layer.sourceId,
          paint: layer.paint,
        });
      }
    }

    applyLayerOrderFromSidebar();
    syncAllLayerStates();
  }

  function formatValue(value) {
    if (value === null || value === undefined || value === '') return 'N/A';
    return String(value);
  }

  function buildPopupHtml(layer, feature, lngLat) {
    const title = escapeHtml(layer.popupTitle);
    const fieldsHtml = layer.popupFields
      .map((field) => {
        const value = formatValue(feature?.properties?.[field.key]);
        return `
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 6px;">
            <div style="font-weight:700; color:#334155;">${escapeHtml(field.label)}</div>
            <div style="color:#0f172a;">${escapeHtml(value)}</div>
          </div>
        `;
      })
      .join('');

    const coordinates = `${lngLat.lng.toFixed(5)}, ${lngLat.lat.toFixed(5)}`;

    return `
      <div style="min-width: 260px; font: 14px/1.45 system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a;">
        <div style="font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #475569; margin-bottom: 10px;">
          ${title}
        </div>
        <div style="margin-bottom: 8px;">
          ${fieldsHtml}
        </div>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <div style="font-weight:700; color:#334155;">coordinates</div>
          <div style="color:#0f172a;">${escapeHtml(coordinates)}</div>
        </div>
      </div>
    `;
  }

  function handleMapClick(event) {
    if (!state.map) return;

    const layerIds = LAYER_CONFIGS.map((layer) => layer.mapLayerId);
    const features = state.map.queryRenderedFeatures(event.point, { layers: layerIds });

    if (!features.length) return;

    const feature = features[0];
    const layer = getLayerConfigByMapLayerId(feature.layer.id);
    if (!layer) return;

    new window.maplibregl.Popup({
      closeButton: true,
      closeOnClick: true,
      maxWidth: '300px',
    })
      .setLngLat(event.lngLat)
      .setHTML(buildPopupHtml(layer, feature, event.lngLat))
      .addTo(state.map);
  }

  function handleMapMouseMove(event) {
    if (!state.map) return;

    const layerIds = LAYER_CONFIGS.map((layer) => layer.mapLayerId);
    const features = state.map.queryRenderedFeatures(event.point, { layers: layerIds });
    state.map.getCanvas().style.cursor = features.length ? 'pointer' : '';
  }

  function computeGeoJsonBounds(geojson) {
    const bounds = new window.maplibregl.LngLatBounds();

    let hasPoint = false;

    function visitCoords(coords) {
      if (!Array.isArray(coords)) return;

      if (
        coords.length >= 2 &&
        typeof coords[0] === 'number' &&
        typeof coords[1] === 'number'
      ) {
        const lng = Number(coords[0]);
        const lat = Number(coords[1]);

        if (
          Number.isFinite(lng) &&
          Number.isFinite(lat) &&
          lng >= -180 &&
          lng <= 180 &&
          lat >= -90 &&
          lat <= 90
        ) {
          bounds.extend([lng, lat]);
          hasPoint = true;
        }

        return;
      }

      coords.forEach(visitCoords);
    }

    if (geojson?.features) {
      geojson.features.forEach(feature => {
        visitCoords(feature.geometry?.coordinates);
      });
    }

    return hasPoint ? bounds : null;
  }

  function setLayerData(layerKey, geojson) {
    state.layerData.set(layerKey, geojson);

    const layer = getLayerConfigByKey(layerKey);
    if (!layer || !state.map?.getSource(layer.sourceId)) return;

    state.map.getSource(layer.sourceId).setData(geojson);

    if (layerKey === 'DEGREE_1X1' && !state.degreeFitDone) {
      const bounds = computeGeoJsonBounds(geojson);
      if (bounds) {
        state.map.fitBounds(bounds, {
          padding: 40,
          duration: 0,
          maxZoom: 7,
        });
        state.degreeFitDone = true;
      }
    }
  }

  async function loadAllLayers() {
    const results = await Promise.allSettled(
      LAYER_CONFIGS.map(async (layer) => {
        try {
          const geojson = await fetchLayerData(layer);
          setLayerData(layer.key, geojson);
        } catch (error) {
          console.error(`Failed to fetch ${layer.key} (retries exhausted):`, error.message);
          state.layerData.set(layer.key, EMPTY_FEATURE_COLLECTION);
        }
      })
    );

    // Log summary
    const failed = results.filter(r => r.status === 'rejected').length;
    if (failed > 0) {
      console.warn(`${failed} layer(s) failed to load`);
    }
  }

  async function switchBasemap(fileName) {
    if (!state.map || !fileName || state.activeBasemapFile === fileName) return;

    state.activeBasemapFile = fileName;
    state.map.setStyle(createBasemapStyle(fileName));

    state.map.once('style.load', () => {
      buildOverlayLayersIfMissing();

      for (const layer of LAYER_CONFIGS) {
        const geojson = state.layerData.get(layer.key);
        if (geojson && state.map.getSource(layer.sourceId)) {
          state.map.getSource(layer.sourceId).setData(geojson);
        }
      }

      applyLayerOrderFromSidebar();
      syncAllLayerStates();
    });
  }

  function initUiHelpers() {
    if (window.lucide?.createIcons) {
      window.lucide.createIcons();
    }

    if (window.tippy) {
      window.tippy('[data-tippy-content]', {
        animation: 'shift-away',
        arrow: true,
        placement: 'top',
        theme: 'light-border',
      });
    }

    const sidebar = document.getElementById('sidebar');
    const mapPane = document.getElementById('map-pane');
    const layerList = document.getElementById('layer-list');

    if (window.Split && sidebar && mapPane) {
      window.Split([sidebar, mapPane], {
        sizes: [30, 70],
        minSize: [320, 480],
        gutterSize: 14,
        cursor: 'col-resize',
      });
    }

    if (window.Sortable && layerList) {
      window.Sortable.create(layerList, {
        animation: 160,
        handle: '.layer-drag',
        ghostClass: 'opacity-50',
        chosenClass: 'ring-2',
        onEnd: () => {
          applyLayerOrderFromSidebar();
        },
      });
    }
  }

  function populateSidebar() {
    renderLayerList();
    renderLegend();
    bindSidebarEvents();
  }

  async function bootstrap() {
    try {
      ensurePmtilesProtocol();
      populateSidebar();
      initUiHelpers();

      let basemaps = [];
      try {
        basemaps = await fetchBasemaps();
      } catch (error) {
        console.warn('Failed to load basemaps:', error.message);
      }
      state.basemaps = basemaps;

      populateBasemapSelect(basemaps);

      const initialBasemapFile = basemaps[0]?.file || null;
      state.activeBasemapFile = initialBasemapFile;
      state.map = buildMap(initialBasemapFile);

      state.map.once('load', async () => {
        buildOverlayLayersIfMissing();
        await loadAllLayers();
        applyLayerOrderFromSidebar();
        syncAllLayerStates();
      });

      state.map.on('error', (error) => {
        console.error('Map error:', error);
      });
    } catch (error) {
      console.error('Bootstrap failed:', error.message);
      document.body.innerHTML = '<div style="padding: 20px; color: red;"><h1>Error</h1><p>Failed to initialize dashboard. Check console for details.</p></div>';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    bootstrap().catch((error) => {
      console.error(error);
    });
  });
})();