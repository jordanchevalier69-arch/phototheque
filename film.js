// Le petit film de la page : dessiner(t) place tout à l'instant t. On peut donc s'arrêter, revoir, et contrôler n'importe quelle image (?t=8).
// Les photos viennent de StockSnap, licence CC0 : film/sources.txt
const NS = 'http://www.w3.org/2000/svg', svg = document.querySelector('.film svg'), IM = 'film/';
const V = '#9FC5A8', J = '#E2C77E', B = '#7FA9BC', R = '#D9826F', N = '#0E120F', G = '#2E3530', G2 = '#3B443E', ENC = '#E7ECE8', DOUX = '#A3B0A8';
const lim = x => x < 0 ? 0 : x > 1 ? 1 : x, doux = x => x * x * (3 - 2 * x), sort = x => 1 - (1 - x) ** 3;
const E = (t, a, b) => doux(lim((t - a) / (b - a))), O = (t, a, b) => sort(lim((t - a) / (b - a))), mix = (a, b, x) => a + (b - a) * x;
const entre = (t, a, b, f = .4) => Math.min(E(t, a, a + f), 1 - E(t, b - f, b));          // visible de a à b
function el(parent, code) { const g = document.createElementNS(NS, 'g'); g.innerHTML = code; parent.append(g); return g; }
const pose = (g, x, y, s = 1, r = 0, o = 1) => { g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${Math.max(s, .0001).toFixed(3)})`); g.setAttribute('opacity', o.toFixed(3)); g.style.display = o < .004 ? 'none' : ''; };
const voir = (g, o) => { g.setAttribute('opacity', o.toFixed(3)); g.style.display = o < .004 ? 'none' : ''; };
// une piste : des positions [temps, x, y, taille, angle, visibilité], et tout ce qu'il y a entre
const piste = (k, t, f = doux) => { if (t <= k[0][0]) return k[0].slice(1); for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i], x = f(lim((t - a[0]) / (b[0] - a[0]))); return a.slice(1).map((v, j) => mix(v, b[j + 1], x)); } return k.at(-1).slice(1); };
const tuile = (p, n) => el(p, `<image href="${IM + n}.webp" x="-50" y="-50" width="100" height="100"/>`);          // une photo de 100 de côté, centrée
const TEL = (w, h) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${w * .15}" fill="${G2}"/><rect x="${-w / 2 + 7}" y="${-h / 2 + 7}" width="${w - 14}" height="${h - 14}" rx="${w * .12}" fill="${N}"/>`;
const PORTABLE = (w, h) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="${G2}"/><rect x="${-w / 2 + 9}" y="${-h / 2 + 9}" width="${w - 18}" height="${h - 18}" rx="9" fill="${N}"/><path d="M${-w / 2 - w * .09} ${h / 2 + 4}h${w * 1.18}l-${w * .03} ${w * .035}a10 10 0 0 1-8 4H${-w / 2 - w * .06 + 8}a10 10 0 0 1-8-4Z" fill="#4A554E"/>`;
const txt = (x, y, t, s = 32, c = ENC, a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}">${t}</text>`;

const FILM = { duree: 24, dits: [[0, 2.1, 'Tu prends une photo.'], [2.1, 4.9, 'Elle part toute seule sur ton ordinateur.'], [4.9, 6.9, 'Elle s\'y range par date,'], [6.9, 8.6, 'par voyage,'], [8.6, 10.2, 'et par personne.'], [10.2, 13, 'Tu gardes les belles, tu jettes les ratées.'], [13, 15.6, 'Tu mets tes papiers à l\'abri, derrière un code.'], [15.6, 17.9, 'Tu peux tout copier sur un disque.'], [17.9, 20, 'Tes photos restent chez toi.'], [20, 21.7, 'Et tu les ouvres de partout,'], [21.7, 99, 'même sans réseau, si tu les gardes sur ton téléphone.']],
  faire(p) {
    const HX = 535, OY = 664, K = .238;          // la maison, l'ordinateur dedans, et sa taille : l'écran garde les mêmes photos de près et de loin
    const etoiles = el(p, [...Array(26)].map((_, i) => `<circle cx="${(i * 197) % 800}" cy="${(i * 113) % 330 + 14}" r="${1.6 + i % 3}" fill="#fff" opacity="${.35 + (i % 4) * .15}"/>`).join('') + `<circle cx="690" cy="110" r="42" fill="${J}"/><circle cx="673" cy="99" r="38" fill="#151A17"/>`);
    const monde = el(p, ''), sol = el(monde, `<rect x="-1200" y="728" width="3600" height="900" fill="#222925"/>`), lueur = el(monde, `<radialGradient id="lum5"><stop offset=".45" stop-color="${J}" stop-opacity=".26"/><stop offset="1" stop-color="${J}" stop-opacity="0"/></radialGradient><circle cx="${HX}" cy="500" r="400" fill="url(#lum5)"/>`);
    const F = i => [HX - 118 + (i % 3) * 118, 430 + Math.floor(i / 3) * 118];
    el(monde, `<rect x="${HX + 110}" y="160" width="46" height="110" fill="${R}"/><path d="M${HX - 210} 340H${HX + 210}V730H${HX - 210}Z" fill="${G}"/><path d="M${HX - 258} 356 ${HX} 130 ${HX + 258} 356Z" fill="${R}"/>` + [...Array(6)].map((_, i) => `<rect x="${F(i)[0] - 49}" y="${F(i)[1] - 49}" width="98" height="98" rx="9" fill="#1D2320"/>`).join(''));
    const ordi = el(monde, PORTABLE(630, 440)); ordi.setAttribute('transform', `translate(${HX} ${OY}) scale(${K})`);
    const TX = 140, TY = 500, dx = (TX - HX) / K, dy = (TY - OY) / K, tel = el(monde, TEL(180, 370));
    const plein = el(monde, `<image href="${IM}g57-haut.webp" x="-83" y="-166" width="166" height="332"/>`), decl = el(monde, `<circle r="24" fill="none" stroke="#fff" stroke-width="6"/><circle r="15" fill="#fff"/>`), eclair = el(monde, `<rect x="-83" y="-178" width="166" height="356" rx="22" fill="#fff"/>`); eclair.setAttribute('transform', `translate(${TX} ${TY})`);
    const VI = ['g30', 'g101', 'g57', 'g19', 'g91', 'g48'], fen = VI.map(k => tuile(monde, k));
    const ecran = el(monde, ''); ecran.setAttribute('transform', `translate(${HX} ${OY}) scale(${K})`);
    const L = ['g57', 'g30', 'g101', 'g91', 'g48', 'g66', 'g71', 'g64', 'g52', 'g126', 'g44', 'g19', 'g60', 'g83', 'g97'], T = L.map(k => tuile(ecran, k)), MER = ['g30', 'g48', 'g52', 'g44'], MONT = ['g57', 'g66', 'g64', 'g60'];
    const jour = el(ecran, txt(-278, -152, 'Août', 38, ENC, 'start')), voy = el(ecran, txt(-150, -152, 'La mer', 36) + txt(150, -152, 'La montagne', 36)), gens = el(ecran, ['Nina', 'Omar', 'Léa', 'Alice'].map((x, i) => txt(-222 + i * 148, 98, x, 34)).join('')), rond = ['g126', 'g39', 'g35', 'g29'].map(k => tuile(ecran, k + '-rond'));
    const grille = i => [-226 + (i % 5) * 113, -78 + Math.floor(i / 5) * 108], groupe = k => { let i = MER.indexOf(k); if (i >= 0) return [-150 + (i % 2 ? 64 : -64), -62 + Math.floor(i / 2) * 128]; i = MONT.indexOf(k); return i >= 0 ? [150 + (i % 2 ? 64 : -64), -62 + Math.floor(i / 2) * 128] : null; };
    // le tri : comme dans l'appli, on touche les ratées, puis le bouton
    const TRI = ['g66', 'g83', 'g44', 'g97', 'g52', 'g126'], RATE = [1, 3], tri = TRI.map((k, i) => el(ecran, `<svg x="-72" y="-72" width="144" height="144" viewBox="-50 -50 100 100"><image href="${IM + k}.webp" x="-50" y="-50" width="100" height="100"${RATE.includes(i) ? ` filter="url(#flou)" transform="rotate(${i === 1 ? 13 : -11}) scale(1.35)"` : ''}/></svg>`));
    el(ecran, '<filter id="flou" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2"/></filter>');
    const marque = RATE.map(() => el(ecran, `<rect x="-72" y="-72" width="144" height="144" fill="${N}" opacity=".5"/><circle r="31" fill="${R}"/><path d="M-13 -9H13M-5 -9V-14H5V-9M-10 -9-8 14H8L10 -9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`));
    const bouton = el(ecran, `<rect x="-150" y="-29" width="300" height="58" rx="17" fill="${V}"/>` + txt(0, 10, 'Garder 4, jeter 2', 29, '#142019')), doigt = el(ecran, '<circle r="25" fill="#fff" opacity=".3"/><circle r="25" fill="none" stroke="#fff" stroke-width="4"/>');
    // les papiers : trois feuilles entrent dans une pochette, le cadenas se ferme
    const dos = el(ecran, `<path d="M-150 -62a16 16 0 0 1 16-16h80l26 26h162a16 16 0 0 1 16 16V104H-150Z" fill="#B79C58"/>`);
    const feuille = (titre, l) => `<rect x="-62" y="-82" width="124" height="164" rx="8" fill="#F3F1EA"/><text x="-46" y="-50" font-size="21" fill="#2B302D">${titre}</text>` + l.map((w, i) => `<rect x="-46" y="${-28 + i * 21}" width="${w}" height="8" rx="4" fill="#B9BDB8"/>`).join('');
    const papiers = [feuille('Facture', [88, 70, 92, 52]), feuille('Contrat', [92, 92, 78, 90]), feuille('Ticket', [60, 84, 48, 72])].map(h => el(ecran, h));
    const face = el(ecran, `<path d="M-150 -14a16 16 0 0 1 16-16H134a16 16 0 0 1 16 16V104a16 16 0 0 1-16 16H-134a16 16 0 0 1-16-16Z" fill="${J}"/>`), anse = el(ecran, '<path d="M-20 8V-14a20 20 0 0 1 40 0V8" fill="none" stroke="#2B302D" stroke-width="9" stroke-linecap="round"/>'), serrure = el(ecran, '<rect x="-34" y="0" width="68" height="54" rx="11" fill="#2B302D"/>' + [0, 1, 2, 3].map(i => `<circle cx="${-19.5 + i * 13}" cy="27" r="4.4" fill="${J}"/>`).join('')), points = [...serrure.querySelectorAll('circle')];
    // le disque : branché sous l'ordinateur, les photos y descendent
    const cable = el(ecran, `<path d="M0 226V296" pathLength="100" stroke-dasharray="100" fill="none" stroke="#7C8A81" stroke-width="9" stroke-linecap="round"/>`).firstChild, cop = [...Array(8)].map((_, i) => tuile(ecran, L[i])), disque = el(ecran, `<rect x="-150" y="-47" width="300" height="94" rx="20" fill="#56625A"/><rect x="-150" y="-47" width="300" height="94" rx="20" fill="none" stroke="#6E7C73" stroke-width="3"/>` + txt(-118, 10, 'Disque', 30, ENC, 'start')), fait = el(ecran, `<circle r="25" fill="${V}"/><path d="M-11 1-3 9 12-8" fill="none" stroke="#142019" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
    const coupe = el(p, `<circle r="46" fill="#2E3530"/><path d="M-24 -6a34 34 0 0 1 48 0M-14 6a20 20 0 0 1 28 0" fill="none" stroke="${DOUX}" stroke-width="6" stroke-linecap="round"/><circle cy="18" r="5" fill="${DOUX}"/><path d="M-22 24 22-24" stroke="${R}" stroke-width="7" stroke-linecap="round"/>`);
    const fil = el(p, `<path d="M585 470Q530 500 470 545" fill="none" stroke="${V}" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round"/>`), ici = el(p, TEL(200, 400) + `<image href="${IM}g30-haut.webp" x="-93" y="-186" width="186" height="372"/>`);
    const gardee = el(p, `<circle r="30" fill="${V}"/><path d="M0-13V9M-10 0 0 10 10 0M-12 16H12" fill="none" stroke="#142019" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
    return T0 => {
      const t = T0 < 10 ? T0 : Math.max(10, T0 - 7.6), n0 = T0;          // t : le temps du premier film ; les nouvelles scènes s'intercalent entre 10 et 17,6
      const z = E(t, 4.7, 5.8) - E(t, 10.1, 11.3), q = E(t, 12.5, 13.6), s = mix(1, 1 / K * .97, z);
      const c = E(t, 10.1, 11.3); monde.setAttribute('transform', `translate(${mix(mix(mix(HX, 400, E(t, 4.7, 5.8)), 400, c), 285, q)} ${mix(OY, 385, z)}) scale(${s}) translate(${-HX} ${-OY})`);
      pose(tel, TX, TY, 1, 0, 1 - E(t, 4.8, 5.3)); pose(plein, TX, TY, 1 + .05 * E(t, 0, 1.2), 0, 1 - E(t, 2.1, 2.5)); pose(decl, TX, TY + 132, 1 - .25 * entre(t, .9, 1.25, .15), 0, 1 - E(t, 1.4, 1.7)); voir(eclair, .9 * entre(t, 1.05, 1.5, .2));
      T.forEach((g, i) => { const d = 2.2 + i * .15, x = E(t, d, d + 1.1), [a, b] = grille(i), w = groupe(L[i]), v = E(t, 6.7 + (i % 5) * .05, 7.5 + (i % 5) * .05), n = E(t, 8.4, 9), f = E(n0, 15.5, 16);
        let X = mix(dx, a, x), Y = mix(dy, b, x) - Math.sin(Math.PI * x) * (500 + (i % 3) * 170), S = mix(i ? 3.9 : 6.4, .98, x), o = i ? E(t, d - .05, d + .15) : E(t, 2.1, 2.35), r = Math.sin(Math.PI * x) * (i % 2 ? 14 : -14);
        if (w) { X = mix(X, w[0], v); Y = mix(Y, w[1], v); S = mix(S, 1.18, v); o *= 1 - n; } else o *= 1 - v; if (f > 0) { [X, Y] = [a, b]; S = .98; o = f; } pose(g, X, Y, S, r, o); });
      voir(jour, entre(t, 5.3, 7)); voir(voy, entre(t, 7.1, 8.7)); voir(gens, n0 < 9.6 ? E(n0, 8.9, 9.3) : 1 - E(n0, 9.9, 10.2)); rond.forEach((g, i) => { const a = O(t, 8.7 + i * .08, 9.3 + i * .08) * (1 - E(n0, 9.9, 10.2)); pose(g, -222 + i * 148, -12, 1.3 * a, 0, a); });
      { const la = n0 > 10 && n0 < 13.3, o = 1 - E(n0, 12.75, 13.05), parti = E(n0, 12.15, 12.7);
        tri.forEach((g, i) => { const j = RATE.indexOf(i), a = O(n0, 10.15 + i * .05, 10.55 + i * .05), x = -160 + (i % 3) * 160, y = -120 + Math.floor(i / 3) * 146, chute = j < 0 ? 0 : parti; pose(g, x, y + chute * 110, mix(.7, .93, a) * (1 - .5 * chute), 0, la ? a * o * (1 - chute) : 0); if (j >= 0) { const d = 11 + j * .45, k = O(n0, d, d + .25); pose(marque[j], x, y + chute * 110, mix(1.1, .93, k) * (1 - .5 * chute), 0, la ? k * (1 - chute) : 0); } });
        pose(bouton, 0, 153, 1 - .07 * entre(n0, 11.95, 12.25, .12), 0, la ? E(n0, 11.3, 11.6) * (1 - E(n0, 12.3, 12.6)) : 0);
        const [dx2, dy2] = piste([[10.6, 120, 60], [10.95, 0, -120], [11.15, 0, -120], [11.4, -160, 26], [11.6, -160, 26], [11.95, 40, 156]], n0), appui = Math.max(entre(n0, 10.92, 11.2, .12), entre(n0, 11.37, 11.65, .12), entre(n0, 11.95, 12.25, .12)); pose(doigt, dx2, dy2, 1.15 - .35 * appui, 0, la ? entre(n0, 10.6, 12.5, .2) : 0); }
      { const o = E(n0, 13, 13.3) * (1 - E(n0, 15.3, 15.6)), m = mix(40, 30, E(n0, 13, 13.4)); pose(dos, 0, m, 1.12, 0, o); pose(face, 0, m, 1.12, 0, o);
        papiers.forEach((g, i) => { const d = 13.25 + i * .28, x = E(n0, d, d + .65), cx = (i - 1) * 74; pose(g, mix((i - 1) * 190, cx, x), mix(-330, 2 - (i === 1 ? 10 : 0), x) + 68 * E(n0, 14.3, 14.75), 1, mix((i - 1) * 16, (i - 1) * 5, x), E(n0, d, d + .12) * (1 - E(n0, 15.1, 15.28))); });
        const s = O(n0, 14.25, 14.5) * (1 - E(n0, 15.3, 15.6)), ferme = E(n0, 14.85, 15); pose(serrure, 0, 66, 1, 0, s); pose(anse, 0, mix(50, 64, ferme), 1, 0, s); points.forEach((c, i) => c.setAttribute('opacity', n0 > 14.45 + i * .1 ? 1 : .22)); }
      { const o = 1 - E(n0, 17.55, 17.9), a = O(n0, 15.7, 16.15); pose(disque, 0, mix(430, 340, a), 1, 0, E(n0, 15.7, 15.85) * o); cable.setAttribute('stroke-dashoffset', 100 * (1 - E(n0, 16.05, 16.3))); cable.parentNode.style.display = n0 > 16.05 && n0 < 17.9 ? '' : 'none'; cable.parentNode.setAttribute('opacity', o);
        cop.forEach((g, i) => { const d = 16.25 + i * .11, x = E(n0, d, d + .55), [a1, b1] = grille(i); pose(g, mix(a1, 0, x), mix(b1, 330, x * x), mix(.98, .2, x), 0, n0 < d ? 0 : 1 - E(n0, d + .47, d + .55)); }); const k = O(n0, 17.1, 17.35); pose(fait, 108, 340, mix(.4, 1, k), 0, k * o); }
      const nuit = E(t, 10.4, 11.6); voir(etoiles, nuit); voir(lueur, nuit); fen.forEach((g, i) => { const d = 10.9 + i * .16, x = E(t, d, d + .6), [a, b] = F(i); pose(g, mix(HX, a, x), mix(OY, b, x), mix(.2, .98, x), 0, E(t, d, d + .12)); });
      pose(ici, mix(940, 680, O(t, 12.8, 13.8)), 420, 1, 5); { const sans = E(n0, 21.8, 22.2); voir(fil, E(t, 13.6, 14) * (1 - sans)); pose(coupe, 500, 560, mix(.6, 1, O(n0, 21.9, 22.3)), 0, sans); const k = O(n0, 22.5, 22.8); pose(gardee, 752, 262, mix(.4, 1, k), 0, k); } fil.firstChild.setAttribute('stroke-dashoffset', t * -70);
    };
  } };

const dit = document.querySelector('.phrase'), jauge = document.querySelector('.barre i'), jeu = document.querySelector('.jeu'), monter = document.createElementNS(NS, 'g');
svg.append(monter); svg.setAttribute('aria-label', FILM.dits.map(d => d[2]).join(' ')); dit.innerHTML = FILM.dits.map(d => `<span>${d[2]}</span>`).join('');
const dessiner = FILM.faire(monter), arret = new URLSearchParams(location.search).get('t'); let t = +arret || 0, joue = false, avant = 0;
function montrer() { dessiner(t); jauge.style.transform = `scaleX(${t / FILM.duree})`; FILM.dits.forEach(([a, b], i) => { dit.children[i].style.opacity = i ? Math.min(E(t, a, a + .3), 1 - E(t, b - .2, b)) : 1 - E(t, b - .2, b); }); jeu.textContent = joue ? 'Pause' : t >= FILM.duree ? 'Revoir' : 'Lire'; }
function boucle(m) { if (!joue) return; t = Math.min(FILM.duree, t + Math.max(0, Math.min(.1, (m - avant) / 1000))); avant = m; if (t >= FILM.duree) joue = false; montrer(); if (joue) requestAnimationFrame(boucle); }
function lire() { if (joue) return; if (t >= FILM.duree) t = 0; joue = true; avant = performance.now(); requestAnimationFrame(boucle); }
jeu.onclick = () => { if (joue) { joue = false; montrer(); } else lire(); };
if (arret === null && matchMedia('(prefers-reduced-motion:reduce)').matches) t = FILM.duree;          // qui ne veut pas d'animation voit la dernière image, et peut lancer le film
else if (arret === null) document.readyState === 'complete' ? lire() : addEventListener('load', lire);
montrer();

