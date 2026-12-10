// SUNU CODE SN — étape 1 : page Accueil et navigation.
(function () {
  var ICONS = {
    panneaux: '<path d="M12 3 21 20H3Z"/><path d="M12 10v4"/><path d="M12 17h.01"/>',
    cours: '<path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4Z"/><path d="M20 5h-4a2 2 0 0 0-2 2"/><path d="M20 5v13h-6"/>',
    tests: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="m9 12 2 2 4-4"/>',
    examen: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M10 2h4"/>'
  };
  var SECTIONS = [
    { id: 'panneaux', titre: 'Panneaux', sous: 'Les panneaux en images' },
    { id: 'cours', titre: 'Cours', sous: 'Les règles expliquées' },
    { id: 'tests', titre: 'Tests', sous: 'Séries de questions' },
    { id: 'examen', titre: 'Examen blanc', sous: 'Comme le jour J' }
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
      '</section><div class="tiles">' + tuiles + '</div>';
  }

  function page(titre) {
    return '<div class="page-h"><a class="back" href="#/" aria-label="Retour à l’accueil">' + BACK + '</a><h1>' + titre + '</h1></div>' +
      '<div class="card empty">Cette partie arrive bientôt.</div>';
  }

  var TITRES = { panneaux: 'Panneaux', cours: 'Cours', tests: 'Tests', examen: 'Examen blanc',
    series: 'Séries', progres: 'Progrès', reglages: 'Réglages' };

  function route() {
    var r = (location.hash || '#/').slice(2).split('/')[0];
    view.innerHTML = r && TITRES[r] ? page(TITRES[r]) : accueil();
    var tab = '/' + (r || '');
    document.querySelectorAll('.nav a').forEach(function (a) {
      var on = a.getAttribute('data-tab') === tab || (tab === '/' && a.getAttribute('data-tab') === '/');
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
