/* Common Thread visuals: created ink-sketch scenes for the five layers, a connection map of the
   common threads, and small sketches for detail panels. All drawn from the loaded data.
   Scenes are illustrations of each idea, not pictures of any real place. */
window.CTV = (() => {
  const COL = { p1: '#b86e12', p2: '#23826a', p3: '#6a52c2', p4: '#3c6894', p5: '#c4523e', link: '#9a7414' };
  const INK = '#3a342b', MUTE = '#8a8174', PAPER = '#fbf8f2';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = (d, a = '') => '<path d="' + d + '" ' + a + '/>';
  const stroke = (c, w = 1.6) => 'fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"';

  // a sketched globe: circle, meridians, a few landmass outlines
  function globeSketch(cx, cy, r, c = '#b9ad97') {
    return '<g ' + stroke(c, 1.1) + '><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * 0.45).toFixed(1) + '" ry="' + r + '"/>' +
      P('M' + (cx - r) + ' ' + cy + 'h' + 2 * r) +
      P('M' + (cx - r * 0.86).toFixed(1) + ' ' + (cy - r * 0.5).toFixed(1) + 'q' + r + ' ' + (-r * 0.18).toFixed(1) + ' ' + (r * 1.72).toFixed(1) + ' 0', 'opacity=".7"') +
      P('M' + (cx - r * 0.86).toFixed(1) + ' ' + (cy + r * 0.5).toFixed(1) + 'q' + r + ' ' + (r * 0.18).toFixed(1) + ' ' + (r * 1.72).toFixed(1) + ' 0', 'opacity=".7"') +
      '</g><g fill="' + c + '" opacity=".38">' +
      P('M' + (cx - r * 0.62).toFixed(1) + ' ' + (cy - r * 0.35).toFixed(1) + 'q' + (r * 0.2).toFixed(1) + ' ' + (-r * 0.22).toFixed(1) + ' ' + (r * 0.38).toFixed(1) + ' ' + (-r * 0.05).toFixed(1) + 'q' + (r * 0.05).toFixed(1) + ' ' + (r * 0.25).toFixed(1) + ' ' + (-r * 0.12).toFixed(1) + ' ' + (r * 0.45).toFixed(1) + 'q' + (-r * 0.2).toFixed(1) + ' ' + (r * 0.05).toFixed(1) + ' ' + (-r * 0.26).toFixed(1) + ' ' + (-r * 0.4).toFixed(1) + 'z') +
      P('M' + (cx + r * 0.08).toFixed(1) + ' ' + (cy - r * 0.5).toFixed(1) + 'q' + (r * 0.35).toFixed(1) + ' ' + (-r * 0.1).toFixed(1) + ' ' + (r * 0.5).toFixed(1) + ' ' + (r * 0.12).toFixed(1) + 'q' + (-r * 0.05).toFixed(1) + ' ' + (r * 0.3).toFixed(1) + ' ' + (-r * 0.25).toFixed(1) + ' ' + (r * 0.55).toFixed(1) + 'q' + (-r * 0.2).toFixed(1) + ' ' + (r * 0.05).toFixed(1) + ' ' + (-r * 0.25).toFixed(1) + ' ' + (-r * 0.67).toFixed(1) + 'z') +
      '</g>';
  }
  const person = (x, y, c, s = 1) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" ' + stroke(c, 1.5) + '><circle cx="0" cy="-7" r="4"/><path d="M-7 8c0-6 3-9 7-9s7 3 7 9"/></g>';
  const spark = (x, y, r, c) => '<path d="M' + x + ' ' + (y - r) + 'l' + r * 0.28 + ' ' + r * 0.72 + 'l' + r * 0.72 + ' ' + r * 0.28 + 'l' + (-r * 0.72) + ' ' + r * 0.28 + 'l' + (-r * 0.28) + ' ' + r * 0.72 + 'l' + (-r * 0.28) + ' ' + (-r * 0.72) + 'l' + (-r * 0.72) + ' ' + (-r * 0.28) + 'l' + r * 0.72 + ' ' + (-r * 0.28) + 'z" fill="' + c + '"/>';

  // five scenes, 160x100
  const SCENE = {
    // two teams far apart, working on the same thing, joined by an arc
    p1: (c) => globeSketch(80, 58, 34) +
      '<g ' + stroke(c, 1.8) + '>' + P('M34 52 Q80 -4 126 52') + '</g>' +
      person(34, 56, c, 0.9) + person(126, 56, c, 0.9) +
      '<g ' + stroke(c, 1.2) + '>' + P('M22 30h14v10H22z') + P('M124 30h14v10h-14z') + P('M25 34h8M127 34h8') + '</g>' +
      spark(80, 20, 5, c),
    // a fix that worked in one place, carried to another
    p2: (c) => globeSketch(80, 58, 34) +
      '<g ' + stroke(c, 1.5) + ' stroke-dasharray="3 3">' + P('M40 70 Q80 30 120 46') + '</g>' +
      '<path d="M40 60l9 9-9 9-9-9z" fill="' + c + '"/>' +
      '<path d="M120 36l9 9-9 9-9-9z" fill="' + PAPER + '" stroke="' + c + '" stroke-width="1.8"/>' +
      '<g ' + stroke(PAPER, 1.6) + '>' + P('M36 69l3 3 5-6') + '</g>' +
      '<g transform="translate(112 8)" ' + stroke(c, 1.3) + '>' + P('M0 14V2l12-2v12') + P('M0 14l12-2') + '</g>',
    // work that stopped short: a half-built arch and a paused flask
    p3: (c) => '<g ' + stroke(c, 1.8) + '>' + P('M30 84V52a26 26 0 0 1 40-22') + P('M30 84h22') + P('M24 84h34') + '</g>' +
      '<g ' + stroke(c, 1.5) + ' stroke-dasharray="3 3">' + P('M70 30a26 26 0 0 1 26 22v32') + P('M90 84h20') + '</g>' +
      '<g ' + stroke(c, 1.6) + '>' + P('M118 22h14M121 22v12l-9 22a3 3 0 0 0 3 4h20a3 3 0 0 0 3-4l-9-22V22') + P('M116 48h18') + '</g>' +
      '<g fill="' + c + '"><rect x="72" y="44" width="4" height="14" rx="1"/><rect x="80" y="44" width="4" height="14" rx="1"/></g>',
    // open problems floating in the air around the globe; quiet ones wear a halo
    p4: (c) => globeSketch(80, 60, 26) +
      spark(30, 26, 7, c) + spark(128, 22, 6, c) + spark(140, 62, 5, c) + spark(22, 70, 5, c) + spark(104, 14, 4, c) + spark(52, 12, 4, c) +
      '<circle cx="30" cy="26" r="12" fill="none" stroke="' + c + '" stroke-width="1" opacity=".55"/>' +
      '<circle cx="140" cy="62" r="9" fill="none" stroke="' + c + '" stroke-width="1" opacity=".55"/>',
    // spare boxes and a food bank short of things, joined by a coral line
    p5: (c) => '<g ' + stroke(c, 1.7) + '><rect x="16" y="44" width="34" height="34" rx="4"/><rect x="28" y="56" width="10" height="10" fill="' + c + '"/>' + P('M16 52h34') + P('M33 44v-8h-6') + '</g>' +
      '<g ' + stroke(c, 1.7) + ' stroke-dasharray="4 3"><rect x="110" y="44" width="34" height="34" rx="4"/></g>' +
      '<g ' + stroke(c, 1.4) + '>' + P('M118 70v-8h6v8M128 70v-12h6v12M138 70v-5') + '</g>' +
      '<g ' + stroke(c, 1.5) + ' stroke-dasharray="2 3">' + P('M52 60 Q80 40 108 60') + '</g>' +
      '<g ' + stroke(INK, 1.2) + ' opacity=".7">' + P('M62 22h36v12H62z') + P('M68 28h24') + '</g>',
  };
  function scene(k, cls = 'ctv-scene') {
    const c = COL[k];
    return '<svg class="' + cls + '" viewBox="0 0 160 100" aria-hidden="true"><rect width="160" height="100" rx="10" fill="' + c + '" opacity=".06"/>' + SCENE[k](c) + '</svg>';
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
