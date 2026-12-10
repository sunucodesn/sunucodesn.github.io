// SUNU CODE SN — Séries d’examen blanc (B1 à B12).
(function () {
  var MAX_FAUTES = 5, CLE = 'scsn.series';
  var etat = null, minuteur = null;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function serie(id) { return window.SCSN_SERIES.filter(function (s) { return s.id === id; })[0]; }
  function resultats() { try { return JSON.parse(localStorage.getItem(CLE) || '{}'); } catch (e) { return {}; } }
  function lettres(q) { var l = [], k = 0; q.groupes.forEach(function (g) { l.push(g.o.map(function () { return 'ABCDEFGH'[k++]; })); }); return l; }
  function corrigee(s) { return s.questions.length > 0 && s.questions.every(function (q) { return !!q.rep; }); }
  function arreter() { if (minuteur) { clearInterval(minuteur); minuteur = null; } }
  function duree(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ' : ' + ('0' + s % 60).slice(-2); }

  function acces(s) { return s.gratuit || (window.SCSN_COMPTE && window.SCSN_COMPTE.aAcces(s)); }
  function prix() { return ((window.SCSN_COMPTE && window.SCSN_COMPTE.prix.serie) || 150) + ' F'; }
  function liste(entete) {
    var r = resultats();
    return entete('Séries') +
      '<p class="intro">Examens blancs comme le jour de l’examen : 25 questions, ' + MAX_FAUTES + ' fautes au maximum pour réussir.</p>' +
      '<div class="series-grid">' + window.SCSN_SERIES.map(function (s) {
        var pret = s.questions.length > 0, res = r[s.id], etiq;
        if (!pret) etiq = '<span class="test-score">Bientôt</span>';
        else if (res) etiq = '<span class="test-score' + (res.fautes <= MAX_FAUTES ? ' ok' : '') + '">' + res.fautes + ' faute' + (res.fautes > 1 ? 's' : '') + '</span>';
        else if (s.gratuit) etiq = '<span class="test-score ok">Gratuit</span>';
        else if (acces(s)) etiq = '<span class="test-score ok">Débloquée</span>';
        else etiq = '<span class="test-score">🔒 ' + prix() + '</span>';
        return pret ? '<a class="card serie" href="#/series/' + s.id + '"><b>Série ' + s.id + '</b>' + etiq + '</a>'
          : '<div class="card serie off" aria-disabled="true"><b>Série ' + s.id + '</b>' + etiq + '</div>';
      }).join('') + '</div>';
  }

  function demarrer(s) {
    arreter();
    etat = { s: s, i: 0, rep: s.questions.map(function (q) { return q.groupes.map(function () { return null; }); }), debut: Date.now(), fin: null };
  }

  function image(q, n) {
    return q.img ? '<img class="q-photo" src="' + q.img + '" alt="Situation de la question ' + n + '">'
      : '<div class="q-photo vide">Pas d’image pour cette question</div>';
  }

  function blocQuestion(q, n, choisis, correction) {
    var L = lettres(q), html = '<div class="q-head"><span class="q-num">' + n + '</span><b>' + esc(q.titre) + '</b></div>';
    q.groupes.forEach(function (g, gi) {
      if (g.t) html += '<p class="g-t">' + esc(g.t) + '</p>';
      g.o.forEach(function (o, oi) {
        var l = L[gi][oi], sel = choisis && choisis[gi] === l, cls = sel ? ' sel' : '';
        if (correction && q.rep) {
          var bon = q.rep.indexOf(l) >= 0;
          cls = bon ? ' good' : (sel ? ' bad' : '');
        }
        if (g.ou && oi > 0) html += '<p class="ou">ou bien</p>';
        html += '<button class="card choix' + cls + '" data-g="' + gi + '" data-l="' + l + '"' + (correction ? ' disabled' : '') +
          ' aria-pressed="' + (sel ? 'true' : 'false') + '"><span>' + esc(o) + '</span><span class="lettre">' + l + '</span></button>';
      });
    });
    return html;
  }

  function examen(view) {
    var s = etat.s, q = s.questions[etat.i], n = s.questions.length, choisis = etat.rep[etat.i];
    var complet = choisis.every(function (x) { return x !== null; });
    view.innerHTML = '<div class="exam-top"><a class="back" href="#/series" aria-label="Quitter la série">✕</a><b>Série ' + s.id + '</b>' +
      '<span>' + (etat.i + 1) + '/' + n + '</span><span class="chrono" id="chrono">' + duree(Date.now() - etat.debut) + '</span></div>' +
      '<div class="card q-box">' + image(q, etat.i + 1) + blocQuestion(q, etat.i + 1, choisis, false) + '</div>' +
      '<button class="btn" id="suivant"' + (complet ? '' : ' disabled') + '>' + (etat.i + 1 < n ? 'Suivant' : 'Terminer') + '</button>';
    view.querySelectorAll('.choix').forEach(function (b) {
      b.onclick = function () {
        var gi = +b.getAttribute('data-g'), l = b.getAttribute('data-l');
        choisis[gi] = choisis[gi] === l ? null : l; examen(view);
      };
    });
    document.getElementById('suivant').onclick = function () {
      etat.i++;
      if (etat.i >= n) { etat.fin = Date.now(); arreter(); enregistrer(); resultat(view); } else examen(view);
      window.scrollTo(0, 0);
    };
    if (!minuteur) minuteur = setInterval(function () {
      var c = document.getElementById('chrono'); if (c) c.textContent = duree(Date.now() - etat.debut); else arreter();
    }, 1000);
  }

  function juste(qi) {
    var q = etat.s.questions[qi]; if (!q.rep) return null;
    return etat.rep[qi].filter(Boolean).sort().join('') === q.rep.split('').sort().join('');
  }
  function fautes() { return etat.s.questions.filter(function (q, i) { return juste(i) === false; }).length; }

  function enregistrer() {
    if (!corrigee(etat.s)) return;
    var r = resultats(), f = fautes();
    if (!r[etat.s.id] || f < r[etat.s.id].fautes) r[etat.s.id] = { fautes: f };
    localStorage.setItem(CLE, JSON.stringify(r));
    if (window.SCSN_COMPTE) window.SCSN_COMPTE.sync();
  }

  function resultat(view) {
    var s = etat.s, ok = corrigee(s), f = ok ? fautes() : 0, reussi = ok && f <= MAX_FAUTES;
    var html = '<div class="page-h"><a class="back" href="#/series" aria-label="Retour">‹</a><h1>Résultat</h1></div>' +
      '<div class="card result ' + (reussi ? 'good' : 'bad') + '"><div class="q-top"><span>Série ' + s.id + '</span><span>Durée : ' + duree(etat.fin - etat.debut) + '</span></div>';
    if (!ok) {
      html += '<p>La correction de cette série arrive bientôt. Tes réponses ne sont pas encore notées.</p></div>';
    } else {
      html += '<div class="big">' + (reussi ? 'Réussi' : 'Échoué') + '</div><b>' + f + ' faute' + (f > 1 ? 's' : '') + '</b>' +
        '<div class="grille">' + s.questions.map(function (q, i) {
          return '<a href="#" class="case ' + (juste(i) ? 'good' : 'bad') + '" data-i="' + i + '">' + (i + 1) + '</a>';
        }).join('') + '</div></div><button class="btn" id="corr">Voir la correction</button>';
    }
    html += '<button class="btn btn-2" id="refaire">Recommencer la série</button>';
    view.innerHTML = html;
    var c = document.getElementById('corr'); if (c) c.onclick = function () { correction(view, 0); };
    view.querySelectorAll('.case').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); correction(view, +a.getAttribute('data-i')); }; });
    document.getElementById('refaire').onclick = function () { demarrer(s); examen(view); };
  }

  function correction(view, i) {
    var s = etat.s, q = s.questions[i], n = s.questions.length, ok = juste(i);
    view.innerHTML = '<div class="exam-top"><a class="back" href="#" id="retour" aria-label="Retour au résultat">‹</a><b>Correction</b><span>' + (i + 1) + '/' + n + '</span>' +
      '<span class="test-score ' + (ok ? 'ok' : 'ko') + '">' + (ok ? 'Juste' : 'Faux') + '</span></div>' +
      '<div class="card q-box">' + image(q, i + 1) + blocQuestion(q, i + 1, etat.rep[i], true) + '</div>' +
      (q.expl ? '<div class="card feedback ' + (ok ? 'good' : 'bad') + '"><b>Explication</b><p>' + esc(q.expl) + '</p></div>' : '') +
      '<div class="pager"><button class="btn btn-2" id="prec"' + (i ? '' : ' disabled') + '>‹ Précédente</button>' +
      '<button class="btn btn-2" id="suiv"' + (i + 1 < n ? '' : ' disabled') + '>Suivante ›</button></div>';
    document.getElementById('retour').onclick = function (e) { e.preventDefault(); resultat(view); };
    document.getElementById('prec').onclick = function () { correction(view, i - 1); };
    document.getElementById('suiv').onclick = function () { correction(view, i + 1); };
    window.scrollTo(0, 0);
  }

  window.SCSN_SERIES_UI = {
    liste: function (view, entete) { arreter(); view.innerHTML = liste(entete); },
    lancer: function (view, entete, id) {
      var s = serie(id);
      if (!s || !s.questions.length) { arreter(); view.innerHTML = liste(entete); return; }
      if (!acces(s)) { arreter(); window.SCSN_COMPTE.verrou(view, entete, s); return; }
      demarrer(s); examen(view);
    },
    resultats: resultats
  };
})();
