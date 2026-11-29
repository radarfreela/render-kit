// ---------- VASO SANITÁRIO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);                                  // aponta a peça apresentada
const SETAS_PUXA = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.5); return g; });
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const ZC = -.35, ZE = -.06;
const CH_PTS = CH.getSpacedPoints(30).map(p => V(p.x, p.y, ZC));
const RUA = [V(XD, -.02, ZE), V(XD, YH, ZE), V(-9, YH, ZE)];
const C_COCO0 = caminho([V(.6, .9, ZC), V(.45, .58, ZC), V(-.53, .03, ZC), ...RUA]);
const C_COCO = caminho([V(.6, .9, ZC), V(.45, .6, ZC), ...CH_PTS, ...RUA]);
const C_DESCARGA = caminho([V(-.78, 1.62, -.3), V(-.78, 1.36, -.3), V(-.36, 1.35, -.3), V(-.2, 1.12, -.3), V(.25, .75, -.3)]);
const C_GAS1 = caminho([V(-6, YH, ZE), V(XD, YH, ZE), V(XD, 0, ZC), V(.3, .55, ZC), V(.6, 1.3, ZC), V(.9, 2.9, -.2)]);
const C_GAS3 = caminho([V(-6, YH, ZE), V(XD, YH, ZE), V(XD, .55, ZC), V(-.6, .88, ZC), V(-.5, .98, ZC)]);
const C_GAS12 = caminho([V(-6, YH, ZE), V(XD, YH, ZE), V(XD, .55, ZC), V(-.6, .88, ZC), V(-.47, .99, ZC), ...CH_PTS.slice(0, 16).reverse(), V(.6, 1.3, ZC), V(.9, 2.9, -.2)]);
const C_AR = caminho([V(XV, 6.95, -.14), V(XV, 0, -.14), V(XV, YH, ZE), V(XD, YH, ZE), V(XD, .3, ZC)]);
const C_BALDE = (x0, y0) => caminho([V(x0, y0, -.45), V(x0 - .35, y0 + .05, -.45), V(.95, 1.45, -.45), V(.7, .95, -.45), V(.45, .6, ZC)]);
const NV_SELO = .87, NV_CX = 2.4, NV_TOPO = 2.78, NV_LADRAO = 2.6;
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const bacia0 = i < 2 ? 1 : i === 2 ? 1 - seg(t, 2, .08, .26) : 0;
  const vaso = i < 2 ? 0 : i === 2 ? seg(t, 2, .2, .5) : 1;
  const sifao = i === 2 ? seg(t, 2, .55, .85) * (1 - seg(t, 3, 0, 1)) : i === 3 ? 1 - seg(t, 3, .6, .8) : i === 7 ? seg(t, 7, .3, .4) * (1 - seg(t, 7, .9, 1)) : 0;
  let nb = -9;                                                               // nível da água na bacia
  if (i === 2) nb = lerp(.35, NV_SELO, seg(t, 2, .62, .82)); else if (i >= 3) nb = NV_SELO;
  if (i === 4) nb += .2 * seg(t, 4, .35, .55) * (1 - seg(t, 4, .7, .95));
  if (i === 7) nb = NV_SELO + .3 * seg(t, 7, .05, .28) - .58 * seg(t, 7, .42, .66) + .28 * seg(t, 7, .74, .96);
  if (i === 12) nb = NV_SELO - .36 * seg(t, 12, .3, .6); if (i === 13) nb = NV_SELO - .36 * (1 - seg(t, 13, .35, .65));
  const sif = i === 7 ? seg(t, 7, .24, .38) * (1 - seg(t, 7, .6, .78)) : 0;    // água enchendo a descida do sifão (efeito sifão)
  const caixa = i < 5 ? 0 : i === 5 ? seg(t, 5, .08, .42) : 1;
  let nc = 1.55;                                                              // nível da água na caixa
  if (i === 5) nc = lerp(1.55, NV_CX, seg(t, 5, .45, .8)); if (i === 6) nc = NV_CX; if (i === 7) nc = lerp(NV_CX, 1.55, seg(t, 7, 0, .4));
  if (i === 9) nc = lerp(1.55, NV_CX, seg(t, 9, .3, .9)); if (i === 10) nc = lerp(NV_CX, NV_TOPO, seg(t, 10, .1, .4)); if (i === 11) nc = lerp(NV_TOPO, NV_LADRAO, seg(t, 11, .2, .35));
  if (i === 12) nc = NV_CX - .85 * seg(t, 12, .05, .3) + .85 * seg(t, 12, .55, .95); if (i >= 13) nc = NV_CX;
  const aperta = i === 6 ? seg(t, 6, .3, .4) * (1 - seg(t, 6, .55, .65)) : i === 12 ? seg(t, 12, 0, .06) * (1 - seg(t, 12, .12, .2)) : 0;
  const obt = i === 6 ? seg(t, 6, .33, .5) : i === 7 ? 1 - seg(t, 7, .38, .5) : i === 12 ? seg(t, 12, .02, .1) * (1 - seg(t, 12, .3, .4)) : 0;
  const descarga = i === 7 ? (L < .45 ? 1 : 0) : i === 12 ? (L > .03 && L < .32 ? 1 : 0) : 0;
  const valvula = i < 9 ? 0 : i === 9 ? seg(t, 9, 0, .25) : 1;
  const presa = i === 10 || i === 11 ? 1 : 0;                                 // boia emperrada
  const jato = (i === 9 && L > .27 && L < .9) || i === 10 || i === 11 || (i === 12 && L > .55 && L < .95) ? 1 : 0;
  const ladrao = i < 11 ? 0 : i === 11 ? seg(t, 11, .04, .22) : 1;
  const transborda = i === 10 ? seg(t, 10, .38, .45) : 0;
  const poca = i === 10 ? seg(t, 10, .4, 1) : i === 11 ? 1 - seg(t, 11, .2, .6) : 0;
  const peloLadrao = i === 11 && L > .3 ? 1 : 0;
  const coco = i === 0 ? seg(t, 0, .05, .28) : i === 6 ? seg(t, 6, .05, .25) : i === 7 ? 1 : 0;
  const leva = i === 0 ? seg(t, 0, .62, .98) : i === 7 ? seg(t, 7, .3, .82) : 0;
  const balde = i === 0 ? seg(t, 0, .42, .6) * (1 - seg(t, 0, .85, .95)) : i === 4 ? seg(t, 4, .25, .4) * (1 - seg(t, 4, .75, .9)) : 0;
  const gas = i === 1 ? seg(t, 1, .05, .3) : i === 3 ? seg(t, 3, 0, .25) : i === 12 ? seg(t, 12, .5, .7) : i === 13 ? 1 - seg(t, 13, .1, .45) : 0;
  const vent = i < 13 ? 0 : i === 13 ? seg(t, 13, .05, .42) : 1;
  const ar = i === 13 ? seg(t, 13, .42, .5) : 0;
  const rua = i === 0 ? seg(t, 0, .75, .8) * (1 - seg(t, 0, .95, 1)) : i === 7 ? seg(t, 7, .36, .42) * (1 - seg(t, 7, .9, 1)) : i === 12 ? seg(t, 12, .05, .1) * (1 - seg(t, 12, .5, .6)) : 0;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, bacia0, vaso, sifao, nb, sif, caixa, nc, aperta, obt, descarga, valvula, presa, jato, ladrao, transborda, poca, peloLadrao, coco, leva, balde, gas, vent, ar, rua, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [.65, -.2, .35, -.45, .8, -.35, -.8, -.3, -.75, -.75, -.9, -.65, -1.1, -1.8, -.6, -.6];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // louça: bacia simples afunda, vaso com sifão sobe
  BACIA0.visible = E.bacia0 > .01; BACIA0.scale.y = Math.max(.01, eio(E.bacia0));
  VASO.visible = E.vaso > .01; VASO.scale.y = Math.max(.01, ebk(E.vaso)); ASSENTO.visible = E.vaso > .5 || E.bacia0 > .5; ASSENTO.position.y = 1.515 * (E.vaso > .5 ? ebk(E.vaso) : eio(E.bacia0));
  SIFAO_LUZ.visible = E.sifao > .01; SIFAO_LUZ.geometry.setDrawRange(0, Math.floor(cl(E.sifao * 1.2) * 60) * 48); SIFAO_LUZ.material.color.setHex(Math.sin(t * 8) > 0 ? 0xffb21f : 0xff8a1a);
  // água parada da bacia e do sifão
  const nb = E.nb; AGUA_B.visible = nb > .36 && E.vaso > .9; if (AGUA_B.visible) { const h = nb - .3; AGUA_B.scale.set(1.9, h, .95); AGUA_B.position.set(.5, .3 + h / 2, -.5); }
  AGUA_D.visible = E.sif > .01; if (AGUA_D.visible) { const h = 1.18 * E.sif; AGUA_D.scale.set(.42, h, .95); AGUA_D.position.set(-.59, -.04 + h / 2, -.5); }
  const selo = (i === 3 && L < .7) || (i === 13 && L > .6) ? Math.max(0, Math.sin(t * 6)) : 0;
  MAT_AGUA.emissive.setHex(0x2a7fd0); MAT_AGUA.emissiveIntensity = selo * .6;
  // caixa acoplada
  CAIXA.visible = E.caixa > .01; CAIXA.position.y = (1 - ebk(E.caixa)) * 3.5;
  MAT_CX_LUZ.opacity = i === 5 && L > .62 ? .35 + .2 * Math.sin(t * 7) : 0;
  const nc = E.nc, hc = Math.max(.001, nc - (CY0 + EP)); AGUA_C.visible = nc > CY0 + EP + .01; AGUA_C.scale.set(CX1 - CX0 - 2 * EP - .01, hc, -CZ0 - .03); AGUA_C.position.set((CX0 + CX1) / 2, CY0 + EP + hc / 2, CZ0 / 2 - .01);
  BOTAO.position.y = CY1 + .095 - E.aperta * .045; ALAVANCA.rotation.z = E.aperta * .55 + E.obt * .1;
  { const hy = CY1 - .02, by = 2.52 + .1; HASTE.scale.y = hy - by; HASTE.position.set(-.94, (hy + by) / 2 - E.aperta * .045, -.06); }
  OBT.rotation.z = E.obt * 1.15; brilha(MAT_OBT, i === 6 && L > .62 ? 1 : 0, t, 0xff3a1a);
  { const ponta = V(.24, .02, 0).applyAxisAngle(V(0, 0, 1), OBT.rotation.z).add(OBT.position), al = V(.18, 0, 0).applyAxisAngle(V(0, 0, 1), ALAVANCA.rotation.z).add(ALAVANCA.position);
    const cp = CORRENTE.geometry.attributes.position; cp.setXYZ(0, ponta.x, ponta.y, -.02); cp.setXYZ(1, al.x, al.y, -.02); cp.needsUpdate = true; }
  VALVULA.visible = E.valvula > .01; VALVULA.position.y = (1 - ebk(E.valvula)) * 1.2; BOIA.visible = VALVULA.visible;
  const yBoia = E.presa ? 2.02 + Math.sin(t * 20) * .006 : Math.max(1.66, nc - .05); BOIA.position.y = yBoia + VALVULA.position.y;
  brilha(MAT_BOIA, i === 9 && L > .4 && L < .85 ? 1 : 0, t, 0xffa21f); if (E.presa) { MAT_BOIA.emissive.setHex(0xff1010); MAT_BOIA.emissiveIntensity = Math.sin(t * 9) > 0 ? .9 : .1; }
  LADRAO.visible = BOCA_LADRAO.visible = E.ladrao > .01; LADRAO.scale.y = Math.max(.01, ebk(E.ladrao)); LADRAO.position.y = CY0 + .05 + .52 * LADRAO.scale.y; BOCA_LADRAO.position.y = CY0 + .05 + 1.045 * LADRAO.scale.y;
  brilha(MAT_LADRAO, i === 11 && L > .45 && L < .9 ? 1 : 0, t, 0xffa21f);
  POCA.visible = E.poca > .01; POCA.scale.setScalar(.1 + 1.1 * eo(E.poca));
  // gotas: balde (0 e 4), descarga (7 e 12), jato da válvula (9–12), transbordo (10), ladrão (11)
  const yc = CAIXA.position.y;
  GOTAS.forEach((m, k) => { m.visible = false; const q = (t * .9 + k / GOTAS.length) % 1;
    if (E.balde > .5 && k < 30) { m.visible = true; m.position.copy(no(C_BALDE(1.55, 1.78), (q * 2) % 1)); return; }
    if (E.descarga && k < 40) { m.visible = true; const p = no(C_DESCARGA, (q * 1.6) % 1); m.position.copy(p); return; }
    if (E.jato && k >= 40 && k < 48) { m.visible = true; const f = ((t * 1.2 + k * .13) % 1); m.position.set(-.94 + .06 + f * .05, 2.36 + yc - f * (2.36 - nc), -.6); return; }
    if (E.transborda && k >= 48) { m.visible = true; const f = ((t * .8 + k * .17) % 1); m.position.set(CX0 - .04 - f * .25 - (k % 3) * .05, CY1 + .05 - f * f * (CY1 + .05), -.3 - (k % 4) * .15); return; }
    if (E.peloLadrao && k >= 30 && k < 40) { m.visible = true; const f = ((t * .9 + k * .1) % 1); m.position.copy(f < .55 ? V(-.5, NV_LADRAO + .02 - f / .55 * (NV_LADRAO - 1.4), -.3) : no(C_DESCARGA, .3 + (f - .55) / .45 * .7)); } });
  // esgoto correndo para a rua
  ESGOTO.forEach((m, k) => { m.visible = E.rua > .01; if (!m.visible) return; const q = (t * .5 + k / ESGOTO.length) % 1; m.position.set(lerp(XD, -9, q), YH - .06 + Math.sin(k * 3) * .04, ZE); });
  // cocô e papel: caem na bacia e são levados
  [...COCO, ...PAPEL].forEach((m, k) => { m.visible = E.coco > .01 && E.leva < .999; if (!m.visible) return; const rep = V(.45 + k * .12 - .2, (i === 0 ? .62 : nb - .05) + (k % 2) * .04, -.45 + (k % 3) * .12);
    const cai = V(rep.x, lerp(2.4, rep.y, eo(E.coco)), rep.z); const lev = cl(E.leva * 1.5 - k * .1);
    if (lev <= 0) { m.position.copy(cai); if (i !== 0) m.position.y += Math.sin(t * 2 + k) * .02; } else m.position.copy(no(i === 0 ? C_COCO0 : C_COCO, lev)).add(V(0, 0, (k % 3) * .06)); m.rotation.y = t + k; });
  // gás do esgoto: sobe (1), para na água do sifão (3), passa quando o sifão seca (12), some com a ventilação (13)
  GAS.forEach((m, k) => { m.visible = E.gas > .01; if (!m.visible) return; const ph = (t * .22 + k / GAS.length) % 1; let p;
    if (i === 1) { p = no(C_GAS1, ph * 1.1); if (ph > .8) p.add(V(Math.sin(k * 7) * (ph - .8) * 6, 0, Math.cos(k * 5) * (ph - .8) * 2)); }
    else if (i === 3) { p = no(C_GAS3, Math.min(ph * 1.3, .985)); if (ph * 1.3 > .95) p.add(V(Math.sin(t * 5 + k) * .06, Math.sin(t * 7 + k * 2) * .04, 0)); }
    else { p = no(C_GAS12, ph * 1.05); if (ph > .85) p.add(V(Math.sin(k * 7) * (ph - .85) * 6, 0, Math.cos(k * 5) * (ph - .85) * 2)); }
    m.position.copy(p); m.material.opacity = .6 * E.gas; });
  // tubo de ventilação
  VENT_TERRA.visible = E.vent < .2; CANO_VENT_B.visible = E.vent > .01; CANO_VENT_B.scale.y = Math.max(.01, cl(E.vent * 4)); CANO_VENT_B.position.y = YH + (-YH) * CANO_VENT_B.scale.y / 2;
  { const topo = 6.9, f = cl(E.vent * 1.25 - .25), h = Math.max(.01, topo * f); VENT.visible = f > .01; VENT.scale.y = h; VENT.position.set(XV, h / 2, -.14); CHAPEU.visible = f > .99; CHAPEU.position.set(XV, topo + .1, -.14); }
  brilha(MAT_VENT, i === 13 && L > .62 ? 1 : 0, t, 0xffa21f);
  AR.forEach((m, k) => { m.visible = E.ar > .5; if (!m.visible) return; m.position.copy(no(C_AR, (t * .25 + k / AR.length) % 1)); });
  // setas puxando a água do sifão (12)
  SETAS_PUXA.forEach((g, k) => { g.visible = i === 12 && L > .15 && L < .65; if (!g.visible) return; const q = (t * .8 + k / 3) % 1; g.position.set(lerp(-1.2, -3.6, q), YH + .05, .05); g.rotation.set(0, 0, -Math.PI / 2); });
  // boneco com balde (0 e 4)
  BONECO.visible = BALDE.visible = i === 0 || i === 4; SUOR.forEach(m => m.visible = false);
  if (BONECO.visible) { BONECO.position.set(2.45, 0, -.55); BONECO.rotation.set(0, 0, Math.sin(t * 6) * .04 * (i === 4 ? 1 : 0)); BALDE.position.set(1.8, 1.5 + E.balde * .15, -.45); BALDE.rotation.set(0, 0, E.balde * 1.6);
    if (i === 4 && L > .45) SUOR.forEach((m, k) => { m.visible = true; const q = (t * 1.3 + k / 5) % 1; m.position.set(2.45 + (k - 2) * .09, 2.65 - q * .6, -.2); }); }
  // brilhos no fim
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-1.1 + hs(k + 2) * 2.7, .3 + hs(k + 5) * 2.7, .1); m.scale.setScalar(Math.sin(f * Math.PI) * 1.4 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const alvo = i === 2 && L > .8 ? V(-.47, 1.35, .15) : i === 3 && L < .55 ? V(-.15, 1.05, .15) : i === 5 && L > .62 ? V(-.68, 3.05, .1) : i === 6 && L > .6 ? V(-.72, 1.95, .1)
    : i === 9 && L > .45 ? V(-.94, yBoia + .45, -.4) : i === 11 && L > .45 ? V(-.5, NV_LADRAO + .5, -.2) : i === 13 && L > .6 ? V(XV, 4.6, .1) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(i === 13 ? 1.3 : .5); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[12.2, 2.2, 1.1, .25], [10.5, .9, .4, .15], [9.8, 1.4, .6, .06], [4.6, .9, .55, -.05], [12.2, 2.3, 1.3, .3], [9, 2.8, 1.6, .2], [4.6, 2.5, 2.05, .08], [8.6, 1.8, .9, .12],
  [5.4, 2.6, 2.05, -.1], [4.9, 2.4, 2.05, -.15], [7.2, 2.4, 1.5, -.2], [5.2, 2.5, 2.1, .05], [9.5, 1.1, .3, .1], [21, 3.2, 2.9, .05], [17, 3.6, 2.3, -.3], [19.5, 4.2, 2.6, -.45]];
function fx(t, A) { }
