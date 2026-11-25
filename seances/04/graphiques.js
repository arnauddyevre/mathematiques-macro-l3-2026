/* Les cinq tracés emploient le moteur Croix du chapitre 3, déjà adapté en séance 3.
   Seuls les niveaux autonomes de la figure sont choisis pour l'illustration. */
(function () {
  'use strict';
  const ids = ['croix-cours', 'croix-trace', 'croix-pente', 'croix-multiplicateur', 'croix-canaux'];
  const casCours = { a: 400, b: 0.6 };
  const graphique = (v) => ({ a: (1 - v) * 200 + 50 + 150, b: (1 - v) * 0.6 * (1 - 0.4) });
  const initiale = graphique(0);
  const standard = 20;
  const ardoise = '#526780', orange = '#B45309';
  const fr = (n, decimals = 0) => n.toLocaleString('fr-FR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const equilibre = droite => droite.a / (1 - droite.b);

  function tracer(el, etape, impression = false) {
    const zone = el.querySelector('.croix-chart');
    const cours = el.id === 'croix-cours';
    const introduction = el.id === 'croix-trace';
    const curseur = el.querySelector('input');
    const taux = curseur && etape >= 3 && !impression ? Number(curseur.value) : standard;
    const taxee = graphique(taux / 100);
    const avant = cours ? casCours : initiale;
    const montrerTaxe = !cours && (!introduction || etape >= 1) && taux !== 0;
    const montrerPoint = montrerTaxe && (!introduction || etape >= 2);
    const ancien = montrerTaxe ? { faded: true } : {};
    const droites = [{ ...avant, color: ardoise, label: cours ? 'DG(Y)' : 'sans taxe', ...ancien }];
    const points = [];
    const ordonnees = [];
    if (montrerTaxe) droites.push({ ...taxee, color: orange, label: `taxe de ${taux} %` });
    if (!cours || etape >= 2) points.push({ y: equilibre(avant), color: ardoise, ...ancien,
      xLabel: true, yLabel: !montrerTaxe, label: cours ? 'équilibre' : '' });
    if (montrerPoint) {
      // Près de v = 0, les deux points ont presque la même abscisse.
      if (Math.abs(equilibre(taxee) - equilibre(avant)) < 75) points[0].xLabel = false;
      points.push({ y: equilibre(taxee), color: orange, value: fr(equilibre(taxee)), yLabel: false });
    }
    if (el.id === 'croix-pente' && etape >= 1) {
      ordonnees.push({ a: avant.a, color: ardoise, label: '400', dy: -12 }, { a: taxee.a, color: orange, label: '360', dy: 24 });
    }
    const { svg } = Croix.draw(zone, { width: 690, height: 610, margin: { l: 76, r: 145, t: 66, b: 82 }, font: 21,
      hi: cours ? 1200 : 800, ticks: cours ? [0, 400, 800, 1200] : [0, 200, 400, 600, 800],
      xTitle: 'Production Y, en Md€', yTitle: 'Demande prévue DG(Y), en Md€',
      lines: droites, eq: points, intercepts: ordonnees });
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', zone.getAttribute('aria-label'));
    // Infobulles natives des droites et des points. La lecture au clavier est aussi
    // assurée par les étapes de projection et, sur III.5, par le curseur étiqueté.
    const traits = svg.querySelectorAll('path[stroke-linecap="round"]');
    droites.forEach((d, i) => {
      if (!traits[i]) return;
      Charts.el('title', {}, traits[i]).textContent = `${d.label} · DG(Y) = ${fr(d.a)} + ${fr(d.b, cours ? 1 : 3)}Y`;
    });
    const cercles = [...svg.querySelectorAll('circle')].slice(ordonnees.length);
    points.forEach((point, i) => {
      if (cercles[i]) Charts.el('title', {}, cercles[i]).textContent = `Production et demande : ${fr(point.y, 1)} Md€`;
    });
    if (curseur) {
      const k = 1 / (1 - taxee.b);
      el.querySelector('output').textContent = `v = ${taux} % · k ≈ ${fr(k, 2)} · Y* ≈ ${fr(equilibre(taxee))} Md€`;
    }
  }
  const lecture = () => document.body.classList.contains('reading');
  const toutTracer = (impression = false) => ids.forEach(id => {
    const el = Deck.slideEl(id);
    if (el) tracer(el, 99, impression);
  });
  for (const id of ids) {
    Deck.on(id, { step(el, etape) { tracer(el, lecture() ? 99 : etape); } });
    const el = Deck.slideEl(id);
    if (el?.matches('.is-active,.show-all')) tracer(el, lecture() ? 99 : Deck.step);
  }
  document.addEventListener('input', event => {
    if (event.target.id === 'taux-ventes') tracer(event.target.closest('.slide'), 99);
  });
  new MutationObserver(() => { if (lecture()) toutTracer(); })
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('beforeprint', () => toutTracer(true));
  window.addEventListener('afterprint', () => {
    if (lecture()) toutTracer();
    else { const el = document.querySelector('.is-active .croix-chart')?.closest('.slide'); if (el) tracer(el, Deck.step); }
  });
})();
