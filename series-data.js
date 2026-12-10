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
      q(b1 + '01.svg', 'J’arrive à ce carrefour.', [g('Je m’arrête complètement, même si personne ne vient', ON), g('Je repars avant les véhicules qui viennent de droite', ON)], 'AD', 'Au stop, l’arrêt est obligatoire, même si la route est vide. Ensuite, je laisse passer tous les véhicules, de droite comme de gauche.'),
      q(b1 + '02.svg', 'Après ce panneau, je peux rouler', [g('à 50 km/h', ON), g('à 80 km/h', ON)], 'AD', 'Le panneau limite la vitesse à 60 km/h. 50 km/h est permis, 80 km/h est interdit.'),
      q(b1 + '03.svg', 'À la prochaine intersection,', [g('je suis prioritaire', ON)], 'A', 'Ce panneau (trait épais vertical) annonce une intersection où je suis prioritaire. Les véhicules des routes de côté doivent me laisser passer.'),
      q(b1 + '04.svg', 'À côté de ce panneau,', [g('je peux m’arrêter pour déposer un passager', ON), g('je peux laisser ma voiture garée une heure', ON)], 'AD', 'Panneau bleu à bord rouge avec une barre : le stationnement est interdit, mais l’arrêt court (déposer quelqu’un) reste permis.'),
      q(b1 + '05.svg', 'Un passage à niveau avec barrières arrive. Si les barrières commencent à se baisser,', [g('', ['j’accélère pour passer avant', 'je m’arrête avant les barrières'], true)], 'B', 'Quand les barrières se baissent, un train arrive. Je m’arrête toujours avant la barrière.'),
      q(b1 + '06.svg', 'La ligne au milieu de la route est continue.', [g('Je dépasse la voiture devant moi', ON)], 'B', 'Il est interdit de franchir une ligne continue. Je reste derrière la voiture.'),
      q(b1 + '07.svg', 'Ce panneau rond et bleu indique une voie réservée', [g('', ['aux cycles (vélos)', 'aux voitures'], true)], 'A', 'Le panneau rond bleu avec un vélo indique une piste cyclable obligatoire, réservée aux vélos.'),
      q(b1 + '08.svg', 'Le premier virage sera', [g('', ['à droite', 'à gauche'], true)], 'B', 'Le dessin du panneau se lit de bas en haut : la route part d’abord vers la gauche.'),
      q(b1 + '09.svg', 'Ces barrières à chevrons rouges et blancs m’indiquent de', [g('', ['contourner l’obstacle par la gauche', 'continuer tout droit'], true)], 'A', 'Les chevrons montrent la direction à prendre pour contourner l’obstacle : ici vers la gauche.'),
      q(b1 + '10.svg', 'Une voiture derrière moi est en train de dépasser (voir le rétroviseur).', [g('Je commence à dépasser le camion maintenant', ON)], 'B', 'Avant de dépasser, je regarde le rétroviseur. Si quelqu’un dépasse déjà, j’attends.'),
      q(b1 + '11.svg', 'Hors agglomération, pour dépasser ce cycliste, je laisse au moins', [g('', ['0,50 mètre', '1,50 mètre'], true)], 'B', 'Hors agglomération, on laisse au moins 1,50 m entre la voiture et le cycliste (1 m en ville).'),
      q(b1 + '12.svg', 'La nuit, en ville, la rue est bien éclairée.', [g('J’allume les feux de croisement', ON), g('J’allume les feux de route', ON)], 'AD', 'En ville éclairée, on roule en feux de croisement. Les feux de route éblouissent les autres conducteurs.'),
      q(b1 + '13.svg', 'À la prochaine intersection,', [g('je laisse passer les véhicules qui viennent de droite', ON)], 'A', 'Le panneau avec une croix annonce une intersection avec priorité à droite.'),
      q(b1 + '14.svg', 'Ce panneau signale', [g('', ['une chaussée glissante', 'un virage dangereux'], true)], 'A', 'Le dessin d’une voiture qui dérape annonce une chaussée glissante. Le panonceau « pluie » précise : quand il pleut.'),
      q(b1 + '15.svg', 'La route est étroite et je ne vois pas après le virage.', [g('Je dépasse le camion', ON)], 'B', 'On ne dépasse jamais sans voir loin devant. Dans un virage, je reste derrière.'),
      q(b1 + '16.svg', 'Au milieu de la route, il y a une zone hachurée (zébras).', [g('Je peux m’arrêter sur cette zone', ON)], 'B', 'Il est interdit de rouler ou de s’arrêter sur les zébras.'),
      q(b1 + '17.svg', 'Ce panneau bleu indique', [g('', ['le début d’une autoroute', 'la fin d’une autoroute'], true)], 'A', 'Ce panneau marque l’entrée de l’autoroute. La fin d’autoroute a le même dessin, barré de rouge.'),
      q(b1 + '18.svg', 'Ce panneau annonce', [g('', ['des feux tricolores', 'un passage pour piétons'], true)], 'A', 'Le triangle avec un feu rouge, orange et vert annonce des feux de signalisation.'),
      q(b1 + '19.svg', 'Sur une route étroite sans marquage, je roule', [g('', ['au milieu de la route', 'sur la droite'], true)], 'B', 'Je roule toujours à droite, pour laisser la place aux véhicules qui arrivent en face.'),
      q(null, 'La ceinture de sécurité est obligatoire', [g('pour les places avant', ON), g('pour les places arrière', ON)], 'AC', 'Tout le monde doit attacher sa ceinture, à l’avant comme à l’arrière.'),
      q(null, 'En conduisant,', [g('je peux téléphoner en tenant mon téléphone à la main', ON)], 'B', 'Tenir son téléphone en conduisant est interdit et très dangereux. Je m’arrête dans un endroit sûr pour appeler.'),
      q(b1 + '22.svg', 'Pour garer ma voiture dans cette rue, je me mets', [g('', ['sur le trottoir', 'dans un emplacement marqué au sol'], true)], 'B', 'Le trottoir est pour les piétons. Je me gare dans les emplacements prévus.'),
      q(b1 + '23.svg', 'Dans cette rue à double sens, pour tourner à gauche, je me place', [g('', ['près de la ligne du milieu', 'contre le trottoir de droite'], true)], 'A', 'Pour tourner à gauche, je me rapproche de la ligne du milieu, sans la franchir, et je mets mon clignotant.'),
      q(b1 + '24.svg', 'La voiture blanche arrive de droite.', [g('Je passe avant elle', ON)], 'B', 'Sans panneau ni feu, la priorité est à droite : la voiture blanche passe avant moi.'),
      q(b1 + '25.svg', 'J’arrive à un carrefour à sens giratoire (rond-point).', [g('Je laisse passer les véhicules déjà dans le rond-point', ON)], 'A', 'À l’entrée d’un giratoire, je cède le passage aux véhicules qui tournent déjà dedans.')
    ] }
  ];
  for (var n = 2; n <= 12; n++) window.SCSN_SERIES.push({ id: 'B' + n, gratuit: n === 2, questions: [] });
})();
