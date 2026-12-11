// SUNU CODE SN — comptes, auto-écoles, paiements et accès aux séries (Firebase).
(function () {
  var DOM = '@sunucodesn.app', JOUR = 86400000;
  var PRIX = { serie: 150, mois: 1500, ecole: 15000, wave: '', om: '' };
  var E = { pret: false, user: null, profil: null, acces: null, ecole: null, admin: false };
  var fb = window.firebase, auth = null, db = null, FV = null;
  try {
    fb.initializeApp(window.SCSN_FIREBASE); auth = fb.auth(); db = fb.firestore(); FV = fb.firestore.FieldValue;
    if (window.SCSN_EMU) { auth.useEmulator('http://127.0.0.1:9099'); db.useEmulator('127.0.0.1', 8080); }
  } catch (e) { console.warn('Firebase indisponible', e); }

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tel(t) { t = String(t || '').replace(/\D/g, ''); if (t.indexOf('00221') === 0) t = t.slice(5); else if (t.indexOf('221') === 0 && t.length === 12) t = t.slice(3); return t; }
  function telOk(t) { return /^7\d{8}$/.test(t); }
  function F(n) { return Number(n || 0).toLocaleString('fr-FR').replace(/ | /g, ' ') + ' F'; }
  function ms(ts) { return ts ? (ts.toMillis ? ts.toMillis() : +ts) : 0; }
  function date(ts) { var d = new Date(ms(ts)); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  function reroute() { if (window.SCSN_REROUTE) window.SCSN_REROUTE(); }
  function erreur(e) {
    var c = (e && e.code) || '';
    if (c.indexOf('email-already-in-use') >= 0) return 'Ce numéro a déjà un compte. Connecte-toi.';
    if (c.indexOf('invalid-credential') >= 0 || c.indexOf('wrong-password') >= 0 || c.indexOf('user-not-found') >= 0) return 'Numéro ou mot de passe incorrect.';
    if (c.indexOf('weak-password') >= 0) return 'Le mot de passe doit avoir au moins 6 caractères.';
    if (c.indexOf('network') >= 0 || c.indexOf('unavailable') >= 0) return 'Pas de connexion internet. Réessaie.';
    if (c.indexOf('too-many-requests') >= 0) return 'Trop d’essais. Attends quelques minutes.';
    if (c.indexOf('permission-denied') >= 0) return 'Action non autorisée.';
    return 'Une erreur est survenue. Réessaie.';
  }
  function code6() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '', r = new Uint32Array(6); crypto.getRandomValues(r); for (var i = 0; i < 6; i++) s += a[r[i] % a.length]; return s; }

  // ---------- état ----------
  function chargerPrix() {
    if (!db) return Promise.resolve();
    return db.doc('config/app').get().then(function (d) { if (d.exists) { var x = d.data(); for (var k in PRIX) if (x[k] != null && x[k] !== '') PRIX[k] = x[k]; } }).catch(function () {});
  }
  function chargerProfil() {
    var u = E.user; if (!u) { E.profil = E.acces = E.ecole = null; E.admin = false; return Promise.resolve(); }
    E.admin = u.email === tel(window.SCSN_ADMIN_TEL) + DOM;
    return Promise.all([db.doc('users/' + u.uid).get(), db.doc('acces/' + u.uid).get()]).then(function (r) {
      E.profil = r[0].exists ? r[0].data() : null; E.acces = r[1].exists ? r[1].data() : {};
      if (E.profil && E.profil.role === 'ecole') return db.doc('ecoles/' + u.uid).get().then(function (d) { E.ecole = d.exists ? d.data() : null; });
      if (E.profil && E.profil.ecoleId) return db.doc('ecoles/' + E.profil.ecoleId).get().then(function (d) { E.ecole = d.exists ? d.data() : null; });
      E.ecole = null;
    }).then(recupererProgres).catch(function (e) { console.warn(e); });
  }
  if (auth) auth.onAuthStateChanged(function (u) {
    E.user = u; chargerPrix().then(chargerProfil).then(function () { E.pret = true; majBonjour(); reroute(); });
  }); else E.pret = true;
  function majBonjour() {
    var h = document.getElementById('hello'); if (!h) return;
    h.textContent = E.profil ? 'Nanga def ' + E.profil.nom.split(' ')[0] + ' ! Prêt pour l’examen ?' : 'Nanga def ! Prêt pour l’examen ?';
  }

  // ---------- progrès (synchronisé) ----------
  function lire(k, d) { try { return JSON.parse(localStorage.getItem(k) || d); } catch (e) { return JSON.parse(d); } }
  function local() { return { progression: parseInt(localStorage.getItem('scsn.progression') || '0', 10), tests: lire('scsn.tests', '{}'), series: lire('scsn.series', '{}') }; }
  function recupererProgres() {
    if (!E.user || !E.profil || E.profil.role !== 'eleve') return;
    return db.doc('progres/' + E.user.uid).get().then(function (d) {
      if (!d.exists) return sync();
      var r = d.data(), l = local(), k;
      for (k in r.tests || {}) if (!(k in l.tests) || r.tests[k] > l.tests[k]) l.tests[k] = r.tests[k];
      for (k in r.series || {}) if (!l.series[k] || r.series[k].fautes < l.series[k].fautes) l.series[k] = r.series[k];
      localStorage.setItem('scsn.tests', JSON.stringify(l.tests)); localStorage.setItem('scsn.series', JSON.stringify(l.series));
      localStorage.setItem('scsn.progression', String(Math.max(l.progression, r.progression || 0)));
      return sync();
    });
  }
  function sync() {
    if (!db || !E.user || !E.profil || E.profil.role !== 'eleve') return Promise.resolve();
    var l = local(); l.maj = FV.serverTimestamp();
    return db.doc('progres/' + E.user.uid).set(l).catch(function (e) { console.warn(e); });
  }

  // ---------- accès aux séries ----------
  function moisActif() { return E.acces && ms(E.acces.moisJusqua) > Date.now(); }
  function aAcces(s) {
    if (s.gratuit || E.admin) return true;
    return !!(E.acces && ((E.acces.series && E.acces.series[s.id]) || moisActif()));
  }
  function verrou(view, entete, s) {
    view.innerHTML = entete('Série ' + s.id, '#/series') +
      '<div class="card lock"><div class="lock-ico">🔒</div><h2>Série payante</h2>' +
      '<p>Débloque la série ' + s.id + ' pour <b>' + F(PRIX.serie) + '</b>, ou toutes les séries pendant 30 jours pour <b>' + F(PRIX.mois) + '</b>.</p></div>' +
      '<a class="btn" href="#/payer/serie/' + s.id + '">Débloquer la série ' + s.id + ' — ' + F(PRIX.serie) + '</a>' +
      '<a class="btn btn-2" href="#/payer/mois">Toutes les séries 30 jours — ' + F(PRIX.mois) + '</a>';
  }

  // ---------- écrans ----------
  function champ(id, label, type, extra) {
    return '<label class="fld"><span>' + label + '</span><input id="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></label>';
  }
  function msg(t, ok) { var m = document.getElementById('msg'); if (m) { m.textContent = t || ''; m.className = 'msg' + (ok ? ' ok' : ''); } }
  function occupe(b, on) { if (b) { b.disabled = on; if (on) { b.dataset.t = b.textContent; b.textContent = 'Patiente…'; } else if (b.dataset.t) b.textContent = b.dataset.t; } }

  function ecranConnexion(view, entete, mode) {
    var ins = mode === 'inscription';
    view.innerHTML = entete(ins ? 'Créer un compte' : 'Connexion', '#/reglages') +
      '<div class="seg"><a href="#/compte" class="' + (ins ? '' : 'on') + '">Connexion</a><a href="#/compte/inscription" class="' + (ins ? 'on' : '') + '">Créer un compte</a></div>' +
      '<form class="card form" id="f" novalidate>' +
      (ins ? '<div class="types"><label><input type="radio" name="role" value="eleve" checked><span>Je suis élève</span></label><label><input type="radio" name="role" value="ecole"><span>Je suis une auto-école</span></label></div>' +
        champ('nom', 'Ton nom', 'text', 'autocomplete="name" maxlength="60"') : '') +
      '<div id="ecoleChamps" hidden>' + champ('enom', 'Nom de l’auto-école', 'text', 'maxlength="60"') + champ('ville', 'Ville', 'text', 'maxlength="40"') + '</div>' +
      champ('tel', 'Numéro de téléphone', 'tel', 'inputmode="numeric" autocomplete="tel" placeholder="77 123 45 67"') +
      champ('mdp', 'Mot de passe', 'password', 'autocomplete="' + (ins ? 'new' : 'current') + '-password" placeholder="6 caractères minimum"') +
      '<p id="msg" class="msg" role="alert"></p><button class="btn" id="go">' + (ins ? 'Créer mon compte' : 'Se connecter') + '</button></form>';
    var f = document.getElementById('f');
    f.querySelectorAll('input[name=role]').forEach(function (r) { r.onchange = function () { document.getElementById('ecoleChamps').hidden = f.role.value !== 'ecole'; }; });
    f.onsubmit = function (e) {
      e.preventDefault(); if (!auth) return msg('Pas de connexion internet.');
      var t = tel(f.tel.value), p = f.mdp.value, b = document.getElementById('go');
      if (!telOk(t)) return msg('Écris un numéro sénégalais à 9 chiffres (77…, 78…, 76…, 70…, 75…).');
      if (p.length < 6) return msg('Le mot de passe doit avoir au moins 6 caractères.');
      if (!ins) { occupe(b, true); return auth.signInWithEmailAndPassword(t + DOM, p).then(function () { location.hash = '#/reglages'; }).catch(function (er) { occupe(b, false); msg(erreur(er)); }); }
      var role = f.role.value, nom = f.nom.value.trim(), enom = f.enom.value.trim(), ville = f.ville.value.trim();
      if (nom.length < 2) return msg('Écris ton nom.');
      if (role === 'ecole' && enom.length < 2) return msg('Écris le nom de l’auto-école.');
      occupe(b, true);
      auth.createUserWithEmailAndPassword(t + DOM, p).then(function (c) {
        var uid = c.user.uid;
        return db.doc('users/' + uid).set({ nom: nom, tel: t, role: role, createdAt: FV.serverTimestamp() }).then(function () {
          if (role !== 'ecole') return;
          return db.doc('ecoles/' + uid).set({ nom: enom, nomLower: enom.toLowerCase(), ville: ville, tel: t,
            abonnementJusqua: fb.firestore.Timestamp.fromMillis(Date.now() + 14 * JOUR), createdAt: FV.serverTimestamp() });
        });
      }).then(chargerProfil).then(function () { majBonjour(); location.hash = role === 'ecole' ? '#/ecole' : '#/reglages'; })
        .catch(function (er) { occupe(b, false); msg(erreur(er)); });
    };
  }

  function ecranReglages(view, entete) {
    if (!E.pret) { view.innerHTML = entete('Réglages') + '<div class="card empty">Chargement…</div>'; return; }
    if (!E.user) {
      view.innerHTML = entete('Réglages') + '<div class="card empty">Crée un compte pour garder tes progrès, rejoindre ton auto-école et débloquer les séries.</div>' +
        '<a class="btn" href="#/compte/inscription">Créer un compte</a><a class="btn btn-2" href="#/compte">J’ai déjà un compte</a>';
      return;
    }
    var p = E.profil || { nom: '', tel: '', role: 'eleve' }, h = entete('Réglages') +
      '<div class="card info"><b>' + esc(p.nom) + '</b><span>' + esc(p.tel) + ' · ' + (p.role === 'ecole' ? 'Auto-école' : 'Élève') + '</span></div>';
    if (E.admin) h += '<a class="card test-row" href="#/admin"><div><b>Administration</b><small>Paiements, prix et auto-écoles</small></div><span>›</span></a>';
    if (p.role === 'ecole') h += '<a class="card test-row" href="#/ecole"><div><b>Espace auto-école</b><small>Codes, élèves et abonnement</small></div><span>›</span></a>';
    else {
      h += E.ecole ? '<div class="card test-row"><div><b>Mon auto-école</b><small>' + esc(E.ecole.nom) + (E.ecole.ville ? ' · ' + esc(E.ecole.ville) : '') + '</small></div><span class="test-score ok">Inscrit</span></div>'
        : '<a class="card test-row" href="#/rejoindre"><div><b>Rejoindre mon auto-école</b><small>Avec le code donné par ton auto-école</small></div><span>›</span></a>';
      h += '<div class="card test-row"><div><b>Mes séries</b><small>' + (moisActif() ? 'Toutes les séries jusqu’au ' + date(E.acces.moisJusqua)
        : 'B1, B2 et B3 gratuites' + (E.acces && E.acces.series ? ' · débloquées : ' + Object.keys(E.acces.series).sort(function (a, b) { return a.slice(1) - b.slice(1); }).join(', ') : '')) + '</small></div></div>';
      if (!moisActif()) h += '<a class="btn" href="#/payer/mois">Toutes les séries 30 jours — ' + F(PRIX.mois) + '</a>';
      h += '<a class="card test-row" href="#/paiements"><div><b>Mes paiements</b><small>Suivre la validation</small></div><span>›</span></a>';
    }
    h += '<button class="btn btn-2" id="out">Se déconnecter</button>';
    view.innerHTML = h;
    document.getElementById('out').onclick = function () { auth.signOut().then(function () { location.hash = '#/reglages'; }); };
  }

  function exigeCompte(view, entete, titre) {
    if (!E.pret) { view.innerHTML = entete(titre, '#/reglages') + '<div class="card empty">Chargement…</div>'; return true; }
    if (!E.user) { view.innerHTML = entete(titre, '#/reglages') + '<div class="card empty">Connecte-toi d’abord.</div><a class="btn" href="#/compte/inscription">Créer un compte</a><a class="btn btn-2" href="#/compte">Se connecter</a>'; return true; }
    return false;
  }

  function ecranRejoindre(view, entete) {
    if (exigeCompte(view, entete, 'Mon auto-école')) return;
    var choix = null;
    view.innerHTML = entete('Mon auto-école', '#/reglages') +
      '<p class="intro">Cherche ton auto-école, puis écris le code qu’elle t’a donné.</p>' +
      '<div class="search"><input id="q" type="search" placeholder="Nom de l’auto-école" autocomplete="off"></div><div id="res" class="list"></div>' +
      '<form class="card form" id="f" hidden>' + '<p id="ch" class="intro"></p>' + champ('code', 'Code (6 caractères)', 'text', 'maxlength="6" autocapitalize="characters" autocomplete="off"') +
      '<p id="msg" class="msg" role="alert"></p><button class="btn" id="go">Rejoindre</button></form>';
    var t = null, q = document.getElementById('q'), res = document.getElementById('res'), f = document.getElementById('f');
    q.oninput = function () {
      clearTimeout(t); var v = q.value.trim().toLowerCase(); if (v.length < 2) { res.innerHTML = ''; return; }
      t = setTimeout(function () {
        db.collection('ecoles').where('nomLower', '>=', v).where('nomLower', '<=', v + '').limit(10).get().then(function (s) {
          res.innerHTML = s.empty ? '<div class="card empty">Aucune auto-école trouvée.</div>' : s.docs.map(function (d) {
            return '<button class="card test-row" data-id="' + d.id + '" data-nom="' + esc(d.data().nom) + '"><div><b>' + esc(d.data().nom) + '</b><small>' + esc(d.data().ville || '') + '</small></div><span>›</span></button>';
          }).join('');
          res.querySelectorAll('button').forEach(function (b) { b.onclick = function () { choix = b.dataset.id; document.getElementById('ch').innerHTML = 'Auto-école : <b>' + esc(b.dataset.nom) + '</b>'; f.hidden = false; f.code.focus(); }; });
        });
      }, 300);
    };
    f.onsubmit = function (e) {
      e.preventDefault(); var c = f.code.value.trim().toUpperCase(), b = document.getElementById('go');
      if (!/^[A-Z0-9]{6}$/.test(c)) return msg('Le code a 6 caractères.');
      occupe(b, true);
      var ref = db.doc('codes/' + c);
      db.runTransaction(function (tr) {
        return tr.get(ref).then(function (d) {
          if (!d.exists || d.data().ecoleId !== choix) throw { code: 'code' };
          if (d.data().utilise) throw { code: 'utilise' };
          tr.update(ref, { utilise: true, eleveUid: E.user.uid, utiliseLe: FV.serverTimestamp() });
          tr.update(db.doc('users/' + E.user.uid), { ecoleId: choix, code: c });
        });
      }).then(chargerProfil).then(function () { location.hash = '#/reglages'; }).catch(function (er) {
        occupe(b, false); msg(er.code === 'code' ? 'Ce code ne correspond pas à cette auto-école.' : er.code === 'utilise' ? 'Ce code a déjà été utilisé. Demande un nouveau code.' : erreur(er));
      });
    };
  }

  function ecranEcole(view, entete) {
    if (exigeCompte(view, entete, 'Espace auto-école')) return;
    if (!E.profil || E.profil.role !== 'ecole' || !E.ecole) { view.innerHTML = entete('Espace auto-école', '#/reglages') + '<div class="card empty">Cet espace est réservé aux auto-écoles.</div>'; return; }
    var uid = E.user.uid, actif = ms(E.ecole.abonnementJusqua) > Date.now();
    view.innerHTML = entete(esc(E.ecole.nom), '#/reglages') +
      '<div class="card info"><b>Abonnement ' + (actif ? 'actif' : 'expiré') + '</b><span>' + (actif ? 'Jusqu’au ' : 'Depuis le ') + date(E.ecole.abonnementJusqua) + ' · ' + F(PRIX.ecole) + ' / mois</span></div>' +
      '<a class="btn' + (actif ? ' btn-2' : '') + '" href="#/payer/ecole">Payer l’abonnement — ' + F(PRIX.ecole) + '</a>' +
      (actif ? '<button class="btn" id="nc">Créer un code pour un élève</button><div id="nouveau"></div>' : '<div class="card empty">Renouvelle l’abonnement pour créer des codes et voir les progrès de tes élèves.</div>') +
      '<h2 class="cat-h">Mes élèves <span id="ne">…</span></h2><div id="eleves" class="list"><div class="card empty">Chargement…</div></div>' +
      '<h2 class="cat-h">Codes <span id="nco">…</span></h2><div id="codes" class="list"></div>';
    var nc = document.getElementById('nc');
    if (nc) nc.onclick = function () {
      occupe(nc, true); var c = code6();
      db.doc('codes/' + c).set({ ecoleId: uid, utilise: false, createdAt: FV.serverTimestamp() }).then(function () {
        occupe(nc, false);
        var txt = 'Bonjour ! Rejoins ' + E.ecole.nom + ' sur SUNU CODE SN : https://sunucodesn.github.io — Réglages → Rejoindre mon auto-école, puis écris ce code : ' + c;
        document.getElementById('nouveau').innerHTML = '<div class="card code-new"><span>Nouveau code</span><b>' + c + '</b><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(txt) + '">Envoyer sur WhatsApp</a></div>';
        listes();
      }).catch(function (er) { occupe(nc, false); alert(erreur(er)); });
    };
    function listes() {
      db.collection('codes').where('ecoleId', '==', uid).get().then(function (s) {
        var d = s.docs.sort(function (a, b) { return ms(b.data().createdAt) - ms(a.data().createdAt); });
        document.getElementById('nco').textContent = d.length;
        document.getElementById('codes').innerHTML = d.length ? d.map(function (x) {
          return '<div class="card test-row"><b class="mono">' + x.id + '</b><span class="test-score' + (x.data().utilise ? '' : ' ok') + '">' + (x.data().utilise ? 'Utilisé' : 'Libre') + '</span></div>';
        }).join('') : '<div class="card empty">Aucun code pour le moment.</div>';
      });
      db.collection('users').where('ecoleId', '==', uid).get().then(function (s) {
        document.getElementById('ne').textContent = s.size;
        var box = document.getElementById('eleves');
        if (s.empty) { box.innerHTML = '<div class="card empty">Aucun élève. Crée un code et envoie-le à ton élève.</div>'; return; }
        box.innerHTML = s.docs.map(function (d) { return '<div class="card eleve" id="el-' + d.id + '"><div><b>' + esc(d.data().nom) + '</b><small>' + esc(d.data().tel) + '</small></div><div class="ev">…</div></div>'; }).join('');
        if (!actif) return box.querySelectorAll('.ev').forEach(function (v) { v.textContent = '—'; });
        s.docs.forEach(function (d) {
          db.doc('progres/' + d.id).get().then(function (p) {
            var v = document.querySelector('#el-' + d.id + ' .ev'), x = p.exists ? p.data() : {}, se = x.series || {};
            var ok = Object.keys(se).filter(function (k) { return se[k].fautes <= 5; }).length;
            v.innerHTML = '<span class="pct">' + ok + '/12</span><small>séries réussies<br>Panneaux : ' + (x.progression || 0) + ' %' + (x.maj ? '<br>Vu le ' + date(x.maj) : '') + '</small>';
          }).catch(function () {});
        });
      });
    }
    listes();
  }

  var LIB = { serie: 'Série', mois: 'Toutes les séries (30 jours)', ecole: 'Abonnement auto-école (30 jours)' };
  function ecranPayer(view, entete, type, serie) {
    if (exigeCompte(view, entete, 'Paiement')) return;
    if (!E.profil) { location.hash = '#/reglages'; return; }
    if (!LIB[type] || (type === 'serie' && !/^B([4-9]|1[0-2])$/.test(serie || '')) || (type === 'ecole' && E.profil.role !== 'ecole')) { location.hash = '#/reglages'; return; }
    var m = PRIX[type === 'serie' ? 'serie' : type];
    view.innerHTML = entete('Paiement', type === 'ecole' ? '#/ecole' : '#/series') +
      '<div class="card info"><b>' + LIB[type] + (type === 'serie' ? ' ' + serie : '') + '</b><span class="pct">' + F(m) + '</span></div>' +
      '<ol class="card steps"><li>Envoie <b>' + F(m) + '</b> par ' +
      (PRIX.wave ? '<b>Wave</b> au <b>' + esc(PRIX.wave) + '</b>' : '') + (PRIX.wave && PRIX.om ? ' ou par ' : '') + (PRIX.om ? '<b>Orange Money</b> au <b>' + esc(PRIX.om) + '</b>' : '') +
      (!PRIX.wave && !PRIX.om ? 'Wave ou Orange Money (numéro bientôt affiché)' : '') + '.</li>' +
      '<li>Écris ci-dessous le numéro qui a payé, ou l’ID de la transaction.</li><li>Nous vérifions et nous débloquons ton accès, en général dans la journée.</li></ol>' +
      '<form class="card form" id="f">' + champ('ref', 'Numéro qui a payé ou ID de transaction', 'text', 'maxlength="80" autocomplete="off"') +
      '<p id="msg" class="msg" role="alert"></p><button class="btn" id="go">J’ai payé</button></form>';
    var f = document.getElementById('f');
    f.onsubmit = function (e) {
      e.preventDefault(); var r = f.ref.value.trim(), b = document.getElementById('go');
      if (r.length < 4) return msg('Écris le numéro qui a payé ou l’ID de la transaction.');
      occupe(b, true);
      db.collection('paiements').add({ uid: E.user.uid, nom: E.profil.nom, tel: E.profil.tel, type: type, serie: type === 'serie' ? serie : '', montant: m, ref: r, statut: 'attente', createdAt: FV.serverTimestamp() })
        .then(function () { view.innerHTML = entete('Paiement', '#/reglages') + '<div class="card empty"><b>Merci !</b><br>Ton paiement est en attente de vérification. Ton accès sera débloqué dès qu’il sera validé.</div><a class="btn" href="#/paiements">Voir mes paiements</a>'; })
        .catch(function (er) { occupe(b, false); msg(erreur(er)); });
    };
  }

  var STATUT = { attente: 'En attente', valide: 'Validé', refuse: 'Refusé' };
  function ecranPaiements(view, entete) {
    if (exigeCompte(view, entete, 'Mes paiements')) return;
    view.innerHTML = entete('Mes paiements', '#/reglages') + '<div id="l" class="list"><div class="card empty">Chargement…</div></div>';
    db.collection('paiements').where('uid', '==', E.user.uid).get().then(function (s) {
      var d = s.docs.map(function (x) { return x.data(); }).sort(function (a, b) { return ms(b.createdAt) - ms(a.createdAt); });
      document.getElementById('l').innerHTML = d.length ? d.map(function (p) {
        return '<div class="card test-row"><div><b>' + LIB[p.type] + (p.serie ? ' ' + p.serie : '') + '</b><small>' + F(p.montant) + ' · ' + date(p.createdAt) + '</small></div><span class="test-score' + (p.statut === 'valide' ? ' ok' : p.statut === 'refuse' ? ' ko' : '') + '">' + STATUT[p.statut] + '</span></div>';
      }).join('') : '<div class="card empty">Aucun paiement.</div>';
      chargerProfil();
    });
  }

  function ecranAdmin(view, entete) {
    if (exigeCompte(view, entete, 'Administration')) return;
    if (!E.admin) { location.hash = '#/reglages'; return; }
    view.innerHTML = entete('Administration', '#/reglages') +
      '<h2 class="cat-h">Paiements à vérifier <span id="np">…</span></h2><div id="pa" class="list"></div>' +
      '<h2 class="cat-h">Prix et numéros</h2><form class="card form" id="cf">' +
      champ('wave', 'Numéro Wave', 'tel', 'value="' + esc(PRIX.wave) + '"') + champ('om', 'Numéro Orange Money', 'tel', 'value="' + esc(PRIX.om) + '"') +
      champ('serie', 'Prix d’une série (F)', 'number', 'value="' + PRIX.serie + '"') + champ('mois', 'Toutes les séries, 30 jours (F)', 'number', 'value="' + PRIX.mois + '"') +
      champ('ecole', 'Abonnement auto-école, 30 jours (F)', 'number', 'value="' + PRIX.ecole + '"') +
      '<p id="msg" class="msg" role="alert"></p><button class="btn" id="go">Enregistrer</button></form>' +
      '<h2 class="cat-h">Auto-écoles <span id="nae">…</span></h2><div id="ae" class="list"></div>';
    var cf = document.getElementById('cf');
    cf.onsubmit = function (e) {
      e.preventDefault(); var x = { wave: tel(cf.wave.value), om: tel(cf.om.value), serie: +cf.serie.value || 150, mois: +cf.mois.value || 1500, ecole: +cf.ecole.value || 15000 };
      db.doc('config/app').set(x).then(function () { for (var k in x) PRIX[k] = x[k]; msg('Enregistré.', true); }).catch(function (er) { msg(erreur(er)); });
    };
    function paiements() {
      db.collection('paiements').where('statut', '==', 'attente').get().then(function (s) {
        document.getElementById('np').textContent = s.size;
        var box = document.getElementById('pa');
        box.innerHTML = s.empty ? '<div class="card empty">Aucun paiement en attente.</div>' : s.docs.map(function (d) {
          var p = d.data(), attendu = PRIX[p.type];
          return '<div class="card pay"><div><b>' + esc(p.nom) + '</b> · ' + esc(p.tel) + '</div><div>' + LIB[p.type] + (p.serie ? ' ' + esc(p.serie) : '') + ' — <b>' + F(attendu) + '</b></div>' +
            '<div class="ref">Réf. : ' + esc(p.ref) + ' · ' + date(p.createdAt) + '</div><div class="pager"><button class="btn" data-ok="' + d.id + '">Valider</button><button class="btn btn-2" data-no="' + d.id + '">Refuser</button></div></div>';
        }).join('');
        box.querySelectorAll('[data-ok]').forEach(function (b) { b.onclick = function () { valider(s.docs.filter(function (d) { return d.id === b.dataset.ok; })[0], b); }; });
        box.querySelectorAll('[data-no]').forEach(function (b) { b.onclick = function () { if (confirm('Refuser ce paiement ?')) db.doc('paiements/' + b.dataset.no).update({ statut: 'refuse', traiteLe: FV.serverTimestamp() }).then(paiements); }; });
      });
    }
    function valider(d, b) {
      var p = d.data(); occupe(b, true);
      var cible = p.type === 'ecole' ? db.doc('ecoles/' + p.uid) : db.doc('acces/' + p.uid);
      db.runTransaction(function (tr) {
        return tr.get(cible).then(function (c) {
          var x = c.exists ? c.data() : {}, maj = {};
          if (p.type === 'serie') { maj['series.' + p.serie] = true; }
          else {
            var champ = p.type === 'ecole' ? 'abonnementJusqua' : 'moisJusqua';
            maj[champ] = fb.firestore.Timestamp.fromMillis(Math.max(Date.now(), ms(x[champ])) + 30 * JOUR);
          }
          if (c.exists) tr.update(cible, maj);
          else { var n = {}; if (p.type === 'serie') { n.series = {}; n.series[p.serie] = true; } else n.moisJusqua = maj.moisJusqua; tr.set(cible, n); }
          tr.update(d.ref, { statut: 'valide', traiteLe: FV.serverTimestamp() });
        });
      }).then(paiements).catch(function (er) { occupe(b, false); alert(erreur(er)); });
    }
    paiements();
    db.collection('ecoles').get().then(function (s) {
      document.getElementById('nae').textContent = s.size;
      document.getElementById('ae').innerHTML = s.empty ? '<div class="card empty">Aucune auto-école.</div>' : s.docs.map(function (d) {
        var x = d.data(), a = ms(x.abonnementJusqua) > Date.now();
        return '<div class="card test-row"><div><b>' + esc(x.nom) + '</b><small>' + esc(x.ville || '') + ' · ' + esc(x.tel) + '</small></div><span class="test-score' + (a ? ' ok' : ' ko') + '">' + (a ? 'jusqu’au ' : 'expiré ') + date(x.abonnementJusqua) + '</span></div>';
      }).join('');
    });
  }

  function ecranProgres(view, entete) {
    var l = local(), se = l.series, cats = window.SCSN_CATS || [];
    var ok = Object.keys(se).filter(function (k) { return se[k].fautes <= 5; }).length;
    view.innerHTML = entete('Progrès') +
      '<section class="card prog"><div class="prog-row"><span class="prog-label">Tests de panneaux</span><span class="prog-val">' + l.progression + ' %</span></div><div class="bar"><i style="width:' + l.progression + '%"></i></div></section>' +
      '<section class="card prog"><div class="prog-row"><span class="prog-label">Séries réussies</span><span class="prog-val">' + ok + '/12</span></div><div class="bar"><i style="width:' + Math.round(ok / 12 * 100) + '%"></i></div></section>' +
      '<h2 class="cat-h">Séries</h2><div class="series-grid">' + (window.SCSN_SERIES || []).map(function (s) {
        var r = se[s.id]; return '<a class="card serie" href="#/series/' + s.id + '"><b>Série ' + s.id + '</b><span class="test-score' + (r && r.fautes <= 5 ? ' ok' : r ? ' ko' : '') + '">' + (r ? r.fautes + ' faute' + (r.fautes > 1 ? 's' : '') : 'À faire') + '</span></a>';
      }).join('') + '</div>' +
      '<h2 class="cat-h">Tests et documents</h2><a class="card test-row" href="#/tests"><span><b>Tests de panneaux</b><small>Danger, passage à niveau, priorité…</small></span><span class="test-score' + (l.progression >= 80 ? ' ok' : '') + '">' + l.progression + ' %</span></a>' +
      '<a class="card test-row" href="#/permis"><span><b>Documents du permis</b><small>Permis A, B, C, D</small></span><span class="test-score">›</span></a>' + (E.user ? '' : '<div class="card empty">Crée un compte pour garder tes progrès sur tous tes téléphones.</div><a class="btn" href="#/compte/inscription">Créer un compte</a>');
  }

  window.SCSN_COMPTE = {
    etat: E, prix: PRIX, aAcces: aAcces, verrou: verrou, sync: sync,
    route: function (r, parts, view, entete) {
      if (r === 'reglages') ecranReglages(view, entete);
      else if (r === 'compte') ecranConnexion(view, entete, parts[1]);
      else if (r === 'rejoindre') ecranRejoindre(view, entete);
      else if (r === 'ecole') ecranEcole(view, entete);
      else if (r === 'payer') ecranPayer(view, entete, parts[1], parts[2]);
      else if (r === 'paiements') ecranPaiements(view, entete);
      else if (r === 'admin') ecranAdmin(view, entete);
      else if (r === 'progres') ecranProgres(view, entete);
      else return false;
      return true;
    }
  };
})();
