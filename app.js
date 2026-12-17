/* ELPC Midwest impact map: standalone Leaflet site.
   Styling, zoom ranges, labels and popups come from config.js (translated from the ArcGIS Online web map).
   Data comes from data/*.geojson. No ArcGIS account or API key is needed. */
(function () {
  'use strict';
  const C = window.ELPC_CONFIG;
  const GROUPS = ['Regional', 'Illinois', 'Indiana', 'Iowa', 'Michigan', 'Ohio', 'Wisconsin', 'Context'];
  const HEAVY = new Set(['IL004_Wetlands', 'IL006_Rail_Network_1', 'IL006_Rail_Network_2', 'IL006_Rail_Network_3', 'IL007_Bus_Routes']);
  const EPS = 0.05;
  const POPUP_OPTS = { maxWidth: 360, minWidth: Math.min(280, window.innerWidth - 80) };   // keeps long descriptions from wrapping into a thin column
  let STRINGS = null, stringsReady = null;

  // ---------- map + basemap (light gray base, labels on top like Esri's Light Gray Canvas) ----------
  const map = L.map('map', { zoomControl: true, minZoom: 4, maxZoom: 18, zoomSnap: 0.25, preferCanvas: false,
    fadeAnimation: false });   // without this, label tiles from the previous zoom level can linger and double the place names
  map.createPane('refLabels').style.zIndex = 590;
  map.getPane('refLabels').style.pointerEvents = 'none';
  map.createPane('ourLabels').style.zIndex = 650;
  map.getPane('ourLabels').style.pointerEvents = 'none';
  // Esri World Light Gray Canvas (free, no API key). CARTO's tiles now require a key.
  const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
  const attr = 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community';
  L.tileLayer(esri + 'World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', { attribution: attr, maxZoom: 18, maxNativeZoom: 16 }).addTo(map);
  L.tileLayer(esri + 'World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { pane: 'refLabels', maxZoom: 18, maxNativeZoom: 16 }).addTo(map);
  map.fitBounds(C.initialBounds);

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
      const st = rgba(s.stroke.color); let w = s.stroke.width;
      w = s.stroke.width * lineFactor(cfg, s, z);
      return { color: st.c, opacity: st.a, weight: w, dashArray: s.stroke.dash ? s.stroke.dash.join(' ') : null, lineCap: 'round', lineJoin: 'round' };
    }
    return {};
  }
  function tieStyle(cfg, s, z) {
    const t = s.ties, c = rgba(t.color), k = lineFactor(cfg, s, z);
    return { color: c.c, opacity: c.a, weight: t.length * k, lineCap: 'butt',
             dashArray: `${(t.width * k).toFixed(2)} ${((t.spacing - t.width) * k).toFixed(2)}` };
  }
  function markerIcon(cfg, s, p, z) {
    const r = cfg.renderer; let nominal = s.base;
    if (r.propSize) {
      const ps = r.propSize, v = +prop(p, ps.field) || 0;
      const lo = interp(ps.minSize, z), hi = interp(ps.maxSize, z);
      nominal = lo + Math.max(0, Math.min(1, (v - ps.minData) / (ps.maxData - ps.minData))) * (hi - lo);
    } else if (r.scaleSize) nominal = interp(r.scaleSize, z);
    const px = Math.max(4, s.size * nominal / s.base);
    return L.divIcon({ className: 'mk', html: s.svg, iconSize: [px, px], iconAnchor: [px / 2, px / 2] });
  }

  // ---------- popups ----------
  function popupHtml(cfg, p) {
    const title = cfg.popup.titleField ? prop(p, cfg.popup.titleField) : '';
    let h = '<div class="pop">' + (title ? `<h3>${esc(title)}</h3>` : '') + '<dl>';
    for (const [f, label] of cfg.popup.fields) {
      let v = prop(p, f);
      if (v === undefined || v === null || v === '') continue;
      if (f === 'BUS_TOTAL') v = Math.round(v);
      h += `<dt>${esc(label)}</dt><dd>${esc(v)}</dd>`;
    }
    return h + '</dl></div>';
  }

  // ---------- layer building ----------
  const state = {};   // id -> {cfg, group, loaded, loading, data, labels, tiles}
  let pending = 0;
  function busy(d) { pending += d; document.getElementById('loading').hidden = pending <= 0; }

  function fetchJSON(url) { busy(1); return fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.json(); }).finally(() => busy(-1)); }

  function unionDriftless(fc) {   // the three overlapping Driftless shapes -> one polygon
    if (!window.polygonClipping || fc.features.length < 2) return fc;
    const geoms = fc.features.map(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates);
    const u = polygonClipping.union(...geoms);
    const f0 = fc.features[0];
    return { type: 'FeatureCollection', features: [{ type: 'Feature', properties: f0.properties, geometry: { type: 'MultiPolygon', coordinates: u } }] };
  }

  function buildLayer(st, fc) {
    const cfg = st.cfg, z = map.getZoom(), pane = 'p' + cfg.order;
    const renderer = st.renderer || (st.renderer = HEAVY.has(cfg.id) ? L.canvas({ pane, padding: 0.3 }) : L.svg({ pane, padding: 0.3 }));
    const grp = st.group;
    const r = cfg.renderer;
    const isPointRenderer = (s) => s && s.kind === 'point';
    // polygons / lines
    const gj = L.geoJSON(fc, {
      pane, renderer,
      pointToLayer: (f, ll) => L.marker(ll, { pane, icon: markerIcon(cfg, symbolFor(cfg, f.properties), f.properties, z), keyboard: false }),
      style: f => {
        const s = symbolFor(cfg, f.properties);
        if (r.type === 'classBreaks' && isPointRenderer(s)) return pathStyle(cfg, r.background, z);   // bus districts: invisible but clickable
        return pathStyle(cfg, s, z);
      },
      onEachFeature: (f, layer) => layer.bindPopup(() => popupHtml(cfg, f.properties), POPUP_OPTS)
    });
    grp.addLayer(gj); st.parts.push(gj);
    // railroad ties drawn as a second, dashed, thick line on top of the base line
    const tieSyms = (r.type === 'simple' && r.symbol && r.symbol.ties) ? r.symbol.ties : null;
    if (tieSyms) {
      const ties = L.geoJSON(fc, { pane, renderer, interactive: false, style: () => tieStyle(cfg, r.symbol, map.getZoom()) });
      ties._ties = true; grp.addLayer(ties); st.parts.push(ties);
    }
    // proportional symbols at the district label point (school buses)
    if (r.type === 'classBreaks') {
      const mk = L.layerGroup();
      for (const f of fc.features) {
        const s = symbolFor(cfg, f.properties);
        if (!isPointRenderer(s) || !f.properties._lp) continue;
        const m = L.marker([f.properties._lp[1], f.properties._lp[0]], { pane, icon: markerIcon(cfg, s, f.properties, z), keyboard: false });
        m.bindPopup(() => popupHtml(cfg, f.properties), POPUP_OPTS); m._elpcFeature = f;
        mk.addLayer(m);
      }
      grp.addLayer(mk); st.parts.push(mk); st.propMarkers = mk;
    }
    // labels
    if (cfg.labels) {
      for (const lb of cfg.labels) {
        const lg = L.layerGroup(); lg._def = lb;
        for (const f of fc.features) {
          const p = f.properties; let txt = prop(p, lb.field);
          if (txt === undefined || txt === null || txt === '') continue;
          if (typeof txt === 'number') txt = Math.round(txt);
          const ll = p._lp ? [p._lp[1], p._lp[0]] : (f.geometry.type === 'Point' ? [f.geometry.coordinates[1], f.geometry.coordinates[0]] : null);
          if (!ll) continue;
          const hs = lb.halo ? rgba(lb.halo).c : null, hw = Math.max(1, lb.haloSize);
          const shadow = hs ? `text-shadow:${[[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [1, 0], [0, -1], [-1, 0]].map(([a, b]) => `${a * hw}px ${b * hw}px 0 ${hs}`).join(',')};` : '';
          const html = `<span style="position:absolute;transform:translate(-50%,-50%);text-align:center;font-size:${lb.size.toFixed(1)}px;font-weight:${lb.weight === 'bold' ? 700 : 400};color:${rgba(lb.color).c};${shadow}">${esc(txt)}</span>`;
          lg.addLayer(L.marker(ll, { pane: 'ourLabels', interactive: false, keyboard: false,
            icon: L.divIcon({ className: 'lbl', html, iconSize: null, iconAnchor: [0, 0] }) }));
        }
        st.labels.push(lg);
      }
    }
  }

  function restyle(st) {   // zoom-dependent sizes
    const cfg = st.cfg, r = cfg.renderer, z = map.getZoom();
    if (!(r.scaleSize || r.scaleOutline || r.propSize)) return;
    for (const part of st.parts) {
      part.eachLayer(l => {
        if (l instanceof L.Marker) {
          const f = l.feature || l._elpcFeature;
          if (f) l.setIcon(markerIcon(cfg, symbolFor(cfg, f.properties), f.properties, z));
        } else if (l.setStyle && l.feature && r.type !== 'classBreaks') {
          const s = symbolFor(cfg, l.feature.properties);
          l.setStyle(part._ties ? tieStyle(cfg, s, z) : pathStyle(cfg, s, z));
        }
      });
    }
  }

  function loadLayer(st) {
    if (st.loaded || st.loading) return;
    st.loading = true;
    const id = st.cfg.id;
    const ready = stringsReady || (stringsReady = fetchJSON('data/_strings.json').then(s => { STRINGS = s; }));
    ready.then(() => {
      if (id === 'IL004_Wetlands') {
        return fetchJSON('data/IL004_Wetlands/index.json').then(ix => { st.tileIndex = new Set(ix.tiles); st.tileCell = ix.cell; st.loaded = true; st.loading = false; loadTiles(st); });
      }
      return fetchJSON(`data/${id}.geojson`).then(fc => {
        if (id === 'Driftless_Area') fc = unionDriftless(fc);
        buildLayer(st, fc); st.loaded = true; st.loading = false; update();
      });
    }).catch(e => { st.loading = false; console.error('Could not load', id, e); });
  }

  function loadTiles(st) {   // wetlands: only the 0.5-degree tiles on screen
    const b = map.getBounds(), c = st.tileCell;
    // one extra cell around the view, since a wetland is filed by its centre and can reach past its cell
    for (let ix = Math.floor(b.getWest() / c) - 1; ix <= Math.floor(b.getEast() / c) + 1; ix++) {
      for (let iy = Math.floor(b.getSouth() / c) - 1; iy <= Math.floor(b.getNorth() / c) + 1; iy++) {
        const key = `${ix}_${iy}`;
        if (!st.tileIndex.has(key) || st.tiles.has(key)) continue;
        st.tiles.add(key);
        fetchJSON(`data/IL004_Wetlands/${key}.geojson`).then(fc => buildLayer(st, fc));
      }
    }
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
  function legendHtml(cfg) {
    const r = cfg.renderer;
    if (r.type === 'simple') return '';
    if (r.type === 'unique') return Object.values(r.values).map(v => `<div class="leg">${swatch(v.symbol, cfg)}<span>${esc(v.label)}</span></div>`).join('');
    if (r.type === 'classBreaks') return r.breaks.map(b => `<div class="leg">${swatch(b.symbol, cfg)}<span>${esc(b.label || (r.propSize ? 'Symbol sized by number of buses' : ''))}</span></div>`).join('');
    return '';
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
        const row = document.createElement('label'); row.className = 'lyr';
        const simpleSw = cfg.renderer.type === 'simple' ? swatch(cfg.renderer.symbol, cfg) : '';
        row.innerHTML = `<input type="checkbox" ${cfg.visible ? 'checked' : ''}>${simpleSw}<span class="name">${esc(cfg.title)}</span>`;
        row.querySelector('input').onchange = (e) => { st.on = e.target.checked; update(); };
        st.row = row;
        items.appendChild(row);
        const lg = legendHtml(cfg);
        if (lg) { const d = document.createElement('div'); d.className = 'legend'; d.innerHTML = lg; items.appendChild(d); }
      }
      root.appendChild(div);
    }
  }

  // ---------- visibility ----------
  function update() {
    const z = map.getZoom();
    for (const st of Object.values(state)) {
      const cfg = st.cfg, ok = inRange(cfg.minZoom, cfg.maxZoom, z);
      if (st.row) {
        st.row.classList.toggle('out', !ok);
        st.row.classList.toggle('zoomout', !ok && cfg.maxZoom != null && z > cfg.maxZoom);
      }
      const show = st.on && ok;
      if (show) {
        loadLayer(st);
        if (!map.hasLayer(st.group)) st.group.addTo(map);
        if (st.cfg.id === 'IL004_Wetlands' && st.loaded) loadTiles(st);
      } else if (map.hasLayer(st.group)) map.removeLayer(st.group);
      for (const lg of st.labels) {
        const lok = show && inRange(lg._def.minZoom, lg._def.maxZoom, z);
        if (lok && !map.hasLayer(lg)) lg.addTo(map); else if (!lok && map.hasLayer(lg)) map.removeLayer(lg);
      }
    }
  }

  for (const cfg of C.layers) {
    const pane = map.createPane('p' + cfg.order);
    pane.style.zIndex = 400 + cfg.order;
    pane.style.opacity = cfg.opacity == null ? 1 : cfg.opacity;
    state[cfg.id] = { cfg, on: cfg.visible, group: L.layerGroup(), parts: [], labels: [], tiles: new Set(), loaded: false, loading: false };
  }
  buildList();
  map.on('zoomend', () => { for (const st of Object.values(state)) if (st.loaded) restyle(st); update(); });
  map.on('moveend', update);
  document.getElementById('toggle').onclick = () => { document.body.classList.toggle('panel-closed'); setTimeout(() => map.invalidateSize(), 220); };
  if (window.innerWidth < 700) document.body.classList.add('panel-closed');
  update();
})();
