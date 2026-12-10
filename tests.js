// SUNU CODE SN — Tests sur les panneaux (questions à 3 choix).
(function () {
  var NB = 20, CLE = 'scsn.tests';
  var etat = null;

  function scores() { try { return JSON.parse(localStorage.getItem(CLE) || '{}'); } catch (e) { return {}; } }
  function melange(t) { t = t.slice(); for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; } return t; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cats() { return window.SCSN_CATS; }
  function nomCat(id) { return id === 'tous' ? 'Tous les panneaux' : cats().filter(function (c) { return c.id === id; })[0].nom; }
  function panneaux(id) { return window.SCSN_PANNEAUX.filter(function (p) { return id === 'tous' || p.cat === id; }); }

  // Progression = moyenne des meilleurs scores de chaque famille.
  function majProgression() {
    var s = scores(), c = cats(), tot = 0;
    c.forEach(function (x) { tot += s[x.id] || 0; });
    localStorage.setItem('scsn.progression', String(Math.round(tot / c.length)));
  }

  function ligne(id, nb, s) {
    var best = s[id];
    return '<a class="card test-row" href="#/tests/' + id + '"><span><b>' + esc(nomCat(id)) + '</b><small>' +
      Math.min(NB, nb) + ' questions</small></span><span class="test-score' + (best >= 80 ? ' ok' : '') + '">' +
      (best == null ? 'À faire' : best + ' %') + '</span></a>';
  }

  function liste(entete) {
    var s = scores();
    return entete('Tests') +
      '<p class="intro">Regarde le panneau et choisis sa signification. Il faut 80 % pour réussir.</p>' +
      ligne('tous', NB, s) +
      '<h2 class="cat-h">Par famille</h2>' +
      cats().map(function (c) { return ligne(c.id, panneaux(c.id).length, s); }).join('');
  }

  function choix(bonne, pool, tous) {
    var autres = melange(pool.filter(function (p) { return p.nom !== bonne.nom; }));
    var noms = [], vus = {}; vus[bonne.nom] = 1;
    autres.concat(melange(tous)).forEach(function (p) { if (noms.length < 2 && !vus[p.nom]) { vus[p.nom] = 1; noms.push(p.nom); } });
    return melange([bonne.nom].concat(noms));
  }

  function demarrer(id) {
    var pool = panneaux(id), tous = window.SCSN_PANNEAUX;
    var qs = melange(pool).slice(0, NB).map(function (p) { return { p: p, choix: choix(p, pool, tous), rep: null }; });
    etat = { id: id, qs: qs, i: 0 };
  }

  function question(entete) {
    var q = etat.qs[etat.i], n = etat.qs.length, rep = q.rep !== null;
    var html = entete(esc(nomCat(etat.id)), '#/tests') +
      '<div class="q-top"><span>Question ' + (etat.i + 1) + ' / ' + n + '</span><span>' + bonnes() + ' bonne' + (bonnes() > 1 ? 's' : '') + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.round(etat.i / n * 100) + '%"></i></div>' +
      '<div class="card q-card"><div class="detail-img">' + q.p.html + '</div><p class="q-txt">Que signifie ce panneau ?</p></div>' +
      '<div class="answers">' + q.choix.map(function (c, k) {
        var cls = '';
        if (rep) { if (c === q.p.nom) cls = ' good'; else if (k === q.rep) cls = ' bad'; }
        return '<button class="card answer' + cls + '" data-k="' + k + '"' + (rep ? ' disabled' : '') + '><span class="lettre">' + 'ABC'[k] + '</span>' + esc(c) + '</button>';
      }).join('') + '</div>';
    if (rep) {
      var ok = q.choix[q.rep] === q.p.nom;
      html += '<div class="card feedback ' + (ok ? 'good' : 'bad') + '" role="status"><b>' + (ok ? 'Bonne réponse !' : 'Mauvaise réponse') + '</b>' +
        '<p><b>' + esc(q.p.nom) + '</b> : ' + esc(q.p.desc) + '</p></div>' +
        '<button class="btn" id="suivant">' + (etat.i + 1 < n ? 'Question suivante' : 'Voir mon résultat') + '</button>';
    }
    return html;
  }

  function bonnes() { return etat.qs.filter(function (q) { return q.rep !== null && q.choix[q.rep] === q.p.nom; }).length; }

  function resultat(entete) {
    var n = etat.qs.length, b = bonnes(), pc = Math.round(b / n * 100), ok = pc >= 80;
    var fautes = etat.qs.filter(function (q) { return q.choix[q.rep] !== q.p.nom; });
    return entete('Résultat', '#/tests') +
      '<div class="card result ' + (ok ? 'good' : 'bad') + '"><div class="big">' + b + ' / ' + n + '</div><b>' + pc + ' %</b><p>' +
      (ok ? 'Bravo, test réussi !' : 'Il faut 80 % pour réussir. Revois les panneaux ci-dessous et recommence.') + '</p></div>' +
      '<div class="pager"><button class="btn" id="refaire">Recommencer</button><a class="btn btn-2" href="#/tests">Autres tests</a></div>' +
      (fautes.length ? '<h2 class="cat-h">À revoir <span>' + fautes.length + '</span></h2><div class="signs">' + fautes.map(function (q) {
        return '<a class="card sign" href="#/panneaux/' + q.p.id + '"><span class="sign-img">' + q.p.html + '</span><span class="sign-nom">' + esc(q.p.nom) + '</span></a>';
      }).join('') + '</div>' : '');
  }

  function afficher(view, entete) {
    if (etat.i >= etat.qs.length) {
      view.innerHTML = resultat(entete);
      document.getElementById('refaire').onclick = function () { demarrer(etat.id); afficher(view, entete); };
      return;
    }
    view.innerHTML = question(entete);
    view.querySelectorAll('.answer').forEach(function (b) {
      b.onclick = function () { etat.qs[etat.i].rep = +b.getAttribute('data-k'); afficher(view, entete); };
    });
    var s = document.getElementById('suivant');
    if (s) {
      s.onclick = function () {
        etat.i++;
        if (etat.i >= etat.qs.length) {
          var sc = scores(), pc = Math.round(bonnes() / etat.qs.length * 100);
          sc[etat.id] = Math.max(sc[etat.id] || 0, pc);
          localStorage.setItem(CLE, JSON.stringify(sc)); majProgression(); if (window.SCSN_COMPTE) window.SCSN_COMPTE.sync();
        }
        afficher(view, entete); window.scrollTo(0, 0);
      };
      s.focus();
    }
  }

  window.SCSN_TESTS = {
    liste: function (view, entete) { view.innerHTML = liste(entete); },
    lancer: function (view, entete, id) {
      if (id !== 'tous' && !cats().some(function (c) { return c.id === id; })) { view.innerHTML = liste(entete); return; }
      demarrer(id); afficher(view, entete);
    },
    scores: scores
  };
})();
