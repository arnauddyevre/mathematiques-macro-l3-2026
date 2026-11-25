/* Contenu étudiant avec solutions pédagogiques. Généré par build_support.cjs. */
window.COURSE = {
  "title": "Équilibres et statique comparative",
  "chapter": "Mathématiques · Soutien",
  "author": "Arnaud Dyèvre",
  "session": 3,
  "date": "2026-11-19",
  "dateLabel": "Jeudi 19 novembre 2026",
  "startsAt": "2026-11-19T08:00:00+01:00",
  "endsAt": "2026-11-19T09:30:00+01:00",
  "timezone": "Europe/Paris"
};
window.MATHS_PLAN = [
  "La dette : statique comparative de <i>d</i>*",
  "La croix keynésienne : la même recette"
];
window.SLIDES = [
  {
    "id": "couverture",
    "title": "Équilibres et statique comparative",
    "layout": "cover",
    "html": "<div class=\"math-cover\">\n          <p class=\"cover-label\">Mathématiques · Soutien · Séance 3</p>\n          <h1>Équilibres et statique comparative</h1>\n          <div class=\"cover-details\">\n            <p class=\"cover-author\">Arnaud Dyèvre</p>\n            <p class=\"cover-date\"><time datetime=\"2026-11-19\">Jeudi 19 novembre 2026</time></p>\n            <p class=\"cover-time\">8 h – 9 h 30 · Heure de Paris</p>\n          </div>\n        <p class=\"public-support-link\"><a href=\"https://arnauddyevre.github.io/mathematiques-macro-l3-2026/seances/03/\">Ouvrir la version interactive du support</a></p></div>"
  },
  {
    "id": "objectif",
    "title": "Dans cette session : trouver un équilibre, puis le faire varier",
    "part": "Introduction",
    "html": "<p class=\"slide-intro\">Focus sur la dette (chapitre 3 du cours de macro)</p><div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><i>d</i>* = <span class=\"frac\"><span><i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></span><span><i class=\"k-qg\">g</i> − (<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>)</span></span></div><div class=\"explanation\"><p><strong>Comprendre ce qui fait monter la dette</strong><br>Trouver le ratio de dette stationnaire, puis l’effet de chaque paramètre sur ce ratio.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\"><span class=\"frac\"><span>∂<i>d</i>*</span><span>∂<i class=\"k-qg\">g</i></span></span>, &ensp;<span class=\"frac\"><span>∂<span class=\"k-vol\"><i>Y</i>*</span></span><span>∂<i class=\"k-dep\">A</i></span></span></div><div class=\"explanation\"><p><strong>Faire varier un paramètre</strong><br>Mesurer comment l’équilibre change quand un seul paramètre change : c’est la statique comparative.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"k-dep\">DG(<i data-k=\"\">Y</i>*)</span></div><div class=\"explanation\"><p><strong>Résoudre une croix keynésienne</strong><br>La même recette en trois étapes, avec ou sans impôts et importations.</p></div></div></div>",
    "cls": "seance3"
  },
  {
    "id": "partie-1",
    "title": "La dette : statique comparative de <i>d</i>*",
    "part": "La dette : statique comparative de <i>d</i>*",
    "layout": "section",
    "html": "<div class=\"math-plan\"><ol><li class=\"active\">La dette : statique comparative de <i>d</i>*</li><li>La croix keynésienne : la même recette</li></ol></div>"
  },
  {
    "id": "dette-equation",
    "title": "Le ratio de dette d’une année à l’autre",
    "part": "La dette : statique comparative de <i>d</i>*",
    "html": "<div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><i>D</i>(<i>t</i> + 1) = <i>D</i>(<i>t</i>)(1 + <i class=\"k-qi\">i</i>) + (<i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i>)<i>Y</i>(<i>t</i>)</div><div class=\"explanation\"><p><strong>La dette</strong><br>Elle augmente des intérêts, au taux <i class=\"k-qi\">i</i>, et du déficit primaire : dépenses <i class=\"k-qb\">b</i> hors intérêts moins impôts <i class=\"k-qt\">τ</i>, en part du PIB.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\"><i>Y</i>(<i>t</i> + 1) = <i>Y</i>(<i>t</i>)(1 + <i class=\"k-qg\">g</i>)(1 + <i class=\"k-qp\">π</i>)<br>≈ <i>Y</i>(<i>t</i>)(1 + <i class=\"k-qg\">g</i> + <i class=\"k-qp\">π</i>)</div><div class=\"explanation\"><p><strong>Le PIB nominal</strong><br>Il croît avec la croissance réelle <i class=\"k-qg\">g</i> et l’inflation <i class=\"k-qp\">π</i>. On néglige le produit <i>gπ</i> : 0,020 × 0,012 ≈ 0,0002.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><span class=\"result\"><i>d</i>(<i>t</i> + 1) ≈ <span class=\"frac\"><span>(1 + <i class=\"k-qi\">i</i>)<i>d</i>(<i>t</i>) + <i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></span><span>1 + <i class=\"k-qg\">g</i> + <i class=\"k-qp\">π</i></span></span></span></div><div class=\"explanation\"><p><strong>Le ratio <i>d</i> = <i>D</i>/<i>Y</i></strong><br>Diviser la première équation par <i>Y</i>(<i>t</i> + 1).</p></div></div></div>",
    "cls": "seance3"
  },
  {
    "id": "dette-point-fixe",
    "title": "Trouver <i>d</i>* : une recette en trois étapes",
    "part": "La dette : statique comparative de <i>d</i>*",
    "html": "<div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><i>d</i>(<i>t</i> + 1) = <i>d</i>(<i>t</i>) = <i>d</i>*</div><div class=\"explanation\"><p><strong>1. Écrire la condition d’équilibre</strong><br>Le ratio ne varie plus d’une année à l’autre.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\"><i>d</i>*(1 + <i class=\"k-qg\">g</i> + <i class=\"k-qp\">π</i>) = (1 + <i class=\"k-qi\">i</i>)<i>d</i>* + <i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></div><div class=\"explanation\"><p><strong>2. Expliciter</strong><br>Remplacer <i>d</i>(<i>t</i>) et <i>d</i>(<i>t</i> + 1) par <i>d</i>*, puis multiplier par <span class=\"nw\">1 + <i class=\"k-qg\">g</i> + <i class=\"k-qp\">π</i></span>.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><i>d</i>*(<i class=\"k-qg\">g</i> + <i class=\"k-qp\">π</i> − <i class=\"k-qi\">i</i>) = <i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></div><div class=\"explanation\"><p><strong>3. Réarranger</strong><br>Soustraire (1 + <i class=\"k-qi\">i</i>)<i>d</i>* aux deux membres.</p></div></div><div class=\"derivation-row\" data-step=\"3\"><div class=\"equation\"><span class=\"result\"><i>d</i>* = <span class=\"frac\"><span><i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></span><span><i class=\"k-qg\">g</i> − (<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>)</span></span></span></div><div class=\"explanation\"><p><strong>Diviser, si <i class=\"k-qg\">g</i> ≠ <i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i></strong><br>Le ratio stationnaire ne dépend que des paramètres.</p></div></div></div>",
    "cls": "seance3 four-rows"
  },
  {
    "id": "statique-comparative",
    "title": "La statique comparative : comment <i>d</i>* réagit à un paramètre",
    "part": "La dette : statique comparative de <i>d</i>*",
    "html": "<div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><i>d</i>* = <span class=\"frac\"><span><i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></span><span><i class=\"k-qg\">g</i> − (<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>)</span></span></div><div class=\"explanation\"><p><strong>1. Écrire l’équilibre en fonction des paramètres</strong><br>Le ratio stationnaire dépend de quatre paramètres : <i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i>, <i class=\"k-qg\">g</i>, <i class=\"k-qi\">i</i> et <i class=\"k-qp\">π</i>.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\"><span class=\"frac\"><span>∂<i>d</i>*</span><span>∂<i class=\"k-qg\">g</i></span></span></div><div class=\"explanation\"><p><strong>2. Dériver par rapport à un seul paramètre</strong><br>Les autres paramètres restent fixes : c’est une dérivée partielle, notée ∂.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\">Δ<i>d</i>* ≈ <span class=\"frac\"><span>∂<i>d</i>*</span><span>∂<i class=\"k-qg\">g</i></span></span> × Δ<i class=\"k-qg\">g</i></div><div class=\"explanation\"><p><strong>3. Lire le signe, puis la taille</strong><br>Le signe dit si le ratio monte ou baisse. Multipliée par la variation du paramètre, la dérivée donne l’ordre de grandeur de l’effet.</p></div></div></div><aside class=\"definition\" data-step=\"3\"><p class=\"definition-label\">Définition</p><p><strong>Statique comparative</strong> : comparer les équilibres obtenus pour deux valeurs d’un paramètre, les autres restant fixes. Elle ne décrit pas le passage d’un équilibre à l’autre.</p></aside>",
    "cls": "seance3"
  },
  {
    "id": "dette-statique",
    "title": "Statique comparative de <i>d</i>* : le sens des effets",
    "part": "La dette : statique comparative de <i>d</i>*",
    "html": "<p class=\"slide-intro\"><i>d</i>* = <span class=\"frac\"><span><i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></span><span><i class=\"k-qg\">g</i> − (<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>)</span></span>, avec un déficit primaire (<i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i> &gt; 0) et <i class=\"k-qg\">g</i> &gt; <i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>.</p><div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><span class=\"frac\"><span>∂<i>d</i>*</span><span>∂(<i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i>)</span></span> = <span class=\"frac\"><span>1</span><span><i class=\"k-qg\">g</i> − (<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>)</span></span> &gt; 0</div><div class=\"explanation\"><p><strong>Le déficit primaire</strong><br>Plus de déficit primaire : un ratio stationnaire plus élevé.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\"><span class=\"frac\"><span>∂<i>d</i>*</span><span>∂<i class=\"k-qg\">g</i></span></span> = − <span class=\"frac\"><span><i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></span><span>(<i class=\"k-qg\">g</i> − (<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>))<sup>2</sup></span></span> &lt; 0</div><div class=\"explanation\"><p><strong>La croissance</strong><br>Plus de croissance : un ratio plus bas. Règle : <span class=\"nw\">(1/<i>x</i>)′ = −1/<i>x</i><sup>2</sup></span>.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><span class=\"frac\"><span>∂<i>d</i>*</span><span>∂<i class=\"k-qp\">π</i></span></span> = <span class=\"frac\"><span>∂<i>d</i>*</span><span>∂<i class=\"k-qg\">g</i></span></span> &lt; 0</div><div class=\"explanation\"><p><strong>L’inflation, à taux nominal donné</strong><br>Même effet que la croissance : <i class=\"k-qg\">g</i> et <i class=\"k-qp\">π</i> n’interviennent que par leur somme.</p></div></div><div class=\"derivation-row\" data-step=\"3\"><div class=\"equation\"><span class=\"frac\"><span>∂<i>d</i>*</span><span>∂<i class=\"k-qi\">i</i></span></span> = − <span class=\"frac\"><span>∂<i>d</i>*</span><span>∂<i class=\"k-qg\">g</i></span></span> &gt; 0</div><div class=\"explanation\"><p><strong>Le taux d’intérêt</strong><br>Effet opposé : un taux plus élevé relève le ratio stationnaire.</p></div></div></div>",
    "cls": "seance3 four-rows"
  },
  {
    "id": "dette-chiffres",
    "title": "La taille des effets : la France en 2019",
    "part": "La dette : statique comparative de <i>d</i>*",
    "html": "<div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><i>d</i>* = <span class=\"frac\"><span>0,9</span><span>2,0 − (1,6 − 1,2)</span></span> = <span class=\"frac\"><span>0,9</span><span>1,6</span></span> ≈ 56&#8239;%</div><div class=\"explanation\"><p><strong>Le point de départ</strong><br>Déficit primaire de 0,9 % du PIB ; <i class=\"k-qg\">g</i> = 2,0 %, <i class=\"k-qi\">i</i> = 1,6 % et <i class=\"k-qp\">π</i> = 1,2 %.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\"><i>d</i>* = <span class=\"frac\"><span>1,0</span><span>1,6</span></span> = 62,5&#8239;%</div><div class=\"explanation\"><p><strong>Si le déficit primaire passe de 0,9 à 1,0 % du PIB</strong><br>La croissance, le taux d’intérêt et l’inflation gardent leurs valeurs de 2019. Le ratio passe de 56,25 % à 62,5 %, soit +6,25 points de PIB.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><i>d</i>* = <span class=\"frac\"><span>0,9</span><span>2,1 − (1,6 − 1,2)</span></span> ≈ 52,9&#8239;%</div><div class=\"explanation\"><p><strong>Si la croissance passe de 2,0 % à 2,1 %</strong><br>On repart de 2019 avec le déficit initial de 0,9 % du PIB. Le ratio passe de 56,25 % à 52,94 %, soit −3,31 points de PIB.</p></div></div></div>",
    "cls": "seance3 four-rows",
    "source": "Chapitre 3 de macro, « Application numérique : la France en 2019 et en 2025 » : Eurostat, gov_10dd_edpt1 et nama_10_gdp. Calculs du cours.",
    "prov": "mixte"
  },
  {
    "id": "dette-graphique",
    "title": "Près de <i>g</i> = <i>i</i> − <i>π</i>, le ratio stationnaire s’envole",
    "part": "La dette : statique comparative de <i>d</i>*",
    "html": "<div class=\"diagram-layout\"><div class=\"diagram-copy\"><div class=\"equation\"><i>d</i>* = <span class=\"frac\"><span><i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></span><span><i class=\"k-qg\">g</i> − (<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>)</span></span></div>\n      <p>En 2019, la croissance dépasse le taux d’intérêt réel de 1,6 point. À cet écart, on lit 56,25 % du PIB sur la courbe.</p>\n      <p data-step=\"1\">Gardons le déficit à 0,9 % du PIB. Si l’écart diminue de moitié, le ratio double : 0,9 / 0,8 = 112,5 %.</p>\n      <p data-step=\"2\" class=\"diagram-reading\">Si <i class=\"k-qg\">g</i> &lt; <i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>, comme en 2025, la dette ne converge vers aucun ratio stationnaire.</p></div>\n      <div class=\"diagram-panel\"><div id=\"dette-chart\" aria-label=\"Ratio de dette stationnaire selon l’écart entre croissance et taux réel\"></div>\n      <div class=\"chart-controls\"><label for=\"ecart-dette\">Écart <i class=\"k-qg\">g</i> − (<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>)</label><input id=\"ecart-dette\" type=\"range\" min=\"0.2\" max=\"3\" step=\"0.1\" value=\"1.6\"><label for=\"deficit-primaire\">Déficit primaire <i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></label><input id=\"deficit-primaire\" type=\"range\" min=\"0\" max=\"3\" step=\"0.1\" value=\"0.9\"><button type=\"button\" id=\"dette-reset\">Revenir à 2019</button></div>\n      <p id=\"dette-reading\" aria-live=\"polite\"></p>\n      <p class=\"print-reading\">France, 2019 : écart de 1,6 point et déficit primaire de 0,9 % du PIB, <i>d</i>* ≈ 56 %. À déficit identique, un écart de 0,8 point donne 112,5 % du PIB.</p></div></div>",
    "cls": "seance3 chart-slide",
    "source": "Chapitre 3 de macro, « Application numérique : la France en 2019 et en 2025 » : Eurostat, gov_10dd_edpt1 et nama_10_gdp. Calculs du cours.",
    "prov": "sim"
  },
  {
    "id": "dette-solde",
    "title": "Quel solde primaire stabilise la dette ?",
    "part": "La dette : statique comparative de <i>d</i>*",
    "html": "<div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><i class=\"k-qt\">τ</i> − <i class=\"k-qb\">b</i> = ((<i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i>) − <i class=\"k-qg\">g</i>)<i>d</i></div><div class=\"explanation\"><p><strong>Inverser la formule de <i>d</i>*</strong><br>Le solde primaire qui maintient le ratio de dette à son niveau <i>d</i>.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\">1 % × 1,157 ≈ 1,16 % du PIB</div><div class=\"explanation\"><p><strong>Si le taux d’intérêt augmente d’un point</strong><br>Avec une dette de 115,7 % du PIB, la charge d’intérêts augmente de 1,16 point de PIB. Il faut relever le solde primaire d’autant pour garder le même ratio.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><i class=\"k-qt\">τ</i> − <i class=\"k-qb\">b</i> = (0,9 − 0,8) × 1,157 ≈ 0,1&#8239;%</div><div class=\"explanation\"><p><strong>France, 2025</strong><br>Le solde primaire observé est de −2,9 % du PIB : stabiliser la dette demande un effort d’environ 3 points de PIB.</p></div></div></div>",
    "cls": "seance3",
    "source": "Chapitre 3 de macro, valeurs de 2025 : <i>i</i> − <i>π</i> = 2,0 − 1,1 = 0,9 point, <i>g</i> = 0,8 % ; dette de 115,7 % du PIB (Insee Première n° 2106, mai 2026). Calculs du cours.",
    "prov": "mixte"
  },
  {
    "id": "dette-exercice",
    "title": "La dette française en 2019 et en 2025",
    "part": "La dette : statique comparative de <i>d</i>*",
    "html": "<div class=\"exercise-layout\"><div class=\"exercise-data\"><table class=\"data-table\"><thead><tr><th></th><th>2019</th><th>2025</th></tr></thead><tbody>\n      <tr><td>Croissance <i class=\"k-qg\">g</i></td><td>2,0 %</td><td>0,8 %</td></tr>\n      <tr><td>Inflation <i class=\"k-qp\">π</i></td><td>1,2 %</td><td>1,1 %</td></tr>\n      <tr><td>Taux d’intérêt <i class=\"k-qi\">i</i></td><td>1,6 %</td><td>2,0 %</td></tr>\n      <tr><td>Déficit primaire <i class=\"k-qb\">b</i> − <i class=\"k-qt\">τ</i></td><td>0,9 %</td><td>2,9 %</td></tr>\n      <tr><td>Ratio de dette observé</td><td>98 %</td><td>115,7 %</td></tr></tbody></table>\n      <ol class=\"questions\"><li>Calculer <i>d</i>* en 2019. La dette converge-t-elle ?</li><li>En 2019, que devient <i>d</i>* si <i class=\"k-qg\">g</i> augmente de 0,5 point ? Comparer au ratio obtenu à la première question.</li><li>En 2025, quelle croissance <i class=\"k-qg\">g</i> rendrait stationnaire le ratio de 115,7 % ?</li></ol></div><div class=\"math-solutions\" data-solution-for=\"dette-exercice\" data-diffusion=\"apres-seance\"><div class=\"math-solution\" data-step=\"1\"><div class=\"equation\">1. <i>d</i>* = <span class=\"frac\"><span>0,9</span><span>2,0 − 0,4</span></span> ≈ 56&#8239;%</div><p><i class=\"k-qg\">g</i> &gt; <i class=\"k-qi\">i</i> − <i class=\"k-qp\">π</i> : oui, le ratio converge de 98 % vers 56 %.</p></div><div class=\"math-solution\" data-step=\"2\"><div class=\"equation\">2. <i>d</i>* = <span class=\"frac\"><span>0,9</span><span>2,5 − 0,4</span></span> ≈ 42,9&#8239;%</div><p>Le ratio passe de 56,25 % à 42,86 %, soit une baisse de 13,39 points de PIB.</p></div><div class=\"math-solution\" data-step=\"3\"><div class=\"equation\">3. <i class=\"k-qg\">g</i> = 0,9 + <span class=\"frac\"><span>2,9</span><span>1,157</span></span> ≈ 3,4&#8239;%</div><p>Plus de quatre fois la croissance de 2025.</p></div></div></div>",
    "cls": "seance3 exercise",
    "exercise": true,
    "source": "Chapitre 3 de macro, « Application numérique : la France en 2019 et en 2025 » : Eurostat, gov_10dd_edpt1 et nama_10_gdp. Calculs du cours. Ratio de 2025 : Insee Première n° 2106 (mai 2026).",
    "prov": "obs"
  },
  {
    "id": "partie-2",
    "title": "La croix keynésienne : la même recette",
    "part": "La croix keynésienne : la même recette",
    "layout": "section",
    "html": "<div class=\"math-plan\"><ol><li>La dette : statique comparative de <i>d</i>*</li><li class=\"active\">La croix keynésienne : la même recette</li></ol></div>"
  },
  {
    "id": "croix-recette",
    "title": "Résoudre une croix keynésienne : la même recette",
    "part": "La croix keynésienne : la même recette",
    "html": "<div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"k-dep\">DG(<i data-k=\"\">Y</i>*)</span></div><div class=\"explanation\"><p><strong>1. Rendre la demande égale à l’offre</strong><br>C’est la condition d’équilibre : la production <span class=\"k-vol\"><i>Y</i>*</span> est égale à la demande globale qu’elle engendre.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\"><span class=\"k-dep\">DG(<i data-k=\"\">Y</i>*)</span> = <i class=\"k-conso\">C</i> + <i class=\"k-dep\">I</i> + <i class=\"k-dep\">G</i> + <i class=\"k-dep\">X</i> − <i class=\"k-moins\">M</i></div><div class=\"explanation\"><p><strong>2. Expliciter <span class=\"k-dep\">DG(<i data-k=\"\">Y</i>*)</span></strong><br>Remplacer chaque composante de la demande par son équation, évaluée en <span class=\"k-vol\"><i>Y</i>*</span>.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"frac\"><span>dépense autonome</span><span>1 − pente de DG</span></span></div><div class=\"explanation\"><p><strong>3. Réarranger</strong><br>Regrouper les termes en <span class=\"k-vol\"><i>Y</i>*</span> à gauche, factoriser, diviser : <span class=\"k-vol\"><i>Y</i>*</span> ne dépend plus que des paramètres.</p></div></div></div>",
    "cls": "seance3"
  },
  {
    "id": "croix-cours",
    "title": "Appliquer la recette au cas du cours",
    "part": "La croix keynésienne : la même recette",
    "html": "<div class=\"croix-layout\"><div class=\"croix-calculs\"><div><p><strong>À l’équilibre</strong><br>La droite à 45° réunit les points où la production égale la demande.</p><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"k-dep\">DG(<i data-k=\"\">Y</i>*)</span></div></div><div data-step=\"1\"><p><strong>Sans impôts ni commerce extérieur</strong><br>La dépense autonome vaut 100 + 150 + 150 = 400. Sur 1 de revenu supplémentaire, 0,6 est consommé.</p><div class=\"equation\"><span class=\"k-dep\">DG(<i data-k=\"\">Y</i>)</span> = 400 + 0,6<span class=\"k-vol\"><i>Y</i></span></div></div><div data-step=\"2\"><p><strong>Regrouper les termes en <span class=\"k-vol\"><i>Y</i>*</span></strong></p><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> − 0,6<span class=\"k-vol\"><i>Y</i>*</span> = 400</div></div><div data-step=\"3\"><div class=\"equation\"><span class=\"result\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"frac\"><span>400</span><span>0,4</span></span> = 1&#8239;000</span></div><p>À l’intersection, les entreprises vendent exactement ce qu’elles produisent.</p></div></div><div class=\"croix-chart\" role=\"group\" aria-label=\"Croix keynésienne du cours, équilibre à 1 000 milliards\"></div></div>",
    "cls": "seance3",
    "prov": "fictif"
  },
  {
    "id": "croix-exercice",
    "title": "Une économie ouverte, avec impôts",
    "part": "La croix keynésienne : la même recette",
    "html": "<div class=\"exercise-statement\"><div class=\"model\"><div class=\"equation\"><span class=\"k-dep\">DG(<i data-k=\"\">Y</i>)</span> = <i class=\"k-conso\">C</i> + <i class=\"k-dep\">I</i> + <i class=\"k-dep\">G</i> + <i class=\"k-dep\">X</i> − <i class=\"k-moins\">M</i></div><div class=\"equation\"><i class=\"k-conso\">C</i> = <span class=\"k-conso\"><i data-k=\"\">C</i><sub>0</sub></span> + <i class=\"k-conso\">c</i>(1 − <i class=\"k-moins\">τ</i>)<span class=\"k-vol\"><i>Y</i></span> &emsp;&emsp; <i class=\"k-moins\">M</i> = <i class=\"k-moins\">m</i><span class=\"k-vol\"><i>Y</i></span></div></div>\n      <p class=\"model-legend\"><i class=\"k-conso\">c</i> : propension marginale à consommer ; <i class=\"k-moins\">τ</i> : taux d’imposition ; <i class=\"k-moins\">m</i> : propension marginale à importer ; <i class=\"k-dep\">I</i> : investissement autonome ; <i class=\"k-dep\">G</i> et <i class=\"k-dep\">X</i> : dépenses publiques et exportations, fixes.</p>\n      <ol class=\"questions\"><li>Appliquer la recette : trouver <span class=\"k-vol\"><i>Y</i>*</span> et le multiplicateur <i class=\"k-res\">k</i> = Δ<span class=\"k-vol\"><i>Y</i>*</span>/Δ<i class=\"k-dep\">A</i>.</li><li>Lequel de ces changements augmente le multiplicateur ?<br>(a) une baisse de <i class=\"k-dep\">G</i> ; (b) une hausse de <i class=\"k-dep\">I</i> ; (c) une baisse de <i class=\"k-moins\">m</i> ; (d) une hausse de <i class=\"k-moins\">τ</i>.</li></ol></div>",
    "cls": "seance3 exercise",
    "exercise": true,
    "source": "D’après le TD 3 de 2025, exercice 3, avec les notations du cours."
  },
  {
    "id": "croix-correction-y",
    "title": "Correction (1) : trouver <i>Y</i>*",
    "part": "La croix keynésienne : la même recette",
    "html": "<div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"k-dep\">DG(<i data-k=\"\">Y</i>*)</span></div><div class=\"explanation\"><p><strong>1. Rendre la demande égale à l’offre</strong></p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"k-conso\"><i data-k=\"\">C</i><sub>0</sub></span> + <i class=\"k-conso\">c</i>(1 − <i class=\"k-moins\">τ</i>)<span class=\"k-vol\"><i>Y</i>*</span> + <i class=\"k-dep\">I</i> + <i class=\"k-dep\">G</i> + <i class=\"k-dep\">X</i> − <i class=\"k-moins\">m</i><span class=\"k-vol\"><i>Y</i>*</span></div><div class=\"explanation\"><p><strong>2. Expliciter <span class=\"k-dep\">DG(<i data-k=\"\">Y</i>*)</span></strong><br>Remplacer <i class=\"k-conso\">C</i> et <i class=\"k-moins\">M</i> par leurs équations. <i class=\"k-dep\">I</i>, <i class=\"k-dep\">G</i> et <i class=\"k-dep\">X</i> ne dépendent pas de <span class=\"k-vol\"><i>Y</i></span>.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> − <i class=\"k-conso\">c</i>(1 − <i class=\"k-moins\">τ</i>)<span class=\"k-vol\"><i>Y</i>*</span> + <i class=\"k-moins\">m</i><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"k-conso\"><i data-k=\"\">C</i><sub>0</sub></span> + <i class=\"k-dep\">I</i> + <i class=\"k-dep\">G</i> + <i class=\"k-dep\">X</i></div><div class=\"explanation\"><p><strong>3. Réarranger : regrouper</strong><br>Les termes en <span class=\"k-vol\"><i>Y</i>*</span> à gauche ; à droite, la dépense autonome <i class=\"k-dep\">A</i>.</p></div></div><div class=\"derivation-row\" data-step=\"3\"><div class=\"equation\"><span class=\"result\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"frac\"><span><i class=\"k-dep\">A</i></span><span>1 − <i class=\"k-conso\">c</i>(1 − <i class=\"k-moins\">τ</i>) + <i class=\"k-moins\">m</i></span></span></span></div><div class=\"explanation\"><p><strong>Factoriser, puis diviser</strong><br>Avec <i class=\"k-dep\">A</i> = <span class=\"k-conso\"><i data-k=\"\">C</i><sub>0</sub></span> + <i class=\"k-dep\">I</i> + <i class=\"k-dep\">G</i> + <i class=\"k-dep\">X</i>.</p></div></div></div>",
    "cls": "seance3 four-rows wide-math exercise",
    "exercise": true
  },
  {
    "id": "croix-correction-k",
    "title": "Correction (1) : le multiplicateur",
    "part": "La croix keynésienne : la même recette",
    "html": "<div class=\"croix-layout\"><div class=\"croix-calculs\"><div><div class=\"equation\"><span class=\"result\"><i class=\"k-res\">k</i> = <span class=\"frac\"><span>1</span><span>1 − <i class=\"k-conso\">c</i>(1 − <i class=\"k-moins\">τ</i>) + <i class=\"k-moins\">m</i></span></span></span></div><p>Pour lire les deux équilibres, prenons <i class=\"k-dep\">A</i> = 400 milliards et <i class=\"k-conso\">c</i> = 0,5.</p></div><div data-step=\"1\"><p><strong>Sans impôts ni importations</strong><br>Sur 1 de revenu supplémentaire, 0,5 revient en demande. La droite coupe la diagonale à 800.</p><div class=\"equation\"><i class=\"k-res\">k</i> = 1 / (1 − 0,5) = 2</div></div><div data-step=\"2\"><p><strong>Avec impôts et importations</strong><br>Avec <i class=\"k-moins\">τ</i> = 0,2 et <i class=\"k-moins\">m</i> = 0,2, la pente vaut 0,5 × 0,8 − 0,2 = 0,2. L’équilibre passe à 500.</p><div class=\"equation\"><i class=\"k-res\">k</i> = 1 / (1 − 0,2) = 1,25</div></div></div><div class=\"croix-chart\" role=\"group\" aria-label=\"Croix keynésienne avec et sans fuites, pour une même dépense autonome\"></div></div>",
    "cls": "seance3 exercise",
    "exercise": true,
    "prov": "fictif"
  },
  {
    "id": "croix-statique",
    "title": "Déplacer ou faire pivoter la droite de demande",
    "part": "La croix keynésienne : la même recette",
    "html": "<div class=\"croix-layout\"><div class=\"croix-calculs\"><div><p><strong>Point de départ de chaque comparaison</strong><br><span class=\"k-dep\">DG(<i data-k=\"\">Y</i>)</span> = 400 + 0,2<span class=\"k-vol\"><i>Y</i></span>. L’équilibre vaut 500 et le multiplicateur vaut 1,25.</p></div><div data-step=\"1\"><p><strong>Si <i class=\"k-dep\">G</i> baisse de 40 milliards</strong><br>La demande baisse de 40 à chaque niveau de production. La droite se déplace parallèlement. Le multiplicateur reste égal à 1,25.</p><div class=\"equation\"><span class=\"k-vol\"><i>Y</i>*</span> = <span class=\"frac\"><span>360</span><span>1 − 0,2</span></span> = 450</div></div><div data-step=\"2\"><p><strong>Si <i class=\"k-moins\">m</i> passe de 0,2 à 0,1</strong><br>On repart de <i class=\"k-dep\">A</i> = 400. La pente passe de 0,2 à 0,3. La droite pivote autour de son ordonnée à l’origine.</p><div class=\"equation\"><i class=\"k-res\">k</i> = <span class=\"frac\"><span>1</span><span>1 − 0,3</span></span> ≈ 1,43 &emsp; <span class=\"k-vol\"><i>Y</i>*</span> ≈ 571</div></div></div><div class=\"croix-chart\" role=\"group\" aria-label=\"Effets comparés d’une baisse des dépenses publiques et d’une baisse de la propension à importer\"></div></div>",
    "cls": "seance3",
    "prov": "fictif"
  },
  {
    "id": "croix-correction-question",
    "title": "Correction (2) : qu’est-ce qui augmente le multiplicateur ?",
    "part": "La croix keynésienne : la même recette",
    "html": "<div class=\"derivation\"><div class=\"derivation-row\"><div class=\"equation\">(a) &ensp;<i class=\"k-dep\">G</i> ↘</div><div class=\"explanation\"><p><strong><i class=\"k-dep\">A</i> baisse : <span class=\"k-vol\"><i>Y</i>*</span> baisse de <i class=\"k-res\">k</i> Δ<i class=\"k-dep\">G</i>.</strong><br>Le multiplicateur ne change pas.</p></div></div><div class=\"derivation-row\" data-step=\"1\"><div class=\"equation\">(b) &ensp;<i class=\"k-dep\">I</i> ↗</div><div class=\"explanation\"><p><strong>Une hausse de l’investissement augmente la dépense autonome <i class=\"k-dep\">A</i>.</strong><br>La droite de demande se déplace vers le haut. Sa pente et le multiplicateur restent les mêmes.</p></div></div><div class=\"derivation-row\" data-step=\"2\"><div class=\"equation\"><span class=\"result\">(c) &ensp;<i class=\"k-moins\">m</i> ↘</span></div><div class=\"explanation\"><p><strong>Le dénominateur baisse : <i class=\"k-res\">k</i> augmente.</strong><br>C’est le seul changement qui augmente le multiplicateur.</p></div></div><div class=\"derivation-row\" data-step=\"3\"><div class=\"equation\">(d) &ensp;<i class=\"k-moins\">τ</i> ↗</div><div class=\"explanation\"><p><strong>Le dénominateur augmente : <i class=\"k-res\">k</i> baisse.</strong><br>À chaque tour, l’impôt prélève une part du revenu.</p></div></div></div>",
    "cls": "seance3 four-rows exercise",
    "exercise": true
  },
  {
    "id": "croix-spirale",
    "title": "Le multiplicateur est aussi une somme géométrique",
    "part": "La croix keynésienne : la même recette",
    "html": "<div class=\"croix-layout\"><div class=\"croix-calculs\"><div><p><strong>Dans l’économie sans impôts ni importations</strong><br>La dépense publique baisse de 40 milliards. La demande passe de 400 + 0,6<span class=\"k-vol\"><i>Y</i></span> à 360 + 0,6<span class=\"k-vol\"><i>Y</i></span>.</p></div><div data-step=\"1\"><p><strong>Les tours successifs</strong><br>Les premiers 40 milliards de revenu perdus entraînent 24 milliards de consommation en moins, puis 14,4 milliards au tour suivant.</p><div class=\"equation\">−40 − 24 − 14,4 − …</div></div><div data-step=\"2\"><p><strong>La somme géométrique</strong><br>À chaque tour, on multiplie par 0,6. Pour 0 &lt; <i>q</i> &lt; 1, la somme 1 + <i>q</i> + <i>q</i>² + … vaut 1/(1 − <i>q</i>). Ici, la perte totale vaut</p><div class=\"equation\">−40 × (1 + 0,6 + 0,6² + …) = <span class=\"frac\"><span>−40</span><span>1 − 0,6</span></span></div></div><div data-step=\"3\"><div class=\"equation\"><span class=\"result\">Δ<span class=\"k-vol\"><i>Y</i>*</span> = −100 milliards</span></div><p>La production d’équilibre passe de 1 000 à 900 milliards.</p></div></div><div class=\"croix-chart\" role=\"group\" aria-label=\"Tours successifs après une baisse de 40 milliards de la dépense publique\"></div></div>",
    "cls": "seance3",
    "prov": "fictif"
  }
];
