// SUNU CODE SN — étape 1 : page Accueil et navigation.
(function () {
  var ICONS = {
    panneaux: '<path d="M12 3 21 20H3Z"/><path d="M12 10v4"/><path d="M12 17h.01"/>',
    cours: '<path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4Z"/><path d="M20 5h-4a2 2 0 0 0-2 2"/><path d="M20 5v13h-6"/>',
    tests: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="m9 12 2 2 4-4"/>',
    examen: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M10 2h4"/>'
    , series: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M10 2h4"/>'
  };
  var SECTIONS = [
    { id: 'panneaux', titre: 'Panneaux', sous: (window.SCSN_PANNEAUX || []).length + ' panneaux en images' },
    { id: 'cours', titre: 'Cours', sous: '10 leçons expliquées' },
    { id: 'tests', titre: 'Tests', sous: 'Questions sur les panneaux' },
    { id: 'series', titre: 'Examen blanc', sous: 'Séries B1 à B12' }
  ];
  var BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  var view = document.getElementById('view');

  function progression() {
    var n = parseInt(localStorage.getItem('scsn.progression') || '0', 10);
    return isNaN(n) ? 0 : Math.max(0, Math.min(100, n));
  }

  function accueil() {
    var p = progression();
    var tuiles = SECTIONS.map(function (s) {
      return '<a class="card tile" href="#/' + s.id + '"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">' +
        ICONS[s.id] + '</svg></span><b>' + s.titre + '</b><small>' + s.sous + '</small></a>';
    }).join('');
    return '<section class="card prog" aria-label="Ta progression">' +
      '<div class="prog-row"><span class="prog-label">Ta progression</span><span class="prog-val">' + p + ' %</span></div>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div>' +
      '<a class="btn" href="#/' + (p === 0 ? 'panneaux' : 'tests') + '">' + (p === 0 ? 'Commencer' : 'Continuer') + '</a>' +
      '</section><div class="tiles">' + tuiles + '</div>' +
      '<a class="card permis-banner" href="#/permis"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h6"/></svg></span><span><b>Documents du permis</b><small>Permis A, B, C, D : ce qu’il faut fournir</small></span></a>' +
      (installee() ? '' : '<a class="card permis-banner" href="#/installer"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span><span><b>Installer l’application</b><small>Ajoute SUNU CODE SN sur ton écran d’accueil</small></span></a>');
  }

  var invite = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); invite = e; });
  function installee() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function installer() {
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return entete('Installer l’application') +
      '<p class="intro">Installe SUNU CODE SN sur ton téléphone : une icône apparaît sur ton écran d’accueil, comme une vraie application. C’est gratuit.</p>' +
      (invite ? '<button class="btn" id="inst">Installer maintenant</button>' : '') +
      '<h2 class="cat-h">' + (ios ? 'Sur iPhone et iPad (Safari)' : 'Sur Android (Chrome)') + '</h2>' +
      '<ol class="card docs">' + (ios
        ? '<li>Ouvre <b>sunucodesn.github.io</b> dans <b>Safari</b>.</li><li>Appuie sur le bouton <b>Partager</b> (carré avec une flèche vers le haut).</li><li>Choisis <b>« Sur l’écran d’accueil »</b>, puis <b>Ajouter</b>.</li>'
        : '<li>Ouvre <b>sunucodesn.github.io</b> dans <b>Chrome</b>.</li><li>Appuie sur le menu <b>⋮</b> en haut à droite.</li><li>Choisis <b>« Installer l’application »</b> ou <b>« Ajouter à l’écran d’accueil »</b>.</li>') + '</ol>' +
      '<h2 class="cat-h">' + (ios ? 'Sur Android (Chrome)' : 'Sur iPhone et iPad (Safari)') + '</h2>' +
      '<ol class="card docs">' + (ios
        ? '<li>Ouvre le lien dans <b>Chrome</b>.</li><li>Menu <b>⋮</b> → <b>« Installer l’application »</b>.</li>'
        : '<li>Ouvre le lien dans <b>Safari</b>.</li><li><b>Partager</b> → <b>« Sur l’écran d’accueil »</b>.</li>') + '</ol>';
  }

  function page(titre) {
    return '<div class="page-h"><a class="back" href="#/" aria-label="Retour à l’accueil">' + BACK + '</a><h1>' + titre + '</h1></div>' +
      '<div class="card empty">Cette partie arrive bientôt.</div>';
  }

  var filtre = { cat: 'tous', q: '' };

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function entete(titre, retour) {
    return '<div class="page-h"><a class="back" href="' + (retour || '#/') + '" aria-label="Retour">' + BACK + '</a><h1>' + titre + '</h1></div>';
  }

  function listePanneaux() {
    var cats = [{ id: 'tous', nom: 'Tous' }].concat(window.SCSN_CATS);
    var chips = cats.map(function (c) {
      return '<button type="button" class="chip' + (filtre.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" aria-pressed="' + (filtre.cat === c.id) + '">' + c.nom + '</button>';
    }).join('');
    return entete('Les panneaux') +
      '<label class="search"><span class="sr">Chercher un panneau</span><input id="q" type="search" placeholder="Chercher un panneau" value="' + esc(filtre.q) + '" autocomplete="off"></label>' +
      '<div class="chips" role="group" aria-label="Familles de panneaux">' + chips + '</div>' +
      '<div id="grille"></div>';
  }

  function sansAccent(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }

  function remplirGrille() {
    var g = document.getElementById('grille'); if (!g) return;
    var q = sansAccent(filtre.q.trim());
    var html = window.SCSN_CATS.map(function (c) {
      if (filtre.cat !== 'tous' && filtre.cat !== c.id) return '';
      var items = window.SCSN_PANNEAUX.filter(function (p) { return p.cat === c.id && (!q || sansAccent(p.nom).indexOf(q) >= 0); });
      if (!items.length) return '';
      return '<h2 class="cat-h">' + c.nom + ' <span>' + items.length + '</span></h2><div class="signs">' + items.map(function (p) {
        return '<a class="card sign" href="#/panneaux/' + p.id + '"><span class="sign-img">' + p.html + '</span><span class="sign-nom">' + p.nom + '</span></a>';
      }).join('') + '</div>';
    }).join('');
    g.innerHTML = html || '<div class="card empty">Aucun panneau trouvé.</div>';
  }

  function brancherPanneaux() {
    var q = document.getElementById('q');
    q.addEventListener('input', function () { filtre.q = q.value; remplirGrille(); });
    document.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        filtre.cat = b.getAttribute('data-cat');
        document.querySelectorAll('.chip').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        remplirGrille();
      });
    });
    remplirGrille();
  }

  function detailPanneau(id) {
    var P = window.SCSN_PANNEAUX, i = -1;
    for (var k = 0; k < P.length; k++) if (P[k].id === id) i = k;
    if (i < 0) return null;
    var p = P[i], cat = window.SCSN_CATS.filter(function (c) { return c.id === p.cat; })[0];
    var prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    return entete(cat.nom, '#/panneaux') +
      '<article class="card detail"><div class="detail-img">' + p.html + '</div><h2>' + p.nom + '</h2><p>' + p.desc + '</p></article>' +
      '<div class="pager"><a class="card" href="#/panneaux/' + prev.id + '">‹ Précédent</a><a class="card" href="#/panneaux/' + next.id + '">Suivant ›</a></div>';
  }

  var TITRES = { panneaux: 'Panneaux', cours: 'Cours', tests: 'Tests', examen: 'Examen blanc',
    series: 'Séries', progres: 'Progrès', reglages: 'Réglages' };

  function route() {
    var parts = (location.hash || '#/').slice(2).split('/'), r = parts[0];
    if (window.SCSN_COMPTE && window.SCSN_COMPTE.route(r, parts, view, entete)) {
      // écrans du compte
    } else if (r === 'panneaux' && parts[1]) {
      var d = detailPanneau(parts[1]);
      if (d) view.innerHTML = d; else { view.innerHTML = listePanneaux(); brancherPanneaux(); }
    } else if (r === 'panneaux') {
      view.innerHTML = listePanneaux(); brancherPanneaux();
    } else if (r === 'tests' && parts[1]) {
      window.SCSN_TESTS.lancer(view, entete, parts[1]);
    } else if (r === 'tests') {
      window.SCSN_TESTS.liste(view, entete);
    } else if (r === 'series' && parts[1]) {
      window.SCSN_SERIES_UI.lancer(view, entete, decodeURIComponent(parts[1]));
    } else if (r === 'installer') {
      view.innerHTML = installer();
      var bi = document.getElementById('inst');
      if (bi) bi.addEventListener('click', function () { invite.prompt(); invite = null; });
    } else if (r === 'cours') {
      if (parts[1]) window.SCSN_COURS.lecon(view, entete, parts[1]); else window.SCSN_COURS.liste(view, entete);
    } else if (r === 'permis') {
      if (parts[1]) window.SCSN_PERMIS.detail(view, entete, parts[1]); else window.SCSN_PERMIS.liste(view, entete);
    } else if (r === 'series' || r === 'examen') {
      window.SCSN_SERIES_UI.liste(view, entete);
    } else {
      view.innerHTML = r && TITRES[r] ? page(TITRES[r]) : accueil();
    }
    var TXT = { panneaux: 'Les panneaux de nos routes, de Dakar à Ziguinchor', cours: 'Comprendre les règles, pas à pas',
      tests: 'Teste-toi sur les panneaux', series: 'Comme le jour de l’examen', examen: 'Comme le jour de l’examen',
      progres: 'Ton chemin vers le permis', permis: 'Prépare ton dossier', reglages: 'Ton compte SUNU CODE SN' };
    if (window.SCSN_ART && !parts[1]) {
      var cle = r === 'examen' ? 'series' : (r || 'accueil');
      var html = window.SCSN_ART.banniere(cle, r ? TXT[r] : 'Nanga def ? Ton permis commence ici.');
      if (html) {
        var h = view.querySelector('.page-h');
        if (h) h.insertAdjacentHTML('afterend', html); else if (!r) view.insertAdjacentHTML('afterbegin', html);
      }
    }
    var tab = '/' + (r || '');
    document.querySelectorAll('.nav a').forEach(function (a) {
      var on = a.getAttribute('data-tab') === tab || (tab === '/' && a.getAttribute('data-tab') === '/');
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
  }

  window.SCSN_REROUTE = function () {
    var parts = (location.hash || '#/').slice(2).split('/'), r = parts[0];
    if (r === 'series' && parts[1] && !document.querySelector('.lock')) return;
    if (['', 'reglages', 'series', 'examen', 'ecole', 'paiements', 'admin', 'payer', 'rejoindre', 'progres', 'compte'].indexOf(r) >= 0) route();
  };
  window.addEventListener('hashchange', route);
  route();
})();
