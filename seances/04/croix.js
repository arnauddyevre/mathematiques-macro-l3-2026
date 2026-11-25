/* Moteur de la croix keynésienne repris du chapitre 3 de macroéconomie,
   cours/03_austerite/ch03_austerite_PROJECTION_ENSEIGNANT.html (Croix.draw). */
window.Croix = (function () {
  'use strict';
  const CH = window.Charts, fmt = CH.fmt;
  const NB = '\u202F';                 // espace fine insécable
  const C = { olive: '#526780', blue: '#001F5F', ink: '#000000', slate: '#8A9BA8', teal: '#001F5F', red: '#B45309', petrole: '#526780', grey: '#B9C2CA' };
  const seg = (g, x1, y1, x2, y2, a) => CH.el('line', Object.assign({ x1, y1, x2, y2 }, a), g);
  const sgn = (v, d = 0) => (Math.abs(v) < 0.5 * Math.pow(10, -d) ? '0' : (v > 0 ? '+' : '−') + NB + fmt(Math.abs(v), d));
  // Nombre affiché : entier s'il l'est (à 0,05 près), sinon une décimale
  const num = v => fmt(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);
  function halo(svg, sel = 'text') {
    svg.querySelectorAll(sel).forEach(t => { t.style.paintOrder = 'stroke'; t.style.stroke = '#FFFFFF'; t.style.strokeWidth = '5px'; t.style.strokeLinejoin = 'round'; });
  }
  // Tracé progressif d'un trait (même mécanique que les courbes de Charts)
  function drawIn(p, dur, delay) {
    const L = p.getTotalLength ? p.getTotalLength() : 0;
    if (!L) return;
    p.style.setProperty('--len', L.toFixed(1)); p.style.setProperty('--dur', dur + 's'); p.style.animationDelay = delay + 's';
    p.classList.add('ch-anim');
  }
  const fade = (g, on, delay) => { if (on) { g.setAttribute('class', 'ch-fade'); g.setAttribute('style', `animation-delay:${delay || 0}s`); } return g; };

  // Étiquettes de la colonne de droite (bout des droites, flèches de déplacement) : réparties verticalement sans
  // chevauchement, dans leur ordre, au plus près de leur position naturelle (moindres carrés par groupe de voisines)
  function spread(items, H, top) {
    if (items.length < 2) return;
    items.sort((p, q) => p.y - q.y);
    const offs = its => { let o = 0; return its.map(it => { const r = o; o += it.h || H; return r; }); };
    const place = c => {
      const o = offs(c.its);
      c.top = Math.max(top, c.its.reduce((s, it, i) => s + it.y - o[i], 0) / c.its.length);
      c.size = o[o.length - 1] + (c.its[c.its.length - 1].h || H);
    };
    const cl = items.map(it => { const c = { its: [it] }; place(c); return c; });
    for (let i = 1; i < cl.length;) {
      const a = cl[i - 1], b = cl[i];
      if (a.top + a.size > b.top + 0.5) { a.its = a.its.concat(b.its); place(a); cl.splice(i, 1); i = Math.max(1, i - 1); } else i++;
    }
    cl.forEach(c => { const o = offs(c.its); c.its.forEach((it, i) => {
      const y = c.top + o[i]; it.t.setAttribute('y', y.toFixed(1)); if (it.sub) it.sub.setAttribute('y', (y + H).toFixed(1));
    }); });
  }

  function draw(box, o) {
    const fr = CH.frame(box, { height: o.height, width: o.width }), svg = fr.svg, Wd = fr.Wd, Ht = fr.Ht;
    const lo = o.lo ?? 0, hi = o.hi ?? 1200, span = hi - lo;
    const m = Object.assign({ l: 88, t: 62, b: 72, r: 118 }, o.margin || {});
    const L = Math.min(Wd - m.l - m.r, Ht - m.t - m.b);
    const X = v => m.l + (v - lo) / span * L, Y = v => m.t + L - (v - lo) / span * L;
    const x0 = m.l, y0 = m.t + L, fs = o.font || 19;
    const ticks = o.ticks || CH.niceTicks(lo, hi, 6).filter(v => v >= lo && v <= hi);
    const eqs = (o.eq || []).filter(e => e && e.y != null);
    const px = span / L;                                  // unités par pixel
    const near = (v, list) => list.some(w => Math.abs(v - w) < 58 * px);
    // Une valeur d'équilibre estompée trop proche d'une valeur pleine n'est pas écrite sur l'axe (les étiquettes se chevaucheraient)
    eqs.forEach(e => { if (e.faded && eqs.some(f => !f.faded && Math.abs(f.y - e.y) < 62 * px)) { if (e.xLabel !== true) e.xLabel = false; if (e.yLabel !== true) e.yLabel = false; } });
    const eqX = eqs.filter(e => e.xLabel !== false).map(e => e.y), eqY = eqs.filter(e => e.yLabel !== false).map(e => e.y);
    const extraX = (o.xMarks || []).map(e => e.v).concat(o.gap ? [o.gap.y] : []);
    const extraY = o.gap ? [o.gap.y, o.gap.a + o.gap.b * o.gap.y] : [];

    // Axes fléchés, graduations, titres
    seg(svg, x0, y0, x0, m.t - 26, { class: 'ch-axis', 'marker-end': fr.arrow });
    seg(svg, x0, y0, x0 + L + 26, y0, { class: 'ch-axis', 'marker-end': fr.arrow });
    if (lo > 0) {
      // Axes tronqués : deux traits obliques près de l'origine
      const brk = (x, y, vert) => { const g = CH.el('g', {}, svg); CH.el('rect', vert ? { x: x - 6, y: y - 5, width: 12, height: 10, fill: '#FFFFFF' } : { x: x - 5, y: y - 6, width: 10, height: 12, fill: '#FFFFFF' }, g);
        [-4, 4].forEach(d => seg(g, vert ? x - 8 : x + d - 4, vert ? y + d + 4 : y + 8, vert ? x + 8 : x + d + 4, vert ? y + d - 4 : y - 8, { stroke: '#111', 'stroke-width': 2 })); };
      brk(x0 + 16, y0, false); brk(x0, y0 - 16, true);
    }
    ticks.forEach(v => {
      seg(svg, X(v), y0, X(v), y0 + 7, { class: 'ch-tickmark' });
      seg(svg, x0 - 7, Y(v), x0, Y(v), { class: 'ch-tickmark' });
      if (!near(v, eqX.concat(extraX))) CH.txt(svg, X(v), y0 + 31, fmt(v, 0), 'ch-tick ch-num', { 'text-anchor': 'middle', style: `font-size:${fs}px` });
      if (!near(v, eqY.concat(extraY))) CH.txt(svg, x0 - 13, Y(v) + 6.5, fmt(v, 0), 'ch-tick ch-num', { 'text-anchor': 'end', style: `font-size:${fs}px` });
    });
    CH.txt(svg, x0 - 12, m.t - 38, o.yTitle || 'Demande globale planifiée DG(Y), milliards', 'ch-ytitle', { 'text-anchor': 'start', style: `font-size:${fs}px` });
    CH.txt(svg, x0 + L + 26, y0 + 62, o.xTitle || 'Production Y, milliards', 'ch-xtitle', { 'text-anchor': 'end', style: `font-size:${fs}px` });

    const plot = CH.el('g', {}, svg);
    // Étiquettes posées au bout des droites (à droite du carré) : celles qui se chevauchent sont décalées vers le bas
    const ends = [];
    // Production potentielle
    if (o.potentiel) {
      const p = o.potentiel, g = fade(CH.el('g', {}, plot), p.anim, p.delay);
      seg(g, X(p.y), y0, X(p.y), m.t - 4, { stroke: C.petrole, 'stroke-width': 2.2, 'stroke-dasharray': '8 6' });
      CH.txt(g, X(p.y), m.t - 12, p.label || 'potentiel', 'ch-lab', { 'text-anchor': 'middle', fill: CH.darken(C.petrole), style: `font-size:${fs}px` });
    }
    // Droite à 45°
    if (o.diag !== false) {
      const d = o.diag || {}, g = fade(CH.el('g', {}, plot), d.anim, d.delay);
      const p = CH.el('path', { d: `M${X(lo)},${Y(lo)} L${X(hi)},${Y(hi)}`, fill: 'none', stroke: C.ink, 'stroke-width': 2.4 }, g);
      if (d.anim) drawIn(p, 1, d.delay || 0);
      const t = CH.txt(g, X(hi) + 10, Y(hi) + 7, d.label || 'Y = DG(Y)', 'ch-lab', { fill: C.ink, style: `font-size:${fs}px` });
      const sub = d.sub ? CH.txt(g, X(hi) + 10, Y(hi) + 7 + fs + 4, d.sub, 'ch-lab', { fill: '#3E4954', style: `font-size:${fs - 2}px;font-weight:500` }) : null;
      ends.push({ t, sub, x: X(hi) + 10, y: Y(hi) + 7, h: sub ? 2 * (fs + 4) : fs + 4 });
    }
    // Droites DG = a + b Y, limitées au carré
    const clip = (a, b) => {
      let xa = lo, xb = hi;
      if (Math.abs(b) < 1e-9) { if (a < lo - 1e-9 || a > hi + 1e-9) return null; }
      else { const u = (lo - a) / b, w = (hi - a) / b; xa = Math.max(lo, Math.min(u, w)); xb = Math.min(hi, Math.max(u, w)); }
      return xa < xb ? [xa, xb] : null;
    };
    (o.lines || []).forEach(l => {
      const c = clip(l.a, l.b); if (!c) return;
      const g = fade(CH.el('g', {}, plot), l.anim && l.dash, l.delay);
      const p = CH.el('path', { d: `M${X(c[0])},${Y(l.a + l.b * c[0])} L${X(c[1])},${Y(l.a + l.b * c[1])}`, fill: 'none', stroke: l.color || C.olive,
        'stroke-width': l.width || (l.faded ? 2.4 : 4), 'stroke-dasharray': l.dash || (l.faded ? '7 6' : null), 'stroke-linecap': 'round', opacity: l.faded ? 0.75 : 1 }, g);
      if (l.anim && !l.dash && !l.faded) drawIn(p, l.dur || 1, l.delay || 0);
      if (l.label) {
        const gl = fade(CH.el('g', {}, plot), l.anim, (l.delay || 0) + (l.anim ? 0.6 : 0));
        const st = l.labelAt === 'start', xe = st ? c[0] + (l.labelDx || span * 0.03) : c[1], ye = l.a + l.b * xe;
        const t = CH.txt(gl, X(xe) + (st ? 0 : 10), Y(ye) + (st ? -12 : 7) + (l.labelDy || 0), l.label, 'ch-lab', { fill: l.faded ? '#6B7782' : CH.darken(l.color || C.olive), style: `font-size:${fs}px;font-weight:700` });
        if (!st) ends.push({ t, x: X(xe) + 10, y: Y(ye) + 7 + (l.labelDy || 0) });
      }
    });
    // Ordonnée à l'origine (dépense autonome A) : point sur l'axe vertical et valeur en gras
    (o.intercepts || []).forEach(q => {
      const g = fade(CH.el('g', {}, plot), q.anim, q.delay), col = q.color || C.olive;
      CH.el('circle', { cx: x0, cy: Y(q.a), r: 7.5, fill: q.faded ? '#fff' : col, stroke: q.faded ? '#8A9BA8' : '#fff', 'stroke-width': q.faded ? 2.5 : 2 }, g);
      if (q.label !== false) CH.txt(g, x0 + 14, Y(q.a) + (q.dy ?? -12), q.label || `A = ${fmt(q.a, 0)}`, 'ch-val', { fill: q.faded ? '#6B7782' : CH.darken(col), style: `font-size:${fs}px` });
    });
    // Triangle de pente : + dx en abscisse, + b dx en ordonnée
    (o.slopes || []).forEach(q => {
      const g = fade(CH.el('g', {}, plot), q.anim, q.delay), col = q.color || C.teal;
      const xa = q.x, xb = q.x + q.dx, ya = q.a + q.b * xa, yb = q.a + q.b * xb;
      seg(g, X(xa), Y(ya), X(xb), Y(ya), { stroke: col, 'stroke-width': 2.6 });
      seg(g, X(xb), Y(ya), X(xb), Y(yb), { stroke: col, 'stroke-width': 2.6 });
      CH.txt(g, (X(xa) + X(xb)) / 2, Y(ya) + 27, `+${NB}${fmt(q.dx, 0)}`, 'ch-val', { 'text-anchor': 'middle', fill: CH.darken(C.blue), style: `font-size:${fs}px` });
      CH.txt(g, X(xb) + 10, (Y(ya) + Y(yb)) / 2 + 7, `+${NB}${num(q.b * q.dx)}`, 'ch-val', { fill: CH.darken(col), style: `font-size:${fs}px` });
    });
    // Écart entre production et demande à une production donnée : les stocks varient, la production s'ajuste.
    // Valeurs lues sur les axes : la production (bleu) et la demande (olive) ; le segment rouge est la variation des stocks.
    if (o.gap) {
      const q = o.gap, dg = q.a + q.b * q.y, g = fade(CH.el('g', {}, plot), q.anim, q.delay), up = dg > q.y;
      seg(g, X(q.y), y0, X(q.y), Y(q.y), { stroke: C.blue, 'stroke-width': 1.5, 'stroke-dasharray': '3 5' });
      seg(g, x0, Y(q.y), X(q.y), Y(q.y), { stroke: C.blue, 'stroke-width': 1.5, 'stroke-dasharray': '3 5' });
      seg(g, x0, Y(dg), X(q.y), Y(dg), { stroke: C.olive, 'stroke-width': 1.5, 'stroke-dasharray': '3 5' });
      seg(g, X(q.y), Y(q.y), X(q.y), Y(dg), { stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'butt' });
      CH.el('circle', { cx: X(q.y), cy: Y(q.y), r: 7, fill: '#fff', stroke: C.blue, 'stroke-width': 3 }, g);
      CH.el('circle', { cx: X(q.y), cy: Y(dg), r: 7, fill: '#fff', stroke: C.olive, 'stroke-width': 3 }, g);
      CH.txt(g, X(q.y), y0 + 31, fmt(q.y, 0), 'ch-val ch-num', { 'text-anchor': 'middle', fill: CH.darken(C.blue), style: `font-size:${fs}px` });
      CH.txt(g, x0 - 13, Y(q.y) + 6.5, fmt(q.y, 0), 'ch-val ch-num', { 'text-anchor': 'end', fill: CH.darken(C.blue), style: `font-size:${fs}px` });
      CH.txt(g, x0 - 13, Y(dg) + 6.5, fmt(dg, 0), 'ch-val ch-num', { 'text-anchor': 'end', fill: CH.darken(C.olive), style: `font-size:${fs}px` });
      CH.txt(g, X(q.y) - 14, (Y(q.y) + Y(dg)) / 2 + 7, `stocks ${sgn(q.y - dg, 0)}`, 'ch-val', { 'text-anchor': 'end', fill: CH.darken(C.red), style: `font-size:${fs}px` });
      // La production va vers la demande : flèche le long de l'axe horizontal
      const xa = X(q.y) + (up ? 10 : -10), xb = X(q.y + (up ? 1 : -1) * span * 0.11);
      seg(g, xa, y0 - 16, xb, y0 - 16, { stroke: C.blue, 'stroke-width': 3.4, 'marker-end': fr.arrow });
    }
    // Flèche de déplacement vertical d'une droite (variation de la dépense autonome)
    (o.shifts || []).forEach(s => {
      const g = fade(CH.el('g', {}, plot), s.anim, s.delay);
      seg(g, X(s.x), Y(s.from), X(s.x), Y(s.to) + (s.to < s.from ? -3 : 3), { stroke: s.color || C.olive, 'stroke-width': 3.4, 'marker-end': fr.arrow });
      const t = CH.txt(g, X(s.x) + (s.side || 1) * 12, (Y(s.from) + Y(s.to)) / 2 + 7, s.label, 'ch-val', { 'text-anchor': (s.side || 1) > 0 ? 'start' : 'end', fill: CH.darken(s.color || C.olive), style: `font-size:${fs}px` });
      if ((s.side || 1) > 0) ends.push({ t, x: X(s.x) + 12, y: (Y(s.from) + Y(s.to)) / 2 + 7 });
    });
    spread(ends.filter(e => e.x > X(hi) - 60), fs + 4, fs + 2);
    // Escalier des tours successifs : la demande baisse (vertical), la production suit (horizontal)
    if (o.stairs) {
      const st = o.stairs, b = st.b, a = st.a, n = st.n || 6, dt = st.step || 0.45;
      let x = st.y0, yv = st.y0, i = 0;
      for (let j = 0; j < n; j++) {
        const yd = a + b * x;                          // demande à la production x
        if (Math.abs(yd - yv) < span * 0.004) break;
        const g1 = fade(CH.el('g', {}, plot), st.anim, (st.delay || 0) + dt * i++);
        seg(g1, X(x), Y(yv), X(x), Y(yd), { stroke: st.colorV || C.olive, 'stroke-width': 3.2, 'stroke-linecap': 'round' });
        const g2 = fade(CH.el('g', {}, plot), st.anim, (st.delay || 0) + dt * i++);
        seg(g2, X(x), Y(yd), X(yd), Y(yd), { stroke: st.colorH || C.blue, 'stroke-width': 3.2, 'stroke-linecap': 'round' });
        yv = yd; x = yd;
      }
    }
    // Tours successifs en flèches (chapitre 3, écran cible ; Arnaud, 23 novembre 2026) : verticales vers le bas, puis
    // horizontales vers la gauche, une couleur par type ; étiquette sur la première flèche de chaque type ; pointe seulement
    // quand la flèche est assez longue pour la porter
    if (o.tours) {
      const st = o.tours, b = st.b, a = st.a, n = st.n || 6, dt = st.step || 0.45, w = 3.2, defs = svg.querySelector('defs');
      const pointe = col => {
        const id = 'croix-tour-' + (draw.nt = (draw.nt || 0) + 1);
        const mk = CH.el('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 4, markerHeight: 4, orient: 'auto-start-reverse' }, defs);
        CH.el('path', { d: 'M0,0 L10,5 L0,10 z', fill: col }, mk);
        return `url(#${id})`;
      };
      const pV = pointe(st.colorV), pH = pointe(st.colorH);
      const fleche = (g, xa, ya, xb, yb, col, p) => {
        const len = Math.hypot(xb - xa, yb - ya), tip = len >= 16, r = tip ? 2.4 / len : 0;
        seg(g, xa, ya, xb - (xb - xa) * r, yb - (yb - ya) * r, { stroke: col, 'stroke-width': w, 'stroke-linecap': tip ? 'butt' : 'round', 'marker-end': tip ? p : null });
      };
      const lab = (g, x, y, lines, anchor, col, up) => lines.forEach((s, k) => CH.txt(g, x, y + (up ? k - lines.length + 1 : k) * (fs + 3), s, 'ch-lab',
        { 'text-anchor': anchor, fill: CH.darken(col), style: `font-size:${fs}px;font-weight:700` }));
      let x = st.y0, yv = st.y0, i = 0;
      for (let j = 0; j < n; j++) {
        const yd = a + b * x;
        if (Math.abs(yd - yv) < span * 0.004) break;
        const g1 = fade(CH.el('g', {}, plot), st.anim, (st.delay || 0) + dt * i++);
        fleche(g1, X(x), Y(yv), X(x), Y(yd), st.colorV, pV);
        if (!j && st.labelV) lab(g1, X(x) - 8, Y(yv) - 12, st.labelV, 'end', st.colorV, true);
        const g2 = fade(CH.el('g', {}, plot), st.anim, (st.delay || 0) + dt * i++);
        fleche(g2, X(x), Y(yd), X(yd), Y(yd), st.colorH, pH);
        if (!j && st.labelH) lab(g2, X(x) + 10, Y(yd) + 2, st.labelH, 'start', st.colorH, false);
        yv = yd; x = yd;
      }
    }
    // Variation de la production : flèche horizontale juste au-dessus de l'axe
    (o.dY || []).forEach(d => {
      const g = fade(CH.el('g', {}, plot), d.anim, d.delay), yy = y0 - (d.h || 22);
      seg(g, X(d.from), yy, X(d.to) + (d.to < d.from ? 3 : -3), yy, { stroke: d.color || C.blue, 'stroke-width': 3.4, 'marker-end': fr.arrow });
      CH.txt(g, (X(d.from) + X(d.to)) / 2, yy - 12, d.label, 'ch-val', { 'text-anchor': 'middle', fill: CH.darken(d.color || C.blue), style: `font-size:${fs}px` });
    });
    // Équilibres : point sur la droite à 45°, pointillés vers les axes, valeurs en couleur sur les axes
    eqs.forEach(e => {
      const g = CH.el('g', {}, plot), col = e.color || C.blue;
      const gg = fade(CH.el('g', {}, g), e.anim, e.delay);
      if (e.guides !== false) {
        seg(gg, X(e.y), Y(e.y), X(e.y), y0, { stroke: col, 'stroke-width': 1.5, 'stroke-dasharray': '3 5', opacity: e.faded ? 0.6 : 1 });
        seg(gg, X(e.y), Y(e.y), x0, Y(e.y), { stroke: col, 'stroke-width': 1.5, 'stroke-dasharray': '3 5', opacity: e.faded ? 0.6 : 1 });
      }
      CH.el('circle', { cx: X(e.y), cy: Y(e.y), r: e.faded ? 7 : 9, fill: e.faded ? '#fff' : col, stroke: e.faded ? col : '#fff', 'stroke-width': e.faded ? 3 : 2.5 }, gg);
      const lab = e.value || num(e.y);
      if (e.xLabel !== false) CH.txt(gg, X(e.y), y0 + 31, lab, 'ch-val ch-num', { 'text-anchor': 'middle', fill: e.faded ? '#6B7782' : CH.darken(col), style: `font-size:${fs}px` });
      if (e.yLabel !== false) CH.txt(gg, x0 - 13, Y(e.y) + 6.5, lab, 'ch-val ch-num', { 'text-anchor': 'end', fill: e.faded ? '#6B7782' : CH.darken(col), style: `font-size:${fs}px` });
      if (e.label) CH.txt(gg, X(e.y) + (e.dx ?? -14), Y(e.y) + (e.dy ?? -16), e.label, 'ch-lab', { 'text-anchor': e.anchor || 'end', fill: e.faded ? '#6B7782' : CH.darken(col), style: `font-size:${fs}px;font-weight:700` });
    });
    (o.xMarks || []).forEach(e => CH.txt(svg, X(e.v), y0 + 31, e.label || fmt(e.v, 0), 'ch-val ch-num', { 'text-anchor': 'middle', fill: CH.darken(e.color || C.blue), style: `font-size:${fs}px` }));
    halo(svg, 'text.ch-lab,text.ch-val');
    return { svg, X, Y, m, L, x0, y0, arrow: fr.arrow, plot };
  }
  return { draw, C, sgn, num };
})();
