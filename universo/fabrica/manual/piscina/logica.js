// ---------- PISCINA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.5); return g; });
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const C_SK = caminho([V(PX1 - .3, -.2, -.6), V(PX1, -.25, -.6), V(PX1 + .05, -.3, ZT), ...P_SK.slice(1)]), C_RALO = caminho([V(XR, YR + .3, ZR), ...P_RALO]);
const C_BF = caminho(P_BF), C_FIL = caminho([V(5.4, -.62, -.6), V(5.35, -1.0, -.5), V(5.45, -1.6, -.55), V(5.5, -1.85, -.5), V(5.85, -1.85, ZT - .12)]), C_RET = caminho(P_RET);
TERRA.scale.z = (-PZ + EP - .01) / (-PZ + EP); TERRA.position.z -= .005;
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const cava = i === 0 ? seg(t, 0, .05, .45) : i === 1 ? 1 : 0;
  let nv = -9; if (i === 0) nv = lerp(Y_FUNDO - LAJ, NV, seg(t, 0, .5, .95)); if (i === 1) nv = NV - .9 * seg(t, 1, .05, .5);
  if (i === 3) nv = lerp(Y_FUNDO, NV, seg(t, 3, .6, .95)); if (i >= 4) nv = NV;
  const desaba = i === 1 ? seg(t, 1, .45, .85) : 0;
  const reset = i === 2 ? seg(t, 2, 0, .12) : 0;
  const est = i < 2 ? 0 : i === 2 ? seg(t, 2, .12, .55) : 1;
  const borda = i < 2 ? 0 : i === 2 ? seg(t, 2, .55, .7) : 1;
  const vinil = i < 3 ? 0 : i === 3 ? seg(t, 3, .08, .5) : 1;
  let turva = 0; if (i === 4) turva = seg(t, 4, .35, .9); if (i >= 5 && i <= 9) turva = 1 - (i === 9 ? .3 * seg(t, 9, .4, 1) : 0); if (i === 10) turva = .7 * (1 - seg(t, 10, .3, .9));
  const folhas = i < 4 ? 0 : i === 4 ? seg(t, 4, .05, .4) : 1;
  const sk = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .3) : 1;
  const ralo = i < 6 ? 0 : i === 6 ? seg(t, 6, .05, .3) : 1;
  const parado = i === 7 ? 1 : 0;
  const bomba = i < 8 ? 0 : i === 8 ? seg(t, 8, .05, .3) : 1;
  const canos = i < 8 ? 0 : i === 8 ? seg(t, 8, .25, .5) : 1;
  const liga = (i === 8 && L > .5) || i >= 9 ? 1 : 0;
  const filtro = i < 9 ? 0 : i === 9 ? seg(t, 9, .05, .28) : 1;
  const bf = i < 9 ? 0 : i === 9 ? seg(t, 9, .25, .4) : 1;
  const ret = i < 10 ? 0 : i === 10 ? seg(t, 10, .05, .3) : 1;
  const jato = (i === 10 && L > .3) || i > 10 ? 1 : 0;
  const sujFiltro = i < 9 ? 0 : i === 9 ? seg(t, 9, .45, 1) : 1;
  let verde = 0; if (i === 11) verde = seg(t, 11, .4, .9); if (i === 12) verde = 1 - seg(t, 12, .45, .9);
  const cloro = i === 12 && L > .15 && L < .7 ? 1 : 0;
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, cava, nv, desaba, reset, est, borda, vinil, turva, folhas, sk, ralo, parado, bomba, canos, liga, filtro, bf, ret, jato, sujFiltro, verde, cloro, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [0, -.5, 0, 0, 0, 2.0, 1.6, 1.5, 4.0, 5.2, 2.6, 0, -.3, 1.5, 1.5];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // terra sendo cavada, cova de barro, torrões caindo
  const fundoT = Y_FUNDO - LAJ, topoT = lerp(0, fundoT, eio(E.cava)) * (i <= 1 ? 1 : 0);
  TERRA.visible = i <= 1 && E.cava < .99; const hT = Math.max(.01, topoT - fundoT); TERRA.scale.y = hT; TERRA.position.y = fundoT + hT / 2;
  if (i > 1) TERRA.visible = false;
  COVA.visible = i <= 2 && E.reset < .99;
  MONTE.scale.setScalar(.2 + .8 * (i <= 1 ? E.cava : 1 - E.est));
  TORROES.forEach((m, k) => { const d = cl(E.desaba * 1.6 - hs(k) * .6); m.visible = i === 1 && d > .001; if (!m.visible) return; const lado = k % 2 ? PX1 + EP - .3 : PX0 - EP + .3, x = lado + (k % 2 ? -1 : 1) * hs(k + 3) * .6;
    m.position.set(x, lerp(-.1, piso(x) + .15, eo(d)), -.5 - hs(k + 5) * 2.4); m.rotation.set(d * 4 + k, d * 3, 0); });
  // estrutura e borda
  EST.visible = E.est > .01; EST.scale.y = Math.max(.01, E.est); EST.position.y = (Y_FUNDO - LAJ) * (1 - E.est);
  EST.userData.luz.material.opacity = i === 2 && L > .72 ? .25 + .15 * Math.sin(t * 7) : 0;
  BORDA.visible = E.borda > .01; BORDA.position.y = (1 - ebk(E.borda)) * 1.2;
  VINIL.visible = E.vinil > .01; VINIL.scale.set(1, Math.max(.01, eo(E.vinil)), 1); VINIL.position.y = (1 - eo(E.vinil)) * .8;
  brilha(MAT_VINIL, i === 3 && L > .55 && L < .8 ? .7 : 0, t, 0x6ac8ff);
  // água
  const larg = i <= 1 ? [PX0 - EP + .02, PX1 + EP - .02] : [PX0 + .01, PX1 - .01];
  const fundoA = Y_FUNDO - LAJ - .01, h = E.nv - fundoA; AGUA.visible = h > .05 && E.reset < .5 && !(i === 2) && !(i === 3 && E.vinil < .99);
  if (AGUA.visible) { AGUA.scale.set(larg[1] - larg[0], h, -PZ - .03 + (i <= 1 ? EP : 0)); AGUA.position.set((larg[0] + larg[1]) / 2, fundoA + h / 2, (PZ - (i <= 1 ? EP : 0)) / 2 - .015); }
  MAT_AGUA.color.copy(C_AGUA); if (i <= 1) MAT_AGUA.color.lerp(C_BARRO, .45 + .4 * E.desaba); MAT_AGUA.color.lerp(C_TURVA, E.turva * .8).lerp(C_VERDE, E.verde * .85); MAT_AGUA.opacity = .55 + .25 * Math.max(E.turva, E.verde, i <= 1 ? 1 : 0);
  // skimmer, ralo, retornos
  SKIM.visible = E.sk > .01; SKIM.scale.setScalar(Math.max(.01, ebk(E.sk))); SKIM.userData.fl.rotation.z = E.liga ? .35 + Math.sin(t * 6) * .08 : 0; brilha(MAT_SK, i === 5 && L > .5 ? 1 : 0, t, 0xffa21f);
  RALO.visible = E.ralo > .01; RALO.scale.setScalar(Math.max(.01, ebk(E.ralo))); brilha(MAT_RALO, i === 6 && L > .5 ? 1 : 0, t, 0xffa21f);
  RETS.forEach(g => { g.visible = E.ret > .01; g.scale.setScalar(Math.max(.01, ebk(E.ret))); }); brilha(MAT_RET, i === 10 && L > .55 ? 1 : 0, t, 0xffa21f);
  // bomba, filtro, canos
  BOMBA.visible = E.bomba > .01; BOMBA.position.y = -1.55 + (1 - ebk(E.bomba)) * 2; BOMBA.userData.ven.rotation.x = E.liga ? t * 25 : 0; BOMBA.position.z = -.6 + (E.liga ? Math.sin(t * 60) * .004 : 0);
  brilha(MAT_MOTOR, i === 8 && L > .6 ? 1 : 0, t, 0xffa21f);
  FILTRO.visible = E.filtro > .01; FILTRO.position.y = -2.05 + (1 - ebk(E.filtro)) * 2.5; brilha(MAT_FILTRO, i === 9 && L > .7 ? .35 : 0, t, 0xffa21f);
  FILTRO.userData.suj.scale.y = Math.max(.05, E.sujFiltro * 2.2); FILTRO.userData.suj.position.y = 1.0 + .03 * FILTRO.userData.suj.scale.y;
  cresce(CANO_SK, E.canos); cresce(CANO_RALO, E.canos); cresce(CANO_BF, E.bf); cresce(CANO_RET, E.ret);
  // folhas: caem da árvore, boiam, vão para o skimmer
  FOLHAS.forEach((m, k) => { m.visible = E.folhas > .01 && !(i >= 9); if (!m.visible) return; const d = cl(E.folhas * 1.6 - hs(k) * .6);
    const bx = PX0 + .5 + hs(k + 1) * 4, bz = -.5 - hs(k + 2) * 2.4; let p = V(lerp(-1.2 + (hs(k) - .5) * 2, bx, d), lerp(3.2, NV + .01, eo(d)), lerp(-5, bz, d));
    if (d >= 1) { p.y = NV + .015; p.x += Math.sin(t * .7 + k) * .1; }
    if (i === 5 && L > .3 || i === 7) { const f = i === 7 ? .85 + .04 * Math.sin(t * 3 + k) : cl((L - .3) / .6 - hs(k) * .3); p = new THREE.Vector3().lerpVectors(V(bx, NV + .015, bz), V(PX1 - .12, NV + .015, -.6 + (k % 3 - 1) * .1), eio(f)); if (i === 5 && f >= .99) m.visible = false; }
    if (i === 8 && L > .5) m.visible = false; if (i === 6 && k % 2 === 0) m.visible = false;
    m.position.copy(p); m.rotation.set(Math.sin(t + k) * .2, k + (d < 1 ? t * 2 : 0), 0); });
  // sujeira: afunda (4), vai para o ralo (6), corre nos canos e para no filtro (8–9)
  SUJ.forEach((m, k) => { m.visible = false; const q = (t * .3 + k / 40) % 1;
    if (i === 4 && L > .3 || i === 5) { m.visible = true; const x = PX0 + .3 + hs(k) * 4.6; m.position.set(x, lerp(NV - .05, piso(x) + .05, cl(q * 1.3)), -.3 - hs(k + 1) * 2.6); return; }
    if (i === 6 && L > .3 || i === 7) { m.visible = true; const x = PX0 + .3 + hs(k) * 4.6, f = i === 7 ? .1 * Math.sin(t * 2 + k) + .3 : cl((L - .3) / .6 + hs(k) * .2); m.position.lerpVectors(V(x, piso(x) + .05, -.3 - hs(k + 1) * 2.6), V(XR, YR + .1, ZR), eio(f)); return; }
    if (E.liga && i <= 9) { m.visible = true; const pos = k % 2 ? no(C_SK, q) : no(C_RALO, q); m.position.copy(pos); if (q > .97 && i === 9) m.position.copy(no(C_BF, (q - .97) * 30)); } });
  // água correndo: bomba → filtro → retornos (jatos)
  AGP.forEach((m, k) => { m.visible = false; const q = (t * .45 + k / 50) % 1;
    if (E.liga && E.bf > .99 && k < 16) { m.visible = true; m.position.copy(no(C_BF, q)); return; }
    if (E.liga && E.filtro > .99 && k >= 16 && k < 28) { m.visible = true; m.position.copy(no(C_FIL, q)); return; }
    if (E.jato && k >= 28) { m.visible = true; const kk = k - 28, f = (t * .8 + kk / 22) % 1; if (f < .4 && E.ret > .99) { m.position.copy(no(C_RET, f / .4)); return; }
      const z0 = kk % 2 ? -.6 : -1.9; m.position.set(PX1 - .08 - (f - .4) * 3, -.75 + Math.sin(kk) * .05 * (f - .4), z0 + Math.cos(kk * 3) * (f - .4) * .4); } });
  // algas (11) e cloro (12)
  ALGA.forEach((m, k) => { m.visible = E.verde > .05; if (!m.visible) return; const x = PX0 + .3 + hs(k) * 4.6; m.position.set(x + Math.sin(t + k) * .05, lerp(piso(x) + .1, NV - .05, hs(k + 3)) + Math.sin(t * 1.5 + k) * .04, -.2 - hs(k + 1) * 2.7); m.scale.setScalar(E.verde * (1 + .3 * Math.sin(t * 4 + k))); });
  CLORO.forEach((m, k) => { m.visible = E.cloro > 0; if (!m.visible) return; const f = (t * 1.1 + k / 30) % 1; m.position.set(-1.25 + (hs(k) - .5) * .5 + f * .3, 1.05 - f * (1.05 - NV + .4 * hs(k)), -.9 + (hs(k + 2) - .5) * .4); m.rotation.set(t * 3 + k, t * 2, 0); });
  BONECO.visible = BALDE.visible = i === 12; if (BONECO.visible) { BONECO.position.set(-1.7, 0, -.9); BONECO.rotation.set(0, Math.PI / 2, -.15); BALDE.position.set(-1.25, 1.15, -.9); BALDE.rotation.set(0, 0, -1.2 * seg(t, 12, .05, .15)); }
  BOIA.visible = i >= 13; BOIA.position.set(-.8 + Math.sin(t * .5) * .4, NV + .02, -1.6 + Math.cos(t * .4) * .3);
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01 || (i === 12 && L > .75); if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(PX0 + hs(k + 2) * 5.2, NV + .1 + hs(k + 5) * .6, -.3 - hs(k + 7) * 2.6); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6); m.rotation.set(t, t * 1.3, 0); });
  // setas: 1 = água entrando na terra; 7 = parada
  SETAS.forEach((g, k) => { g.visible = false; const q = (t * .6 + k / 4) % 1;
    if (i === 1 && L < .5) { g.visible = true; const x = PX0 + .6 + k * 1.4; g.position.set(x, piso(x) - .1 - q * .7, .1); g.rotation.set(0, 0, 0); }
    if (i === 7 && k < 2) { g.visible = true; g.position.set(PX1 + .35 + k * .25, -.3 + Math.sin(t * 5) * .03, .1); g.rotation.set(0, 0, Math.PI / 2); g.scale.setScalar(.35); } });
  // seta da peça apresentada
  const alvo = i === 2 && L > .72 ? V(PX1 + .1, .9, -.1) : i === 3 && L > .55 ? V(-1.2, .5, -2.4) : i === 5 && L > .5 ? V(PX1 - .15, .45, -.6) : i === 6 && L > .55 ? V(XR, YR + .75, ZR)
    : i === 8 && L > .6 ? V(4.7, -.7, -.5) : i === 9 && L > .7 ? V(5.4, .45, -.5) : i === 10 && L > .55 ? V(PX1 - .3, -.1, -.6) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(i === 2 || i === 3 ? .7 : .45); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[13, 3.2, -.8, .2], [9.5, 1.8, -.9, -.15], [12, 2.4, -1.0, .12], [10, 3.6, -1.0, -.1], [9.5, 3.8, -.8, .15], [5.4, 1.2, -.3, -.45], [6, 1.0, -1.4, .05], [7.5, 1.4, -.8, -.2],
  [6.5, -.2, -1.2, .1], [5.4, -.5, -1.2, -.08], [7.8, .9, -.7, -.35], [9.5, 3.6, -.8, .1], [8, 3.0, -.4, -.15], [19, 5, -.4, .25], [20, 5.5, -.4, -.4]];
function fx(t, A) { }
