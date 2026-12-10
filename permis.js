// SUNU CODE SN — Documents à fournir pour le permis (A, B, C, D).
(function () {
  var S = 'fill="none" stroke="#0B1F3A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  var IMG = {
    A: '<svg viewBox="0 0 120 80" aria-hidden="true"><circle cx="28" cy="56" r="14" ' + S + '/><circle cx="92" cy="56" r="14" ' + S + '/><circle cx="28" cy="56" r="4" fill="#0B1F3A"/><circle cx="92" cy="56" r="4" fill="#0B1F3A"/><path d="M28 56 50 34h22l20 22" ' + S + '/><path d="M50 34 44 24h-10" ' + S + '/><path d="M72 34l4-12h12" ' + S + '/><path d="M52 34c4 8 12 10 22 8" fill="#00853F" stroke="#0B1F3A" stroke-width="3"/><rect x="56" y="22" width="18" height="8" rx="4" fill="#0B1F3A"/><rect x="48" y="40" width="22" height="14" rx="3" fill="#0B1F3A"/><circle cx="92" cy="26" r="4" fill="#FDEF42" stroke="#0B1F3A" stroke-width="2"/></svg>',
    B: '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M10 54V42l12-4 14-16h40l18 16 14 4v12z" fill="#00853F" stroke="#0B1F3A" stroke-width="3" stroke-linejoin="round"/><path d="M40 26h16v12H30zM62 26h12l12 12H62z" fill="#DDEBFB" stroke="#0B1F3A" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="56" r="10" fill="#0B1F3A"/><circle cx="88" cy="56" r="10" fill="#0B1F3A"/><circle cx="32" cy="56" r="4" fill="#fff"/><circle cx="88" cy="56" r="4" fill="#fff"/></svg>',
    C: '<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="6" y="14" width="70" height="40" rx="3" fill="#E2E7EF" stroke="#0B1F3A" stroke-width="3"/><path d="M76 26h20l16 14v14H76z" fill="#00853F" stroke="#0B1F3A" stroke-width="3" stroke-linejoin="round"/><path d="M82 30h12l10 9H82z" fill="#DDEBFB" stroke="#0B1F3A" stroke-width="2"/><circle cx="24" cy="58" r="9" fill="#0B1F3A"/><circle cx="48" cy="58" r="9" fill="#0B1F3A"/><circle cx="94" cy="58" r="9" fill="#0B1F3A"/><circle cx="24" cy="58" r="3.5" fill="#fff"/><circle cx="48" cy="58" r="3.5" fill="#fff"/><circle cx="94" cy="58" r="3.5" fill="#fff"/></svg>',
    D: '<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="6" y="14" width="108" height="40" rx="8" fill="#FDEF42" stroke="#0B1F3A" stroke-width="3"/><path d="M14 22h14v14H14zM34 22h14v14H34zM54 22h14v14H54zM74 22h14v14H74z" fill="#DDEBFB" stroke="#0B1F3A" stroke-width="2"/><path d="M94 22h14v26H94z" fill="#DDEBFB" stroke="#0B1F3A" stroke-width="2"/><path d="M6 42h86" stroke="#00853F" stroke-width="4"/><circle cx="28" cy="58" r="9" fill="#0B1F3A"/><circle cx="92" cy="58" r="9" fill="#0B1F3A"/><circle cx="28" cy="58" r="3.5" fill="#fff"/><circle cx="92" cy="58" r="3.5" fill="#fff"/></svg>'
  };
  var BASE = [
    'Photocopie légalisée de la carte d’identité (ou du passeport)',
    'Photos d’identité récentes (3 ou 4, demande à ton auto-école)',
    'Certificat médical d’aptitude, fait par un médecin agréé',
    'Certificat de résidence de moins de 3 mois',
    'Timbres fiscaux pour les frais de dossier et de délivrance',
    'Reçu d’inscription dans une auto-école agréée'
  ];
  var P = {
    A: { titre: 'Permis A', sous: 'Moto', pour: 'Conduire une moto (deux-roues motorisé). Pour les petites motos jusqu’à 125 cm³, il existe aussi le permis A1, possible plus jeune.',
      age: 'En général 18 ans pour le permis A (plus jeune pour le A1).', plus: [] ,
      examen: ['Examen du code de la route', 'Épreuve de maniabilité sur plateau', 'Épreuve de conduite en circulation'] },
    B: { titre: 'Permis B', sous: 'Voiture', pour: 'Conduire une voiture ou une camionnette jusqu’à 3,5 tonnes, avec 8 passagers au maximum en plus du conducteur.',
      age: '18 ans.', plus: [],
      examen: ['Examen du code de la route', 'Épreuve de créneau et de manœuvres', 'Épreuve de conduite en circulation'] },
    C: { titre: 'Permis C', sous: 'Camion (poids lourd)', pour: 'Conduire un camion de transport de marchandises de plus de 3,5 tonnes.',
      age: 'À partir de 21 ans en général (parfois plus selon les cas).', plus: ['Copie de ton permis B'],
      examen: ['Examen du code de la route (si demandé)', 'Épreuve de manœuvres avec le camion', 'Épreuve de conduite en circulation'] },
    D: { titre: 'Permis D', sous: 'Bus et transport de personnes', pour: 'Conduire un bus, un car ou un véhicule de transport public de voyageurs (cars rapides, Ndiaga Ndiaye, taxis…).',
      age: 'Souvent 25 ans, avec le permis B depuis au moins 1 an.', plus: ['Copie de ton permis B'],
      examen: ['Examen du code de la route (si demandé)', 'Épreuve de manœuvres avec le bus', 'Épreuve de conduite en circulation'] }
  };
  var NOTE = '<div class="card info">Cette liste est donnée à titre indicatif : les pièces et les âges peuvent changer. Vérifie toujours auprès de ton auto-école ou de la Direction des Transports Routiers avant de déposer ton dossier.</div>';

  function liste(view, entete) {
    view.innerHTML = entete('Documents du permis') +
      '<p class="intro">Choisis ton permis pour voir ce qu’il permet et les documents à fournir.</p>' +
      '<div class="permis-grid">' + Object.keys(P).map(function (k) {
        return '<a class="card permis" href="#/permis/' + k + '"><span class="permis-img">' + IMG[k] + '</span><b>' + P[k].titre + '</b><small>' + P[k].sous + '</small></a>';
      }).join('') + '</div>' + NOTE;
  }

  function detail(view, entete, k) {
    var p = P[k]; if (!p) return liste(view, entete);
    view.innerHTML = entete(p.titre, '#/permis') +
      '<article class="card detail"><div class="permis-big">' + IMG[k] + '</div><h2>' + p.titre + ' · ' + p.sous + '</h2><p>' + p.pour + '</p></article>' +
      '<h2 class="cat-h">Âge minimum</h2><div class="card permis-txt">' + p.age + '</div>' +
      '<h2 class="cat-h">Documents à fournir</h2><ol class="card docs">' + BASE.concat(p.plus).map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ol>' +
      '<h2 class="cat-h">Les épreuves</h2><ol class="card docs">' + p.examen.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ol>' + NOTE;
  }

  window.SCSN_PERMIS = { liste: liste, detail: detail };
})();
