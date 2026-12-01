// ---------- OLHO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(2)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.45); return g; });
const ROT_CORTE = new THREE.Euler(0, 0, .55), ROT_FRENTE = new THREE.Euler(Math.PI / 2, 0, 0);
const L2M = (x, y, z = .06) => V(x, y, z).applyEuler(ROT_CORTE);   // ponto do olho (vista em corte) -> coordenadas do mundo
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
// raios: do ipê até a córnea, cruzando no cristalino, até a retina
const TOPO = V(-5.0, 11.0, -.2), PE = V(-5.0, 8.0, -.2), CENTRO_L = L2M(0, 1.85), IMG_TOPO = L2M(-.92, -2.6), IMG_PE = L2M(-.4, -1.75);
const R_TOPO = [TOPO, L2M(.35, 3.25), CENTRO_L, IMG_TOPO], R_PE = [PE, L2M(-.12, 3.28), CENTRO_L, IMG_PE];
const RAIO_T = raio(R_TOPO, 0xfff08a), RAIO_P = raio(R_PE, 0xffd21f);
// sem lente: raios espalhados até a retina inteira
const LEQUE = [...Array(7)].map((_, k) => { const x0 = -.9 + k * .3, alvo = L2M(-2.3 + k * .75, -1.9 + Math.abs(k - 3) * .25); return raio([L2M(x0 * .6, 9), L2M(x0, 3.2), alvo], 0xfff2a0); });
// com lente: todos convergem num ponto
const FOCO_PT = L2M(-.3, -2.75);
const CONV = [...Array(7)].map((_, k) => { const x0 = -.9 + k * .3; return raio([L2M(x0 * .6, 9), L2M(x0, 3.2), L2M(x0 * .55, 1.85), FOCO_PT], 0xfff2a0); });
// livro de perto: raios abrindo mais
const LIVRO_RAIOS = [...Array(4)].map((_, k) => { const x0 = -.6 + k * .4; return raio([LIVRO.position.clone(), L2M(x0, 3.2), L2M(x0 * .4, 1.85), FOCO_PT], 0xffb0a0); });
const F_TOPO = caminho(R_TOPO), F_PE = caminho(R_PE);
const F_NERVO = caminho(C_NERVO.getPoints(40).map(p => p.clone().applyEuler(ROT_CORTE)).concat([V(3.1, -6.6, -1.0).applyEuler(ROT_CORTE)]));
function estado(t) {
  const i = fala(t), L = loc(t, i);
  // vista de frente nas falas 2–4 (pupila, íris, abre e fecha)
  const frente = i === 2 ? seg(t, 2, 0, .35) : i === 3 || (i === 4) ? 1 : i === 5 ? 1 - seg(t, 5, 0, .3) : 0;
  const ipe = i === 0 || i === 9 || i >= 13 ? 1 : i === 1 ? 1 - seg(t, 1, .6, 1) : i === 8 ? seg(t, 8, 0, .3) : i === 5 ? seg(t, 5, .2, .5) : 0;
  const lente = i < 6 ? 0 : i === 6 ? seg(t, 6, .05, .45) : 1;
  // pupila: no escuro abre, no sol fecha
  let pup = .42; if (i === 4) pup = L < .5 ? lerp(.42, .95, seg(t, 4, .05, .3)) : lerp(.95, .2, seg(t, 4, .55, .75));
  if (i === 3) pup = .42 + .18 * Math.sin(t * 2.2) * seg(t, 3, .3, .5);
  const escuro = i === 4 ? (L < .5 ? seg(t, 4, .02, .2) : 0) : 0, sol_ = i === 4 && L >= .5 ? seg(t, 4, .5, .65) : 0;
  // cristalino: perto engorda, longe estica
  let gordo = 0; if (i === 7) gordo = L < .5 ? seg(t, 7, .05, .3) : 1 - seg(t, 7, .55, .8);
  const mini = i === 9 ? seg(t, 9, .25, .55) : i === 10 ? 1 : 0;
  const tela = i === 9 ? seg(t, 9, .5, .7) : i === 10 || i === 11 || i === 12 ? 1 : 0;
  const desvira = i === 10 ? seg(t, 10, .55, .8) : i > 10 ? 1 : 0;
  const cego = i === 11 ? seg(t, 11, .35, .55) : 0;
  const olho2 = i === 12 ? seg(t, 12, 0, .3) : 0;
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, frente, ipe, lente, pup, escuro, sol_, gordo, mini, tela, desvira, cego, olho2, fim };
}
// foco do quadro (o mundo anda pra peça ficar no centro) [x, y]
const FOCO = [[-1.6, 6.6], [0, 0], [0, 0], [0, 0], [0, 0], [-1.2, 2.6], [0, .6], [-.4, 1.9], [.6, -.6], [-.8, 2.2], [3.4, -3.4], [1.6, -1.8], [2.4, -2.6], [-1.4, 3.0], [-1.4, 3.0]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  POEIRA.forEach((m, k) => { const u = m.userData; m.position.set(((u.x + t * u.v + 25) % 50) - 25, u.y + Math.sin(t * .3 + k) * .5, u.z); m.rotation.set(t * .4 + k, t * .3, 0); });
  // olho: corte <-> frente
  const fr = eio(E.frente); OLHO.rotation.set(lerp(ROT_CORTE.x, ROT_FRENTE.x, fr), 0, lerp(ROT_CORTE.z, ROT_FRENTE.z, fr));
  MAT_ESC_F.opacity = fr; ESCLERA_F.visible = fr > .02; MAT_ESC_F.transparent = fr < .98; MAT_ESC_F.depthWrite = fr > .9;
  OLHO.position.y = Math.sin(t * .8) * .08;
  // luz do mundo: escuro / sol forte
  hemi.intensity = 1.25 * (1 - .75 * E.escuro) + .6 * E.sol_; sol.intensity = 2.4 * (1 - .8 * E.escuro) + 1.6 * E.sol_; R.toneMappingExposure = 1.1 + .25 * E.sol_;
  setPupila(Math.round(E.pup * 50) / 50); PUPILA.scale.setScalar(E.pup);
  // córnea brilha quando apresentada
  MAT_COR.emissiveIntensity = i === 1 && L > .6 ? .5 + .3 * Math.sin(t * 7) : 0;
  MAT_IRIS.emissiveIntensity = i === 3 && L > .2 && L < .7 ? .35 + .2 * Math.sin(t * 7) : .15;
  // ipê
  IPE.visible = E.ipe > .01; IPE.scale.setScalar(Math.max(.01, eo(E.ipe))); IPE.rotation.y = t * .15;
  // cristalino + músculos
  LENTE.visible = E.lente > .01; const g = 1 + .45 * E.gordo; LENTE.scale.set(Math.max(.01, ebk(E.lente)) * .95 / Math.sqrt(g), Math.max(.01, ebk(E.lente)) * .42 * g, Math.max(.01, ebk(E.lente)) * .95 / Math.sqrt(g));
  MAT_LENTE.emissiveIntensity = i === 6 && L > .55 ? .5 + .3 * Math.sin(t * 7) : .1;
  MUSCULOS.forEach(m => { m.visible = FIBRAS[0].visible = FIBRAS[1].visible = E.lente > .5; m.position.set(m.userData.s * (2.15 - .25 * E.gordo), 1.85, 0); m.scale.set(1, 1 + .3 * E.gordo, 1); });
  MAT_MUSC.emissiveIntensity = i === 7 && L < .5 ? .5 * E.gordo : 0;
  FIBRAS.forEach(m => { const x1 = m.userData.s * (1.85 - .25 * E.gordo), x0 = m.userData.s * (.95 / Math.sqrt(g)); m.position.set((x0 + x1) / 2, 1.85, 0); m.scale.set(1, Math.abs(x1 - x0), 1); });
  LIVRO.visible = i === 7 && L < .55; LIVRO.scale.setScalar(LIVRO.visible ? 1.3 * eo(seg(t, 7, 0, .15)) : .01);
  // retina e células
  const ret = i === 8 ? seg(t, 8, .3, .6) : i === 9 || i === 10 ? .6 : 0; MAT_RET.emissiveIntensity = i === 8 && L > .6 ? .35 + .25 * Math.sin(t * 7) : .15 * ret;
  CELULAS.forEach((c, k) => { c.material.emissiveIntensity = ret * (.4 + .6 * Math.max(0, Math.sin(t * 6 + k))); c.visible = fr < .5; });
  // imagem invertida
  MINI.visible = E.mini > .01; MINI.position.copy(V(-.4, -1.75, .2)); MINI.rotation.set(0, 0, Math.PI - .55); MINI.scale.setScalar(Math.max(.01, ebk(E.mini)) * 1.5);
  // nervo: pulsos de luz até o cérebro
  MAT_NERVO.emissiveIntensity = i === 10 && L > .1 ? .25 + .2 * Math.sin(t * 9) : 0; MAT_CER.emissiveIntensity = (i === 10 && L > .5) || i === 12 ? .25 + .15 * Math.sin(t * 6) : 0;
  NERVO.visible = CEREBRO.visible = fr < .5;
  // ponto cego
  ANEL_CEGO.material.opacity = E.cego * (.6 + .4 * Math.sin(t * 8)); ANEL_CEGO.scale.setScalar(1 + .2 * Math.sin(t * 8));
  // tela do cérebro
  TELA.visible = E.tela > .01; TELA.scale.setScalar(Math.max(.01, ebk(E.tela)) * .95); MAT_TELA.opacity = E.tela; TELA.userData.moldura.material.opacity = E.tela;
  MAT_TELA.map = i === 9 || i === 10 ? TEX_TELA.inv : (i === 11 && L > .5) || (i === 12 && L < .5) ? TEX_TELA.buraco : TEX_TELA.reta;
  TELA.children[1].rotation.z = i === 10 ? Math.PI * eio(E.desvira) : 0;
  // segundo olho
  OLHO2.visible = E.olho2 > .01; OLHO2.position.set(4.6, 2.2, 1.5); OLHO2.scale.setScalar(Math.max(.01, ebk(E.olho2))); OLHO2.rotation.set(0, .5 + Math.sin(t) * .1, 0);
  // raios
  const vis = (m, a) => { m.material.opacity = a; m.visible = a > .01; };
  const rImg = i === 0 ? seg(t, 0, .1, .5) : i === 1 ? 1 - seg(t, 1, 0, .3) : i === 8 || i === 9 ? (i === 8 ? seg(t, 8, .2, .45) : 1) : i >= 13 ? E.fim : 0;
  vis(RAIO_T, .8 * rImg); vis(RAIO_P, .8 * rImg);
  LEQUE.forEach(m => vis(m, i === 5 ? .7 * seg(t, 5, .3, .55) : 0));
  CONV.forEach(m => vis(m, i === 6 ? .7 * seg(t, 6, .4, .65) : i === 7 && L >= .55 ? .6 : 0));
  LIVRO_RAIOS.forEach(m => vis(m, i === 7 && L < .55 ? .7 * seg(t, 7, .1, .3) : 0));
  FOTONS.forEach((m, k) => { m.visible = false; const q = (t * .35 + k / 30) % 1;
    if (rImg > .5 && k < 40) { m.visible = true; m.position.copy(no(k % 2 ? F_TOPO : F_PE, q)); }
    if (i === 10 && L > .1 && k >= 40) { m.visible = true; m.position.copy(no(F_NERVO, (t * .5 + (k - 40) / 20) % 1)); } m.scale.setScalar(1 + .3 * Math.sin(t * 9 + k)); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-5 + hs(k + 2) * 10, -4 + hs(k + 5) * 12, 2); m.scale.setScalar(Math.sin(f * Math.PI) * 1.8 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas de problema: 5 = borrado (setas na retina), 11 = buraco
  SETAS.forEach((s, k) => { s.visible = false; const q = Math.abs(Math.sin(t * 5 + k));
    if (i === 5 && L > .55) { s.visible = true; s.position.copy(L2M(-1.6 + k * 2.2, -1.2)).add(V(0, .6 + q * .15, .4)); s.rotation.set(0, 0, 0); s.scale.setScalar(.45); }
    if (i === 9 && L > .55 && k === 0) { s.visible = true; s.position.copy(L2M(-.6, -1.2)).add(V(0, .3 + q * .15, .5)); s.scale.setScalar(.45); } });
  // seta da peça apresentada
  const alvo = i === 1 && L > .55 ? L2M(0, 3.5) : i === 2 && L > .55 ? V(0, 1.55, 3.2) : i === 3 && L > .2 && L < .55 ? V(1.0, 1.4, 2.6) : i === 6 && L > .55 ? L2M(0, 2.6).add(V(0, .4, .5))
    : i === 8 && L > .55 ? L2M(1.6, -2.6).add(V(0, .9, .4)) : i === 10 && L > .1 && L < .55 ? L2M(1.0, -4.3).add(V(0, .9, .5)) : i === 11 && L > .4 ? L2M(.55, -2.7).add(V(0, .9, .6)) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(.55); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[40, 2, 0, .1], [19, 1, 0, .25], [9.5, 0, 0, 0], [8.5, .5, 0, .08], [9, 0, 0, -.06], [26, 2, 0, .15], [12, .5, 0, .12], [14, 1, 0, -.12],
  [13, 1, 0, .1], [24, 1, 0, -.08], [25, 2, 0, .15], [12, 1, 0, .2], [22, 1, 0, -.1], [36, 3, 0, .2], [38, 3, 0, -.25]];
function fx(t, A) { }
