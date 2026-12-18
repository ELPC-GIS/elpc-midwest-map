/* ELPC Midwest impact map: standalone Leaflet site.
   Styling, zoom ranges, labels and popups come from config.js (translated from the ArcGIS Online web map).
   Data comes from data/*.geojson. No ArcGIS account or API key is needed.

   How clicks work: every layer is drawn without its own click handling. One map-level click handler finds
   every visible feature under the pointer (points, lines and areas, top layer first) and shows them in one
   popup you can page through, like ArcGIS. This is what lets areas underneath other layers be clicked.

   Speed: point symbols are drawn as pictures on a canvas (one per layer) instead of thousands of separate
   page elements, and zoom-dependent sizes are only recalculated for layers that are on screen. */
(function () {
  'use strict';
  const C = window.ELPC_CONFIG;
  const GROUPS = ['Regional', 'Illinois', 'Indiana', 'Iowa', 'Michigan', 'Ohio', 'Wisconsin', 'Context'];
  const HEAVY = new Set(['IL004_Wetlands', 'IL006_Rail_Network_1', 'IL006_Rail_Network_2', 'IL006_Rail_Network_3', 'IL007_Bus_Routes',
                         'Regional_Amtrak_Rail']);   // drawn on a canvas: many vertices, so a page element per line is slow

  // Faster screen positions for lines and areas. Leaflet recomputes every vertex's Web Mercator position (with
  // trigonometry) at every zoom step; here each vertex's position on the zoom-0 world is worked out once and cached,
  // and a zoom step only multiplies it. The result is identical, it just skips the repeated maths.
  L.Polyline.include({
    _projectLatlngs(latlngs, result, projectedBounds) {
      const len = latlngs.length;
      if (!len) return;
      if (!(latlngs[0] instanceof L.LatLng)) { for (let i = 0; i < len; i++) this._projectLatlngs(latlngs[i], result, projectedBounds); return; }
      const map = this._map, W = map.options.crs.scale(map._zoom), o = map.getPixelOrigin(), ring = new Array(len);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i < len; i++) {
        const ll = latlngs[i];
        let u = ll._u;
        if (!u) {
          const s = Math.sin(Math.max(-85.0511287798, Math.min(85.0511287798, ll.lat)) * Math.PI / 180);
          u = ll._u = [ll.lng / 360 + 0.5, 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)];
        }
        const x = Math.round(u[0] * W) - o.x, y = Math.round(u[1] * W) - o.y;
        ring[i] = new L.Point(x, y);
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
      projectedBounds.extend([x0, y0]); projectedBounds.extend([x1, y1]);
      result.push(ring);
    }
  });
  // Shapes far outside the view (more than half a screen away) are not positioned at all until they come near,
  // which matters for long lines such as Amtrak routes that cross the whole region.
  const baseProject = L.Polyline.prototype._project, baseUpdate = L.Polyline.prototype._update;
  let nearView = null, nearKey = '';
  function near(map) {
    const c = map.getCenter(), key = map._zoom + '|' + c.lat + '|' + c.lng + '|' + map.getSize().x;
    if (key !== nearKey) { nearKey = key; nearView = map.getBounds().pad(0.5); }
    return nearView;
  }
  L.Polyline.include({
    _project() {
      if (this._map && this._bounds.isValid() && !near(this._map).intersects(this._bounds)) { this._far = true; return; }
      this._far = false;
      baseProject.call(this);
    },
    _update() {
      if (!this._map) return;
      if (this._far) {
        if (!near(this._map).intersects(this._bounds)) { this._parts = []; this._updatePath(); return; }
        this._far = false; baseProject.call(this);
      }
      baseUpdate.call(this);
    }
  });
  const EPS = 0.05;
  const TOUCH = !!(window.matchMedia && window.matchMedia('(hover: none)').matches);
  const HOME = C.initialBounds;
  const CFG_BY_ID = Object.fromEntries(C.layers.map(l => [l.id, l]));
  let STRINGS = null, stringsReady = null;

  // ---------- map + basemap ----------
  const map = L.map('map', { zoomControl: false, minZoom: 4, maxZoom: 18, zoomSnap: 0.25, preferCanvas: false,
    fadeAnimation: false });   // without this, label tiles from the previous zoom level can linger and double the place names
  L.control.zoom({ position: 'topleft' }).addTo(map);
  map.createPane('refLabels').style.zIndex = 590;
  map.getPane('refLabels').style.pointerEvents = 'none';
  map.createPane('hl').style.zIndex = 640;          // outline of the selected feature
  map.getPane('hl').style.pointerEvents = 'none';
  map.createPane('ourLabels').style.zIndex = 650;
  map.getPane('ourLabels').style.pointerEvents = 'none';
  // Esri World Light Gray Canvas (free, no API key). CARTO's tiles now require a key.
  const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
  const attr = 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community';
  L.tileLayer(esri + 'World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', { attribution: attr, maxZoom: 18, maxNativeZoom: 16 }).addTo(map);
  L.tileLayer(esri + 'World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { pane: 'refLabels', maxZoom: 18, maxNativeZoom: 16 }).addTo(map);
  // Layers switch on and off by ArcGIS zoom level: like ArcGIS Online, a layer shows when its scale range covers
  // the nearest whole level. Checking the exact (fractional) zoom left a blank band between the statewide layer
  // and the next layers, and showed the Illinois data-center layer together with the closer-in layers.
  const lod = z => Math.round(z);
  function fitZoom(cfg, z) {   // nearest zoom at which this layer is on
    if (cfg.minZoom != null) z = Math.max(z, Math.ceil(cfg.minZoom - EPS));
    if (cfg.maxZoom != null) z = Math.min(z, Math.floor(cfg.maxZoom + EPS));
    return z;
  }
  const HOME_MAXZ = 6.25;   // the statewide layer's last level (6); 6.5 and up counts as level 7
  function homeView() {
    const b = L.latLngBounds(HOME), z = Math.min(map.getBoundsZoom(b, false, L.point(20, 20)), HOME_MAXZ);
    return { center: b.getCenter(), z };
  }
  { const h = homeView(); map.setView(h.center, h.z, { animate: false }); }
  // The address bar follows the view (#map=zoom/lat/lng), so a link copied from it opens the same place.
  (function () {
    const m = /^#map=([\d.]+)\/(-?[\d.]+)\/(-?[\d.]+)$/.exec(location.hash);
    if (m && +m[1] >= 4 && +m[1] <= 18) map.setView([+m[2], +m[3]], +m[1], { animate: false });
    let t = null;
    map.on('moveend', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const c = map.getCenter();
        try { history.replaceState(null, '', `#map=${map.getZoom()}/${c.lat.toFixed(4)}/${c.lng.toFixed(4)}`); } catch (e) { /* not allowed here */ }
      }, 400);
    });
  })();

  // "Home" button under the zoom buttons
  const HomeCtl = L.Control.extend({
    options: { position: 'topleft' },
    onAdd() {
      const b = L.DomUtil.create('a', 'leaflet-bar home-btn');
      b.href = '#'; b.title = 'Show the whole region'; b.setAttribute('role', 'button'); b.setAttribute('aria-label', 'Show the whole region');
      b.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z" fill="currentColor"/></svg>';
      L.DomEvent.disableClickPropagation(b);
      L.DomEvent.on(b, 'click', e => { L.DomEvent.preventDefault(e); map.closePopup(); const h = homeView(); map.flyTo(h.center, h.z, { duration: 0.8 }); });
      return b;
    }
  });
  new HomeCtl().addTo(map);

  // ---------- helpers ----------
  function rgba(s) {   // "rgba(r,g,b,a)" -> {c:'rgb(r,g,b)', a}
    if (!s) return { c: 'none', a: 0 };
    const m = s.match(/rgba\((\d+),(\d+),(\d+),([\d.]+)\)/);
    return m ? { c: `rgb(${m[1]},${m[2]},${m[3]})`, a: +m[4] } : { c: s, a: 1 };
  }
  function interp(stops, z) {   // stops: [[zoom, size], ...]
    const s = stops.slice().sort((a, b) => a[0] - b[0]);
    if (z <= s[0][0]) return s[0][1];
    if (z >= s[s.length - 1][0]) return s[s.length - 1][1];
    for (let i = 0; i < s.length - 1; i++) {
      if (z >= s[i][0] && z <= s[i + 1][0]) return s[i][1] + (s[i + 1][1] - s[i][1]) * (z - s[i][0]) / (s[i + 1][0] - s[i][0]);
    }
    return s[0][1];
  }
  function inRange(minZ, maxZ, z) {
    return (minZ == null || z >= minZ - EPS) && (maxZ == null || z <= maxZ + EPS);
  }
  function prop(p, k) {
    const v = p[k];
    if (v && typeof v === 'object' && 's' in v) return STRINGS[v.s];
    return v;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { /* private mode */ } return null; }

  // Web Mercator pixel position at zoom z (the same maths Leaflet uses, without creating objects)
  function proj(lng, lat, W) {
    const s = Math.sin(Math.max(-85.05, Math.min(85.05, lat)) * Math.PI / 180);
    return [(lng + 180) / 360 * W, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * W];
  }
  function segDist2(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
    let t = L2 ? ((px - ax) * dx + (py - ay) * dy) / L2 : 0;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = ax + t * dx - px, ey = ay + t * dy - py;
    return ex * ex + ey * ey;
  }
  function ringContains(ring, x, y) {   // ring: [[lng,lat],...]
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  function geomContains(g, x, y) {   // even-odd over every ring handles holes and multi-part shapes
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
    let inside = false;
    for (const poly of polys) for (const ring of poly) if (ringContains(ring, x, y)) inside = !inside;
    return inside;
  }
  function bboxOf(g) {
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    (function walk(x) {
      if (typeof x[0] === 'number') { if (x[0] < a) a = x[0]; if (x[0] > c) c = x[0]; if (x[1] < b) b = x[1]; if (x[1] > d) d = x[1]; }
      else for (const y of x) walk(y);
    })(g.coordinates);
    return [a, b, c, d];
  }

  // hatch patterns live in one hidden SVG and are referenced by id from every layer
  const defs = document.querySelector('#patterns defs');
  function hatchId(cfgId, h) {
    const id = 'hatch-' + cfgId;
    if (!document.getElementById(id)) {
      const c = rgba(h.color);
      defs.insertAdjacentHTML('beforeend',
        `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${h.sep}" height="${h.sep}" patternTransform="rotate(${-h.angle})">` +
        `<line x1="0" y1="${h.sep / 2}" x2="${h.sep}" y2="${h.sep / 2}" stroke="${c.c}" stroke-opacity="${c.a}" stroke-width="${h.width}"/></pattern>`);
    }
    return id;
  }

  // ---------- symbology ----------
  function symbolFor(cfg, p) {
    const r = cfg.renderer;
    if (r.type === 'simple') return r.symbol;
    if (r.type === 'unique') {
      const v = r.values[String(prop(p, r.field))];
      return v ? v.symbol : r.default;
    }
    if (r.type === 'classBreaks') {
      const val = +prop(p, r.field);
      return (r.breaks.find(b => val <= b.max) || r.breaks[r.breaks.length - 1]).symbol;
    }
  }
  // ArcGIS size-by-scale sets a line symbol's overall size; multi-part symbols (railroad) scale proportionally
  function lineFactor(cfg, s, z) {
    const r = cfg.renderer; if (!r.scaleSize) return 1;
    const nominal = Math.max(s.stroke.width, s.ties ? s.ties.length : 0);
    return interp(r.scaleSize, z) / nominal;
  }
  function pathStyle(cfg, s, z) {
    if (!s) return { stroke: false, fill: false };
    const r = cfg.renderer;
    if (s.kind === 'poly') {
      const f = rgba(s.fill), st = s.stroke ? rgba(s.stroke.color) : { c: 'none', a: 0 };
      let w = s.stroke ? s.stroke.width : 0;
      if (r.scaleOutline) w = interp(r.scaleOutline, z);
      const o = { fill: true, fillColor: f.c, fillOpacity: f.a, stroke: w > 0 && st.a > 0, color: st.c, opacity: st.a, weight: w,
                  dashArray: s.stroke && s.stroke.dash ? s.stroke.dash.join(' ') : null };
      if (s.hatch) { o.fillColor = `url(#${hatchId(cfg.id, s.hatch)})`; o.fillOpacity = 1; }
      return o;
    }
    if (s.kind === 'line') {
      const st = rgba(s.stroke.color);
      const w = s.stroke.width * lineFactor(cfg, s, z);
      return { color: st.c, opacity: st.a, weight: w, dashArray: s.stroke.dash ? s.stroke.dash.join(' ') : null, lineCap: 'round', lineJoin: 'round' };
    }
    return {};
  }
  function tieStyle(cfg, s, z) {
    const t = s.ties, c = rgba(t.color), k = lineFactor(cfg, s, z);
    return { color: c.c, opacity: c.a, weight: t.length * k, lineCap: 'butt',
             dashArray: `${(t.width * k).toFixed(2)} ${((t.spacing - t.width) * k).toFixed(2)}` };
  }
  function iconPx(cfg, s, p, z) {   // on-screen size of a point symbol
    const r = cfg.renderer; let nominal = s.base;
    if (r.propSize) {
      const ps = r.propSize, v = +prop(p, ps.field) || 0;
      const lo = interp(ps.minSize, z), hi = interp(ps.maxSize, z);
      nominal = lo + Math.max(0, Math.min(1, (v - ps.minData) / (ps.maxData - ps.minData))) * (hi - lo);
    } else if (r.scaleSize) nominal = interp(r.scaleSize, z);
    return Math.max(4, s.size * nominal / s.base);
  }

  // Point symbols as pictures, decoded once and drawn on a canvas
  const IMG = new Map();
  function imgFor(svg) {
    let im = IMG.get(svg);
    if (!im) {
      im = new Image();
      // a fixed pixel size lets every browser rasterise the SVG sharply before it is scaled down
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg width="128" height="128" '));
      IMG.set(svg, im);
    }
    return im;
  }
  const allPointSymbols = [];
  for (const cfg of C.layers) {
    const r = cfg.renderer;
    [r.symbol, r.default, ...(r.values ? Object.values(r.values).map(v => v.symbol) : []), ...(r.breaks ? r.breaks.map(b => b.symbol) : [])]
      .forEach(s => { if (s && s.kind === 'point') allPointSymbols.push(s); });
  }
  const imagesReady = Promise.all(allPointSymbols.map(s => {
    const im = imgFor(s.svg);
    return (im.decode ? im.decode() : new Promise(r => { im.onload = r; })).catch(() => {});
  }));

  const ImgMarker = L.CircleMarker.extend({
    options: { interactive: false, stroke: false, fill: false },
    initialize(latlng, options) {
      L.CircleMarker.prototype.initialize.call(this, latlng, options);
      this._size = options.size; this._radius = options.size / 2;
    },
    setSize(px) { if (Math.abs(px - this._size) < 0.05) return this; this._size = px; return this.setRadius(px / 2); },
    _updatePath() {
      const r = this._renderer;
      if (!r._drawing || this._empty()) return;
      const s = this._size, p = this._point;
      r._ctx.drawImage(this.options.img, p.x - s / 2, p.y - s / 2, s, s);
    }
  });

  // ---------- popups (one popup lists every feature under the click) ----------
  function popupBody(cfg, p) {
    const title = cfg.popup.titleField ? prop(p, cfg.popup.titleField) : '';
    let h = (title ? `<h3>${esc(title)}</h3>` : '') + '<dl>';
    for (const [f, label] of cfg.popup.fields) {
      let v = prop(p, f);
      if (v === undefined || v === null || v === '') continue;
      if (f === 'BUS_TOTAL') v = Math.round(v);
      h += `<dt>${esc(label)}</dt><dd>${esc(v)}</dd>`;
    }
    return h + '</dl>';
  }
  const popup = L.popup({ maxWidth: Math.min(380, window.innerWidth - 40), minWidth: Math.min(280, window.innerWidth - 80),
                          autoPanPaddingTopLeft: [20, 70], autoPanPadding: [20, 20], className: 'elpc-popup' });
  let hits = [], hitIx = 0, hlLayer = null;
  function highlight(hit) {
    if (hlLayer) { map.removeLayer(hlLayer); hlLayer = null; }
    if (!hit) return;
    const it = hit.it, g = it.f.geometry, lyr = L.layerGroup();
    if (g && g.type !== 'Point') {
      L.geoJSON(g, { pane: 'hl', interactive: false, style: () => ({ color: '#fff', weight: 8, opacity: 0.7, fill: false }) }).addTo(lyr);
      L.geoJSON(g, { pane: 'hl', interactive: false, style: () => ({ color: '#00a3e8', weight: 3.5, opacity: 1, fill: false }) }).addTo(lyr);
    }
    if (it.kind === 'pt') L.circleMarker(it.ll, { pane: 'hl', radius: it.marker._size / 2 + 4, color: '#00a3e8', weight: 3, fill: false, interactive: false }).addTo(lyr);
    hlLayer = lyr.addTo(map);
  }
  function renderPopup() {
    const hit = hits[hitIx], cfg = hit.st.cfg;
    const el = document.createElement('div'); el.className = 'pop';
    const nav = hits.length > 1
      ? `<div class="pop-nav"><button type="button" class="prev" aria-label="Previous feature">&#8249;</button><span>${hitIx + 1} of ${hits.length}</span><button type="button" class="next" aria-label="Next feature">&#8250;</button></div>` : '';
    el.innerHTML = nav + `<div class="pop-layer">${swatch(symbolFor(cfg, hit.it.f.properties), cfg)}<span>${esc(cfg.title)}</span></div>` + popupBody(cfg, hit.it.f.properties);
    if (hits.length > 1) {
      // stop the click here: the buttons are replaced on re-render, and a click from a removed button would reach the map
      const step = d => e => { L.DomEvent.stop(e); hitIx = (hitIx + d + hits.length) % hits.length; renderPopup(); };
      L.DomEvent.on(el.querySelector('.prev'), 'click', step(-1));
      L.DomEvent.on(el.querySelector('.next'), 'click', step(1));
    }
    L.DomEvent.disableClickPropagation(el);
    popup.setContent(el);
    if (map.hasLayer(popup)) popup.update();
    highlight(hit);
  }
  function openHits(found, latlng) {
    if (!found.length) return false;
    hits = found; hitIx = 0;
    popup.setLatLng(latlng);
    renderPopup();
    popup.openOn(map);
    return true;
  }
  map.on('popupclose', () => highlight(null));

  // Find every visible feature under a map position. Top layer first; identical popups are shown once.
  function hitTest(latlng, opts) {
    opts = opts || {};
    const z = map.getZoom(), W = 256 * Math.pow(2, z), degPx = 360 / W;
    const [PX, PY] = proj(latlng.lng, latlng.lat, W);
    const x = latlng.lng, y = latlng.lat;
    const extra = TOUCH ? 8 : 0, lineTol = 5 + extra;
    const out = [];
    const states = Object.values(state).filter(st => st.loaded && map.hasLayer(st.group)).sort((a, b) => b.cfg.order - a.cfg.order);
    for (const st of states) {
      for (const it of st.items) {
        let d = null;
        if (it.kind === 'pt') {
          const tol = it.marker._size / 2 + 2 + extra, td = tol * degPx * 1.6;
          if (Math.abs(it.ll[1] - x) > td || Math.abs(it.ll[0] - y) > td) continue;
          const [qx, qy] = proj(it.ll[1], it.ll[0], W);
          const dd = Math.hypot(qx - PX, qy - PY);
          if (dd <= tol) d = dd;
        } else if (it.kind === 'line') {
          const tol = lineTol + (it.w || 0) / 2, td = tol * degPx * 1.6, b = it.bbox;
          if (x < b[0] - td || x > b[2] + td || y < b[1] - td || y > b[3] + td) continue;
          let best = Infinity;
          for (const part of it.parts) {
            for (let i = 1; i < part.length; i++) {
              const a = part[i - 1], c = part[i];
              if ((a[0] < x - td && c[0] < x - td) || (a[0] > x + td && c[0] > x + td) ||
                  (a[1] < y - td && c[1] < y - td) || (a[1] > y + td && c[1] > y + td)) continue;
              const [ax, ay] = proj(a[0], a[1], W), [cx, cy] = proj(c[0], c[1], W);
              const d2 = segDist2(PX, PY, ax, ay, cx, cy);
              if (d2 < best) best = d2;
            }
          }
          if (best <= tol * tol) d = Math.sqrt(best);
        } else if (it.kind === 'poly') {
          const b = it.bbox;
          if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) continue;
          if (geomContains(it.f.geometry, x, y)) d = 1e6;
        }
        if (d === null) continue;
        out.push({ st, it, d });
        if (opts.first) return out;
      }
    }
    out.sort((a, b) => (b.st.cfg.order - a.st.cfg.order) || (a.d - b.d));
    const seen = new Set();
    return out.filter(h => {
      const key = h.st.cfg.id + '|' + popupBody(h.st.cfg, h.it.f.properties);
      if (seen.has(key)) return false; seen.add(key); return true;
    }).slice(0, 25);
  }
  map.on('click', e => {
    if (!STRINGS) return;
    const found = hitTest(e.latlng);
    if (!openHits(found, found.length && found[0].it.kind === 'pt' ? L.latLng(found[0].it.ll) : e.latlng)) map.closePopup();
  });
  // pointer cursor over anything clickable (mouse only), checked at most once per frame
  if (!TOUCH) {
    let hoverLL = null, scheduled = false;
    map.on('mousemove', e => {
      hoverLL = e.latlng;
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        if (!hoverLL || !STRINGS || map._animatingZoom) return;
        map.getContainer().classList.toggle('hovering', hitTest(hoverLL, { first: true }).length > 0);
      });
    });
    map.on('mouseout', () => { hoverLL = null; map.getContainer().classList.remove('hovering'); });
  }

  // ---------- layer building ----------
  const state = {};   // id -> {cfg, group, loaded, items, pathParts, pointParts, labels, tiles}

  // Shared canvases. Each canvas is about 1.5 times the screen at double resolution and is rebuilt at every zoom
  // step, so a few shared ones are much faster than one per layer. Inside a shared canvas, layers are drawn in
  // their ArcGIS order (see sortShared). Their layers all have full opacity, so sharing does not change the look.
  const maxOrder = Math.max(...C.layers.map(l => l.order));
  map.createPane('sharedLines').style.zIndex = 400 + Math.max(...C.layers.filter(l => HEAVY.has(l.id) && l.id !== 'IL004_Wetlands').map(l => l.order));
  map.createPane('sharedPoints').style.zIndex = 400 + maxOrder + 1;
  const LINE_CANVAS = L.canvas({ pane: 'sharedLines', padding: 0.15 });
  const POINT_CANVAS = L.canvas({ pane: 'sharedPoints', padding: 0.15 });
  let sortQueued = false;
  function sortShared() {   // redo the drawing order after layers are added (Leaflet draws a canvas in the order layers were added)
    if (sortQueued) return;
    sortQueued = true;
    requestAnimationFrame(() => {
      sortQueued = false;
      const sts = Object.values(state).filter(st => st.loaded && map.hasLayer(st.group)).sort((a, b) => a.cfg.order - b.cfg.order);
      for (const st of sts) {
        if (st.renderer === LINE_CANVAS) for (const part of st.pathParts) part.eachLayer(l => l._map && l.bringToFront());
        for (const part of st.pointParts) part.eachLayer(l => l._map && l.bringToFront());
      }
    });
  }
  let busyCount = 0;
  function busy(d) { busyCount += d; document.getElementById('loading').hidden = busyCount <= 0; }

  function fetchJSON(url) { busy(1); return fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.json(); }).finally(() => busy(-1)); }

  function unionDriftless(fc) {   // the three overlapping Driftless shapes -> one polygon
    if (!window.polygonClipping || fc.features.length < 2) return fc;
    const geoms = fc.features.map(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates);
    const u = polygonClipping.union(...geoms);
    const f0 = fc.features[0];
    return { type: 'FeatureCollection', features: [{ type: 'Feature', properties: f0.properties, geometry: { type: 'MultiPolygon', coordinates: u } }] };
  }

  function linesOf(g) { return g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : []; }

  function buildLayer(st, fc, tileKey) {
    const cfg = st.cfg, z = map.getZoom(), pane = 'p' + cfg.order, r = cfg.renderer;
    const grp = st.group;
    const pts = [], paths = [];
    fc.features.forEach((f, i) => {
      if (!f.geometry) return;
      f.__fi = tileKey ? tileKey + '/' + i : (cfg.id === 'Driftless_Area' ? 0 : i);
      if (f.geometry.type === 'Point') pts.push(f); else paths.push(f);
    });
    // lines and areas
    if (paths.length) {
      if (r.type === 'classBreaks') {
        // school-bus districts: the district area is invisible in the ArcGIS map, so only the bus symbol is drawn
        for (const f of paths) {
          const s = symbolFor(cfg, f.properties);
          if (!s || s.kind !== 'point' || !f.properties._lp) continue;
          f.__pt = [f.properties._lp[1], f.properties._lp[0]];
          pts.push(f);
        }
      } else {
        const renderer = st.renderer || (st.renderer = cfg.id === 'IL004_Wetlands' ? L.canvas({ pane, padding: 0.15 })
          : HEAVY.has(cfg.id) ? LINE_CANVAS : L.svg({ pane, padding: 0.3 }));
        const gj = L.geoJSON({ type: 'FeatureCollection', features: paths }, { pane, renderer, interactive: false, style: f => pathStyle(cfg, symbolFor(cfg, f.properties), z) });
        st.pathParts.push(gj);
        if (tileKey) { gj._tile = tileKey; st.tileParts.set(tileKey, gj); syncTiles(st); }   // wetlands: shown only near the view
        else grp.addLayer(gj);
        if (r.type === 'simple' && r.symbol && r.symbol.ties) {   // railroad ties: a second, dashed, thick line on top of the base line
          const ties = L.geoJSON({ type: 'FeatureCollection', features: paths }, { pane, renderer, interactive: false, style: () => tieStyle(cfg, r.symbol, z) });
          ties._ties = true; grp.addLayer(ties); st.pathParts.push(ties);
        }
        for (const f of paths) {
          const g = f.geometry, t = g.type;
          if (t === 'LineString' || t === 'MultiLineString') {
            const s = symbolFor(cfg, f.properties);
            st.items.push({ kind: 'line', f, bbox: bboxOf(g), parts: linesOf(g), w: s && s.stroke ? s.stroke.width : 2 });
          } else st.items.push({ kind: 'poly', f, bbox: bboxOf(g) });
        }
      }
    }
    // points, drawn on this layer's canvas; southern symbols on top, as Leaflet markers were
    if (pts.length) {
      const prenderer = POINT_CANVAS;
      const ll = f => f.__pt || [f.geometry.coordinates[1], f.geometry.coordinates[0]];
      pts.sort((a, b) => ll(b)[0] - ll(a)[0]);
      const lg = L.layerGroup();
      for (const f of pts) {
        const s = symbolFor(cfg, f.properties);
        if (!s || s.kind !== 'point') continue;
        const pos = ll(f);
        const m = new ImgMarker(pos, { pane, renderer: prenderer, img: imgFor(s.svg), size: iconPx(cfg, s, f.properties, z) });
        lg.addLayer(m);
        st.items.push({ kind: 'pt', f, ll: pos, marker: m });
      }
      grp.addLayer(lg); st.pointParts.push(lg);
    }
    // labels
    if (cfg.labels) {
      for (const lb of cfg.labels) {
        const lg = L.layerGroup(); lg._def = lb;
        for (const f of fc.features) {
          const p = f.properties; let txt = prop(p, lb.field);
          if (txt === undefined || txt === null || txt === '') continue;
          if (typeof txt === 'number') txt = Math.round(txt);
          const pos = p._lp ? [p._lp[1], p._lp[0]] : (f.geometry && f.geometry.type === 'Point' ? [f.geometry.coordinates[1], f.geometry.coordinates[0]] : null);
          if (!pos) continue;
          const hs = lb.halo ? rgba(lb.halo).c : null, hw = Math.max(1, lb.haloSize);
          const shadow = hs ? `text-shadow:${[[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [1, 0], [0, -1], [-1, 0]].map(([a, b]) => `${a * hw}px ${b * hw}px 0 ${hs}`).join(',')};` : '';
          const html = `<span style="position:absolute;transform:translate(-50%,-50%);text-align:center;font-size:${lb.size.toFixed(1)}px;font-weight:${lb.weight === 'bold' ? 700 : 400};color:${rgba(lb.color).c};${shadow}">${esc(txt)}</span>`;
          lg.addLayer(L.marker(pos, { pane: 'ourLabels', interactive: false, keyboard: false,
            icon: L.divIcon({ className: 'lbl', html, iconSize: null, iconAnchor: [0, 0] }) }));
        }
        st.labels.push(lg);
      }
    }
    st.styledZ = z;
    sortShared();
  }

  function restyle(st) {   // zoom-dependent sizes, only for layers on screen
    const cfg = st.cfg, r = cfg.renderer, z = map.getZoom();
    if (st.styledZ === z) return;
    st.styledZ = z;
    if (!(r.scaleSize || r.scaleOutline || r.propSize)) return;
    for (const it of st.items) if (it.marker) it.marker.setSize(iconPx(cfg, symbolFor(cfg, it.f.properties), it.f.properties, z));
    const memo = new Map();   // one style object per symbol, shared by every feature that uses it
    for (const part of st.pathParts) {
      const k = part._ties ? 't' : 'p';
      part.eachLayer(l => {
        const s = symbolFor(cfg, l.feature.properties);
        let m = memo.get(s); if (!m) { m = {}; memo.set(s, m); }
        l.setStyle(m[k] || (m[k] = part._ties ? tieStyle(cfg, s, z) : pathStyle(cfg, s, z)));
      });
    }
  }

  function loadLayer(st) {
    if (st.ready) return st.ready;
    const id = st.cfg.id;
    const strings = stringsReady || (stringsReady = fetchJSON('data/_strings.json').then(s => { STRINGS = s; }));
    st.ready = Promise.all([strings, imagesReady]).then(() => {
      if (id === 'IL004_Wetlands') {
        return fetchJSON('data/IL004_Wetlands/index.json').then(ix => { st.tileIndex = new Set(ix.tiles); st.tileCell = ix.cell; st.loaded = true; loadTiles(st); });
      }
      return fetchJSON(`data/${id}.geojson`).then(fc => {
        if (id === 'Driftless_Area') fc = unionDriftless(fc);
        buildLayer(st, fc); st.loaded = true; update();
      });
    }).catch(e => { st.ready = null; stringsReady = STRINGS ? stringsReady : null; console.error('Could not load', id, e); });
    return st.ready;
  }

  function loadTile(st, key) {
    if (!st.tiles.has(key)) st.tiles.set(key, fetchJSON(`data/IL004_Wetlands/${key}.geojson`).then(fc => buildLayer(st, fc, key)).catch(e => { st.tiles.delete(key); console.error(e); }));
    return st.tiles.get(key);
  }
  // Wetlands come in 0.5-degree tiles. Only tiles near the view are fetched and kept on the map; tiles you have
  // panned away from stay in memory but off the map, so they cost nothing when you zoom.
  const TILE_PAD = 0.1;   // degrees (about 7 miles): a wetland is filed by its centre and can reach a little past its cell
  function neededTiles(st) {
    const b = map.getBounds(), c = st.tileCell, keys = new Set();
    for (let ix = Math.floor((b.getWest() - TILE_PAD) / c); ix <= Math.floor((b.getEast() + TILE_PAD) / c); ix++) {
      for (let iy = Math.floor((b.getSouth() - TILE_PAD) / c); iy <= Math.floor((b.getNorth() + TILE_PAD) / c); iy++) {
        const key = `${ix}_${iy}`;
        if (st.tileIndex.has(key)) keys.add(key);
      }
    }
    return keys;
  }
  function syncTiles(st) {
    if (!st.tileIndex) return;
    const need = neededTiles(st);
    for (const [key, part] of st.tileParts) {
      const want = need.has(key);
      if (want && !st.group.hasLayer(part)) { st.group.addLayer(part); st.styledZ = null; }
      else if (!want && st.group.hasLayer(part)) st.group.removeLayer(part);
    }
  }
  function loadTiles(st) {
    for (const key of neededTiles(st)) loadTile(st, key);
    syncTiles(st);
  }

  // ---------- layer list + legend ----------
  function swatch(s, cfg) {
    if (!s) return '';
    if (s.kind === 'point') return `<span class="sw">${s.svg.replace('<svg ', '<svg width="20" height="20" ')}</span>`;
    if (s.kind === 'line') {
      const st = rgba(s.stroke.color);
      let t = '';
      if (s.ties) { const tc = rgba(s.ties.color); t = `<line x1="1" y1="8" x2="21" y2="8" stroke="${tc.c}" stroke-width="5" stroke-dasharray="0.6 5"/>`; }
      return `<span class="sw"><svg width="22" height="16"><line x1="1" y1="8" x2="21" y2="8" stroke="${st.c}" stroke-opacity="${st.a}" stroke-width="${Math.min(4, Math.max(1.2, s.stroke.width))}" ${s.stroke.dash ? `stroke-dasharray="${s.stroke.dash.join(' ')}"` : ''}/>${t}</svg></span>`;
    }
    if (s.kind === 'poly') {
      const f = rgba(s.fill), st = s.stroke ? rgba(s.stroke.color) : { c: 'none', a: 0 };
      const fill = s.hatch ? `url(#${hatchId(cfg.id, s.hatch)})` : f.c;
      const op = cfg.opacity == null ? 1 : cfg.opacity;
      return `<span class="sw"><svg width="22" height="16"><rect x="1" y="1" width="20" height="14" rx="2" fill="${fill}" fill-opacity="${(s.hatch ? 1 : f.a) * op}" stroke="${st.c === 'none' ? '#999' : st.c}" stroke-opacity="${st.a || .5}" stroke-width="1"/></svg></span>`;
    }
    return '';
  }
  function layerSwatch(cfg) {
    const r = cfg.renderer;
    if (r.type === 'simple') return swatch(r.symbol, cfg);
    if (r.type === 'unique') return swatch(Object.values(r.values)[0].symbol, cfg);
    if (r.type === 'classBreaks') return swatch(r.breaks[0].symbol, cfg);
    return '';
  }
  function legendHtml(cfg) {
    const r = cfg.renderer;
    if (r.type === 'simple') return '';
    if (r.type === 'unique') return Object.values(r.values).map(v => `<div class="leg">${swatch(v.symbol, cfg)}<span>${esc(v.label)}</span></div>`).join('');
    if (r.type === 'classBreaks') return r.breaks.map(b => `<div class="leg">${swatch(b.symbol, cfg)}<span>${esc(b.label || (r.propSize ? 'Symbol sized by number of buses' : ''))}</span></div>`).join('');
    return '';
  }
  let EXTENTS = null;
  fetch('data/_extents.json').then(r => r.ok ? r.json() : null).then(e => { EXTENTS = e; }).catch(() => {});
  function turnOn(st) { st.on = true; st.row.querySelector('input').checked = true; }
  function zoomToLayer(st) {
    const cfg = st.cfg, e = EXTENTS && EXTENTS[cfg.id];
    turnOn(st);
    let z = map.getZoom(), center = map.getCenter();
    if (e) {
      const b = L.latLngBounds([e[1], e[0]], [e[3], e[2]]);
      z = map.getBoundsZoom(b, false, L.point(40, 40)); center = b.getCenter();
    }
    z = fitZoom(cfg, z);
    z = Math.min(z, 13);
    if (window.innerWidth < 700) document.body.classList.add('panel-closed');
    map.closePopup();
    map.flyTo(center, z, { duration: 0.9 });
    update();
  }
  function buildList() {
    const root = document.getElementById('layerlist');
    for (const g of GROUPS) {
      const ls = C.layers.filter(l => l.group === g).sort((a, b) => b.order - a.order);
      if (!ls.length) continue;
      const div = document.createElement('div'); div.className = 'group' + (g === 'Context' ? ' closed' : '');
      div.innerHTML = `<button type="button" aria-expanded="${g !== 'Context'}">${g}</button><div class="items"></div>`;
      div.querySelector('button').onclick = (e) => { div.classList.toggle('closed'); e.currentTarget.setAttribute('aria-expanded', !div.classList.contains('closed')); };
      const items = div.querySelector('.items');
      for (const cfg of ls) {
        const st = state[cfg.id];
        const row = document.createElement('div'); row.className = 'lyr';
        const simpleSw = cfg.renderer.type === 'simple' ? swatch(cfg.renderer.symbol, cfg) : '';
        row.innerHTML = `<label><input type="checkbox" ${cfg.visible ? 'checked' : ''}>${simpleSw}<span class="name">${esc(cfg.title)}</span></label>` +
          `<button type="button" class="goto" title="Zoom to this layer" aria-label="Zoom to ${esc(cfg.title)}"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M10 3a7 7 0 1 0 4.2 12.6l5.1 5.1 1.4-1.4-5.1-5.1A7 7 0 0 0 10 3zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" fill="currentColor"/></svg></button>`;
        row.querySelector('input').onchange = (e) => { st.on = e.target.checked; update(); };
        row.querySelector('.goto').onclick = () => zoomToLayer(st);
        st.row = row;
        items.appendChild(row);
        const lg = legendHtml(cfg);
        if (lg) { const d = document.createElement('div'); d.className = 'legend'; d.innerHTML = lg; items.appendChild(d); }
      }
      root.appendChild(div);
    }
  }

  // ---------- state names ----------
  // The basemap has no state names at the regional view, so the ELPC states are labelled here
  // (at the label points stored in the ELPC States data) while the statewide layer shows (level 6 and out); from level 7 the basemap has its own.
  const STATE_NAMES = [['Illinois', 39.74809, -89.51209], ['Indiana', 39.77086, -86.44447], ['Iowa', 41.93671, -93.39175],
    ['Michigan', 43.73889, -84.62733], ['Ohio', 40.19369, -82.66574], ['Wisconsin', 44.72082, -90.09994]];
  const stateNames = L.layerGroup(STATE_NAMES.map(([n, lat, lng]) => L.marker([lat, lng], { pane: 'ourLabels', interactive: false, keyboard: false,
    icon: L.divIcon({ className: 'state-name', html: `<span>${n}</span>`, iconSize: null, iconAnchor: [0, 0] }) })));
  function syncStateNames(level) {
    const want = level <= 6;
    if (want && !map.hasLayer(stateNames)) stateNames.addTo(map); else if (!want && map.hasLayer(stateNames)) map.removeLayer(stateNames);
  }

  // ---------- visibility ----------
  function update() {
    const z = lod(map.getZoom());
    syncStateNames(z);
    for (const st of Object.values(state)) {
      const cfg = st.cfg, ok = inRange(cfg.minZoom, cfg.maxZoom, z);
      if (st.row) {
        st.row.classList.toggle('out', !ok);
        st.row.classList.toggle('zoomout', !ok && cfg.maxZoom != null && z > cfg.maxZoom);
      }
      const show = st.on && ok;
      if (show) {
        loadLayer(st);
        if (st.loaded) restyle(st);
        if (!map.hasLayer(st.group)) { st.group.addTo(map); sortShared(); }
        if (st.cfg.id === 'IL004_Wetlands' && st.loaded) loadTiles(st);
      } else if (map.hasLayer(st.group)) map.removeLayer(st.group);
      for (const lg of st.labels) {
        const lok = show && inRange(lg._def.minZoom, lg._def.maxZoom, z);
        if (lok && !map.hasLayer(lg)) lg.addTo(map); else if (!lok && map.hasLayer(lg)) map.removeLayer(lg);
      }
    }
    if (map.hasLayer(popup) && hits.length && !map.hasLayer(hits[hitIx].st.group)) map.closePopup();
  }

  for (const cfg of C.layers) {
    const pane = map.createPane('p' + cfg.order);
    pane.style.zIndex = 400 + cfg.order;
    pane.style.opacity = cfg.opacity == null ? 1 : cfg.opacity;
    pane.style.pointerEvents = 'none';
    state[cfg.id] = { cfg, on: cfg.visible, group: L.layerGroup(), items: [], pathParts: [], pointParts: [], labels: [], tiles: new Map(), tileParts: new Map(), loaded: false };
  }
  buildList();
  map.on('zoomend', update);
  map.on('moveend', update);
  document.getElementById('toggle').onclick = () => { document.body.classList.toggle('panel-closed'); setTimeout(() => map.invalidateSize(), 220); };
  if (window.innerWidth < 700) document.body.classList.add('panel-closed');
  update();

  // ---------- address and site search ----------
  const form = document.getElementById('search'), input = document.getElementById('q'), sugg = document.getElementById('suggest');
  const card = document.getElementById('nearby');
  let INDEX = null, INDEX_CFG = null, indexReady = null, pin = null, searchSeq = 0;
  const MIDWEST_BOX = '-98.5,49.5,-79.5,36.0';   // left, top, right, bottom: favours Midwest results
  function loadIndex() {
    return indexReady || (indexReady = fetchJSON('data/_search.json').then(d => { INDEX = d; INDEX_CFG = d.layers.map(id => CFG_BY_ID[id]); })
      .catch(e => { indexReady = null; throw e; }));
  }
  function liveSites() {   // list matching ELPC sites while typing (addresses are looked up on Enter)
    searchSeq++;
    suggestions = siteMatches(input.value.trim()); active = -1;
    showSuggest(suggestions);
  }
  input.addEventListener('focus', () => {
    // the site list arrives a moment after the box is first used: show matches for whatever was typed meanwhile
    loadIndex().then(() => { if (document.activeElement === input && input.value.trim().length >= 3 && !suggestions.length) liveSites(); }).catch(() => {});
  });

  function siteMatches(q) {
    if (!INDEX || q.length < 3) return [];
    const ql = q.toLowerCase(), seen = new Set(), out = [];
    for (const row of INDEX.f) {
      const cfg = INDEX_CFG[row[0]];
      if (!cfg || cfg.group === 'Context') continue;
      const name = INDEX.names[row[2]], projName = INDEX.names[row[3]];
      if (!name.toLowerCase().includes(ql) && !projName.toLowerCase().includes(ql)) continue;
      const key = cfg.id + '|' + name;
      if (seen.has(key)) continue;
      seen.add(key); out.push({ type: 'site', row, cfg, label: name, sub: cfg.title });
      if (out.length >= 6) break;
    }
    return out;
  }
  async function geocode(q) {
    const urls = [
      `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=us&viewbox=${MIDWEST_BOX}&q=${encodeURIComponent(q)}`,
      `https://photon.komoot.io/api/?limit=5&lat=42&lon=-88&q=${encodeURIComponent(q)}`
    ];
    for (const u of urls) {
      try {
        const r = await fetch(u);
        if (!r.ok) continue;
        const d = await r.json();
        if (Array.isArray(d)) return d.map(x => ({ type: 'place', lat: +x.lat, lng: +x.lon, label: x.display_name.replace(/, United States$/, '') }));
        if (d && d.features) return d.features.filter(f => !f.properties.countrycode || f.properties.countrycode === 'US').map(f => {
          const p = f.properties;
          return { type: 'place', lat: f.geometry.coordinates[1], lng: f.geometry.coordinates[0],
                   label: [p.name, p.housenumber && p.street ? p.housenumber + ' ' + p.street : p.street, p.city, p.state].filter(Boolean).join(', ') };
        });
      } catch (e) { /* try the next service */ }
    }
    throw new Error('geocoder unavailable');
  }
  let suggestions = [], active = -1;
  function showSuggest(items, msg) {
    sugg.innerHTML = '';
    if (msg) sugg.innerHTML = `<li class="msg">${esc(msg)}</li>`;
    items.forEach((it, i) => {
      const li = document.createElement('li');
      li.setAttribute('role', 'option'); li.id = 'sg' + i;
      li.innerHTML = it.type === 'site'
        ? `<span class="sg-ic">${layerSwatch(it.cfg)}</span><span class="sg-t"><b>${esc(it.label)}</b><small>ELPC site · ${esc(it.sub)}</small></span>`
        : `<span class="sg-ic"><span class="pin-ic"></span></span><span class="sg-t">${esc(it.label)}</span>`;
      li.onmousedown = e => e.preventDefault();
      li.onclick = () => choose(it);
      sugg.appendChild(li);
    });
    sugg.hidden = !items.length && !msg;
    input.setAttribute('aria-expanded', String(!sugg.hidden));
  }
  function setActive(i) {
    active = i;
    [...sugg.querySelectorAll('li[role=option]')].forEach((li, j) => li.classList.toggle('active', j === i));
    if (i >= 0) input.setAttribute('aria-activedescendant', 'sg' + i); else input.removeAttribute('aria-activedescendant');
  }
  async function runSearch(q) {
    q = q.trim(); if (!q) return;
    const seq = ++searchSeq;
    showSuggest([], 'Searching…');
    try { await loadIndex(); } catch (e) { /* places still work without the site list */ }
    const sites = siteMatches(q);
    let places = [], err = null;
    try { places = await geocode(q); } catch (e) { err = e; }
    if (seq !== searchSeq) return;
    suggestions = [...places, ...sites];
    if (!suggestions.length) { showSuggest([], err ? 'Address search is unavailable right now. Try again in a moment.' : 'No matches. Try a street address, city, or ZIP code.'); return; }
    if (places.length === 1 && !sites.length) { choose(places[0]); return; }
    showSuggest(suggestions); setActive(0);
  }
  function submitSearch() {
    if (active >= 0 && !sugg.hidden && suggestions[active]) choose(suggestions[active]); else runSearch(input.value);
  }
  form.addEventListener('submit', e => { e.preventDefault(); submitSearch(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); submitSearch(); return; }   // do not rely on the browser's form submission
    if (sugg.hidden || !suggestions.length) return;
    const n = suggestions.length;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((active + 1) % n); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((active - 1 + n) % n); }
  });
  input.addEventListener('input', liveSites);
  input.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== input) showSuggest([]); }, 150));

  function choose(it) {
    showSuggest([]); suggestions = []; active = -1; input.blur();
    document.body.classList.remove('search-open');
    if (it.type === 'site') {
      // show every piece with this name (a whole pipeline, every turbine of a wind project), then open the middle one
      input.value = it.label; closeCard();
      const same = INDEX.f.filter(r => r[0] === it.row[0] && r[2] === it.row[2]);
      let a = 180, b = 90, c = -180, d = -90;
      const ext = (x, y) => { a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); };
      for (const r of same) {
        ext(r[4], r[5]);
        if (r[6] && r[7]) for (const part of r[7]) for (let i = 0; i < part.length; i += 2) ext(part[i], part[i + 1]);
      }
      const bounds = L.latLngBounds([b, a], [d, c]), mid = bounds.getCenter();
      const pick = same.reduce((best, r) => (Math.hypot(r[4] - mid.lng, r[5] - mid.lat) < Math.hypot(best[4] - mid.lng, best[5] - mid.lat) ? r : best), same[0]);
      goToRow(pick, same.length > 1 ? bounds : null);
      return;
    }
    input.value = it.label.split(',').slice(0, 3).join(',');
    showPlace(L.latLng(it.lat, it.lng), it.label);
  }

  // distances in miles on a flat approximation, fine at city-to-region scale
  function nearbyFrom(latlng, radius) {
    const k = 69.17, cos0 = Math.cos(latlng.lat * Math.PI / 180);
    const X = latlng.lng * k * cos0, Y = latlng.lat * k;
    const groups = new Map();
    for (const row of INDEX.f) {
      const cfg = INDEX_CFG[row[0]];
      if (!cfg || cfg.group === 'Context') continue;
      let d;
      if (row[6] === 0) d = Math.hypot(row[4] * k * cos0 - X, row[5] * k - Y);
      else if (row[6] === 1) {
        d = Infinity;
        for (const part of row[7]) for (let i = 2; i < part.length; i += 2) {
          d = Math.min(d, Math.sqrt(segDist2(X, Y, part[i - 2] * k * cos0, part[i - 1] * k, part[i] * k * cos0, part[i + 1] * k)));
        }
      } else {
        let inside = false; d = Infinity;
        for (const ring of row[7]) {
          for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
            const xi = ring[i], yi = ring[i + 1], xj = ring[j], yj = ring[j + 1];
            if ((yi > latlng.lat) !== (yj > latlng.lat) && latlng.lng < (xj - xi) * (latlng.lat - yi) / (yj - yi) + xi) inside = !inside;
            d = Math.min(d, Math.sqrt(segDist2(X, Y, xj * k * cos0, yj * k, xi * k * cos0, yi * k)));
          }
        }
        if (inside) d = 0;
      }
      if (d > radius) continue;
      const key = cfg.id + '|' + row[3];
      const g = groups.get(key);
      if (!g) groups.set(key, { cfg, count: 1, d, row });
      else { g.count++; if (d < g.d) { g.d = d; g.row = row; } }
    }
    return [...groups.values()].sort((a, b) => a.d - b.d);
  }
  // the "ELPC near" card covers part of the map: centre things in the uncovered part instead
  function cardCover() {
    if (card.hidden) return { x: 0, y: 0 };
    const r = card.getBoundingClientRect(), m = map.getContainer().getBoundingClientRect();
    if (window.innerWidth < 700) return { x: 0, y: Math.max(0, m.bottom - r.top) };
    if (card.classList.contains('min')) return { x: 0, y: 0 };   // folded card is just a small title bar
    return { x: Math.max(0, m.right - r.left + 12), y: 0 };
  }
  function flyToVisible(latlng, z) {
    const cv = cardCover();
    const p = map.project(latlng, z).add([cv.x / 2, cv.y / 2]);
    map.flyTo(map.unproject(p, z), z, { duration: 1 });
  }
  map.on('popupopen', () => {   // keep popups clear of the card
    const cv = cardCover();
    popup.options.autoPanPaddingBottomRight = [20 + cv.x, 20 + cv.y];
  });
  function miles(d) { return d === 0 ? 'Here' : d < 0.1 ? '< 0.1 mi' : (d < 10 ? d.toFixed(1) : Math.round(d)) + ' mi'; }

  async function showPlace(latlng, label) {
    map.closePopup();
    if (pin) map.removeLayer(pin);
    pin = L.marker(latlng, { icon: L.divIcon({ className: 'pin', html: '<span></span>', iconSize: [26, 36], iconAnchor: [13, 34] }), keyboard: false, interactive: false, zIndexOffset: 1000 }).addTo(map);
    card.hidden = false; card.classList.remove('min');
    const short = label.split(',').slice(0, 2).join(',');
    card.innerHTML = `<div class="nb-head"><div><small>ELPC near</small><h2>${esc(short)}</h2></div>` +
      `<button type="button" class="nb-min" aria-label="Minimise">&#8211;</button><button type="button" class="nb-x" aria-label="Close">&times;</button></div><p class="nb-msg">Finding ELPC work nearby…</p>`;
    card.querySelector('.nb-x').onclick = closeCard;
    card.querySelector('.nb-min').onclick = () => card.classList.toggle('min');
    card.querySelector('.nb-head h2').onclick = () => card.classList.remove('min');
    flyToVisible(latlng, Math.max(map.getZoom(), 10.75));
    try { await loadIndex(); } catch (e) { card.querySelector('.nb-msg').textContent = 'Could not load the project list. Check your connection and try again.'; return; }
    let radius = 25, groups = nearbyFrom(latlng, radius);
    if (!groups.length) { radius = 75; groups = nearbyFrom(latlng, radius); }
    const inside = groups.filter(g => g.d === 0), near = groups.filter(g => g.d > 0).slice(0, 12);
    const all = [...inside, ...near];
    const rowHtml = (g, i) => {
      const extra = g.row[8] != null ? ` · ${g.row[8]} electric bus${g.row[8] === 1 ? '' : 'es'}` : g.count > 1 ? ` · ${g.count.toLocaleString()} sites nearby` : '';
      return `<li><button type="button" data-i="${i}"><span class="sg-ic">${layerSwatch(g.cfg)}</span><span class="nb-t"><b>${esc(g.cfg.title)}</b>` +
        `<small>${esc(INDEX.names[g.row[2]] || INDEX.names[g.row[3]])}${esc(extra)}</small></span><span class="nb-d">${miles(g.d)}</span></button></li>`;
    };
    let h = '';
    if (inside.length) h += `<h3>This location is inside</h3><ul>${inside.map((g, i) => rowHtml(g, i)).join('')}</ul>`;
    if (near.length) h += `<h3>Within ${radius} miles</h3><ul>${near.map((g, i) => rowHtml(g, i + inside.length)).join('')}</ul>`;
    if (!all.length) h = `<p class="nb-msg">No mapped ELPC projects within ${radius} miles of this location. Use the home button to see the whole region.</p>`;
    else h += '<p class="nb-foot">Select a row to see it on the map.</p>';
    const msg = card.querySelector('.nb-msg');
    if (msg) msg.outerHTML = `<div class="nb-body">${h}</div>`;
    card.querySelectorAll('button[data-i]').forEach(b => { b.onclick = () => goToRow(all[+b.dataset.i].row); });
  }
  function closeCard() {
    card.hidden = true; card.innerHTML = '';
    if (pin) { map.removeLayer(pin); pin = null; }
  }

  // zoom to one indexed feature, turn its layer on, load it and open its popup
  async function goToRow(row, fitBounds) {
    const st = state[INDEX.layers[row[0]]], cfg = st.cfg;
    turnOn(st);
    const ll = L.latLng(row[5], row[4]);
    let z = 13;
    if (fitBounds) z = map.getBoundsZoom(fitBounds, false, L.point(80, 80));
    else if (row[6] === 2 && row[7].length) {   // areas: fit the whole outline
      let a = 180, b = 90, c = -180, d = -90;
      for (const r of row[7]) for (let i = 0; i < r.length; i += 2) { a = Math.min(a, r[i]); c = Math.max(c, r[i]); b = Math.min(b, r[i + 1]); d = Math.max(d, r[i + 1]); }
      z = map.getBoundsZoom(L.latLngBounds([b, a], [d, c]), false, L.point(60, 60));
    }
    z = fitZoom(cfg, z);
    z = Math.min(z, 15);
    if (window.innerWidth < 700) document.body.classList.add('panel-closed');
    if (!card.hidden) card.classList.add('min');   // fold the list away so the popup can be read; its title brings it back
    map.closePopup();
    const moved = new Promise(r => map.once('moveend', r));
    flyToVisible(fitBounds ? fitBounds.getCenter() : ll, z);
    await Promise.race([moved, sleep(2500)]);
    update();
    await loadLayer(st);
    if (typeof row[1] === 'string') await loadTile(st, row[1].split('/')[0]);
    update();
    const target = st.items.find(it => it.f.__fi === row[1]);
    if (!target) return;
    const at = target.kind === 'pt' ? L.latLng(target.ll) : ll;
    const others = hitTest(at).filter(h => h.it !== target);
    openHits([{ st, it: target, d: 0 }, ...others], at);
  }

  // ---------- welcome card ----------
  const intro = document.getElementById('intro');
  function openIntro() { intro.hidden = false; intro.querySelector('button.start').focus(); }
  function closeIntro() { intro.hidden = true; store('elpc-intro-seen', '1'); }
  intro.querySelector('button.start').onclick = closeIntro;
  intro.querySelector('.intro-search').onclick = () => { closeIntro(); document.body.classList.add('search-open'); input.focus(); };
  intro.addEventListener('click', e => { if (e.target === intro) closeIntro(); });
  document.getElementById('about').onclick = openIntro;
  if (!store('elpc-intro-seen')) openIntro();
  document.getElementById('searchbtn').onclick = () => {
    document.body.classList.toggle('search-open');
    if (document.body.classList.contains('search-open')) input.focus();
  };

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!intro.hidden) closeIntro();
    else if (!sugg.hidden) showSuggest([]);
    else if (map.hasLayer(popup)) map.closePopup();
    else if (!card.hidden) closeCard();
    else document.body.classList.remove('search-open');
  });
})();
