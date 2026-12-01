// ---------- CAIXA D'ÁGUA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.55); return g; });
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const C_CHAO = caminho(P_CHAO), C_SAIDA = caminho(P_SAIDA), C_ENT = caminho(P_ENTRADA), C_LADRAO = caminho(P_LADRAO);
let Q_CHAO = 0; for (let q = .3; q < 1; q += .002) if (no(C_CHAO, q).y < .74) Q_CHAO = q;   // até onde a água sobe com a caixa no chão
const Q_REG = (XC_LAJE - .45 - (-.55)) / C_SAIDA.tot;                                      // posição do registro no cano de saída
const NV = .72;                                                                            // nível normal (fração da altura da caixa)
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const caixa = i < 2 ? 0 : i === 2 ? seg(t, 2, .04, .32) : 1;
  const sobe = i < 4 ? 0 : i === 4 ? seg(t, 4, .05, .42) : 1;                      // chão → laje
  let n = 0;                                                                        // nível da água (0..1)
  if (i === 2) n = .7 * seg(t, 2, .38, .78); if (i === 3) n = .7;
  if (i === 4) n = .7 - .12 * seg(t, 4, .55, 1); if (i === 5) n = .58 - .3 * seg(t, 5, .05, .7);
  if (i === 6) n = .28 + .44 * seg(t, 6, .45, 1); if (i === 7) n = .72 + .28 * seg(t, 7, .08, .45);
  if (i === 8) n = lerp(1, .5, seg(t, 8, 0, .18)) + (NV - .5) * seg(t, 8, .42, .8);
  if (i === 9) n = NV + .27 * seg(t, 9, .3, .85); if (i === 10) n = lerp(.99, .78, seg(t, 10, .25, .5));
  if (i === 11) n = lerp(.78, NV, seg(t, 11, 0, .3)); if (i >= 12) n = NV;
  if (i === 14) n = NV - (NV - .03) * seg(t, 14, .3, .5) + (NV - .03) * seg(t, 14, .72, .95);
  const ent = i < 6 ? 0 : i === 6 ? seg(t, 6, .05, .45) : 1;                       // cano de entrada crescendo
  const entra = (i === 6 && L > .45) || i === 7 || (i === 8 && L < .82) || i === 9 || i === 10 ? 1 : 0;
  const boia = i < 8 ? 0 : i === 8 ? seg(t, 8, .18, .36) : 1;
  const presa = i === 9 || (i === 10 && L < .45) ? 1 : 0;
  const ladrao = i < 10 ? 0 : i === 10 ? seg(t, 10, .05, .3) : 1;
  const peloLadrao = (i === 10 && L > .28) || (i === 11 && L < .3) ? 1 : 0;
  const transborda = (i === 7 && L > .45) || (i === 8 && L < .12) || (i === 9 && L > .8) || (i === 10 && L < .3) ? 1 : 0;
  const saida = i >= 4 ? 1 : 0;
  const reg = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .3) : 1;
  const fecha = i === 12 ? seg(t, 12, .55, .68) * (1 - seg(t, 12, .86, .96)) : 0;
  const desce = ((i === 4 && L > .45) || i === 5 || (i === 11 && L > .3) || (i === 12 && !(L > .62 && L < .9))) ? 1 : 0;   // água descendo para o chuveiro
  const sujo = i === 13 ? seg(t, 13, .3, .8) : i === 14 ? 1 - seg(t, 14, .45, .55) : 0;
  const folhas = i === 13 ? seg(t, 13, .08, .45) : i === 14 && L < .5 ? 1 : 0;
  const mosq = i === 13 ? seg(t, 13, .42, .55) : i === 14 ? 1 - seg(t, 14, 0, .2) : 0;
  const tampa = i < 14 ? 0 : i === 14 ? seg(t, 14, .02, .25) : 1;
  const balde = i <= 1 ? 1 : 0;
  const fim = i >= 15 ? seg(t, 15, 0, .3) : 0;
  return { i, L, caixa, sobe, n, ent, entra, boia, presa, ladrao, peloLadrao, transborda, saida, reg, fecha, desce, sujo, folhas, mosq, tampa, balde, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [3.2, 4.0, 2.7, 1.0, -.3, 1.5, 1.4, .3, .55, .55, -.55, -.3, -.2, .2, .2, .2, .2];
const AZUL = new THREE.Color(0x3a9be0), VERDE = new THREE.Color(0x6f9a3a);
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // caixa: cai do céu ao lado da casa, depois sobe para a laje
  CAIXA.visible = E.caixa > .01;
  { const x = lerp(XC_CHAO, XC_LAJE, eio(E.sobe)), y = lerp(0, TOPO, eio(E.sobe)) + Math.sin(E.sobe * Math.PI) * 1.4 + (1 - ebk(E.caixa)) * 5; CAIXA.position.set(x, y, ZC); CAIXA.rotation.z = Math.sin(E.sobe * Math.PI) * .12; }
  const yc = CAIXA.position.y;
  MAT_CX_LUZ.opacity = (i === 2 && L > .72) || (i === 15 && L < .5) ? .3 + .2 * Math.sin(t * 7) : 0;
  AGUA.visible = E.n > .01 && CAIXA.visible; AGUA.scale.set(1, Math.max(.01, E.n * HC), 1); AGUA.position.y = .012;
  MAT_AGUA.color.copy(AZUL).lerp(VERDE, E.sujo); MAT_AGUA.emissive.setHex(0x2a7fd0); MAT_AGUA.emissiveIntensity = i === 4 && L > .7 ? .4 * Math.max(0, Math.sin(t * 6)) : 0;
  TAMPA.visible = E.tampa > .01; TAMPA.position.y = HC + .04 + (1 - eo(E.tampa)) * 2;
  // canos
  cresce(CANO_CHAO, i === 3 ? seg(t, 3, .02, .3) : 0);
  cresce(CANO_SAIDA, i < 4 ? 0 : i === 4 ? seg(t, 4, .4, .55) : 1);
  cresce(CANO_ENT, E.ent); cresce(CANO_LADRAO, E.ladrao);
  brilha(MAT_CANO_E, i === 6 && L > .6 ? 1 : 0, t, 0x3aff6a); MAT_CANO_E.opacity = i === 6 && L > .6 ? .85 : .55;
  brilha(MAT_CANO_L, i === 10 && L > .5 ? 1 : 0, t, 0xffa21f);
  brilha(MAT_CANO, i === 11 && L > .3 ? 1 : 0, t, 0x6ac8ff); MAT_CANO.opacity = i === 11 && L > .3 ? .8 : .5;
  REG.visible = E.reg > .01; REG.position.y = TOPO + .1 + (1 - ebk(E.reg)) * 1.5; MANOPLA.rotation.y = E.fecha * Math.PI / 2; brilha(MAT_REG, i === 12 && L > .3 ? 1 : 0, t, 0xff3a1a);
  // relógio da rua: ponteiro gira quando entra água
  RELOGIO.userData.p.rotation.z = -t * (E.entra ? 6 : .2); brilha(RELOGIO.children[1].material, i === 5 && L > .3 ? 1 : 0, t, 0x6ac8ff);
  // boia: pivô na boca da entrada, a bola flutua na água (fecha quando chega no nível)
  BOIA.visible = E.boia > .01 && CAIXA.visible && E.sobe > .99;
  const piv = V(XC_LAJE + .55, TOPO + .85, ZC + .05), yAgua = TOPO + .012 + E.n * HC;
  let ang = Math.asin(cl((piv.y - (yAgua + .05)) / .62, -.2, .99)); if (E.presa) ang = .62 + Math.sin(t * 22) * .01;
  BOIA.position.copy(piv).add(V(0, (1 - ebk(E.boia)) * 1.2, 0)); BOIA.rotation.z = -ang;
  const fechada = !E.presa && ang < .16;
  brilha(MAT_BOIA, i === 8 && L > .3 ? 1 : 0, t, 0xffa21f); if (E.presa) { MAT_BOIA.emissive.setHex(0xff1010); MAT_BOIA.emissiveIntensity = Math.sin(t * 9) > 0 ? .9 : .1; }
  // gotas
  const fluxoEnt = E.entra && !(E.boia > .99 && fechada);
  GOTAS.forEach((m, k) => { m.visible = false; const q = (t * .7 + k / 30) % 1;
    if (k < 30) {                                                                            // cano para o chuveiro
      if (i === 3 && L > .25) { m.visible = true; const f = (t * .5 + k / 30) % 1; m.position.copy(no(C_CHAO, Q_CHAO * (f < .8 ? f / .8 : 1 - (f - .8) / .2 * .05))); return; }
      if (E.desce && E.saida) { const qq = (t * .8 + k / 30) % 1; if (E.fecha > .5 && qq > Q_REG) return; m.visible = true; m.position.copy(no(C_SAIDA, qq)); } return; }
    if (k < 50) { if (fluxoEnt && E.ent > .9) { m.visible = true; m.position.copy(no(C_ENT, (t * .6 + (k - 30) / 20) % 1)); } return; }
    if (k < 65) {                                                                            // chuveiro / torneira da rua
      const f = (t * 1.6 + (k - 50) / 15) % 1;
      if (i <= 1 && (i === 0 ? L < .3 : L < .5)) { m.visible = true; m.position.set(4.46, .95 - f * .55, .4 + (k % 3 - 1) * .015); return; }
      if ((E.desce && E.saida && E.fecha < .5) || (i === 4 && L > .6)) { m.visible = true; const a = (k - 50) / 15 * 6.28; m.position.set(XCH + Math.cos(a) * f * .25, YCH - .08 - f * 1.9, ZCH + Math.sin(a) * f * .25); } return; }
    if (k < 80) {                                                                            // transbordo / ladrão
      const f = (t * .8 + (k - 65) / 15) % 1;
      if (E.peloLadrao) { m.visible = true; m.position.copy(f < .5 ? no(C_LADRAO, f * 2) : V(HX0 - .35 + (k % 3) * .02, TOPO + .5 - (f - .5) * 2 * (TOPO + .45), ZC - .25)); return; }
      if (E.transborda && E.sobe > .99) { m.visible = true; const a = Math.PI * (.1 + (k - 65) / 15 * .8); m.position.set(XC_LAJE + Math.cos(a) * (RC + .05 + f * .3), TOPO + HC - f * f * .9, ZC - Math.sin(a) * (RC + .05 + f * .3)); } return; }
    if (fluxoEnt && E.ent > .9 && E.sobe > .99) { m.visible = true; const f = (t * 1.4 + (k - 80) / 10) % 1; m.position.set(piv.x - .04 - f * .06, piv.y - f * (piv.y - yAgua), piv.z + (k % 2) * .04); } });
  // folhas e mosquitos
  FOLHAS.forEach((m, k) => { m.visible = E.folhas > .01 && E.n > .1; if (!m.visible) return; const d = cl(E.folhas * 1.4 - k * .08); m.position.set(XC_LAJE - .4 + k * .15, lerp(TOPO + 3, yAgua + .01, eo(d)) + (d < 1 ? Math.sin(t * 3 + k) * .1 : 0), ZC - .2 - (k % 3) * .15); m.rotation.set(Math.sin(t + k) * .3 * (1 - d), t * .3 + k, 0); });
  MOSQ.forEach((g, k) => { g.visible = E.mosq > .01; if (!g.visible) return; const a = t * (1.3 + k * .3) + k * 2; g.position.set(XC_LAJE + Math.cos(a) * .55, yAgua + .25 + .25 * Math.sin(t * 2 + k) + (1 - E.mosq) * 1.5, ZC - .1 + Math.sin(a) * .35); g.rotation.y = -a;
    g.userData.asas.forEach((w, s) => w.rotation.x = (s ? 1 : -1) * (.4 + .6 * Math.abs(Math.sin(t * 40)))); });
  // boneco: carrega baldes (0–1), toma banho (3–4)
  BONECO.visible = i <= 1 || i === 3 || i === 4; SUOR.forEach(m => m.visible = false); BALDES.forEach(b => b.visible = false);
  if (i <= 1) { const ida = i === 0 ? seg(t, 0, .32, .92) : 1 - seg(t, 1, .05, .55); const x = lerp(4.25, 2.15, ida), anda = i === 0 ? (L > .32 && L < .92) : (L < .55);
    BONECO.position.set(x, anda ? Math.abs(Math.sin(t * 9)) * .05 : 0, .35); BONECO.rotation.set(0, i === 0 ? -Math.PI / 2 : Math.PI / 2, (i === 1 ? .12 : 0) + (anda ? Math.sin(t * 9) * .05 : 0));
    BALDES.forEach((b, k) => { b.visible = true; b.position.set(x + (i === 0 ? -.02 : .02), .42 + (anda ? Math.sin(t * 9 + k) * .03 : 0) - (i === 1 ? .08 : 0), .35 + (k ? .42 : -.42)); b.children[0].visible = i === 0 && L > .15; });
    if (i === 1) SUOR.forEach((m, k) => { m.visible = true; const f = (t * 1.3 + k / 5) % 1; m.position.set(x + (k - 2) * .07, 1.6 - f * .5, .5); });
    TORN.rotation.z = i === 1 && L > .5 ? Math.sin(t * 25) * .03 : 0; }
  if (i === 3 || i === 4) { BONECO.position.set(XCH, .11, ZCH + .05); BONECO.rotation.set(0, .4, i === 3 ? Math.sin(t * 3) * .05 : 0); BONECO.children[1].rotation.x = 0; }
  // setas: 3 = a água não sobe; 4 = desce pelo peso; 5 = tem que subir até lá; 9 = entrando sem parar
  SETAS.forEach((g, k) => { g.visible = false; const q = (t * .6 + k / 3) % 1;
    if (i === 3 && L > .35) { g.visible = true; g.position.set(XCH + .25 + .3, 1.2 + k * .35 + Math.sin(t * 5) * .05, ZCH + .1); g.rotation.set(0, 0, 0); }
    if (i === 4 && L > .55) { g.visible = true; g.position.set(XCH + .35, TOPO - q * (TOPO - YCH - .2), ZCH + .4); g.rotation.set(0, 0, 0); g.scale.setScalar(.6); }
    if (i === 5 && L > .25) { g.visible = true; g.position.set(HX1 + .5, .4 + q * (TOPO + .5), -.2); g.rotation.set(0, 0, Math.PI); g.scale.setScalar(.75); }
    if (i === 9 && L > .25) { g.visible = true; g.position.set(piv.x + .05, piv.y + .5 + k * .02 - q * .3, piv.z + .3); g.rotation.set(0, 0, 0); g.scale.setScalar(.35); } });
  BRILHOS.forEach((m, k) => { const dentro = i === 14 && L > .5 && L < .78; m.visible = E.fim > .01 || dentro; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1;
    if (dentro) m.position.set(XC_LAJE - .6 + hs(k + 2) * 1.2, TOPO + .1 + hs(k + 5) * .8, ZC + .2); else m.position.set(-2 + hs(k + 2) * 4.5, .4 + hs(k + 5) * 4, .3);
    m.scale.setScalar(Math.sin(f * Math.PI) * 1.4); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const alvo = i === 2 && L > .72 ? V(XC_CHAO, 1.6, ZC + .5) : i === 6 && L > .6 ? V(HX1 + .22, TOPO + 1.4, -.4) : i === 8 && L > .3 ? V(piv.x - .62, yAgua + .55, piv.z + .1)
    : i === 10 && L > .5 ? V(HX0 - .1, TOPO + 1.3, ZC) : i === 12 && L > .3 ? V(-.55, TOPO + .85, ZC + .1) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(i === 2 ? .8 : i === 6 || i === 10 ? .7 : .45); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[9.5, 2.2, 1.0, .35], [7.6, 1.6, 1.0, -.25], [7.2, 2.2, .9, .15], [14.5, 2.6, 1.4, .05], [12.5, 4.2, 2.6, .22], [12, 2.9, 2.2, -.22], [11, 3.2, 2.2, -.12],
  [5.8, 4.8, 3.4, .12], [3.9, 4.2, 3.5, -.08], [5.2, 4.4, 3.45, .1], [7.8, 4.3, 3.3, .05], [7.2, 3.3, 2.75, -.12], [5.0, 3.6, 3.05, 0], [4.4, 5.0, 3.6, -.1], [5.6, 4.6, 3.4, .16],
  [16, 5.2, 2.3, .35], [17, 5.0, 2.3, -.5]];
function fx(t, A) { }
