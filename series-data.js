// SUNU CODE SN — séries d’examen blanc.
// Chaque question : image (ou null), titre, groupes de choix. Les lettres A, B, C… se suivent d’un groupe à l’autre.
// "ou": true → les choix du groupe sont séparés par « ou bien ».
// rep : les bonnes lettres (ex. "BD"). null = correction pas encore saisie.
(function () {
  var ON = ['OUI', 'NON'];
  function q(img, titre, groupes, rep, expl) { return { img: img, titre: titre, groupes: groupes, rep: rep || null, expl: expl || '' }; }
  function g(t, o, ou) { return { t: t, o: o, ou: !!ou }; }
  var b1 = 'img/series/b1/q';
  var b2 = 'img/series/b2/q';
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
    ] },
    { id: 'B2', gratuit: true, questions: [
      q(b2 + '01.svg', 'Ce panneau est placé à l’entrée de la rue.', [g('Je peux entrer dans cette rue', ON)], 'B', 'Le panneau rond rouge avec une barre blanche est un sens interdit : on ne peut pas entrer.'),
      q(b2 + '02.svg', 'Un piéton traverse sur le passage pour piétons.', [g('Je m’arrête pour le laisser passer', ON)], 'A', 'Le piéton engagé sur le passage est prioritaire. Je m’arrête et j’attends qu’il ait traversé.'),
      q(b2 + '03.svg', 'Le feu est rouge.', [g('Je m’arrête avant la ligne', ON), g('Je peux tourner à droite sans m’arrêter', ON)], 'AD', 'Au feu rouge, l’arrêt est obligatoire, quelle que soit la direction que je veux prendre.'),
      q(b2 + '04.svg', 'Le feu passe à l’orange.', [g('', ['je m’arrête si je peux le faire sans danger', 'j’accélère pour passer'], true)], 'A', 'Le feu orange demande de s’arrêter, sauf si on est trop près pour freiner sans danger.'),
      q(b2 + '05.svg', 'Après ce panneau,', [g('je dépasse la voiture rouge', ON)], 'B', 'Ce panneau (deux voitures, une rouge) interdit de dépasser les véhicules à moteur, sauf les deux-roues.'),
      q(b2 + '06.svg', 'Près de cette école,', [g('je roule au maximum à 30 km/h', ON)], 'A', 'Le panneau limite la vitesse à 30 km/h. Le triangle « enfants » rappelle qu’ils peuvent traverser à tout moment.'),
      q(b2 + '07.svg', 'À ce panneau « cédez le passage »,', [g('je dois m’arrêter même si la route est libre', ON), g('je laisse passer les véhicules de la route que je croise', ON)], 'BC', 'Au cédez le passage, l’arrêt n’est obligatoire que si quelqu’un arrive. Je laisse toujours passer les véhicules de l’autre route.'),
      q(b2 + '08.svg', 'Sur l’autoroute,', [g('je peux faire demi-tour', ON)], 'B', 'Le demi-tour et la marche arrière sont interdits sur l’autoroute. Je prends la prochaine sortie.'),
      q(b2 + '09.svg', 'La voie de gauche est occupée.', [g('Je peux rouler sur la bande d’arrêt d’urgence pour avancer', ON)], 'B', 'La bande d’arrêt d’urgence sert seulement en cas de panne ou d’urgence. On ne roule jamais dessus.'),
      q(b2 + '10.svg', 'La voiture devant moi est à cette distance.', [g('Je suis trop près d’elle', ON)], 'A', 'Je garde au moins 2 secondes entre moi et la voiture de devant, pour pouvoir freiner à temps.'),
      q(b2 + '11.svg', 'Ma voiture est en panne sur la route. Je place le triangle', [g('', ['juste derrière ma voiture', 'à environ 30 m derrière ma voiture'], true)], 'B', 'Le triangle se place à environ 30 m derrière la voiture, pour prévenir les autres assez tôt.'),
      q(b2 + '12.svg', 'À cette intersection,', [g('je peux tourner à gauche', ON)], 'B', 'Le panneau (flèche vers la gauche, barrée) interdit de tourner à gauche.'),
      q(b2 + '13.svg', 'Ce panneau bleu avec une flèche m’indique que', [g('je dois tourner à droite', ON)], 'A', 'Le panneau rond bleu est une obligation : ici, je dois tourner à droite.'),
      q(b2 + '14.svg', 'Dans cette rue à sens unique,', [g('des véhicules peuvent venir en face', ON)], 'B', 'Le panneau carré bleu avec une flèche indique un sens unique : tous les véhicules roulent dans le même sens.'),
      q(b2 + '15.svg', 'Ce panneau annonce que', [g('la route va devenir plus étroite', ON)], 'A', 'Le triangle avec deux lignes qui se rapprochent annonce une chaussée rétrécie.'),
      q(b2 + '16.svg', 'Ce panneau annonce des animaux sur la route.', [g('Je ralentis', ON)], 'A', 'Des animaux peuvent traverser sans prévenir. Je ralentis et je reste prêt à freiner.'),
      q(null, 'Après avoir bu de l’alcool,', [g('je peux conduire si je me sens bien', ON)], 'B', 'L’alcool ralentit les réflexes, même quand on se sent bien. Si j’ai bu, je ne conduis pas.'),
      q(null, 'Pendant un long trajet, je me sens fatigué.', [g('Je m’arrête pour me reposer', ON)], 'A', 'La fatigue cause beaucoup d’accidents. Je fais une pause toutes les 2 heures, et dès que je suis fatigué.'),
      q(b2 + '19.svg', 'Un bus est arrêté devant moi, des gens descendent.', [g('Je ralentis, des piétons peuvent traverser', ON)], 'A', 'Les passagers qui descendent du bus peuvent traverser devant ou derrière lui. Je ralentis.'),
      q(b2 + '20.svg', 'Je veux tourner à la prochaine intersection.', [g('Je mets mon clignotant avant de tourner', ON)], 'A', 'Le clignotant prévient les autres usagers. Je le mets avant de changer de direction.'),
      q(b2 + '21.svg', 'Pour dépasser cette voiture, je passe par', [g('', ['la gauche', 'la droite'], true)], 'A', 'On dépasse toujours par la gauche, après avoir regardé le rétroviseur et mis le clignotant.'),
      q(b2 + '22.svg', 'Pour déposer un ami,', [g('je peux m’arrêter sur le passage pour piétons', ON)], 'B', 'Il est interdit de s’arrêter ou de stationner sur un passage pour piétons.'),
      q(b2 + '23.svg', 'Ce panneau indique que', [g('la limitation à 60 km/h est terminée', ON)], 'A', 'Le panneau blanc barré de noir marque la fin de la limitation de vitesse.'),
      q(b2 + '24.svg', 'J’entre dans la ville de Thiès.', [g('Je dois réduire ma vitesse', ON)], 'A', 'Le panneau d’entrée de ville marque le début de l’agglomération : la vitesse est limitée à 50 km/h.'),
      q(null, 'En ville, j’utilise le klaxon', [g('', ['seulement en cas de danger', 'pour dire aux autres d’avancer'], true)], 'A', 'En ville, le klaxon sert seulement à prévenir d’un danger.')
    ] }
  ];
  for (var n = 3; n <= 12; n++) window.SCSN_SERIES.push({ id: 'B' + n, gratuit: false, questions: [] });
})();
