// SUNU CODE SN — séries d’examen blanc.
// Chaque question : image (ou null), titre, groupes de choix. Les lettres A, B, C… se suivent d’un groupe à l’autre.
// "ou": true → les choix du groupe sont séparés par « ou bien ».
// rep : les bonnes lettres (ex. "BD"). null = correction pas encore saisie.
(function () {
  var ON = ['OUI', 'NON'];
  function q(img, titre, groupes, rep) { return { img: img, titre: titre, groupes: groupes, rep: rep || null }; }
  function g(t, o, ou) { return { t: t, o: o, ou: !!ou }; }
  var b1 = 'img/series/b1/q';
  window.SCSN_SERIES = [
    { id: 'B1', gratuit: true, questions: [
      q(b1 + '01.jpg', 'Pour aller tout droit,', [g('je m’arrête :', ['au niveau du signal', 'au niveau de la bande blanche'], true), g('je passerai avant les voitures venant de gauche', ON)]),
      q(b1 + '02.jpg', 'Je peux rouler', [g('à 50 km/h', ON), g('à 70 km/h', ON)]),
      q(b1 + '03.jpg', '', [g('Je ralentis', ON)]),
      q(b1 + '04.jpg', 'Derrière la voiture bleue,', [g('je peux stationner', ON), g('je peux m’arrêter', ON)]),
      q(b1 + '05.jpg', '', [g('À 150 mètres, si le feu clignote', ['je passerai au ralenti', 'je m’arrêterai'], true)]),
      q(b1 + '06.jpg', '', [g('Je dépasse', ON)]),
      q(b1 + '07.jpg', '', [g('Je peux rouler derrière le cyclomotoriste', ON)]),
      q(b1 + '08.jpg', '', [g('Le premier virage sera :', ['à droite', 'à gauche'], true)]),
      q(b1 + '09.jpg', 'Les signaux indiquent :', [g('une déviation de la circulation', ON), g('un virage dangereux à gauche', ON)]),
      q(b1 + '10.jpg', '', [g('Je dépasse', ON)]),
      q(b1 + '11.jpg', '', [g('Pour dépasser ce cycliste, je m’écarte au minimum de :', ['0,50 mètre', '1,00 mètre', '1,50 mètre'], true)]),
      q(b1 + '12.jpg', 'Ce signal annonce :', [g('une entrée d’autoroute', ON), g('un carrefour routier', ON)]),
      q(b1 + '13.jpg', 'Je peux rouler', [g('en feux de croisement', ON), g('en feux de route', ON)]),
      q(b1 + '14.jpg', 'À la prochaine intersection :', [g('je passerai avant les voitures venant de droite', ON), g('je passerai avant les voitures venant de gauche', ON)]),
      q(b1 + '15.jpg', '', [g('Je ralentis', ON)]),
      q(b1 + '16.jpg', '', [g('Je dépasse', ON)]),
      q(b1 + '17.jpg', '', [g('Je peux m’arrêter ici', ON)]),
      q(b1 + '18.jpg', '', [g('Ce signal indique', ['l’entrée d’une autoroute', 'la sortie d’une autoroute'], true)]),
      q(b1 + '19.jpg', '', [g('Je vais rencontrer des feux de signalisation :', ['à 150 mètres', 'à 50 mètres'], true)]),
      q(b1 + '20.jpg', 'En marche normale', [g('je suis bien placé', ON)]),
      q(null, 'Lorsque je roule hors agglomération,', [g('ma ceinture de sécurité doit être bouclée de jour comme de nuit', ON)]),
      q(null, 'Lorsqu’il y a un blessé sur la route,', [g('je dois prévenir en premier :', ['une pharmacie', 'la police ou la gendarmerie'], true)]),
      q(b1 + '23.jpg', 'Entre ces lignes bleues,', [g('le disque de stationnement est obligatoire', ON)]),
      q(b1 + '24.jpg', 'Dans cette rue à double sens,', [g('je suis bien placé pour tourner à gauche', ON)]),
      q(b1 + '25.jpg', '', [g('Je passe avant la voiture blanche', ON)])
    ] }
  ];
  for (var n = 2; n <= 12; n++) window.SCSN_SERIES.push({ id: 'B' + n, gratuit: n === 2, questions: [] });
})();
