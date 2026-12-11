// SUNU CODE SN — Cours : les règles essentielles, expliquées simplement.
(function () {
  var C = [
    { id: 'panneaux', titre: 'Lire les panneaux', img: ['virage-droite', 'sens-interdit', 'route-prioritaire'], test: '#/tests',
      intro: 'La forme et la couleur d’un panneau te disent déjà ce qu’il veut dire.',
      points: ['Triangle rouge : un danger arrive. Ralentis et sois prudent.',
        'Rond à bord rouge : une interdiction (ne pas dépasser, ne pas entrer, vitesse maximum…).',
        'Rond bleu : une obligation (tourner, contourner, vitesse minimum…).',
        'Carré ou rectangle bleu : une indication (parking, sens unique, passage piétons…).',
        'Un panneau barré de noir marque la fin d’une interdiction.'] },
    { id: 'priorite', titre: 'La priorité', img: ['intersection-droite', 'cedez', 'stop'], test: '#/series/B3',
      intro: 'Savoir qui passe en premier évite la plupart des accidents aux carrefours.',
      points: ['Sans panneau ni feu, je laisse passer les véhicules qui viennent de ma droite (priorité à droite).',
        'Cédez le passage : je ralentis et je laisse passer, je m’arrête seulement si quelqu’un vient.',
        'Stop : je m’arrête toujours complètement à la ligne blanche, même si personne ne vient.',
        'Route prioritaire (losange jaune) : je passe en premier aux intersections, mais je reste prudent.',
        'Je laisse toujours passer les ambulances, pompiers et police avec gyrophare et sirène.'] },
    { id: 'carrefours', titre: 'Carrefours et ronds-points', img: ['giratoire-danger', 'feux', 'cedez'], test: '#/series/B7',
      intro: 'Au carrefour, je regarde, je signale et je choisis la bonne voie avant d’arriver.',
      points: ['Au rond-point avec « Cédez le passage », je laisse passer les véhicules déjà engagés dans l’anneau.',
        'Je mets mon clignotant avant de tourner et avant de sortir du rond-point.',
        'Feu rouge : je m’arrête à la ligne. Feu orange : je m’arrête, sauf si c’est dangereux de freiner.',
        'Un agent de circulation passe avant les feux et les panneaux : j’obéis à ses gestes.',
        'Je ne m’engage pas dans un carrefour si je risque d’y rester bloqué.'] },
    { id: 'vitesse', titre: 'La vitesse', img: ['vitesse-50', 'vitesse-90', 'vitesse-30'], test: '#/series/B6',
      intro: 'La vitesse maximum n’est pas une obligation : je l’adapte à la route et à la météo.',
      points: ['En ville (agglomération) : 50 km/h au maximum, sauf panneau contraire.',
        'Hors agglomération : 90 km/h au maximum, sauf panneau contraire.',
        'Près des écoles et dans les zones 30 : 30 km/h.',
        'La limitation est la même de jour comme de nuit.',
        'Pluie, nuit, foule, animaux : je roule moins vite que la limite.'] },
    { id: 'distance', titre: 'Distance et dépassement', img: ['depasser-interdit', 'fin-depasser', 'cedez-sens-inverse'], test: '#/series/B6',
      intro: 'Garder ses distances, c’est se donner le temps de freiner.',
      points: ['Je garde au moins 2 secondes avec le véhicule de devant (environ 50 m à 90 km/h).',
        'Avant de dépasser : je regarde mes rétroviseurs, je mets le clignotant et je vérifie que la voie est libre assez loin.',
        'Je dépasse par la gauche, puis je reviens à droite sans gêner le véhicule dépassé.',
        'Interdit de dépasser dans un virage, en haut d’une côte, sur un passage piétons ou quand la ligne est continue.',
        'Pour dépasser un cycliste : au moins 1 m en ville, 1,50 m hors agglomération.'] },
    { id: 'stationnement', titre: 'Arrêt et stationnement', img: ['stationnement-interdit', 'arret-interdit', 'zone-disque'], test: '#/series/B8',
      intro: 'L’arrêt est court (le conducteur reste près). Le stationnement est plus long.',
      points: ['Un rond bleu barré d’une ligne rouge : stationnement interdit (l’arrêt reste permis).',
        'Un rond bleu avec une croix rouge : arrêt et stationnement interdits.',
        'Interdit de stationner sur un passage piétons, un trottoir, devant une sortie de garage ou dans un virage.',
        'Je ne gêne jamais les bus, les secours ni les piétons.',
        'Avant d’ouvrir ma portière, je regarde derrière (motos, vélos).'] },
    { id: 'pietons', titre: 'Piétons, vélos et motos', img: ['pietons', 'enfants', 'cedez-cycliste-droite'], test: '#/series/B10',
      intro: 'Les usagers les plus fragiles ont besoin de toute ton attention.',
      points: ['Je laisse traverser le piéton qui est engagé ou qui veut s’engager sur le passage.',
        'Près des écoles et des marchés, je ralentis : un enfant peut surgir.',
        'Je regarde dans mes angles morts avant de tourner : motos et vélos y sont souvent cachés.',
        'Je laisse assez de place pour dépasser un deux-roues.',
        'À moto : casque attaché obligatoire, pour le conducteur et le passager.'] },
    { id: 'autoroute', titre: 'Autoroute, nuit et pluie', img: ['autoroute', 'vitesses-autoroute', 'fin-autoroute'], test: '#/series/B9',
      intro: 'Sur autoroute on va vite : tout se prépare plus tôt.',
      points: ['Pour entrer, j’accélère sur la voie d’insertion et je laisse passer ceux qui sont déjà sur l’autoroute.',
        'Interdit de faire demi-tour, de reculer ou de s’arrêter, sauf en cas de panne ou d’urgence.',
        'La bande d’arrêt d’urgence sert seulement aux pannes et aux urgences.',
        'La nuit, j’allume mes feux et je passe en feux de croisement quand je croise quelqu’un.',
        'Sous la pluie, je ralentis et j’augmente la distance : la route glisse.'] },
    { id: 'securite', titre: 'Alcool, fatigue et téléphone', img: ['autres-dangers', 'vitesse-50', 'pietons'], test: '#/series/B12',
      intro: 'La plupart des accidents viennent d’un conducteur qui n’est pas en état de conduire.',
      points: ['L’alcool ralentit les réflexes, même quand on se sent bien : si je bois, je ne conduis pas.',
        'Fatigué, je m’arrête et je me repose : la fatigue fait réagir plus tard.',
        'Interdit de tenir son téléphone en conduisant.',
        'Ceinture obligatoire pour tout le monde, à l’avant comme à l’arrière.',
        'Les enfants voyagent à l’arrière, bien attachés.'] },
    { id: 'accident', titre: 'Panne et accident', img: ['autres-dangers', 'feux', 'stop'], test: '#/series/B12',
      intro: 'En cas de panne ou d’accident : protéger, alerter, secourir.',
      points: ['Protéger : j’allume les feux de détresse et je place le triangle de panne derrière le véhicule.',
        'Alerter : j’appelle les secours (sapeurs-pompiers ou police) et je dis où je suis et ce qui s’est passé.',
        'Secourir : je ne déplace pas un blessé, sauf s’il y a un danger immédiat (feu).',
        'Je garde toujours dans mon véhicule mes papiers : permis, carte grise, assurance.',
        'Je fais vérifier régulièrement les pneus, les freins et les feux.'] }
  ];

  function signe(id) {
    var p = (window.SCSN_PANNEAUX || []).filter(function (x) { return x.id === id; })[0];
    return p ? '<span class="cours-sign">' + p.html + '</span>' : '';
  }

  function liste(view, entete) {
    view.innerHTML = entete('Cours') +
      '<p class="intro">Les règles essentielles du code de la route, expliquées simplement. Lis une leçon, puis entraîne-toi.</p>' +
      '<div class="list">' + C.map(function (c, i) {
        return '<a class="card cours-row" href="#/cours/' + c.id + '"><span class="cours-n">' + (i + 1) + '</span>' + signe(c.img[0]) +
          '<span><b>' + c.titre + '</b><small>' + c.intro + '</small></span></a>';
      }).join('') + '</div>';
  }

  function lecon(view, entete, id) {
    var i = -1; C.forEach(function (c, k) { if (c.id === id) i = k; });
    if (i < 0) return liste(view, entete);
    var c = C[i], suiv = C[(i + 1) % C.length];
    view.innerHTML = entete(c.titre, '#/cours') +
      '<article class="card detail"><div class="cours-signs">' + c.img.map(signe).join('') + '</div><p>' + c.intro + '</p></article>' +
      '<ol class="card docs cours-pts">' + c.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol>' +
      '<a class="btn" href="' + c.test + '">Je m’entraîne</a>' +
      '<a class="card cours-next" href="#/cours/' + suiv.id + '"><small>Leçon suivante</small><b>' + suiv.titre + ' ›</b></a>';
  }

  window.SCSN_COURS = { liste: liste, lecon: lecon, nb: C.length };
})();
