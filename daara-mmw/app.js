// DAARA MMW — comptes, affiche guddi àjjuma, programmes des kurel, mensualité et Kaamil (Firebase).
(function () {
  'use strict';
  var DOM = '@daaramm.app';
  var MENS = window.DMMW_MENSUALITE || 2000;
  var KURELS = [{ id: 'k1', nom: 'Kurel 1' }, { id: 'k2', nom: 'Kurel 2' }, { id: 'k3', nom: 'Kurel 3' }];
  var GROUPES = KURELS.concat([{ id: 'soxna', nom: 'Soxna yi' }]);
  var MOIS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
  var MOIS_LONG = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var JOURS = ['Dibéer', 'Altine', 'Talaata', 'Àllarba', 'Alxames', 'Àjjuma', 'Gaawu'];
  var SOUR = window.DMMW_SOURATES || [], JUK = window.DMMW_JUKKI || [];
  var PDF_DEFAUT = 'kaamil/kaamil.pdf';

  var I = {
    cloche: '<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
    livre: '<svg viewBox="0 0 24 24"><path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4Z"/><path d="M20 5h-6v15a2 2 0 0 1 2-2h4Z"/></svg>',
    fl: '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
    retour: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
    ouvrir: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>'
  };

  // ---------- Firebase ----------
  var fb = window.firebase, auth = null, db = null, FV = null;
  try {
    var app = fb.initializeApp(window.DMMW_FIREBASE, 'daara-mmw');
    auth = app.auth(); db = app.firestore(); FV = fb.firestore.FieldValue;
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]emu\b/.test(location.search)) {
      auth.useEmulator('http://127.0.0.1:9099'); db.useEmulator('127.0.0.1', 8080);
    }
  } catch (e) { console.warn('Firebase indisponible', e); }

  var S = {
    pret: false, user: null, membre: null, membreCharge: false, admin: false, superAdmin: false,
    contenu: {}, paiements: {}, membres: [], admins: {},
    onglet: localStorage.getItem('dmmw.onglet') || 'k1', groupe: 'k1', annee: new Date().getFullYear(), filtre: 'tout'
  };
  var ecoutes = [];

  // ---------- outils ----------
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tel(t) { t = String(t || '').replace(/\D/g, ''); if (t.indexOf('00221') === 0) t = t.slice(5); else if (t.indexOf('221') === 0 && t.length === 12) t = t.slice(3); return t; }
  function identifiant(v) {
    v = String(v || '').trim();
    if (v.indexOf('@') > 0) return { email: v.toLowerCase(), contact: v.toLowerCase() };
    var t = tel(v); if (t.length < 7 || t.length > 15) return null;
    return { email: t + DOM, contact: t };
  }
  function F(n) { return Number(n || 0).toLocaleString('fr-FR').replace(/\s/g, ' ') + ' F'; }
  function ms(ts) { return ts ? (ts.toMillis ? ts.toMillis() : +ts) : 0; }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function dateWo(iso) {
    if (!iso) return ''; var p = iso.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS_LONG[d.getMonth()] + ' ' + d.getFullYear();
  }
  function depuis(t) {
    if (!t) return ''; var d = new Date(t);
    return JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS_LONG[d.getMonth()] + ' · ' + ('0' + d.getHours()).slice(-2) + 'h' + ('0' + d.getMinutes()).slice(-2);
  }
  function erreur(e) {
    var c = (e && e.code) || '';
    if (c.indexOf('email-already-in-use') >= 0) return 'Am na ba pare compte bu am bii email/numéro. Dugg rek.';
    if (c.indexOf('invalid-credential') >= 0 || c.indexOf('wrong-password') >= 0 || c.indexOf('user-not-found') >= 0 || c.indexOf('invalid-login') >= 0) return 'Email/numéro walla mot de passe bi baaxul.';
    if (c.indexOf('weak-password') >= 0) return 'Mot de passe bi dafa war a am lu mat 6 araf.';
    if (c.indexOf('invalid-email') >= 0) return 'Email bi baaxul.';
    if (c.indexOf('network') >= 0 || c.indexOf('unavailable') >= 0) return 'Amul connexion internet. Jéemaatal.';
    if (c.indexOf('too-many-requests') >= 0) return 'Jéem nga bu bari. Xaaral ay simili.';
    if (c.indexOf('permission-denied') >= 0) return 'Amoo sañ-sañ def lii.';
    return 'Am na lu baaxul. Jéemaatal.';
  }
  function toast(m) {
    var t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }
  function C(id) { return S.contenu[id] || {}; }
  function sauver(id, data) { return db.collection('daara_contenu').doc(id).set(data, { merge: true }).catch(function (e) { toast(erreur(e)); throw e; }); }

  // ---------- session ----------
  function arreter() { ecoutes.forEach(function (f) { try { f(); } catch (e) {} }); ecoutes = []; }
  function ecouter() {
    arreter();
    var u = S.user;
    ecoutes.push(db.collection('daara_membres').doc(u.uid).onSnapshot(function (d) {
      S.membre = d.exists ? d.data() : null; S.membreCharge = true; rendre();
    }, function () { S.membreCharge = true; rendre(); }));
    ecoutes.push(db.collection('daara_admins').onSnapshot(function (q) {
      S.admins = {}; q.forEach(function (d) { S.admins[d.id] = true; });
      S.admin = S.superAdmin || !!S.admins[u.uid]; rendre();
    }, function () {}));
    ecoutes.push(db.collection('daara_contenu').onSnapshot(function (q) {
      S.contenu = {}; q.forEach(function (d) { S.contenu[d.id] = d.data(); }); rendre();
    }, function (e) { console.warn(e); }));
    ecoutes.push(db.collection('daara_paiements').onSnapshot(function (q) {
      S.paiements = {}; q.forEach(function (d) { S.paiements[d.id] = d.data(); }); rendre();
    }, function (e) { console.warn(e); }));
    ecoutes.push(db.collection('daara_membres').onSnapshot(function (q) {
      S.membres = []; q.forEach(function (d) { var m = d.data(); m.uid = d.id; S.membres.push(m); });
      S.membres.sort(function (a, b) { return String(a.nom).localeCompare(String(b.nom)); }); rendre();
    }, function () {}));
  }
  if (auth) auth.onAuthStateChanged(function (u) {
    S.user = u; S.membre = null; S.membreCharge = false; S.contenu = {}; S.paiements = {};
    S.superAdmin = !!(u && u.email === tel(window.DMMW_ADMIN_TEL) + DOM); S.admin = S.superAdmin;
    if (u) ecouter(); else { arreter(); modeAuth = 'dugg'; }
    S.pret = true; rendre();
  }); else { S.pret = true; }

  // ---------- rendu ----------
  var view = document.getElementById('view'), nav = document.getElementById('nav'), who = document.getElementById('who');
  var rendreEnAttente = false;
  function rendre() {
    if (rendreEnAttente) return; rendreEnAttente = true;
    requestAnimationFrame(function () { rendreEnAttente = false; rendreMaintenant(); });
  }
  function route() { return (location.hash.replace(/^#/, '') || '/').split('?')[0]; }
  function rendreMaintenant() {
    if (!auth) { view.innerHTML = '<div class="card">Firebase yebul. Seetal sa connexion internet te yeesal page bi.</div>'; return; }
    if (!S.pret) { view.innerHTML = '<p class="load">Mu ngi yeb…</p>'; return; }
    if (!S.user) {
      nav.hidden = true; who.textContent = '';
      if (view.getAttribute('data-page') === 'auth-' + modeAuth) return; // ne pas effacer ce qui est en train d'être tapé
      view.innerHTML = pageAuth(); view.setAttribute('data-page', 'auth-' + modeAuth); lierAuth(); return;
    }
    view.removeAttribute('data-page');
    if (!S.membreCharge) { view.innerHTML = '<p class="load">Mu ngi yeb…</p>'; return; }
    if (!S.membre) {
      nav.hidden = true;
      if (!document.getElementById('fProf')) { view.innerHTML = pageProfil(); lierProfil(); }
      return;
    }
    nav.hidden = false;
    who.textContent = S.membre.nom + (S.admin ? ' · responsable' : '');
    var r = route(), html;
    var m = r.match(/^\/programme\/(k[123])$/);
    if (m) html = pageProgramme(m[1]);
    else if (r === '/kaamil') html = pageKaamil();
    else if (r === '/compte') html = pageCompte();
    else html = pageAccueil();
    view.innerHTML = html;
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      var t = a.getAttribute('data-tab'); a.classList.toggle('on', t === '/' ? (r === '/' || r.indexOf('/programme') === 0) : r === t);
    });
  }
  window.addEventListener('hashchange', function () { window.scrollTo(0, 0); rendre(); });

  // ---------- connexion / inscription ----------
  var modeAuth = 'dugg';
  function optionsKurel(sel) {
    return GROUPES.map(function (g) { return '<option value="' + g.id + '"' + (sel === g.id ? ' selected' : '') + '>' + g.nom + '</option>'; }).join('');
  }
  function pageAuth() {
    var bindu = modeAuth === 'bindu';
    return '<div class="auth"><img class="logo-grand" src="img/logo.svg" alt="Logo DAARA MMW">' +
      '<h1>DAARA MMW</h1><p class="sous">Dalal jàmm ci application kurel bi</p>' +
      '<div class="card"><div class="seg"><button data-mode="dugg" class="' + (bindu ? '' : 'on') + '">Dugg</button><button data-mode="bindu" class="' + (bindu ? 'on' : '') + '">Bindu (créer compte)</button></div>' +
      '<form id="fAuth" autocomplete="on">' +
      (bindu ? '<label for="aNom">Sa tur ak sa sant</label><input id="aNom" required maxlength="60" autocomplete="name" placeholder="Ex : Moustapha Diop">' +
        '<label for="aKurel">Sa kurel</label><select id="aKurel">' + optionsKurel('k1') + '</select>' : '') +
      '<label for="aId">Email walla numéro téléphone</label><input id="aId" required autocomplete="username" inputmode="email" placeholder="77 123 45 67 walla nit@email.com">' +
      '<label for="aMdp">Mot de passe</label><input id="aMdp" type="password" required minlength="6" autocomplete="' + (bindu ? 'new-password' : 'current-password') + '" placeholder="Lu mat 6 araf">' +
      '<p class="err" id="aErr"></p>' +
      '<button class="btn plein" type="submit">' + (bindu ? 'Créer sama compte' : 'Dugg') + '</button></form></div>' +
      (bindu ? '' : '<p class="muted" style="text-align:center">Amoo compte ? <button class="lien" data-mode="bindu">Bindu fii</button></p>') + '</div>';
  }
  function lierAuth() {
    Array.prototype.forEach.call(view.querySelectorAll('[data-mode]'), function (b) {
      b.onclick = function (e) { e.preventDefault(); modeAuth = b.getAttribute('data-mode'); rendreMaintenant(); };
    });
    var f = document.getElementById('fAuth'), err = document.getElementById('aErr');
    f.onsubmit = function (e) {
      e.preventDefault(); err.textContent = '';
      var id = identifiant(document.getElementById('aId').value), mdp = document.getElementById('aMdp').value;
      if (!id) { err.textContent = 'Bindal email bu baax walla numéro téléphone.'; return; }
      if (mdp.length < 6) { err.textContent = 'Mot de passe bi dafa war a am lu mat 6 araf.'; return; }
      var btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      var p;
      if (modeAuth === 'bindu') {
        var nom = document.getElementById('aNom').value.trim(), kurel = document.getElementById('aKurel').value;
        if (nom.length < 2) { err.textContent = 'Bindal sa tur.'; btn.disabled = false; return; }
        p = auth.createUserWithEmailAndPassword(id.email, mdp).then(function (c) {
          return db.collection('daara_membres').doc(c.user.uid).set({ nom: nom.slice(0, 60), kurel: kurel, contact: id.contact.slice(0, 80), createdAt: FV.serverTimestamp() });
        });
      } else p = auth.signInWithEmailAndPassword(id.email, mdp);
      p.catch(function (e2) { err.textContent = erreur(e2); btn.disabled = false; });
    };
  }
  function pageProfil() {
    return '<div class="auth"><div class="card"><h1>Mottali sa compte</h1><form id="fProf">' +
      '<label for="pNom">Sa tur ak sa sant</label><input id="pNom" required maxlength="60">' +
      '<label for="pKurel">Sa kurel</label><select id="pKurel">' + optionsKurel('k1') + '</select>' +
      '<p class="err" id="pErr"></p><button class="btn plein">Denc</button></form>' +
      '<p class="muted" style="text-align:center"><button class="lien" id="pOut">Génn</button></p></div></div>';
  }
  function lierProfil() {
    document.getElementById('pOut').onclick = function () { auth.signOut(); };
    document.getElementById('fProf').onsubmit = function (e) {
      e.preventDefault();
      var nom = document.getElementById('pNom').value.trim(); if (nom.length < 2) return;
      var em = S.user.email || '', contact = em.slice(-DOM.length) === DOM ? em.slice(0, -DOM.length) : em;
      db.collection('daara_membres').doc(S.user.uid).set({ nom: nom.slice(0, 60), kurel: document.getElementById('pKurel').value, contact: contact.slice(0, 80), createdAt: FV.serverTimestamp() })
        .catch(function (e2) { document.getElementById('pErr').textContent = erreur(e2); });
    };
  }

  // ---------- accueil ----------
  function pageAccueil() {
    var a = C('affiche');
    var h = '<div class="affiche" id="affiche">' +
      (a.image ? '<img src="' + esc(a.image) + '" alt="Affiche ' + esc(a.titre || 'guddi àjjuma') + '">' :
        '<div class="vide"><img src="img/logo.svg" alt=""><b>GUDDI ÀJJUMA</b><span>Affiche bu bees dina feeñ fii.</span></div>') +
      '<span class="badge">GUDDI ÀJJUMA</span></div>';
    if (a.titre || a.date || a.heure || a.lieu || a.details) {
      h += '<section class="card infos"><h2>' + esc(a.titre || 'Guddi Àjjuma') + '</h2><dl>' +
        (a.date ? '<dt>Bés</dt><dd>' + esc(dateWo(a.date)) + '</dd>' : '') +
        (a.heure ? '<dt>Waxtu</dt><dd>' + esc(a.heure.replace(':', 'h')) + '</dd>' : '') +
        (a.lieu ? '<dt>Fan</dt><dd>' + esc(a.lieu) + '</dd>' : '') + '</dl>' +
        (a.details ? '<p>' + esc(a.details) + '</p>' : '') + '</section>';
    }
    if (S.admin) h += '<div class="row" style="justify-content:center;margin-bottom:10px"><button class="btn or petit" data-act="affiche">Soppi affiche bi</button></div>';
    h += '<p class="indice">Wàccal ci suuf ngir gis kurel yi ak mensualité ↓</p>';
    h += '<div class="onglets" role="tablist">' + GROUPES.map(function (g) {
      var id = g.id === 'soxna' ? 'mens' : g.id, nom = g.id === 'soxna' ? 'Mensualité' : g.nom;
      return '<button role="tab" data-onglet="' + id + '" class="' + (S.onglet === id ? 'on' : '') + '">' + nom + '</button>';
    }).join('') + '</div>';
    h += S.onglet === 'mens' ? panneauMens() : panneauKurel(S.onglet);
    return h;
  }

  function prog(k) { var p = C(k); return { titre: p.titre || 'Programme Màggal 2027', xasidas: p.xasidas || [] }; }
  function statut(x) { return x.statut === 'ok' || x.statut === 'en' ? x.statut : 'ko'; }
  function compter(xs) { var c = { ok: 0, en: 0, ko: 0 }; xs.forEach(function (x) { c[statut(x)]++; }); return c; }
  function legende() {
    return '<div class="legende"><span><i style="background:var(--ok)"></i>Répété nañ ko</span><span><i style="background:var(--encours)"></i>Ñu ngi koy répété</span><span><i style="background:var(--ko)"></i>Répétéwuñu ko</span></div>';
  }
  function panneauKurel(k) {
    if (!/^k[123]$/.test(k)) k = 'k1';
    var p = prog(k), c = compter(p.xasidas), nomK = KURELS[+k[1] - 1].nom;
    var h = '<a class="card prog-carte" href="#/programme/' + k + '"><span class="ico">' + I.livre + '</span><span><b>' + esc(p.titre) + '</b><small>' + nomK + ' · ' + p.xasidas.length + ' xasida</small></span><span class="fl">' + I.fl + '</span></a>';
    h += '<section class="card"><h2 style="margin-top:0">Répétition yi</h2>' + legende() +
      '<div class="compte3"><div class="c-ok"><b>' + c.ok + '</b><small>Répété nañ ko</small></div><div class="c-en"><b>' + c.en + '</b><small>Ñu ngi koy répété</small></div><div class="c-ko"><b>' + c.ko + '</b><small>Répétéwuñu ko</small></div></div>';
    if (!p.xasidas.length) h += '<p class="muted">Programme bi bindagul.' + (S.admin ? ' Bësal ci programme bi ngir yokk xasida yi.' : '') + '</p>';
    var grp = [['en', 'Ñu ngi koy répété'], ['ok', 'Répété nañ ko ba pare'], ['ko', 'Répétéwuñu ko']];
    grp.forEach(function (g) {
      var l = p.xasidas.filter(function (x) { return statut(x) === g[0]; }); if (!l.length) return;
      h += '<div class="groupe-rep"><h3><span class="cloche ' + g[0] + '" style="width:26px;height:26px">' + I.cloche + '</span>' + g[1] + '</h3><ul>' +
        l.map(function (x) { return '<li><b>' + esc(x.titre) + '</b>' + (g[0] === 'en' && x.zone ? ' — <span class="muted">' + esc(x.zone) + '</span>' : '') + '</li>'; }).join('') + '</ul></div>';
    });
    return h + '</section>';
  }

  function pageProgramme(k) {
    var p = prog(k), c = compter(p.xasidas), nomK = KURELS[+k[1] - 1].nom;
    var h = '<a class="retour" href="#/">' + I.retour + ' Accueil</a>' +
      '<h1>' + esc(p.titre) + '</h1><p class="muted" style="margin-top:-8px">' + nomK + ' · ' + p.xasidas.length + ' xasida</p>';
    if (S.admin) h += '<div class="row" style="margin-bottom:12px"><button class="btn petit" data-act="xadd" data-k="' + k + '">+ Yokk xasida</button><button class="btn ligne petit" data-act="ptitre" data-k="' + k + '">Soppi tur programme bi</button></div>';
    h += legende() + '<div class="compte3"><div class="c-ok"><b>' + c.ok + '</b><small>Répété nañ ko</small></div><div class="c-en"><b>' + c.en + '</b><small>Ñu ngi koy répété</small></div><div class="c-ko"><b>' + c.ko + '</b><small>Répétéwuñu ko</small></div></div>';
    h += '<section class="card">';
    if (!p.xasidas.length) h += '<p class="muted">Programme bi bindagul.</p>';
    p.xasidas.forEach(function (x, i) {
      var s = statut(x), lib = { ok: 'Répété nañ ko', en: 'Ñu ngi koy répété', ko: 'Répétéwuñu ko' }[s];
      h += '<div class="xas"><span class="num">' + (i + 1) + '</span><div class="txt"><div class="titre">' + esc(x.titre) + '</div>' +
        (x.source ? '<div class="source">Jàng : ' + esc(x.source) + '</div>' : '') +
        (s === 'en' && (x.zone || x.depuis) ? '<span class="zone">⏱ ' + esc(x.zone || '') + (x.zone && x.depuis ? ' · ' : '') + (x.depuis ? 'tambali : ' + esc(depuis(x.depuis)) : '') + '</span>' : '') +
        (S.admin ? '<div class="adm"><button data-act="xedit" data-k="' + k + '" data-i="' + i + '">✎ Soppi</button><button data-act="xup" data-k="' + k + '" data-i="' + i + '">↑</button><button data-act="xdown" data-k="' + k + '" data-i="' + i + '">↓</button><button data-act="xdel" data-k="' + k + '" data-i="' + i + '">Far</button></div>' : '') +
        '</div>' + (S.admin ? '<button class="cloche ' + s + '" data-act="xcycle" data-k="' + k + '" data-i="' + i + '" title="' + lib + ' (bës ngir soppi)" aria-label="' + lib + '">' : '<span class="cloche ' + s + '" title="' + lib + '" aria-label="' + lib + '">') +
        I.cloche + (S.admin ? '</button>' : '</span>') + '</div>';
    });
    h += '</section>';
    if (S.admin && p.xasidas.length) h += '<p class="muted">Bës ci cloche bi ngir soppi : rouge → orange (ñu ngi koy répété) → vert (pare).</p>';
    return h;
  }

  // ---------- mensualité ----------
  function docPaie(g, an) { return g + '_' + an; }
  function lignes(g, an) { return ((S.paiements[docPaie(g, an)] || {}).lignes || []).slice(); }
  function panneauMens() {
    var g = S.groupe, an = S.annee, l = lignes(g, an), mt = (S.paiements[docPaie(g, an)] || {}).montant || MENS;
    var h = '<section class="card"><h2 style="margin-top:0">Mensualité · ' + F(mt) + ' ci weer wu nekk</h2>' +
      '<div class="groupes">' + GROUPES.map(function (x) { return '<button data-groupe="' + x.id + '" class="' + (g === x.id ? 'on' : '') + '">' + x.nom + '</button>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn ligne petit" data-annee="-1">‹ ' + (an - 1) + '</button><b>' + an + '</b><button class="btn ligne petit" data-annee="1">' + (an + 1) + ' ›</button></div>';
    var total = 0;
    if (!l.length) h += '<p class="muted">Kenn bindagul ci ' + GROUPES.filter(function (x) { return x.id === g; })[0].nom + ' ci ' + an + '.</p>';
    else {
      h += '<div class="table-wrap"><table class="mens"><thead><tr><th>Tur</th>' + MOIS.map(function (m) { return '<th>' + m + '</th>'; }).join('') + '<th>Joxe</th></tr></thead><tbody>';
      l.forEach(function (r, i) {
        var mo = String(r.mois || '').padEnd(12, '0'), n = 0;
        h += '<tr><td>' + (S.admin ? '<button class="lien" data-act="mnom" data-i="' + i + '">' + esc(r.nom) + '</button>' : esc(r.nom)) + '</td>';
        for (var j = 0; j < 12; j++) {
          var oui = mo[j] === '1'; if (oui) n++;
          h += '<td>' + (S.admin ? '<button class="case ' + (oui ? 'oui' : 'non') + '" data-act="mcase" data-i="' + i + '" data-j="' + j + '" aria-label="' + esc(r.nom) + ' ' + MOIS_LONG[j] + (oui ? ' : joxe na' : ' : joxeegul') + '">' + (oui ? '✓' : '·') + '</button>' :
            '<span class="case ' + (oui ? 'oui' : 'non') + '">' + (oui ? '✓' : '·') + '</span>') + '</td>';
        }
        total += n * mt;
        h += '<td><b>' + F(n * mt) + '</b></td></tr>';
      });
      h += '</tbody></table></div>';
    }
    h += '<div class="total"><span>Xaalis bi dajaloo ci ' + an + '</span><b>' + F(total) + '</b></div>';
    if (S.admin) h += '<div class="row" style="margin-top:12px"><button class="btn petit" data-act="madd">+ Yokk tur</button>' + (S.membres.length ? '<button class="btn ligne petit" data-act="mimport">Yokk membres yi ñu bindu</button>' : '') + '</div><p class="muted">Bës ci benn case ngir wone ne nit ki joxe na weer wi.</p>';
    return h + '</section>';
  }

  // ---------- Kaamil ----------
  function kaamil() {
    var k = C('kaamil');
    return { pdf: k.pdf || PDF_DEFAUT, lu: String(k.lu || '').padEnd(114, '0'), pages: k.pages || {}, jukki: k.jukki || [], yoon: k.yoon || 0 };
  }
  function lienPdf(k, n) { var p = k.pages[n]; return esc(k.pdf) + (p ? '#page=' + p : ''); }
  function pageKaamil() {
    var k = kaamil(), nlu = (k.lu.match(/1/g) || []).length, pc = Math.round(nlu * 100 / 114);
    var h = '<h1>Kaamil</h1><section class="card"><div class="row" style="justify-content:space-between"><b>Suuraat yi ñu jàng</b><b>' + nlu + ' / 114</b></div>' +
      '<div class="barre"><i style="width:' + pc + '%"></i></div><p class="muted" style="margin:0 0 12px">Kaamil yi ñu jàng ba jeex : <b>' + k.yoon + '</b></p>' +
      '<a class="btn plein" href="' + esc(k.pdf) + '" target="_blank" rel="noopener">' + I.livre + ' Ubbi PDF Kaamil bi</a>' +
      (S.admin ? '<div class="row" style="margin-top:10px"><button class="btn ligne petit" data-act="kpdf">PDF ak pages yi</button><button class="btn ligne petit" data-act="kfin">Kaamil bi jeex na</button></div>' : '') + '</section>';
    h += '<h2>Jukki yi (30)</h2><div class="grille-j">' + JUK.map(function (j, i) {
      var x = k.jukki[i] || {}, cls = x.fini ? 'fini' : (x.nom ? 'pris' : ''), tag = S.admin ? 'button' : 'div';
      return '<' + tag + ' class="jukki ' + cls + '"' + (S.admin ? ' data-act="jukki" data-i="' + i + '"' : '') + '><b>Jukki ' + (i + 1) + (x.fini ? ' ✓' : '') + '</b><small>' + esc(SOUR[j[0] - 1][0]) + ' ' + j[1] + '</small>' +
        '<span class="nom">' + (x.nom ? esc(x.nom) : '<span class="muted">Kenn jëlagu ko</span>') + '</span></' + tag + '>';
    }).join('') + '</div>';
    var f = S.filtre;
    h += '<h2>Suuraat yi (114)</h2><div class="filtres"><button data-filtre="tout" class="' + (f === 'tout' ? 'on' : '') + '">Yépp</button><button data-filtre="lu" class="' + (f === 'lu' ? 'on' : '') + '">Jàng nañ ko</button><button data-filtre="non" class="' + (f === 'non' ? 'on' : '') + '">Jàngagul</button></div><section class="card">';
    SOUR.forEach(function (s, i) {
      var lu = k.lu[i] === '1'; if ((f === 'lu' && !lu) || (f === 'non' && lu)) return;
      var badge = S.admin ? '<button class="lu ' + (lu ? 'oui' : 'non') + '" data-act="slu" data-i="' + i + '">' + (lu ? '✓ Jàng nañ ko' : 'Jàngagul') + '</button>' : '<span class="lu ' + (lu ? 'oui' : 'non') + '">' + (lu ? '✓ Jàng nañ ko' : 'Jàngagul') + '</span>';
      h += '<div class="sour"><span class="n">' + (i + 1) + '</span><span class="nm"><b>' + esc(s[0]) + '</b><span class="ar">' + s[1] + '</span></span>' + badge +
        '<a class="ouvrir" href="' + lienPdf(k, i + 1) + '" target="_blank" rel="noopener" aria-label="Ubbi ' + esc(s[0]) + '">' + I.ouvrir + '</a></div>';
    });
    return h + '</section>';
  }

  // ---------- compte ----------
  function nomGroupe(id) { var g = GROUPES.filter(function (x) { return x.id === id; })[0]; return g ? g.nom : ''; }
  function pageCompte() {
    var m = S.membre;
    var h = '<h1>Sama compte</h1><section class="card"><b style="font-size:18px">' + esc(m.nom) + '</b><p class="muted" style="margin:4px 0 12px">' + esc(nomGroupe(m.kurel)) + ' · ' + esc(m.contact || S.user.email) + (S.admin ? ' · <span class="tag or">Responsable</span>' : '') + '</p>' +
      '<div class="row"><button class="btn ligne petit" data-act="profil">Soppi sama tur / kurel</button><button class="btn rouge petit" data-act="sortir">Génn</button></div></section>';
    h += '<section class="card"><b>Def application bi ci sa écran</b><p class="muted" style="margin:6px 0 0">Android (Chrome) : menu ⋮ → « Ajouter à l’écran d’accueil ». iPhone (Safari) : bouton partage → « Sur l’écran d’accueil ».</p></section>';
    if (S.admin) {
      h += '<h2>Membres yi (' + S.membres.length + ')</h2><section class="card">';
      S.membres.forEach(function (x) {
        var resp = !!S.admins[x.uid], moi = x.uid === S.user.uid;
        h += '<div class="membre"><span><b>' + esc(x.nom) + '</b><small>' + esc(nomGroupe(x.kurel)) + ' · ' + esc(x.contact || '') + '</small></span>' +
          (S.superAdmin && !moi ? '<button class="btn petit ' + (resp ? 'or' : 'ligne') + '" data-act="resp" data-uid="' + esc(x.uid) + '">' + (resp ? '✓ Responsable' : 'Def ko responsable') + '</button>' : (resp || (moi && S.admin) ? '<span class="tag or">Responsable</span>' : '')) + '</div>';
      });
      h += '</section>';
      if (S.superAdmin) h += '<p class="muted">Responsable yi mën nañ soppi affiche bi, programme yi, mensualité ak Kaamil.</p>';
    }
    return h;
  }

  // ---------- fenêtres ----------
  var modal = document.getElementById('modal');
  function ouvrir(html, lier) {
    modal.innerHTML = '<div class="boite" role="dialog" aria-modal="true">' + html + '</div>'; modal.hidden = false;
    modal.onclick = function (e) { if (e.target === modal || e.target.hasAttribute('data-fermer')) fermer(); };
    var f = modal.querySelector('input,textarea,select'); if (f && f.type !== 'file') setTimeout(function () { f.focus(); }, 50);
    if (lier) lier(modal);
  }
  function fermer() { modal.hidden = true; modal.innerHTML = ''; }
  function boutons(txt) { return '<p class="err" id="mErr"></p><div class="row fin"><button type="button" class="btn ligne" data-fermer>Bàyyi</button><button class="btn" type="submit">' + (txt || 'Denc') + '</button></div>'; }
  function v(id) { return (document.getElementById(id) || {}).value || ''; }

  function compresser(file) {
    return new Promise(function (res, rej) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(url);
        var max = 1600, essai = 0, d;
        do {
          var r = Math.min(1, (max * 9 / 16) / img.width, max / img.height), c = document.createElement('canvas');
          c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          var q = 0.85;
          do { d = c.toDataURL('image/jpeg', q); q -= 0.1; } while (d.length > 850000 && q > 0.45);
          max = Math.round(max * 0.8); essai++;
        } while (d.length > 850000 && essai < 6);
        res(d);
      };
      img.onerror = function () { rej(new Error('image')); };
      img.src = url;
    });
  }

  function editerAffiche() {
    var a = C('affiche'), nouvelle = null;
    ouvrir('<h2>Affiche guddi àjjuma</h2><form id="fAff">' +
      '<label for="fImg">Nataal affiche bi (format 9/16)</label><input id="fImg" type="file" accept="image/*">' +
      '<div class="apercu" id="apercu">' + (a.image ? '<img src="' + esc(a.image) + '" alt="">' : '') + '</div>' +
      '<label for="fTit">Tur</label><input id="fTit" maxlength="80" value="' + esc(a.titre || 'Guddi Àjjuma') + '">' +
      '<label for="fDate">Bés</label><input id="fDate" type="date" value="' + esc(a.date || '') + '">' +
      '<label for="fHeure">Waxtu</label><input id="fHeure" type="time" value="' + esc(a.heure || '') + '">' +
      '<label for="fLieu">Fan lay am</label><input id="fLieu" maxlength="120" value="' + esc(a.lieu || '') + '">' +
      '<label for="fDet">Leeral yeneen</label><textarea id="fDet" maxlength="1000">' + esc(a.details || '') + '</textarea>' +
      boutons() + '</form>', function () {
      document.getElementById('fImg').onchange = function () {
        var fi = this.files[0]; if (!fi) return;
        document.getElementById('apercu').innerHTML = '<p class="muted" style="padding:8px">Mu ngi ko waajal…</p>';
        compresser(fi).then(function (d) { nouvelle = d; document.getElementById('apercu').innerHTML = '<img src="' + d + '" alt="">'; })
          .catch(function () { document.getElementById('mErr').textContent = 'Nataal bii mënul a ubbiku.'; });
      };
      document.getElementById('fAff').onsubmit = function (e) {
        e.preventDefault();
        var d = { titre: v('fTit').trim(), date: v('fDate'), heure: v('fHeure'), lieu: v('fLieu').trim(), details: v('fDet').trim(), maj: FV.serverTimestamp() };
        if (nouvelle) d.image = nouvelle;
        sauver('affiche', d).then(function () { fermer(); toast('Affiche bi denc nañ ko'); });
      };
    });
  }

  function editerXasida(k, i) {
    var p = prog(k), x = i == null ? { statut: 'ko' } : p.xasidas[i];
    ouvrir('<h2>' + (i == null ? 'Yokk xasida' : 'Soppi xasida') + '</h2><form id="fX">' +
      '<label for="xT">Turu xasida bi</label><input id="xT" required maxlength="120" value="' + esc(x.titre || '') + '" placeholder="Ex : Jazbul Quluub">' +
      '<label for="xS">Ku ko jàng (source)</label><input id="xS" maxlength="120" value="' + esc(x.source || '') + '" placeholder="Ex : Serigne Bola Mbaye">' +
      '<label for="xSt">Répétition</label><select id="xSt"><option value="ko"' + (statut(x) === 'ko' ? ' selected' : '') + '>Répétéwuñu ko (rouge)</option><option value="en"' + (statut(x) === 'en' ? ' selected' : '') + '>Ñu ngi koy répété (orange)</option><option value="ok"' + (statut(x) === 'ok' ? ' selected' : '') + '>Répété nañ ko ba pare (vert)</option></select>' +
      '<label for="xZ">Waxtu / fan (bu ñu koy répété)</label><input id="xZ" maxlength="120" value="' + esc(x.zone || '') + '" placeholder="Ex : Àllarba 21h–23h, kër Serigne bi">' +
      boutons() + '</form>', function () {
      document.getElementById('fX').onsubmit = function (e) {
        e.preventDefault();
        var t = v('xT').trim(); if (!t) return;
        var st = v('xSt'), n = { id: x.id || uid(), titre: t, source: v('xS').trim(), statut: st, zone: v('xZ').trim(), depuis: st === 'en' ? (x.statut === 'en' && x.depuis ? x.depuis : Date.now()) : null };
        var l = p.xasidas.slice(); if (i == null) l.push(n); else l[i] = n;
        sauver(k, { titre: p.titre, xasidas: l }).then(fermer);
      };
    });
  }
  function majXasidas(k, f) { var p = prog(k), l = p.xasidas.slice(); f(l); return sauver(k, { titre: p.titre, xasidas: l }); }

  function editerTitre(k) {
    var p = prog(k);
    ouvrir('<h2>Turu programme bi</h2><form id="fPT"><label for="ptT">Tur</label><input id="ptT" required maxlength="80" value="' + esc(p.titre) + '">' + boutons() + '</form>', function () {
      document.getElementById('fPT').onsubmit = function (e) { e.preventDefault(); var t = v('ptT').trim(); if (t) sauver(k, { titre: t, xasidas: p.xasidas }).then(fermer); };
    });
  }

  function majLignes(f) {
    var g = S.groupe, an = S.annee, l = lignes(g, an); f(l);
    return db.collection('daara_paiements').doc(docPaie(g, an)).set({ groupe: g, annee: an, montant: (S.paiements[docPaie(g, an)] || {}).montant || MENS, lignes: l }, { merge: true })
      .catch(function (e) { toast(erreur(e)); });
  }
  function editerNomMens(i) {
    var l = lignes(S.groupe, S.annee), r = i == null ? { nom: '' } : l[i];
    ouvrir('<h2>' + (i == null ? 'Yokk tur ci ' : 'Soppi ci ') + nomGroupe(S.groupe) + '</h2><form id="fM"><label for="mN">Tur ak sant</label><input id="mN" required maxlength="60" value="' + esc(r.nom) + '">' +
      (i == null ? '' : '<p><button type="button" class="btn rouge petit" id="mDel">Far tur bii</button></p>') + boutons() + '</form>', function () {
      document.getElementById('fM').onsubmit = function (e) {
        e.preventDefault(); var n = v('mN').trim(); if (!n) return;
        majLignes(function (l2) { if (i == null) l2.push({ id: uid(), nom: n, mois: '000000000000' }); else l2[i] = Object.assign({}, l2[i], { nom: n }); }).then(fermer);
      };
      var d = document.getElementById('mDel');
      if (d) d.onclick = function () { if (confirm('Far ' + r.nom + ' ?')) majLignes(function (l2) { l2.splice(i, 1); }).then(fermer); };
    });
  }
  function importerMembres() {
    var g = S.groupe, l = lignes(g, S.annee), deja = {};
    l.forEach(function (r) { deja[String(r.nom).toLowerCase()] = 1; if (r.uid) deja[r.uid] = 1; });
    var nv = S.membres.filter(function (m) { return m.kurel === g && !deja[m.uid] && !deja[String(m.nom).toLowerCase()]; });
    if (!nv.length) { toast('Amul membre bu bees ci ' + nomGroupe(g)); return; }
    majLignes(function (l2) { nv.forEach(function (m) { l2.push({ id: uid(), uid: m.uid, nom: m.nom, mois: '000000000000' }); }); }).then(function () { toast(nv.length + ' tur yokk nañ leen'); });
  }

  function majKaamil(f) { var k = kaamil(); f(k); return sauver('kaamil', { pdf: k.pdf, lu: k.lu, pages: k.pages, jukki: k.jukki, yoon: k.yoon }); }
  function editerJukki(i) {
    var k = kaamil(), x = k.jukki[i] || {};
    var opts = S.membres.map(function (m) { return '<option value="' + esc(m.nom) + '">'; }).join('');
    ouvrir('<h2>Jukki ' + (i + 1) + '</h2><form id="fJ"><label for="jN">Ku ko jël (tur)</label><input id="jN" list="lMembres" maxlength="60" value="' + esc(x.nom || '') + '" placeholder="Tur ki jël jukki bi"><datalist id="lMembres">' + opts + '</datalist>' +
      '<label style="display:flex;gap:8px;align-items:center"><input id="jF" type="checkbox" style="width:auto"' + (x.fini ? ' checked' : '') + '> Jàng na ko ba jeex</label>' + boutons() + '</form>', function () {
      document.getElementById('fJ').onsubmit = function (e) {
        e.preventDefault();
        majKaamil(function (k2) { while (k2.jukki.length < 30) k2.jukki.push({}); k2.jukki[i] = { nom: v('jN').trim(), fini: document.getElementById('jF').checked }; }).then(fermer);
      };
    });
  }
  function editerPdf() {
    var k = kaamil(), pg = [];
    for (var n = 1; n <= 114; n++) pg.push(k.pages[n] || '');
    ouvrir('<h2>PDF Kaamil bi</h2><form id="fP"><label for="pU">Lien PDF bi</label><input id="pU" maxlength="500" value="' + esc(k.pdf) + '">' +
      '<p class="muted">Bu PDF bi nekkee ci application bi : <code>' + PDF_DEFAUT + '</code>.</p>' +
      '<label for="pP">Page bu suuraat yu nekk di tambalee (114 nimero, ñu xàjjale leen ak virgule)</label><textarea id="pP" placeholder="2, 3, 50, …">' + esc(pg.join(', ').replace(/(, )+$/, '')) + '</textarea>' + boutons() + '</form>', function () {
      document.getElementById('fP').onsubmit = function (e) {
        e.preventDefault();
        var nums = v('pP').split(/[^0-9]+/).filter(function (s) { return s !== ''; }), pages = {};
        nums.slice(0, 114).forEach(function (s, j) { var x = parseInt(s, 10); if (x > 0) pages[j + 1] = x; });
        majKaamil(function (k2) { k2.pdf = v('pU').trim() || PDF_DEFAUT; k2.pages = pages; }).then(fermer);
      };
    });
  }

  function editerProfil() {
    var m = S.membre;
    ouvrir('<h2>Sama compte</h2><form id="fPr"><label for="prN">Tur ak sant</label><input id="prN" required maxlength="60" value="' + esc(m.nom) + '">' +
      '<label for="prK">Kurel</label><select id="prK">' + optionsKurel(m.kurel) + '</select>' + boutons() + '</form>', function () {
      document.getElementById('fPr').onsubmit = function (e) {
        e.preventDefault(); var n = v('prN').trim(); if (n.length < 2) return;
        db.collection('daara_membres').doc(S.user.uid).update({ nom: n, kurel: v('prK') }).then(fermer).catch(function (e2) { document.getElementById('mErr').textContent = erreur(e2); });
      };
    });
  }

  // ---------- actions ----------
  view.addEventListener('click', function (e) {
    var b = e.target.closest('[data-onglet],[data-groupe],[data-annee],[data-filtre],[data-act]'); if (!b) return;
    if (b.hasAttribute('data-onglet')) { S.onglet = b.getAttribute('data-onglet'); localStorage.setItem('dmmw.onglet', S.onglet); rendreMaintenant(); return; }
    if (b.hasAttribute('data-groupe')) { S.groupe = b.getAttribute('data-groupe'); rendreMaintenant(); return; }
    if (b.hasAttribute('data-annee')) { S.annee += +b.getAttribute('data-annee'); rendreMaintenant(); return; }
    if (b.hasAttribute('data-filtre')) { S.filtre = b.getAttribute('data-filtre'); rendreMaintenant(); return; }
    var a = b.getAttribute('data-act'), k = b.getAttribute('data-k'), i = b.hasAttribute('data-i') ? +b.getAttribute('data-i') : null;
    if (a === 'sortir') { auth.signOut(); location.hash = '#/'; return; }
    if (a === 'profil') return editerProfil();
    if (!S.admin) return;
    switch (a) {
      case 'affiche': return editerAffiche();
      case 'xadd': return editerXasida(k, null);
      case 'xedit': return editerXasida(k, i);
      case 'ptitre': return editerTitre(k);
      case 'xup': if (i > 0) majXasidas(k, function (l) { var t = l[i - 1]; l[i - 1] = l[i]; l[i] = t; }); return;
      case 'xdown': majXasidas(k, function (l) { if (i < l.length - 1) { var t = l[i + 1]; l[i + 1] = l[i]; l[i] = t; } }); return;
      case 'xdel': if (confirm('Far xasida « ' + prog(k).xasidas[i].titre + ' » ?')) majXasidas(k, function (l) { l.splice(i, 1); }); return;
      case 'xcycle': majXasidas(k, function (l) {
        var x = Object.assign({}, l[i]), s = statut(x); x.statut = s === 'ko' ? 'en' : s === 'en' ? 'ok' : 'ko';
        x.depuis = x.statut === 'en' ? Date.now() : null; l[i] = x;
      }); return;
      case 'madd': return editerNomMens(null);
      case 'mnom': return editerNomMens(i);
      case 'mimport': return importerMembres();
      case 'mcase': var j = +b.getAttribute('data-j'); majLignes(function (l) {
        var r = Object.assign({}, l[i]), mo = String(r.mois || '').padEnd(12, '0').split(''); mo[j] = mo[j] === '1' ? '0' : '1'; r.mois = mo.join(''); l[i] = r;
      }); return;
      case 'jukki': return editerJukki(i);
      case 'kpdf': return editerPdf();
      case 'slu': majKaamil(function (k2) { var t = k2.lu.split(''); t[i] = t[i] === '1' ? '0' : '1'; k2.lu = t.join(''); }); return;
      case 'kfin': if (confirm('Kaamil bi jeex na ? Dinañu yokk benn ci limu Kaamil yi te tambali bu bees (suuraat yi ak jukki yi dinañu dellu ci tambali).')) majKaamil(function (k2) { k2.yoon++; k2.lu = ''.padEnd(114, '0'); k2.jukki = []; }); return;
      case 'resp': if (!S.superAdmin) return; var u = b.getAttribute('data-uid'), ref = db.collection('daara_admins').doc(u);
        (S.admins[u] ? ref.delete() : ref.set({ par: S.user.uid, le: FV.serverTimestamp() })).catch(function (e2) { toast(erreur(e2)); }); return;
    }
  });

  rendre();
})();
