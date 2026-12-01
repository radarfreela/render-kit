// ---------- ECLUSA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const barr = i < 1 ? 0 : i === 1 ? seg(t, 1, .05, .35) : 1;
  const na = i < 1 ? YUP : i === 1 ? lerp(YUP, NA, seg(t, 1, .3, .8)) : NA;          // nível do rio de cima
  const cam = i < 3 ? 0 : i === 3 ? seg(t, 3, .05, .5) : 1;
  const comp = i < 4 ? 0 : i === 4 ? seg(t, 4, .05, .4) : 1;
  let lc = NB;                                                                        // nível dentro da câmara
  if (i === 7) lc = .4 * seg(t, 7, .4, 1); if (i === 8) lc = lerp(.4, NA, seg(t, 8, 0, .85)); if (i === 9 || i === 10) lc = NA;
  if (i === 11) lc = NA - .4 * seg(t, 11, .6, 1); if (i === 12) lc = lerp(NA - .4, NB, seg(t, 12, 0, .6));
  if (i === 13) lc = lerp(NA, NB, eo(cl((L - .25) / .3))); if (i === 14) lc = lerp(NA, NB, seg(t, 14, .2, .6));
  // comporta de baixo (0 fechada, 1 aberta) e de cima
  let gb = 1, ga = 0;
  if (i === 4) gb = 0; if (i === 5) gb = seg(t, 5, 0, .18) * (1 - seg(t, 5, .7, .9)); if (i >= 6 && i <= 11) gb = 0; if (i === 12) gb = seg(t, 12, .65, .85);
  if (i === 13) gb = eo(cl((L - .25) / .1)); if (i === 14) gb = seg(t, 14, .7, .9); if (i >= 15) gb = 1;
  if (i === 9) ga = seg(t, 9, .3, .5); if (i === 10) ga = 1; if (i === 11) ga = 1 - seg(t, 11, .35, .5);
  const ve = i === 7 ? seg(t, 7, .1, .28) : i === 8 ? 1 : i === 9 ? 1 - seg(t, 9, .1, .25) : 0;     // válvula de enchimento
  const vs = i === 11 ? seg(t, 11, .5, .62) : i === 12 ? 1 - seg(t, 12, .6, .7) : i === 14 ? seg(t, 14, .15, .25) * (1 - seg(t, 14, .62, .7)) : 0;
  const onda = i === 13 ? cl((L - .27) / .1) * (1 - cl((L - .85) / .15)) : 0;
  const trava = i === 14 ? 1 : 0, solta = i === 14 ? seg(t, 14, .6, .66) : 0;
  const fim = i >= 15 ? seg(t, 15, 0, .3) : 0;
  return { i, L, barr, na, cam, comp, lc, gb, ga, ve, vs, onda, trava, solta, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const nivelEm = (x, E) => x > XU0 + .1 ? E.na : x > XG0 && E.cam > .5 ? E.lc : (E.i === 13 ? NB + .4 * E.onda * Math.exp(-(((x - XG0) / 3) ** 2)) : NB);
const FOCO = [-8, 2.5, 2.0, 0, 0, -1.5, .5, 3.0, 0, 3, 6.5, -.5, -2, -3, -3.3, 0, 0];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // barragem cresce; câmara aparece; muro da frente vira comporta
  { const sb = Math.max(.01, ebk(E.barr)); BARRAGEM.visible = E.barr > .01; BARRAGEM.scale.y = sb; MURO_FRENTE.visible = E.barr > .01 && E.comp < .5; MURO_FRENTE.scale.y = sb; MURO_FRENTE.position.y = YUP + (YTOP - YUP) / 2 * sb; }
  CAMARA.visible = E.cam > .01; CAMARA.scale.y = Math.max(.01, ebk(E.cam)); CAMARA.position.y = (1 - ebk(E.cam)) * -2;
  brilha(CONC, i === 3 && L > .7 ? .6 : 0, t, 0xffa21f);
  // comportas: entram de cima (fala 4) e sobem para abrir
  TORRES.visible = COMP_B.visible = COMP_A.visible = E.comp > .01;
  const cai = (1 - ebk(E.comp)) * 6;
  COMP_B.position.y = cai + 4.1 * E.gb; COMP_A.position.y = cai + 3.4 * E.ga; TORRES.position.y = 0;
  brilha(MAT_COMP, i === 4 && L > .7 ? 1 : 0, t, 0xffa21f); brilha(MAT_COMP2, i === 4 && L > .7 ? 1 : 0, t, 0xffa21f);
  // água
  const lb = NB, la = E.na, lc = E.lc;
  ponha(AGUA_B, -30, XG0, YF, lb + (i === 13 ? .35 * E.onda : 0));
  ponha(AGUA_A, XU1, 30, YUP, la);
  const camAberta = E.cam < .5;                                    // antes da câmara, o rio de baixo vai até a barragem
  if (camAberta) { ponha(AGUA_C, XG0, XU0, YF, lb); VAO_B.visible = false; }
  else { ponha(AGUA_C, XG1, XU0, YF, lc); ponha(VAO_B, XG0, XG1, YF, E.gb > .5 || E.comp < .5 ? Math.max(lb, lc) : -9); }
  ponha(VAO_A, XU0, XU1, YUP, E.ga > .5 ? la : -9);
  RIO_B.scale.set(30 + XU0, 38.5, 1); RIO_B.position.set((-30 + XU0) / 2, lb - .01, -1.45 - 19.25);
  RIO_A.visible = la > YUP + .02; RIO_A.scale.set(30 - XU1, 38.5, 1); RIO_A.position.set((XU1 + 30) / 2, la - .01, -1.45 - 19.25);
  // túneis e válvulas (aparecem quando a fala apresenta)
  [TUN_E, VAL_E, ...BOCAS_E].forEach(m => m.visible = i >= 7); [TUN_S, VAL_S, ...BOCAS_S].forEach(m => m.visible = i >= 11);
  const vazao = E.ve > .5 && i <= 9, vazS = E.vs > .5;
  VAL_E.position.y = VAL_E_Y + .34 * E.ve; VAL_S.position.y = VAL_S_Y + .34 * E.vs;
  brilha(MAT_VAL_E, i === 7 && L > .62 ? 1 : 0, t, 0xffa21f); brilha(MAT_TUN_E, i === 7 && L > .62 ? .6 : 0, t, 0x3aa4ff);
  brilha(MAT_VAL_S, i === 11 && L > .72 ? 1 : 0, t, 0xffa21f); brilha(MAT_TUN_S, i === 11 && L > .72 ? .6 : 0, t, 0x3aa4ff);
  GOTAS.forEach((m, k) => { m.visible = false; const q = (t * .45 + k / 20) % 1;
    if (vazao && k < 20) { m.visible = true; m.position.copy(CURVA_E.getPointAt(q)).add(V(0, 0, .12)); }
    if (vazS && k >= 20) { m.visible = true; m.position.copy(CURVA_S.getPointAt(q)).add(V(0, 0, .12)); } });
  BOLHAS.forEach((m, k) => { m.visible = false; const q = (t * .8 + k / 25) % 1, x = -2.2 + (k % 5) * 1.1;
    if (vazao && lc > YF + .3) { m.visible = true; m.position.set(x + Math.sin(k + t * 3) * .08, YF + q * Math.min(1.6, lc - YF), ZF - .05); }
    else if (vazS && lc > YF + .3) { m.visible = true; m.position.set(x + .45 + Math.sin(k + t * 3) * .08, lc - q * Math.min(1.2, lc - YF), ZF - .05); } });
  // onda (fala 13)
  ESPUMA.forEach((m, k) => { m.visible = E.onda > .05; if (!m.visible) return; const q = (t * .9 + k / 40) % 1; m.position.set(XG0 - q * 7, NB + .3 * E.onda * Math.exp(-q * 2) + hs(k) * .15, ZF - .1 - hs(k + 3) * 1.2); m.scale.setScalar(.6 + hs(k + 5)); });
  // trava das comportas (fala 14)
  LUZ.visible = PINO.visible = i === 14 || i >= 15;
  if (E.solta > .5 || i >= 15) { MAT_LUZ.color.setHex(0x2fbf4f); MAT_LUZ.emissive.setHex(0x1f9f3f); MAT_LUZ.emissiveIntensity = .7; } else { MAT_LUZ.color.setHex(0xd8342c); MAT_LUZ.emissive.setHex(0xff1a10); MAT_LUZ.emissiveIntensity = Math.sin(t * 8) > 0 ? .9 : .3; }
  PINO.position.x = (XG0 - .55 + XG0 + .1) / 2 - .5 * (E.solta + (i >= 15 ? 1 : 0)) + COMP_B.position.x;
  if (i === 14 && L > .05 && L < .6) COMP_B.position.y += Math.max(0, Math.sin(t * 22)) * .03 * seg(t, 14, .05, .15);
  // barcos
  let b1 = { x: -10, v: true, r: 0, y: null }, b2 = { x: 14, v: false, r: 0 };
  if (i === 0) b1.x = lerp(-10.5, -6.5, L);
  if (i === 1) b1.x = lerp(-6.5, -4, L);
  if (i === 2) { b1.x = lerp(-4, 1.65, seg(t, 2, 0, .55)) - .5 * Math.sin(cl((L - .55) / .4) * Math.PI) * (L > .55 ? 1 : 0); b1.r = L > .55 ? Math.sin(t * 9) * .05 * (1 - L) : 0; }
  if (i === 3) b1.x = lerp(1.65, -6, seg(t, 3, 0, .45));
  if (i === 4) b1.x = -6;
  if (i === 5) b1.x = lerp(-6, 0, seg(t, 5, .15, .65));
  if (i >= 6 && i <= 8) b1.x = 0;
  if (i === 6) b1.r = Math.sin(t * 3) * .02;
  if (i === 9) b1.x = lerp(0, 9, seg(t, 9, .5, 1));
  if (i === 10) { b1.x = lerp(9, 16, L); }
  if (i >= 11 && i <= 12) b1.v = false;
  if (i === 13) { const q = cl((L - .27) / .5); b1.x = lerp(0, -8, eo(q)); b1.r = Math.sin(t * 7) * .25 * q * (1 - q) * 4; }
  if (i === 14) b1.x = lerp(0, -1.6, seg(t, 14, .9, 1));
  if (i >= 15) b1.x = lerp(-1.6, -6.5, seg(t, 15, 0, 1)) - (i >= 16 ? 1 : 0) * 0;
  if (i === 10) { b2.v = true; b2.x = lerp(14, 6.5, L); }
  if (i === 11) { b2.v = true; b2.x = lerp(6.5, 0, seg(t, 11, 0, .35)); }
  if (i === 12) { b2.v = true; b2.x = lerp(0, -8, seg(t, 12, .8, 1)); }
  if (i >= 15) { b2.v = true; b2.x = 7.5; }
  const poe = (B, s) => { B.visible = s.v; if (!s.v) return; const nv = nivelEm(s.x, E); B.position.set(s.x, nv - .4 + Math.sin(t * 2 + s.x) * .02, -.25); B.rotation.set(0, 0, s.r + Math.sin(t * 1.7 + s.x) * .012); };
  poe(BARCO1, b1); poe(BARCO2, b2); BARCO2.rotation.y = Math.PI;
  // setas
  SETAS.forEach(g => g.visible = false);
  const setF = (k, x, y, z, rz, s = .5) => { const g = SETAS[k]; g.visible = true; g.position.set(x, y, z); g.rotation.set(0, 0, rz); g.scale.setScalar(s); };
  if (i === 1 && L > .5) { setF(0, XU1 + 1.2, NB + .2, .3, Math.PI, .9); setF(1, XU1 + 1.2, NA - .2, .3, 0, .9); }
  if (i === 2 && L > .5) setF(0, 2.0, 1.9 + Math.abs(Math.sin(t * 5)) * .15, .2, Math.PI, .6);
  if (i === 6 && L > .2) setF(0, 0, 2.6 + Math.abs(Math.sin(t * 5)) * .2, -.2, Math.PI, .7);
  if (i === 8 && L > .1 && L < .85) { setF(0, -.6, E.lc + 1.9, -.2, Math.PI, .55); setF(1, .9, E.lc + 1.9, -.2, Math.PI, .55); }
  if (i === 12 && L < .6) setF(0, 0, E.lc + 2.6, -.2, 0, .55);
  if (i === 13 && L > .3) { setF(0, XG0 - 1.2, NB + 1.2, .2, -Math.PI / 2, .6); setF(1, XG0 - 2.8, NB + 1.2, .2, -Math.PI / 2, .6); }
  if (i === 14 && L > .62 && L < .75) { setF(0, XG0 + .8, E.lc + .9, .2, 0, .4); setF(1, XG0 - .8, NB + .9, .2, 0, .4); }
  // brilhos
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-6 + hs(k + 2) * 12, .5 + hs(k + 5) * 4.5, .6); m.scale.setScalar(Math.sin(f * Math.PI) * 1.5 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const alvo = i === 3 && L > .7 ? [V(0, YTOP + .9, -.3), .7] : i === 4 && L > .7 ? [V((XG0 + XG1) / 2, YTOP + 1.0, -.3), .6] : i === 7 && L > .62 ? [V(VAL_E.position.x, VAL_E.position.y + 1.55, ZT + .1), .4]
    : i === 11 && L > .72 ? [V(VAL_S.position.x, VAL_S.position.y + .75, ZT + .25), .35] : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo[0]).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(alvo[1]); SETA_P.rotation.set(0, 0, 0); }
  if (i === 4 && L > .7) setF(2, XU0 + .12, YTOP + 1.0 + Math.abs(Math.sin(t * 5)) * .1, -.3, 0, .6);
  return { E };
}
// [distância, altura da câmera, alvo y, giro]
const CAMK = [[9, 2.5, .3, -.6], [21, 8, 1.5, -.75], [11, 4, 1.2, -.6], [21, 9, .8, -.8], [21, 9, 1.5, -.75], [15, 6, .8, -.65], [10, 4.5, 1.2, -.5], [6.5, 1.5, -.4, .1], [13, 6, 1.4, -.6],
  [14, 7, 2.5, -.6], [11, 6.5, 3.0, -.5], [13, 6, .3, -.45], [13, 6, .5, -.6], [13, 6, .5, -.7], [9, 5.5, 2.2, -.55], [22, 9, 1.5, -.7], [23, 10, 1.5, .6]];
function fx(t, A) { }
