// SUNU CODE SN — panneaux dessinés en SVG (viewBox 0 0 100 100).
(function () {
  var R = '#E31B23', B = '#1D5BBF', K = '#111111', W = '#FFFFFF', Y = '#F5C400', G = '#8A8F98';
  function S(d, w, c) { return '<path d="' + d + '" fill="none" stroke="' + (c || K) + '" stroke-width="' + (w || 6) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function F(d, c) { return '<path d="' + d + '" fill="' + (c || K) + '"/>'; }
  function C(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || K) + '"/>'; }
  function T(txt, size, c, y) { return '<text x="50" y="' + (y || 50) + '" text-anchor="middle" dominant-baseline="central" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="' + size + '" fill="' + (c || K) + '">' + txt + '</text>'; }

  // Formes
  function danger(x) { return '<polygon points="50,7 95,86 5,86" fill="' + W + '" stroke="' + R + '" stroke-width="9" stroke-linejoin="round"/>' + x; }
  function interdit(x) { return '<circle cx="50" cy="50" r="43" fill="' + W + '" stroke="' + R + '" stroke-width="10"/>' + x; }
  function barre(c) { return S('M22 22 L78 78', 8, c || R); }
  function fin(x) { return '<circle cx="50" cy="50" r="45" fill="' + W + '" stroke="' + K + '" stroke-width="2"/>' + x + S('M22 78 L78 22', 6, K); }
  function oblig(x) { return '<circle cx="50" cy="50" r="46" fill="' + B + '"/>' + x; }
  function carre(x) { return '<rect x="5" y="5" width="90" height="90" rx="10" fill="' + B + '"/>' + x; }

  // Pictogrammes
  function pieton(dx, dy, s, c) {
    c = c || K;
    return '<g transform="translate(' + dx + ' ' + dy + ') scale(' + s + ')">' + C(52, 34, 5, c) +
      S('M51 42 L48 58 L40 76 M48 58 L57 76 M50 46 L41 55 M50 46 L59 54', 5, c) + '</g>';
  }
  function velo(c, dx, dy, s) {
    c = c || K; dx = dx || 0; dy = dy || 0; s = s || 1;
    return '<g transform="translate(' + dx + ' ' + dy + ') scale(' + s + ')">' +
      '<circle cx="36" cy="64" r="10" fill="none" stroke="' + c + '" stroke-width="4"/>' +
      '<circle cx="66" cy="64" r="10" fill="none" stroke="' + c + '" stroke-width="4"/>' +
      S('M36 64 L46 48 H62 L66 64 M46 48 L52 64 H36 M58 42 H66 M44 42 H50', 4, c) + '</g>';
  }
  function autoArriere(x, c) {
    return F('M' + (x - 11) + ' 58 h22 v13 h-3 v5 h-5 v-5 h-6 v5 h-5 v-5 h-3 z M' + (x - 8) + ' 58 l2.5 -9 h11 l2.5 9 z', c);
  }
  function camionArriere(x, c) {
    return F('M' + (x - 13) + ' 40 h26 v32 h-4 v5 h-5 v-5 h-8 v5 h-5 v-5 h-4 z', c);
  }
  function camionCote(c) {
    c = c || K;
    return F('M22 46 h34 v22 h-34z M58 52 h11 l7 9 v7 h-18z', c) + C(32, 70, 5, c) + C(66, 70, 5, c) + C(32, 70, 2, W) + C(66, 70, 2, W);
  }
  function fleche(d, head, c, w) { return S(d, w || 8, c) + F(head, c); }

  var P = [
    // ---------- DANGER ----------
    { id: 'virage-droite', cat: 'danger', nom: 'Virage à droite', desc: 'Un virage dangereux à droite arrive. Ralentis avant le virage et garde bien ta droite.',
      svg: danger(S('M44 80 V62 Q44 48 60 42', 7)) },
    { id: 'virage-gauche', cat: 'danger', nom: 'Virage à gauche', desc: 'Un virage dangereux à gauche arrive. Ralentis avant le virage et ne coupe pas le virage.',
      svg: danger(S('M56 80 V62 Q56 48 40 42', 7)) },
    { id: 'double-virage', cat: 'danger', nom: 'Succession de virages', desc: 'Plusieurs virages se suivent, le premier est à droite. Ralentis et ne dépasse pas.',
      svg: danger(S('M46 82 V72 Q46 64 56 58 Q62 53 55 47 L49 42 Q44 37 47 31', 6)) },
    { id: 'cassis', cat: 'danger', nom: 'Cassis', desc: 'Un creux traverse la route. Ralentis pour ne pas abîmer ton véhicule.',
      svg: danger(S('M24 66 H38 Q50 82 62 66 H76', 6)) },
    { id: 'dos-ane', cat: 'danger', nom: 'Dos-d’âne', desc: 'Une bosse traverse la route. Ralentis avant de passer dessus.',
      svg: danger(S('M24 76 H38 Q50 54 62 76 H76', 6)) },
    { id: 'retrecie', cat: 'danger', nom: 'Chaussée rétrécie', desc: 'La route devient plus étroite des deux côtés. Ralentis et fais attention aux véhicules en face.',
      svg: danger(S('M38 82 V70 L44 60 V40', 5) + S('M62 82 V70 L56 60 V40', 5)) },
    { id: 'retrecie-droite', cat: 'danger', nom: 'Chaussée rétrécie par la droite', desc: 'La route devient plus étroite sur la droite. Ralentis et décale-toi prudemment.',
      svg: danger(S('M40 82 V40', 5) + S('M62 82 V70 L54 60 V40', 5)) },
    { id: 'glissante', cat: 'danger', nom: 'Chaussée glissante', desc: 'La route peut glisser (pluie, sable, huile). Ralentis et freine doucement.',
      svg: danger(F('M40 36 h20 a3 3 0 0 1 3 3 v14 h-26 v-14 a3 3 0 0 1 3 -3z') + S('M36 66 q4 -6 8 0 t8 0', 4) + S('M50 76 q4 -6 8 0 t8 0', 4)) },
    { id: 'pn-barrieres', cat: 'danger', nom: 'Passage à niveau avec barrières', desc: 'Une voie ferrée avec barrières arrive. Ralentis. Arrête-toi si les barrières se baissent.',
      svg: danger(S('M34 44 V80 M66 44 V80', 4) + F('M30 50 h40 v6 h-40z M30 64 h40 v6 h-40z')) },
    { id: 'pn-sans-barriere', cat: 'danger', nom: 'Passage à niveau sans barrière', desc: 'Une voie ferrée sans barrière arrive. Ralentis, regarde des deux côtés et laisse passer le train.',
      svg: danger(F('M28 74 V56 h10 V44 h12 v12 h20 v18 Z') + C(36, 76, 4, W) + C(36, 76, 3) + C(60, 76, 4, W) + C(60, 76, 3) + F('M64 46 h4 v10 h-4z')) },
    { id: 'pietons', cat: 'danger', nom: 'Passage pour piétons', desc: 'Un passage pour piétons arrive. Ralentis et laisse traverser les piétons.',
      svg: danger(pieton(-2, 4, 1)) },
    { id: 'enfants', cat: 'danger', nom: 'Endroit fréquenté par des enfants', desc: 'École ou aire de jeux proche. Ralentis : un enfant peut traverser à tout moment.',
      svg: danger(pieton(10, 22, 0.75) + pieton(-12, 26, 0.65)) },
    { id: 'autres-dangers', cat: 'danger', nom: 'Autres dangers', desc: 'Un danger qui n’a pas de panneau spécial (un panneau sous celui-ci peut préciser). Ralentis et sois prudent.',
      svg: danger(F('M45 34 h10 l-2 30 h-6z') + C(50, 73, 5)) },
    { id: 'animaux', cat: 'danger', nom: 'Passage d’animaux domestiques', desc: 'Des animaux (vaches, moutons, chèvres…) peuvent traverser. Ralentis et sois prêt à t’arrêter.',
      svg: danger(F('M28 52 h34 l6 -6 h6 l-2 8 l-6 4 v18 h-5 v-12 h-22 v12 h-5 v-12 q-6 -3 -6 -12 z')) },
    { id: 'feux', cat: 'danger', nom: 'Feux tricolores', desc: 'Des feux de circulation arrivent. Ralentis et prépare-toi à t’arrêter.',
      svg: danger(F('M42 33 h16 a3 3 0 0 1 3 3 v40 a3 3 0 0 1 -3 3 h-16 a3 3 0 0 1 -3 -3 v-40 a3 3 0 0 1 3 -3z') + C(50, 43, 5, R) + C(50, 56, 5, Y) + C(50, 69, 5, '#00853F')) },
    { id: 'double-sens', cat: 'danger', nom: 'Circulation dans les deux sens', desc: 'Après une partie à sens unique, les véhicules arrivent de nouveau en face. Garde ta droite.',
      svg: danger(fleche('M42 40 V70', 'M35 66 L42 80 L49 66Z', K, 5) + fleche('M58 52 V82', 'M51 56 L58 42 L65 56Z', K, 5)) },
    { id: 'chute-pierres', cat: 'danger', nom: 'Chute de pierres', desc: 'Des pierres peuvent tomber sur la route. Ralentis et regarde la route devant toi.',
      svg: danger(F('M26 80 L26 38 L46 80 Z') + C(56, 50, 5) + C(62, 64, 6) + C(53, 75, 4)) },
    { id: 'cyclistes', cat: 'danger', nom: 'Sortie de cyclistes', desc: 'Des cyclistes peuvent arriver sur la route. Ralentis et laisse-leur de la place.',
      svg: danger(velo(K, 3, 6, 0.95)) },
    { id: 'travaux', cat: 'danger', nom: 'Travaux', desc: 'Des travaux sont en cours. Ralentis et fais attention aux ouvriers et aux engins.',
      svg: danger(C(46, 40, 4) + S('M47 46 L52 60 L46 78 M52 60 L60 76 M49 50 L60 46 M58 45 L66 72', 5) + F('M28 80 Q37 64 46 80Z')) },
    { id: 'giratoire-danger', cat: 'danger', nom: 'Carrefour à sens giratoire', desc: 'Un rond-point arrive. Ralentis et cède le passage aux véhicules déjà dans le rond-point.',
      svg: danger('<circle cx="50" cy="60" r="13" fill="none" stroke="' + K + '" stroke-width="5"/>' + F('M37 50 l-6 9 l11 1z M63 50 l11 -1 l-6 -9z M50 74 l-6 8 h11z')) },
    { id: 'intersection-droite', cat: 'danger', nom: 'Intersection avec priorité à droite', desc: 'Un croisement arrive où tu dois laisser passer les véhicules venant de ta droite.',
      svg: danger(S('M35 42 L65 78 M65 42 L35 78', 7)) },
    { id: 'intersection-prioritaire', cat: 'danger', nom: 'Intersection où tu es prioritaire', desc: 'Un croisement arrive où tu as la priorité. Reste prudent quand même.',
      svg: danger(S('M50 34 V82', 10) + S('M32 62 H68', 5)) },

    // ---------- PRIORITÉ ----------
    { id: 'cedez', cat: 'priorite', nom: 'Cédez le passage', desc: 'Ralentis et laisse passer les véhicules sur la route que tu vas croiser. Arrête-toi si nécessaire.',
      svg: '<polygon points="50,93 5,14 95,14" fill="' + W + '" stroke="' + R + '" stroke-width="9" stroke-linejoin="round"/>' },
    { id: 'stop', cat: 'priorite', nom: 'Stop', desc: 'Arrêt obligatoire à la ligne, même si la route est libre. Repars seulement quand personne n’arrive.',
      svg: '<polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="' + R + '" stroke="' + W + '" stroke-width="3"/>' + T('STOP', 26, W) },
    { id: 'route-prioritaire', cat: 'priorite', nom: 'Route prioritaire', desc: 'Tu es sur une route prioritaire : aux croisements, les autres doivent te laisser passer.',
      svg: '<polygon points="50,3 97,50 50,97 3,50" fill="' + W + '" stroke="' + K + '" stroke-width="2"/><polygon points="50,17 83,50 50,83 17,50" fill="' + Y + '"/>' },
    { id: 'fin-route-prioritaire', cat: 'priorite', nom: 'Fin de route prioritaire', desc: 'Ta route n’est plus prioritaire. Applique de nouveau la priorité à droite.',
      svg: '<polygon points="50,3 97,50 50,97 3,50" fill="' + W + '" stroke="' + K + '" stroke-width="2"/><polygon points="50,17 83,50 50,83 17,50" fill="' + Y + '"/>' + S('M28 72 L72 28', 7, K) },

    // ---------- INTERDICTION ----------
    { id: 'sens-interdit', cat: 'interdiction', nom: 'Sens interdit', desc: 'Interdit d’entrer dans cette rue avec un véhicule : elle est en sens unique dans l’autre sens.',
      svg: '<circle cx="50" cy="50" r="46" fill="' + R + '"/><rect x="18" y="41" width="64" height="18" fill="' + W + '"/>' },
    { id: 'circulation-interdite', cat: 'interdiction', nom: 'Circulation interdite', desc: 'Aucun véhicule ne peut passer, dans les deux sens.',
      svg: interdit('') },
    { id: 'tourner-gauche-interdit', cat: 'interdiction', nom: 'Interdiction de tourner à gauche', desc: 'Interdit de tourner à gauche au prochain croisement.',
      svg: interdit(fleche('M58 76 V52 Q58 42 48 42 H40', 'M42 33 L28 42 L42 51Z') + barre()) },
    { id: 'tourner-droite-interdit', cat: 'interdiction', nom: 'Interdiction de tourner à droite', desc: 'Interdit de tourner à droite au prochain croisement.',
      svg: interdit(fleche('M42 76 V52 Q42 42 52 42 H60', 'M58 33 L72 42 L58 51Z') + S('M78 22 L22 78', 8, R)) },
    { id: 'demi-tour-interdit', cat: 'interdiction', nom: 'Demi-tour interdit', desc: 'Interdit de faire demi-tour jusqu’au prochain croisement.',
      svg: interdit(fleche('M60 76 V46 Q60 32 48 32 Q37 32 37 46 V56', 'M29 54 L37 68 L45 54Z') + barre()) },
    { id: 'depasser-interdit', cat: 'interdiction', nom: 'Interdiction de dépasser', desc: 'Interdit de dépasser les véhicules à moteur (sauf les deux-roues) jusqu’au panneau de fin.',
      svg: interdit(autoArriere(36, R) + autoArriere(64, K)) },
    { id: 'depasser-interdit-camions', cat: 'interdiction', nom: 'Interdiction de dépasser pour les camions', desc: 'Les camions n’ont pas le droit de dépasser. Les voitures peuvent dépasser.',
      svg: interdit(camionArriere(36, R) + autoArriere(65, K)) },
    { id: 'stationnement-interdit', cat: 'interdiction', nom: 'Stationnement interdit', desc: 'Interdit de garer ton véhicule ici. Un arrêt court (déposer quelqu’un) reste possible.',
      svg: '<circle cx="50" cy="50" r="43" fill="' + B + '" stroke="' + R + '" stroke-width="10"/>' + S('M22 22 L78 78', 10, R) },
    { id: 'arret-interdit', cat: 'interdiction', nom: 'Arrêt et stationnement interdits', desc: 'Interdit de t’arrêter et interdit de te garer ici, même quelques secondes.',
      svg: '<circle cx="50" cy="50" r="43" fill="' + B + '" stroke="' + R + '" stroke-width="10"/>' + S('M22 22 L78 78 M78 22 L22 78', 10, R) },
    { id: 'camions-interdits', cat: 'interdiction', nom: 'Accès interdit aux camions', desc: 'Les camions n’ont pas le droit d’entrer sur cette route.',
      svg: interdit(camionCote()) },
    { id: 'pietons-interdits', cat: 'interdiction', nom: 'Accès interdit aux piétons', desc: 'Les piétons n’ont pas le droit de passer ici.',
      svg: interdit(pieton(-2, -4, 1)) },
    { id: 'cycles-interdits', cat: 'interdiction', nom: 'Accès interdit aux cycles', desc: 'Les vélos n’ont pas le droit de passer ici.',
      svg: interdit(velo(K, 3, -6, 0.95)) },
    { id: 'klaxon-interdit', cat: 'interdiction', nom: 'Signaux sonores interdits', desc: 'Interdit de klaxonner, sauf en cas de danger immédiat.',
      svg: interdit(F('M30 44 h10 l22 -12 v36 l-22 -12 h-10z') + S('M66 40 q6 10 0 20', 4) + barre()) },
    { id: 'vitesse-30', cat: 'interdiction', nom: 'Vitesse limitée à 30 km/h', desc: 'Tu ne dois pas rouler à plus de 30 km/h.',
      svg: interdit(T('30', 40)) },
    { id: 'vitesse-50', cat: 'interdiction', nom: 'Vitesse limitée à 50 km/h', desc: 'Tu ne dois pas rouler à plus de 50 km/h.',
      svg: interdit(T('50', 40)) },
    { id: 'vitesse-60', cat: 'interdiction', nom: 'Vitesse limitée à 60 km/h', desc: 'Tu ne dois pas rouler à plus de 60 km/h.',
      svg: interdit(T('60', 40)) },
    { id: 'vitesse-80', cat: 'interdiction', nom: 'Vitesse limitée à 80 km/h', desc: 'Tu ne dois pas rouler à plus de 80 km/h.',
      svg: interdit(T('80', 40)) },
    { id: 'vitesse-90', cat: 'interdiction', nom: 'Vitesse limitée à 90 km/h', desc: 'Tu ne dois pas rouler à plus de 90 km/h.',
      svg: interdit(T('90', 40)) },
    { id: 'hauteur', cat: 'interdiction', nom: 'Hauteur limitée', desc: 'Interdit aux véhicules plus hauts que la hauteur indiquée (ici 3,5 m).',
      svg: interdit(T('3,5 m', 22) + F('M42 22 h16 l-8 9z M42 78 h16 l-8 -9z')) },
    { id: 'poids', cat: 'interdiction', nom: 'Poids limité', desc: 'Interdit aux véhicules plus lourds que le poids indiqué (ici 5,5 tonnes).',
      svg: interdit(T('5,5 t', 26)) },

    // ---------- FIN D'INTERDICTION ----------
    { id: 'fin-interdictions', cat: 'fin', nom: 'Fin de toutes les interdictions', desc: 'Toutes les interdictions signalées avant (vitesse, dépassement…) s’arrêtent ici.',
      svg: '<circle cx="50" cy="50" r="45" fill="' + W + '" stroke="' + K + '" stroke-width="2"/>' + S('M26 82 L82 26 M22 74 L74 22 M18 66 L66 18', 3, K) },
    { id: 'fin-vitesse-50', cat: 'fin', nom: 'Fin de limitation à 50 km/h', desc: 'La limite de 50 km/h s’arrête. La vitesse normale de la route s’applique de nouveau.',
      svg: fin(T('50', 40, G)) },
    { id: 'fin-depasser', cat: 'fin', nom: 'Fin d’interdiction de dépasser', desc: 'Tu peux de nouveau dépasser, si c’est sans danger.',
      svg: fin(autoArriere(36, G) + autoArriere(64, G)) },

    // ---------- OBLIGATION ----------
    { id: 'tout-droit', cat: 'obligation', nom: 'Direction obligatoire : tout droit', desc: 'Tu dois aller tout droit au prochain croisement.',
      svg: oblig(fleche('M50 80 V40', 'M36 44 L50 22 L64 44Z', W, 10)) },
    { id: 'obligation-droite', cat: 'obligation', nom: 'Direction obligatoire : à droite', desc: 'Tu dois tourner à droite au prochain croisement.',
      svg: oblig(fleche('M40 80 V54 Q40 42 52 42 H62', 'M60 30 L80 42 L60 54Z', W, 10)) },
    { id: 'obligation-gauche', cat: 'obligation', nom: 'Direction obligatoire : à gauche', desc: 'Tu dois tourner à gauche au prochain croisement.',
      svg: oblig(fleche('M60 80 V54 Q60 42 48 42 H38', 'M40 30 L20 42 L40 54Z', W, 10)) },
    { id: 'tout-droit-ou-droite', cat: 'obligation', nom: 'Tout droit ou à droite', desc: 'Au prochain croisement, tu peux aller tout droit ou tourner à droite, mais pas à gauche.',
      svg: oblig(fleche('M42 82 V36', 'M31 40 L42 20 L53 40Z', W, 8) + fleche('M42 64 Q42 54 54 54 H62', 'M60 45 L76 54 L60 63Z', W, 8)) },
    { id: 'contourner-droite', cat: 'obligation', nom: 'Contournement obligatoire par la droite', desc: 'Passe à droite de l’obstacle ou du terre-plein.',
      svg: oblig(fleche('M30 30 L60 60', 'M70 48 L70 70 L48 70Z', W, 10)) },
    { id: 'contourner-gauche', cat: 'obligation', nom: 'Contournement obligatoire par la gauche', desc: 'Passe à gauche de l’obstacle.',
      svg: oblig(fleche('M70 30 L40 60', 'M30 48 L30 70 L52 70Z', W, 10)) },
    { id: 'piste-cyclable', cat: 'obligation', nom: 'Piste cyclable obligatoire', desc: 'Chemin réservé aux vélos : les cyclistes doivent l’utiliser, les voitures n’y vont pas.',
      svg: oblig(velo(W, 3, -6, 0.95)) },
    { id: 'chemin-pietons', cat: 'obligation', nom: 'Chemin obligatoire pour piétons', desc: 'Chemin réservé aux piétons. Les véhicules n’y vont pas.',
      svg: oblig(pieton(-2, -4, 1, W)) },

    // ---------- INDICATION ----------
    { id: 'parking', cat: 'indication', nom: 'Parking', desc: 'Un endroit où tu peux garer ton véhicule.',
      svg: carre(T('P', 64, W, 54)) },
    { id: 'sens-unique', cat: 'indication', nom: 'Sens unique', desc: 'Tous les véhicules de cette route vont dans le même sens, celui de la flèche.',
      svg: carre(fleche('M50 82 V40', 'M36 44 L50 20 L64 44Z', W, 12)) },
    { id: 'impasse', cat: 'indication', nom: 'Impasse', desc: 'Cette route n’a pas de sortie au bout. Tu devras faire demi-tour.',
      svg: carre('<rect x="42" y="34" width="16" height="50" fill="' + W + '"/><rect x="24" y="18" width="52" height="16" fill="' + R + '"/>') },
    { id: 'passage-pietons-indication', cat: 'indication', nom: 'Passage pour piétons (sur place)', desc: 'Le passage pour piétons est ici. Laisse traverser les piétons.',
      svg: carre('<polygon points="50,12 88,82 12,82" fill="' + W + '"/>' + pieton(-2, 6, 0.9) + F('M26 78 h48 v4 h-48z')) },
    { id: 'hopital', cat: 'indication', nom: 'Hôpital', desc: 'Un hôpital est proche. Évite le bruit et klaxonne seulement en cas de danger.',
      svg: carre(T('H', 64, W, 54)) },
    { id: 'secours', cat: 'indication', nom: 'Poste de secours', desc: 'Un poste de premiers secours se trouve ici.',
      svg: carre('<rect x="22" y="22" width="56" height="56" fill="' + W + '"/>' + F('M44 30 h12 v14 h14 v12 h-14 v14 h-12 v-14 h-14 v-12 h14z', R)) },
    { id: 'bus', cat: 'indication', nom: 'Arrêt de bus', desc: 'Les bus s’arrêtent ici. Ne te gare pas à cet endroit.',
      svg: carre(T('BUS', 30, W, 52)) }
  ];

  function panneauTexte(lignes, h) {
    var y0 = 50 - (lignes.length - 1) * h * 0.6, t = '';
    lignes.forEach(function (l, i) { t += T(l[0], l[1], W, y0 + i * h * 1.2); });
    return carre(t);
  }
  P.push(
    { id: 'arret-trottoir', svg: panneauTexte([['ARRÊT', 15], ['AUTORISÉ', 15], ['SUR', 15], ['TROTTOIR', 15]], 16) },
    { id: 'section-peage', svg: '<rect x="3" y="22" width="94" height="24" rx="3" fill="' + B + '"/><rect x="3" y="54" width="94" height="24" rx="3" fill="' + B + '"/>' + T('Section à péage', 12, W, 34) + T('1500 m', 15, W, 66) },
    { id: 'gare-peage', svg: '<rect x="3" y="14" width="94" height="40" rx="3" fill="' + B + '"/><rect x="3" y="60" width="94" height="24" rx="3" fill="' + B + '"/>' + T('Gare de', 13, W, 27) + T('péage', 13, W, 42) + T('2000 m', 15, W, 72) }
  );

  var DEF = {};
  P.forEach(function (p) { DEF[p.id] = p; });
  function attr(t) { return String(t).replace(/"/g, '&quot;'); }

  var LISTE = (window.SCSN_LISTE || []).map(function (e) {
    var d = DEF[e.id] || {};
    var p = { id: e.id, cat: e.cat, nom: e.nom || d.nom, desc: e.desc || d.desc };
    p.html = e.img
      ? '<img src="img/panneaux/' + e.id + '.png" alt="' + attr(p.nom) + '" loading="lazy" decoding="async">'
      : '<svg viewBox="0 0 100 100" role="img" aria-label="' + attr(p.nom) + '">' + d.svg + '</svg>';
    return p;
  });

  window.SCSN_PANNEAUX = LISTE;
  window.SCSN_CATS = [
    { id: 'danger', nom: 'Danger' },
    { id: 'pn', nom: 'Passage à niveau' },
    { id: 'priorite', nom: 'Priorité' },
    { id: 'interdiction', nom: 'Interdiction et fin d’interdiction' },
    { id: 'arret', nom: 'Arrêt et stationnement' },
    { id: 'obligation', nom: 'Obligation et fin d’obligation' },
    { id: 'indication', nom: 'Indication' }
  ];
})();
