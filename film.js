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

const FILM = { duree: 15.5, dits: [[0, 2.1, 'Tu prends une photo.'], [2.1, 4.9, 'Elle part toute seule sur ton ordinateur.'], [4.9, 6.9, 'Elle s\'y range par date,'], [6.9, 8.6, 'par voyage,'], [8.6, 10.3, 'et par personne.'], [10.3, 12.8, 'Tes photos restent chez toi.'], [12.8, 99, 'Et tu les ouvres de partout.']],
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
    const fil = el(p, `<path d="M585 470Q530 500 470 545" fill="none" stroke="${V}" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round"/>`), ici = el(p, TEL(200, 400) + `<image href="${IM}g30-haut.webp" x="-93" y="-186" width="186" height="372"/>`);
    return t => {
      const z = E(t, 4.7, 5.8) - E(t, 10.1, 11.3), q = E(t, 12.5, 13.6), s = mix(1, 1 / K * .97, z);
      const c = E(t, 10.1, 11.3); monde.setAttribute('transform', `translate(${mix(mix(mix(HX, 400, E(t, 4.7, 5.8)), 400, c), 285, q)} ${mix(OY, 385, z)}) scale(${s}) translate(${-HX} ${-OY})`);
      pose(tel, TX, TY, 1, 0, 1 - E(t, 4.8, 5.3)); pose(plein, TX, TY, 1 + .05 * E(t, 0, 1.2), 0, 1 - E(t, 2.1, 2.5)); pose(decl, TX, TY + 132, 1 - .25 * entre(t, .9, 1.25, .15), 0, 1 - E(t, 1.4, 1.7)); voir(eclair, .9 * entre(t, 1.05, 1.5, .2));
      T.forEach((g, i) => { const d = 2.2 + i * .15, x = E(t, d, d + 1.1), [a, b] = grille(i), w = groupe(L[i]), v = E(t, 6.7 + (i % 5) * .05, 7.5 + (i % 5) * .05), n = E(t, 8.4, 9), f = E(t, 10, 10.6);
        let X = mix(dx, a, x), Y = mix(dy, b, x) - Math.sin(Math.PI * x) * (500 + (i % 3) * 170), S = mix(i ? 3.9 : 6.4, .98, x), o = i ? E(t, d - .05, d + .15) : E(t, 2.1, 2.35), r = Math.sin(Math.PI * x) * (i % 2 ? 14 : -14);
        if (w) { X = mix(X, w[0], v); Y = mix(Y, w[1], v); S = mix(S, 1.18, v); o *= 1 - n; } else o *= 1 - v; if (f > 0) { [X, Y] = [a, b]; S = .98; o = f; } pose(g, X, Y, S, r, o); });
      voir(jour, entre(t, 5.3, 7)); voir(voy, entre(t, 7.1, 8.7)); voir(gens, entre(t, 8.9, 10.2)); rond.forEach((g, i) => { const a = O(t, 8.7 + i * .08, 9.3 + i * .08) * (1 - E(t, 9.9, 10.2)); pose(g, -222 + i * 148, -12, 1.3 * a, 0, a); });
      const nuit = E(t, 10.4, 11.6); voir(etoiles, nuit); voir(lueur, nuit); fen.forEach((g, i) => { const d = 10.9 + i * .16, x = E(t, d, d + .6), [a, b] = F(i); pose(g, mix(HX, a, x), mix(OY, b, x), mix(.2, .98, x), 0, E(t, d, d + .12)); });
      pose(ici, mix(940, 680, O(t, 12.8, 13.8)), 420, 1, 5); voir(fil, E(t, 13.6, 14)); fil.firstChild.setAttribute('stroke-dashoffset', t * -70);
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
