// SUNU CODE SN — bannières illustrées (dessins originaux de lieux du Sénégal).
(function () {
  function ciel(id, a, b) {
    return '<defs><linearGradient id="c' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><rect width="390" height="150" fill="url(#c' + id + ')"/>';
  }
  var soleil = '<circle cx="320" cy="44" r="22" fill="#FDEF42" opacity=".9"/>';
  var NUIT = '#0B1F3A', BRONZE = '#8A5A2B', VERT = '#00853F';
  var A = {
    // Monument de la Renaissance africaine (Dakar)
    renaissance: ciel('r', '#F6A65A', '#FCE3B0') + '<circle cx="110" cy="118" r="26" fill="#FDEF42" opacity=".8"/>' +
      '<path d="M0 150 C140 132 240 108 296 108 C340 108 368 124 390 150Z" fill="#C98A4B"/>' +
      '<path d="M0 150 C120 142 230 128 296 128 C340 128 370 138 390 150Z" fill="#A86F3A"/>' +
      '<rect x="262" y="104" width="70" height="10" rx="2" fill="#7A5230"/>' +
      '<g transform="translate(250 104) scale(.62) translate(0 -160)">' +
      '<path d="M22 160 L18 120 C16 104 18 92 24 84 L32 80 C36 86 36 96 34 110 L38 160Z" fill="#6E4521"/>' +
      '<circle cx="27" cy="72" r="8" fill="#6E4521"/><path d="M22 68 C12 66 4 72 -2 78 C6 76 14 76 22 78Z" fill="#6E4521"/>' +
      '<path d="M24 92 C16 98 10 106 6 116 L10 118 C16 108 22 102 30 98Z" fill="#6E4521"/>' +
      '<path d="M40 160 L42 118 C38 100 38 84 44 72 L52 62 L66 64 C70 76 68 96 64 112 L66 160 L56 160 L54 124 L50 124 L50 160Z" fill="#8A5A2B"/>' +
      '<circle cx="58" cy="50" r="9" fill="#8A5A2B"/>' +
      '<path d="M44 76 C36 80 30 86 28 92 L34 94 C38 88 42 84 48 82Z" fill="#8A5A2B"/>' +
      '<path d="M62 66 L80 36 L88 40 L70 72Z" fill="#8A5A2B"/>' +
      '<path d="M80 40 L86 18 C88 12 94 12 96 18 L92 38Z" fill="#8A5A2B"/><circle cx="93" cy="8" r="6" fill="#8A5A2B"/>' +
      '<path d="M94 16 L112 -8 L116 -4 L98 20Z" fill="#8A5A2B"/></g>',
    // Grande Mosquée de Touba
    touba: ciel('t', '#7FC8E8', '#DFF2FA') +
      '<rect y="118" width="390" height="32" fill="#E9D7B5"/>' +
      '<g transform="translate(78 0)">' + '<g fill="#F4EEE2" stroke="#C9B893" stroke-width="1.5">' +
      '<rect x="110" y="84" width="170" height="36"/>' +
      '<rect x="186" y="6" width="18" height="114"/><path d="M186 6 L195 -6 L204 6Z"/><rect x="182" y="30" width="26" height="5"/><rect x="182" y="58" width="26" height="5"/>' +
      '<rect x="126" y="40" width="10" height="80"/><path d="M126 40 L131 32 L136 40Z"/>' +
      '<rect x="254" y="40" width="10" height="80"/><path d="M254 40 L259 32 L264 40Z"/>' +
      '<rect x="96" y="58" width="8" height="62"/><path d="M96 58 L100 51 L104 58Z"/>' +
      '<rect x="286" y="58" width="8" height="62"/><path d="M286 58 L290 51 L294 58Z"/></g>' +
      '<g fill="' + VERT + '"><path d="M150 84 C150 68 170 68 170 84Z"/><path d="M220 84 C220 68 240 68 240 84Z"/><path d="M176 84 C176 64 214 64 214 84Z"/></g>' +
      '<g fill="#C9B893"><rect x="124" y="96" width="8" height="14" rx="4"/><rect x="148" y="96" width="8" height="14" rx="4"/><rect x="234" y="96" width="8" height="14" rx="4"/><rect x="258" y="96" width="8" height="14" rx="4"/></g> ' + '</g>',
    // Phare des Mamelles (Dakar)
    mamelles: ciel('m', '#3E7CB1', '#A9D3EE') +
      '<path d="M0 150 L0 104 C40 96 70 70 110 66 C150 62 170 92 200 92 C240 92 260 60 300 58 C340 56 370 84 390 92 L390 150Z" fill="#5E8C4A"/>' +
      '<path d="M0 150 L0 126 C80 116 300 116 390 126 L390 150Z" fill="#2F6FA3"/>' +
      '<rect x="288" y="22" width="22" height="40" fill="#fff" stroke="' + NUIT + '" stroke-width="2"/><rect x="284" y="16" width="30" height="8" fill="' + NUIT + '"/><path d="M286 16 L299 4 L312 16Z" fill="#E31B23"/><rect x="293" y="30" width="12" height="10" fill="#FDEF42"/>' +
      '<path d="M310 24 L390 8 L390 30Z" fill="#FDEF42" opacity=".35"/>' +
      '<rect x="270" y="58" width="58" height="12" fill="#fff" stroke="' + NUIT + '" stroke-width="2"/>',
    // Pont Faidherbe (Saint-Louis)
    faidherbe: ciel('f', '#F28C5B', '#FDD9A8') + '<circle cx="330" cy="40" r="18" fill="#FDEF42" opacity=".9"/>' +
      '<rect y="104" width="390" height="46" fill="#3C7FB0"/><path d="M0 116 H390" stroke="#7FB4DA" stroke-width="2" stroke-dasharray="20 14"/>' +
      '<g fill="none" stroke="#5F6B7A" stroke-width="3">' +
      '<path d="M10 96 Q75 52 140 96 Q205 52 270 96 Q330 56 390 96"/>' +
      '<path d="M10 96 H390"/>' +
      '<path d="M42 96 L42 74 M75 96 L75 64 M108 96 L108 74 M172 96 L172 74 M205 96 L205 64 M238 96 L238 74 M302 96 L302 74 M335 96 L335 66 M362 96 L362 76"/>' +
      '<path d="M10 96 L42 74 L75 96 L108 74 L140 96 L172 74 L205 96 L238 74 L270 96 L302 74 L335 96 L362 76 L390 96"/></g>' +
      '<g fill="#5F6B7A"><rect x="134" y="96" width="12" height="20"/><rect x="264" y="96" width="12" height="20"/></g>',
    // Baobab dans la savane
    baobab: ciel('b', '#F7B15C', '#FDE7B6') +
      '<rect y="118" width="390" height="32" fill="#D9A55B"/><path d="M0 120 C100 112 290 112 390 120" fill="none" stroke="#B98443" stroke-width="2"/>' +
      '<g transform="translate(80 0)">' + '<g fill="#6B4A2E"><path d="M178 120 C182 96 180 72 176 56 L214 56 C210 72 208 96 212 120Z"/>' +
      '<path d="M180 62 C164 50 150 46 136 48 L138 44 C154 40 170 44 184 54Z"/><path d="M210 62 C226 50 242 44 258 46 L256 42 C238 38 222 44 206 54Z"/>' +
      '<path d="M190 58 C188 42 186 30 178 20 L182 18 C192 28 196 42 196 56Z"/><path d="M200 58 C204 42 210 30 220 22 L223 25 C214 34 208 46 206 58Z"/></g>' +
      '<g fill="#5E8C4A"><ellipse cx="136" cy="44" rx="20" ry="9"/><ellipse cx="258" cy="42" rx="22" ry="9"/><ellipse cx="178" cy="18" rx="16" ry="8"/><ellipse cx="222" cy="22" rx="18" ry="8"/></g>' +
      '</g>' + '<g fill="#6B4A2E"><path d="M60 120 C62 108 62 100 60 94 L72 94 C70 100 70 108 72 120Z"/><path d="M330 120 C332 110 332 104 330 99 L340 99 C338 104 338 110 340 120Z"/></g>' +
      '<g fill="#5E8C4A"><ellipse cx="66" cy="92" rx="14" ry="6"/><ellipse cx="335" cy="97" rx="12" ry="5"/></g>',
    // Car rapide sur la route
    carrapide: ciel('k', '#7FC8E8', '#E3F4FB') +
      '<rect y="112" width="390" height="38" fill="#4A5363"/><path d="M0 131 H390" stroke="#fff" stroke-width="3" stroke-dasharray="24 18"/>' +
      '<rect y="104" width="390" height="8" fill="#C9B893"/>' +
      '<g transform="translate(212 46)">' +
      '<path d="M8 62 V22 C8 10 16 4 28 4 H130 C142 4 150 12 152 22 L156 40 V62Z" fill="#FDEF42" stroke="' + NUIT + '" stroke-width="3"/>' +
      '<path d="M8 40 H156 V52 H8Z" fill="#2E6FB7"/><path d="M8 46 H156" stroke="#E31B23" stroke-width="3"/>' +
      '<g fill="#BFE3F7" stroke="' + NUIT + '" stroke-width="2"><rect x="20" y="12" width="22" height="18" rx="3"/><rect x="48" y="12" width="22" height="18" rx="3"/><rect x="76" y="12" width="22" height="18" rx="3"/><path d="M106 12 H128 C136 12 142 18 144 30 H106Z"/></g>' +
      '<rect x="40" y="-2" width="70" height="8" rx="3" fill="' + NUIT + '"/>' +
      '<circle cx="40" cy="64" r="11" fill="' + NUIT + '"/><circle cx="126" cy="64" r="11" fill="' + NUIT + '"/><circle cx="40" cy="64" r="4" fill="#fff"/><circle cx="126" cy="64" r="4" fill="#fff"/>' +
      '<text x="82" y="58" font-family="Arial" font-weight="900" font-size="9" fill="#fff" text-anchor="middle">ALHAMDOULILAH</text></g>',
    // Porte du Troisième Millénaire (Dakar)
    millenaire: ciel('p', '#5BA4D6', '#D2ECFA') +
      '<rect y="112" width="390" height="38" fill="#2F6FA3"/><path d="M0 124 C60 118 120 130 180 124 C240 118 300 130 390 122" fill="none" stroke="#7FB4DA" stroke-width="2"/>' +
      '<rect y="104" width="390" height="10" fill="#E9D7B5"/>' +
      '<g transform="translate(92 0)">' + '<g fill="#E9E4DA" stroke="#9AA3AF" stroke-width="1.5"><path d="M150 104 V40 L166 30 V104Z"/><path d="M224 104 V30 L240 40 V104Z"/><path d="M150 40 C170 14 220 14 240 40 L236 46 C216 24 174 24 154 46Z"/></g>' +
      '<path d="M195 30 L195 6" stroke="#9AA3AF" stroke-width="2"/><path d="M195 6 L210 12 L195 18Z" fill="' + VERT + '"/>' +
      '<g fill="' + NUIT + '" opacity=".75"><circle cx="110" cy="96" r="3"/><rect x="108" y="99" width="4" height="6"/><circle cx="285" cy="96" r="3"/><rect x="283" y="99" width="4" height="6"/></g> ' + '</g>',
    // Île de Gorée
    goree: ciel('g', '#78C0E6', '#E0F3FC') + soleil +
      '<rect y="112" width="390" height="38" fill="#2F7DB8"/><path d="M0 124 H390" stroke="#8CC3E6" stroke-width="2" stroke-dasharray="30 16"/>' +
      '<path d="M40 112 C60 96 330 96 350 112Z" fill="#E9D7B5"/>' +
      '<g stroke="' + NUIT + '" stroke-width="1.5"><rect x="80" y="70" width="40" height="34" fill="#E87B5A"/><path d="M76 70 L100 56 L124 70Z" fill="#B5543A"/>' +
      '<rect x="124" y="62" width="46" height="42" fill="#F2C14E"/><rect x="174" y="58" width="50" height="46" fill="#F06B4F"/><path d="M170 58 L199 42 L228 58Z" fill="#A9472F"/>' +
      '<rect x="228" y="66" width="42" height="38" fill="#E9A3B4"/><rect x="274" y="72" width="34" height="32" fill="#F7E1A0"/><path d="M270 72 L291 60 L312 72Z" fill="#B5543A"/></g>' +
      '<g fill="#fff" stroke="' + NUIT + '" stroke-width="1"><rect x="92" y="80" width="8" height="10"/><rect x="134" y="72" width="8" height="10"/><rect x="152" y="72" width="8" height="10"/><rect x="186" y="70" width="8" height="10"/><rect x="204" y="70" width="8" height="10"/><rect x="238" y="76" width="8" height="10"/><rect x="254" y="76" width="8" height="10"/><rect x="284" y="82" width="8" height="10"/></g>' +
      '<g fill="' + NUIT + '"><rect x="194" y="88" width="10" height="16" rx="5"/><rect x="142" y="88" width="10" height="16"/></g>' +
      '<g fill="#5E8C4A"><circle cx="62" cy="100" r="10"/><circle cx="330" cy="100" r="9"/></g>'
  };
  var B = {
    accueil: { art: 'renaissance', lieu: 'Dakar · Monument de la Renaissance africaine' },
    panneaux: { art: 'carrapide', lieu: 'Sur les routes du Sénégal' },
    cours: { art: 'faidherbe', lieu: 'Saint-Louis · Pont Faidherbe' },
    tests: { art: 'baobab', lieu: 'Le baobab, symbole du Sénégal' },
    series: { art: 'touba', lieu: 'Touba · Grande Mosquée' },
    progres: { art: 'mamelles', lieu: 'Dakar · Phare des Mamelles' },
    permis: { art: 'millenaire', lieu: 'Dakar · Porte du Troisième Millénaire' },
    reglages: { art: 'goree', lieu: 'Île de Gorée' }
  };
  window.SCSN_ART = {
    banniere: function (page, texte) {
      var b = B[page]; if (!b) return '';
      return '<figure class="sn-ban"><svg viewBox="0 0 390 150" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + b.lieu + '">' + A[b.art] + '</svg>' +
        (texte ? '<figcaption class="sn-txt">' + texte + '</figcaption>' : '') + '<span class="sn-lieu">' + b.lieu + '</span></figure>';
    }
  };
})();
