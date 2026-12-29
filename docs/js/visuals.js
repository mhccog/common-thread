/* Common Thread visuals: two-colour print scenes for the five layers, a connection map of the
   common threads, and small sketches for detail panels. All drawn from the loaded data.
   Scenes are illustrations of each idea, not pictures of any real place. */
window.CTV = (() => {
  const COL = { p1: '#b86e12', p2: '#23826a', p3: '#6a52c2', p4: '#3c6894', p5: '#c4523e', link: '#9a7414' };
  const INK = '#3a342b', MUTE = '#8a8174', PAPER = '#fbf8f2';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = (d, a = '') => '<path d="' + d + '" ' + a + '/>';
  const stroke = (c, w = 1.6) => 'fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"';

  // five two-colour print scenes (created illustrations, docs/img/layer-*.webp), 4:3
  const SCENE_ALT = {
    p1: 'Two workbenches on opposite sides of a globe, joined by a golden thread',
    p2: 'A paper boat carrying a key from a finished bridge to a broken one',
    p3: 'A half-built stone arch with scaffolding left standing',
    p4: 'A globe with question-shaped clouds and stars floating around it',
    p5: 'A crate full of food beside an empty crate, joined by a thread',
  };
  function scene(k, cls = 'ctv-scene') {
    if (!SCENE_ALT[k]) return '';
    return '<img class="' + cls + '" src="img/layer-' + k + '-v3.webp" width="560" height="420" loading="lazy" decoding="async" alt="' + esc(SCENE_ALT[k]) + '">';
  }

  // connection map: five layers around a ring, gold chords where common threads join two layers
  function chord(layers, threads) {
    const W = 480, H = 330, cx = W / 2, cy = H / 2 + 4, R = 104;
    const pos = {};
    layers.forEach((k, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / layers.length; pos[k] = [cx + Math.cos(a) * R, cy + Math.sin(a) * R, a]; });
    const pairs = {};
    threads.forEach(t => { const key = [t.ka, t.kb].sort().join('-'); pairs[key] = pairs[key] || { a: t.ka, b: t.kb, n: 0, ids: [] }; pairs[key].n++; pairs[key].ids.push(t.id); });
    const maxN = Math.max(1, ...Object.values(pairs).map(p => p.n));
    const chords = Object.entries(pairs).map(([key, p]) => {
      const [x1, y1] = pos[p.a], [x2, y2] = pos[p.b];
      const w = 1.5 + (p.n / maxN) * 7;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const qx = mx + (cx - mx) * 0.55, qy = my + (cy - my) * 0.55;
      // label sits on the curve's midpoint, so counts on neighbouring chords don't pile up in the centre
      const lx = 0.25 * x1 + 0.5 * qx + 0.25 * x2, ly = 0.25 * y1 + 0.5 * qy + 0.25 * y2;
      const rr = p.n >= 100 ? 14 : p.n >= 10 ? 12 : 10;
      return '<g class="ctv-chord" data-pair="' + key + '" tabindex="0" role="button" aria-label="' + p.n + ' common threads between these layers"><path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="' + COL.link + '" stroke-width="' + w.toFixed(1) + '" stroke-linecap="round" opacity=".7"/>' +
        '<circle cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="' + rr + '" fill="' + PAPER + '" stroke="' + COL.link + '"/><text x="' + lx.toFixed(1) + '" y="' + (ly + 3.8).toFixed(1) + '" text-anchor="middle" font-size="11" fill="' + COL.link + '" font-weight="600">' + p.n + '</text></g>';
    }).join('');
    const nodes = layers.map(k => {
      const [x, y, a] = pos[k];
      const lx = cx + Math.cos(a) * (R + 24), ly = cy + Math.sin(a) * (R + 24);
      const anchor = Math.cos(a) > 0.3 ? 'start' : Math.cos(a) < -0.3 ? 'end' : 'middle';
      const dy = Math.sin(a) < -0.5 ? -6 : Math.sin(a) > 0.5 ? 12 : 4;
      return '<g class="ctv-node" data-layer="' + k + '" tabindex="0" role="button"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="15" fill="' + PAPER + '" stroke="' + COL[k] + '" stroke-width="2"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (5 + Math.min(7, Math.sqrt(layers.count?.[k] || 0) / 9)).toFixed(1) + '" fill="' + COL[k] + '" opacity=".85"/>' +
        '<text x="' + lx.toFixed(1) + '" y="' + (ly + dy).toFixed(1) + '" text-anchor="' + anchor + '" font-size="11.5" fill="' + COL[k] + '" font-weight="600">' + esc(layers.short[k]) + '</text></g>';
    }).join('');
    return '<svg class="ctv-chordmap" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Common threads between the five layers">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#d9cfbc" stroke-dasharray="2 4"/>' + chords + nodes + '</svg>';
  }

  // p1: the independent efforts on one timeline
  function efforts(members) {
    const ms = members.filter(m => m.date).map(m => ({ ...m, t: new Date(m.date).getTime() })).sort((a, b) => a.t - b.t);
    if (ms.length < 2) return '';
    const W = 340, x0 = 26, x1 = W - 26, lo = ms[0].t, hi = ms[ms.length - 1].t, span = Math.max(hi - lo, 864e5);
    const c = COL.p1;
    const fmt = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const days = Math.round((hi - lo) / 864e5);
    const pts = ms.map((m, i) => {
      const x = x0 + ((m.t - lo) / span) * (x1 - x0);
      const up = i % 2 === 0;
      const place = m.place ? (m.place.city || m.place.countryName || m.place.label || '') : 'place not public';
      return '<circle cx="' + x.toFixed(1) + '" cy="44" r="5" fill="' + c + '"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (up ? 22 : 66) + '" text-anchor="middle" font-size="10.5" fill="' + INK + '">' + esc(String(place).slice(0, 16)) + '</text>' +
        '<text x="' + x.toFixed(1) + '" y="' + (up ? 34 : 78) + '" text-anchor="middle" font-size="9.5" fill="' + MUTE + '">' + esc(fmt(m.t)) + '</text>';
    }).join('');
    return '<figure class="ctv-fig"><svg viewBox="0 0 ' + W + ' 92" role="img" aria-label="' + ms.length + ' independent efforts, ' + days + ' days apart"><line x1="' + x0 + '" x2="' + x1 + '" y1="44" y2="44" stroke="' + c + '" stroke-width="1.4" opacity=".5"/>' + pts + '</svg>' +
      '<figcaption>' + ms.length + ' independent efforts, ' + (days === 0 ? 'on the same day' : days + (days === 1 ? ' day' : ' days') + ' apart') + '</figcaption></figure>';
  }

  // two records joined: used for common threads, solved-elsewhere pairs and surplus/shortage matches
  function pair(a, b, opts = {}) {
    const W = 340, c = opts.colour || COL.link;
    const card = (o, x) => { const kl = kick(o); return '<g transform="translate(' + x + ' 10)"><rect width="128" height="78" rx="9" fill="' + PAPER + '" stroke="' + o.colour + '" stroke-width="1.3"/>' +
      kl.map((ln, i) => '<text x="10" y="' + (17 + i * 10) + '" font-size="8" fill="' + o.colour + '" font-weight="600" letter-spacing=".5">' + esc(ln) + '</text>').join('') +
      wrap(o.title, 20).slice(0, kl.length > 1 ? 3 : 4).map((ln, i) => '<text x="10" y="' + ((kl.length > 1 ? 39 : 34) + i * 13) + '" font-size="11" fill="' + INK + '">' + esc(ln) + '</text>').join('') + '</g>'; };
    const kick = (o) => wrap(String(o.kicker || '').toUpperCase(), 21).slice(0, 2);
    const mid = opts.mid || '';
    return '<figure class="ctv-fig"><svg viewBox="0 0 ' + W + ' 100" role="img" aria-label="' + esc(a.title) + ' and ' + esc(b.title) + '">' + card(a, 4) + card(b, W - 132) +
      '<path d="M134 49 Q170 ' + (opts.straight ? 49 : 22) + ' 206 49" fill="none" stroke="' + c + '" stroke-width="2" ' + (opts.dashed ? 'stroke-dasharray="3 3"' : '') + '/>' +
      (mid ? '<text x="170" y="' + (opts.straight ? 40 : 84) + '" text-anchor="middle" font-size="10" fill="' + c + '">' + esc(mid) + '</text>' : '') + '</svg>' +
      (opts.caption ? '<figcaption>' + esc(opts.caption) + '</figcaption>' : '') + '</figure>';
  }
  function wrap(s, n) {
    const words = String(s || '').split(/\s+/); const out = []; let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > n) { if (cur) out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
    if (cur) out.push(cur);
    if (out.length > 3) { out.length = 3; out[2] = out[2].slice(0, n - 1) + '…'; }
    return out;
  }

  // a project's life: started -> last code / stopped
  function lifespan(start, end, label, colour) {
    if (!start || !end) return '';
    const a = new Date(start), b = new Date(end); if (!(b > a)) return '';
    const yrs = ((b - a) / 3.156e10);
    const W = 340, c = colour || COL.p3;
    const fmt = (d) => d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
    return '<figure class="ctv-fig"><svg viewBox="0 0 ' + W + ' 62" role="img" aria-label="Started ' + fmt(a) + ', ' + esc(label) + ' ' + fmt(b) + '">' +
      '<line x1="26" x2="' + (W - 26) + '" y1="30" y2="30" stroke="' + c + '" stroke-width="3" stroke-linecap="round" opacity=".55"/>' +
      '<circle cx="26" cy="30" r="5.5" fill="' + c + '"/><circle cx="' + (W - 26) + '" cy="30" r="6.5" fill="' + PAPER + '" stroke="' + c + '" stroke-width="2"/>' +
      '<text x="26" y="52" font-size="10" fill="' + MUTE + '">started ' + fmt(a) + '</text>' +
      '<text x="' + (W - 26) + '" y="52" text-anchor="end" font-size="10" fill="' + MUTE + '">' + esc(label) + ' ' + fmt(b) + '</text>' +
      '<text x="' + W / 2 + '" y="20" text-anchor="middle" font-size="10.5" fill="' + INK + '">' + (yrs >= 1 ? yrs.toFixed(1) + ' years' : Math.max(1, Math.round(yrs * 12)) + ' months') + '</text></svg></figure>';
  }

  // share bars for the five layers
  function layerBars(rows) {
    const max = Math.max(1, ...rows.map(r => r.count));
    return '<ul class="ctv-bars">' + rows.map(r => '<li><button type="button" data-layer="' + r.k + '"><span class="lbl" style="color:' + COL[r.k] + '">' + esc(r.name) + '</span><span class="track"><i style="width:' + Math.max(2, r.count / max * 100) + '%;background:' + COL[r.k] + '"></i></span><span class="n">' + r.count.toLocaleString('en-GB') + '</span></button></li>').join('') + '</ul>';
  }
  return { COL, scene, chord, efforts, pair, lifespan, layerBars };
})();
