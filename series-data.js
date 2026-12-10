// SUNU CODE SN — séries d’examen blanc.
// Chaque question : image (ou null), titre, groupes de choix. Les lettres A, B, C… se suivent d’un groupe à l’autre.
// "ou": true → les choix du groupe sont séparés par « ou bien ».
// rep : les bonnes lettres (ex. "BD"). null = correction pas encore saisie.
(function () {
  var ON = ['OUI', 'NON'];
  function q(img, titre, groupes, rep, expl) { return { img: img, titre: titre, groupes: groupes, rep: rep || null, expl: expl || '' }; }
  function g(t, o, ou) { return { t: t, o: o, ou: !!ou }; }
  var b1 = 'img/series/b1/q';
  window.SCSN_SERIES = [
    { id: 'B1', gratuit: true, questions: [
      q(b1 + '01.svg', 'Pour aller tout droit,', [g('je m’arrête :', ['au niveau du signal', 'au niveau de la bande blanche'], true), g('je passerai avant les voitures venant de gauche', ON)], 'BD', 'Au stop, on s’arrête à la bande blanche, puis on laisse passer tous les véhicules, de gauche comme de droite.'),
      q(b1 + '02.svg', 'Je peux rouler', [g('à 50 km/h', ON), g('à 70 km/h', ON)], 'AD', 'Le panneau limite la vitesse à 60 km/h : 50 km/h est permis, 70 km/h ne l’est pas.'),
      q(b1 + '03.svg', '', [g('Je ralentis', ON)], 'B', '« Passage protégé » : tu es prioritaire à la prochaine intersection. Rien n’oblige à ralentir ici.'),
      q(b1 + '04.svg', 'Derrière la voiture bleue,', [g('je peux stationner', ON), g('je peux m’arrêter', ON)], 'BC', 'Panneau « stationnement interdit » : l’arrêt reste permis, le stationnement non.'),
      q(b1 + '05.svg', '', [g('À 150 mètres, si le feu clignote', ['je passerai au ralenti', 'je m’arrêterai'], true)], 'B', 'Au passage à niveau avec signal automatique, si le feu rouge clignote, on s’arrête.'),
      q(b1 + '06.svg', '', [g('Je dépasse', ON)], 'B', 'Ligne continue et pas de visibilité : on ne dépasse pas.'),
      q(b1 + '07.svg', '', [g('Je peux rouler derrière le cyclomotoriste', ON)], 'B', 'Le panneau rond bleu avec un vélo indique une piste cyclable obligatoire, réservée aux cycles. Une voiture n’y roule pas.'),
      q(b1 + '08.svg', '', [g('Le premier virage sera :', ['à droite', 'à gauche'], true)], 'B', 'Le dessin du panneau se lit du bas vers le haut : le premier virage est à gauche.'),
      q(b1 + '09.svg', 'Les signaux indiquent :', [g('une déviation de la circulation', ON), g('un virage dangereux à gauche', ON)], 'AD', 'Les chevrons rouges et blancs sur la barrière signalent une déviation, pas un virage dangereux.'),
      q(b1 + '10.svg', '', [g('Je dépasse', ON)], 'B', 'Un véhicule derrière moi est déjà en train de dépasser : je ne dépasse pas.'),
      q(b1 + '11.svg', '', [g('Pour dépasser ce cycliste, je m’écarte au minimum de :', ['0,50 mètre', '1,00 mètre', '1,50 mètre'], true)], 'C', 'Hors agglomération, on laisse au moins 1,50 m pour dépasser un cycliste (1 m en agglomération).'),
      q(b1 + '12.svg', 'Ce signal annonce :', [g('une entrée d’autoroute', ON), g('un carrefour routier', ON)], 'BC', 'Ce panneau de présignalisation annonce un carrefour, pas une autoroute.'),
      q(b1 + '13.svg', 'Je peux rouler', [g('en feux de croisement', ON), g('en feux de route', ON)], 'AD', 'En ville éclairée, on roule en feux de croisement. Les feux de route éblouissent les autres.'),
      q(b1 + '14.svg', 'À la prochaine intersection :', [g('je passerai avant les voitures venant de droite', ON), g('je passerai avant les voitures venant de gauche', ON)], 'AC', '« Passage protégé » : à la prochaine intersection, je passe avant les véhicules venant de droite et de gauche.'),
      q(b1 + '15.svg', '', [g('Je ralentis', ON)], 'B', 'Le panonceau « pluie » veut dire que le danger existe quand il pleut. La route est sèche : pas besoin de ralentir.'),
      q(b1 + '16.svg', '', [g('Je dépasse', ON)], 'B', 'Route étroite et virage sans visibilité : on ne dépasse pas.'),
      q(b1 + '17.svg', '', [g('Je peux m’arrêter ici', ON)], 'B', 'Les zébras (zone hachurée) : il est interdit de s’y arrêter.'),
      q(b1 + '18.svg', '', [g('Ce signal indique', ['l’entrée d’une autoroute', 'la sortie d’une autoroute'], true)], 'A', 'Le panneau autoroute à cet endroit indique l’entrée de l’autoroute.'),
      q(b1 + '19.svg', '', [g('Je vais rencontrer des feux de signalisation :', ['à 150 mètres', 'à 50 mètres'], true)], 'B', 'En agglomération, les panneaux de danger sont placés à environ 50 m (150 m hors agglomération).'),
      q(b1 + '20.svg', 'En marche normale', [g('je suis bien placé', ON)], 'A', 'Sur une route sans marquage, on roule à droite : la voiture est bien placée.'),
      q(null, 'Lorsque je roule hors agglomération,', [g('ma ceinture de sécurité doit être bouclée de jour comme de nuit', ON)], 'A', 'La ceinture est obligatoire de jour comme de nuit, en ville comme hors agglomération.'),
      q(null, 'Lorsqu’il y a un blessé sur la route,', [g('je dois prévenir en premier :', ['une pharmacie', 'la police ou la gendarmerie'], true)], 'B', 'Pour un blessé, on prévient d’abord la police ou la gendarmerie (ou les secours).'),
      q(b1 + '23.svg', 'Entre ces lignes bleues,', [g('le disque de stationnement est obligatoire', ON)], 'A', 'La zone bleue (lignes bleues) : le disque de stationnement est obligatoire.'),
      q(b1 + '24.svg', 'Dans cette rue à double sens,', [g('je suis bien placé pour tourner à gauche', ON)], 'B', 'Pour tourner à gauche dans une rue à double sens, on se rapproche de l’axe médian. Ici la voiture est trop à droite.'),
      q(b1 + '25.svg', '', [g('Je passe avant la voiture blanche', ON)], 'B', 'La voiture blanche arrive de droite : elle est prioritaire (priorité à droite).')
    ] }
  ];
  for (var n = 2; n <= 12; n++) window.SCSN_SERIES.push({ id: 'B' + n, gratuit: n === 2, questions: [] });
})();
