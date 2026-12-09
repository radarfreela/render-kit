// ---------- JUGO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETA_CARGA = seta(); MUNDO.add(SETA_CARGA);
const SETAS_B = [...Array(2)].map(() => { const s = seta(); MUNDO.add(s); return s; });   // força de cada boi (A, B)
const SETAS_C = [...Array(5)].map(() => { const s = seta(); MUNDO.add(s); return s; });   // pressão no pescoço (corte)
const Y0 = V(0, 1, 0), QQ = new THREE.Quaternion();
const entre = (m, a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(.001, L), 1); m.quaternion.copy(QQ.setFromUnitVectors(Y0, d.normalize())); };
const COR_NOVO = new THREE.Color(0xd9ad74), COR_A = BA.cor.clone(), COR_B = BB.cor.clone(), COR_B2 = new THREE.Color(0x6e4428);
// quanto os bois estão andando (0 parado, 1 andando) e a distância acumulada
function anda(t) { const i = fala(t);
  if (i === 0) return 1; if (i === 1) return 1 - seg(t, 1, 0, .15); if (i === 2) return 0; if (i === 3) return seg(t, 3, .28, .45);
  if (i === 4) return 1; if (i === 5) return 1 - seg(t, 5, .15, .45); if (i === 6) return 0; if (i === 7) return seg(t, 7, .55, .75); return 1; }
const DT = .05, DIST = [0]; for (let k = 1; k * DT < (window.DUR || 200) + 2; k++) DIST.push(DIST[k - 1] + anda(k * DT) * DT * .75);
const dist = t => { const k = Math.max(0, t / DT), a = Math.min(DIST.length - 2, Math.floor(k)); return lerp(DIST[a], DIST[a + 1], cl(k - a)); };
function estado(t) { const i = fala(t), L = loc(t, i); return { i, L, w: anda(t), d: dist(t) }; }
// foco do quadro [x, y, z]: o mundo anda para a peça ficar no centro
const FOCO = [[.6, 1.5, 0], [.4, 1.3, .4], [1.1, 2.0, 0], [-2.4, .9, 0], [-1.3, 1.3, 0], [XN, 1.9, ZB], [XN, 2.0, ZB], [XN, 2.0, ZB * .6], [WX, 1.5, WZ],
  [.3, 1.3, 0], [.5, 1.7, 0], [.3, 1.3, 0], [.1, 1.4, 0], [-1, 1.0, 0], [-1, 1.0, 0]];
const brilho = (t, on) => on * (.35 + .3 * Math.sin(t * 7));
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L, w = E.w, d = E.d;
  // ---- foco e giro do mundo ----
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2), F = V(lerp(k0[0], k1[0], f), lerp(k0[1], k1[1], f), lerp(k0[2], k1[2], f));
    const rot = i === 14 ? -.7 * seg(t, 14, 0, 1) : 0; MUNDO.rotation.y = rot; MUNDO.position.copy(F.applyAxisAngle(Y0, rot)).multiplyScalar(-1); }
  // ---- bois: novo (menor, claro) ao lado do experiente (maior, escuro) a partir da fala 9 ----
  const nv = i >= 9 ? (i === 9 ? seg(t, 9, .1, .4) : 1) : 0;
  const sA = lerp(1, .8, nv), sB = lerp(1, 1.12, nv);
  BA.mat.color.copy(COR_A).lerp(COR_NOVO, nv); BB.mat.color.copy(COR_B).lerp(COR_B2, nv);
  const ph = d * 3.4, bob = Math.abs(Math.sin(ph)) * .035 * w;
  [[BA, sA, 0], [BB, sB, .0]].forEach(([B, s, off], k) => {
    B.G.scale.setScalar(s); B.G.position.y = bob;
    B.pernas.forEach((p, q) => p.rotation.z = Math.sin(ph + (q === 0 || q === 3 ? 0 : Math.PI)) * .38 * w);
    B.CAB.rotation.z = Math.sin(ph * 2 + k) * .05 * w + Math.sin(t * 1.3 + k * 2) * .04;
    B.CAB.rotation.y = k === 0 && (i === 10 || i === 11) ? .35 * seg(t, 10, .3, .6) * (i === 11 ? 1 - seg(t, 11, .6, .9) : 1) : Math.sin(t * .7 + k * 3) * .06;
    B.RABO.rotation.set(Math.sin(t * 2.3 + k * 1.7) * .3, 0, .12 + Math.sin(t * 1.7 + k) * .08);
    B.mat.emissiveIntensity = i === 1 ? .18 * seg(t, 1, .55, .75) * (.6 + .4 * Math.sin(t * 7)) : 0; });
  // ---- jugo: qual está no pescoço (bom ou mal feito) e quanto está levantado ----
  const nA = V(XN * sA, NECK_Y * sA + bob, ZB), nB = V(XN * sB, NECK_Y * sB + bob, -ZB), meio = nA.clone().add(nB).multiplyScalar(.5);
  const tilt = -Math.atan2(nA.y - nB.y, nA.z - nB.z);
  let yB = 0, yR = 9, canz = 1;
  if (i === 1) { yB = 3.4 * seg(t, 1, .05, .3); canz = 1 - seg(t, 1, .0, .08); }
  else if (i === 2) { const l = seg(t, 2, .08, .4); yB = 3.4 * (1 - l); canz = seg(t, 2, .4, .5); }
  else if (i === 6) { yB = 3.2 * seg(t, 6, 0, .14); yR = 3.2 * (1 - seg(t, 6, .1, .26)); canz = 0; }
  else if (i === 7) { yR = 3.2 * seg(t, 7, 0, .12); yB = 3.2 * (1 - seg(t, 7, .1, .26)); canz = seg(t, 7, .26, .36); }
  [[JB, yB], [JR, yR]].forEach(([J, y]) => { J.G.visible = y < 3.3 && !(i === 1 && L > .3); J.G.position.copy(meio).add(V(0, y, 0)); J.G.rotation.set(tilt, 0, 0);
    J.canzis.forEach(c => { c.visible = canz > .02 && y < .05; c.scale.setScalar(Math.max(.01, canz)); }); });
  JB.mat.emissiveIntensity = i === 0 ? brilho(t, seg(t, 0, .7, .8)) : i === 2 ? brilho(t, cl((t - tAbs(2, 'jugo') + .2) * 3)) : i === 5 ? brilho(t, seg(t, 5, .45, .6)) : i === 12 ? brilho(t, seg(t, 12, .5, .65)) * .7 : 0;
  JR.mat.emissiveIntensity = 0;
  // ---- timão do arado: do arado até o meio do jugo ----
  const pTopo = meio.clone().add(V(0, .54 + yB, 0)), fT = i === 1 ? 1 - seg(t, 1, 0, .14) : i === 2 ? 0 : i === 3 ? seg(t, 3, .05, .28) : 1;
  TIMAO.visible = fT > .01; if (TIMAO.visible) entre(TIMAO, P_ARADO, P_ARADO.clone().lerp(pTopo, fT));
  const ar = i === 3 ? cl((t - tAbs(3, 'arado') + .2) * 3) * (1 - seg(t, 3, .85, 1)) : 0;
  matAr.emissiveIntensity = brilho(t, ar) * .8; matFe.emissiveIntensity = brilho(t, ar);
  ARADO.rotation.z = Math.sin(d * 7) * .015 * w; ARADO.position.y = Math.abs(Math.sin(d * 5)) * .02 * w;
  // ---- corte do pescoço (falas 6–7) ----
  const cF = i === 6 ? seg(t, 6, .14, .3) : i === 7 ? 1 : i === 8 ? 1 - seg(t, 8, 0, .1) : 0;
  CORTE.constant = cF > .001 ? lerp(XN + 2.6, XN, cF) + MUNDO.position.x : 1000;
  const capa = cF > .97;
  [JB, JR].forEach(J => { J.tampa.visible = capa; J.veios.forEach(v => v.visible = capa); });
  BOIS.forEach((B, k) => { B.CAPA.visible = capa;
    const pv = i === 6 ? seg(t, 6, .32, .42) : 0, fe = i === 6 ? seg(t, 6, .5, .78) : 0;
    B.ponto.visible = pv > .01; B.ponto.scale.setScalar(Math.max(.01, pv * (1 + .35 * Math.sin(t * 10)))); B.ponto.material.opacity = .95;
    B.ferida.visible = fe > .01; B.ferida.material.opacity = fe * (.75 + .25 * Math.sin(t * 8));
    const vd = i === 7 ? seg(t, 7, .3, .45) : 0; B.verde.visible = vd > .01; B.verde.material.opacity = vd * (.75 + .25 * Math.sin(t * 5));
    B.lascas.forEach((m, q) => { const on = i === 6 && L > .55, f = (t * .7 + hs(q + k * 40)) % 1, s = q % 2 ? 1 : -1; m.visible = on && capa;
      m.position.set(s * (.06 + hs(q + 3) * .1 + f * .35), NECK_R + .03 + f * .25 - f * f * 1.1, .012); m.rotation.z = t * 4 + q; }); });
  // setas de pressão no corte: 6 = todas no mesmo ponto; 7 = espalhadas pela curva
  SETAS_C.forEach((s, k) => { s.visible = false; const zA = ZB;
    if (capa && i === 6 && L > .34) { const th = Math.PI / 2 + (k - 2) * .1, r = NECK_R + .03 + k % 2 * .0;
      s.visible = true; s.position.set(XN + .16, NECK_Y + r * Math.sin(th), zA - r * Math.cos(th)); s.rotation.set(th - Math.PI / 2, 0, 0); s.scale.setScalar(k % 2 ? .22 : .34 + .05 * Math.sin(t * 8 + k)); }
    if (capa && i === 7 && L > .34) { const th = .5 + k * (Math.PI - 1) / 4, r = RN + .045;
      s.visible = true; s.position.set(XN + .16, NECK_Y + r * Math.sin(th), zA - r * Math.cos(th)); s.rotation.set(th - Math.PI / 2, 0, 0); s.scale.setScalar(.17 + .02 * Math.sin(t * 6 + k)); } });
  // ---- setas de força ----
  SETA_CARGA.visible = i === 4 && L > .06; if (SETA_CARGA.visible) { const a = seg(t, 4, .06, .22); SETA_CARGA.position.set(XP - 1.0 - .15 * Math.sin(t * 6), 1.3, 0); SETA_CARGA.rotation.set(0, 0, -Math.PI / 2); SETA_CARGA.scale.setScalar(Math.max(.01, 1.1 * a)); }
  SETAS_B.forEach((s, k) => { const B = k ? nB : nA, sc = k ? sB : sA;
    let on = 0, esc = .75, z = B.z;
    if (i === 4) { on = seg(t, 4, .3, .48); z = lerp(0, B.z, on); }
    else if (i === 10) { on = seg(t, 10, .2, .4); esc = k ? 1.15 : .42; }
    else if (i === 12) { on = seg(t, 12, .15, .3) * (1 - seg(t, 12, .9, 1)); esc = k ? 1.15 : .42; }
    s.visible = on > .01; if (!s.visible) return;
    s.position.set(B.x + (i === 4 ? .1 : .9 * sc) + .12 * Math.sin(t * 6), B.y + .95 * sc + (i === 4 ? .25 : 0), z); s.rotation.set(0, 0, Math.PI / 2); s.scale.setScalar(Math.max(.01, esc * on)); });
  // ---- torrões passando por baixo e terra levantada pela lâmina ----
  TORROES.forEach((m, k) => { const u = m.userData; const x = XP + .3 + (((u.x - d) % 22) + 22) % 22; m.position.set(x, .02, u.z); m.rotation.set(k, k * 2, 0); });
  const ara = TIMAO.visible && fT > .99 && w > .2 ? w : 0;
  POEIRA.forEach((m, k) => { const f = (t * 1.3 + hs(k + 9)) % 1, s = k % 2 ? 1 : -1; m.visible = ara > .01 && f < .9;
    m.position.set(XP + .45 - f * (.6 + hs(k) * .6), -.05 + f * (1.2 + hs(k + 1) * .8) - f * f * 1.9, s * (.12 + f * (.5 + hs(k + 2) * .6))); m.rotation.set(t * 3 + k, k, t * 2);
    m.scale.setScalar(Math.max(.01, ara * (1 - f * .5))); });
  // ---- carpinteiro aplainando ----
  const px = Math.sin(t * 2.6) * .55; PLAINA.position.set(px, BANC_Y + .4, 0); PLAINA.rotation.z = Math.cos(t * 2.6) * .04;
  CARP.position.x = px * .3; CARP.rotation.z = Math.sin(t * 2.6) * .04; BRACOS.forEach((b, k) => b.rotation.set(-1.05 + Math.cos(t * 2.6) * .12, 0, px * .45 + (k ? -.15 : .15)));
  JUGO_BANC.material.emissiveIntensity = i === 8 ? brilho(t, seg(t, 8, .55, .7)) * .6 : 0;
  CAVACOS.forEach((m, k) => { const f = (t * 1.1 + hs(k + 30)) % 1, s = k % 2 ? 1 : -1; m.visible = i >= 7 && i <= 9 && f < .92;
    m.position.set(px + .25 + f * (.3 + hs(k) * .5) * Math.sign(Math.cos(t * 2.6) + .001), BANC_Y + .5 + f * (.7 + hs(k + 1) * .4) - f * f * 1.3, .1 + f * (.5 + hs(k + 2) * .7)); m.rotation.set(t * 4 + k, t * 3, k); });
  // ---- placa com a referência (fala 11) ----
  const pg = i === 11 ? seg(t, 11, .05, .3) * (1 - seg(t, 11, .9, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); PERG.position.copy(C.position).multiplyScalar(.5).sub(MUNDO.position).add(V(0, .35 + Math.sin(t) * .04, 0)); PERG.scale.setScalar(.42); PERG.lookAt(C.position); const u = Math.max(.02, eio(pg));
    PERG_F.scale.set(u, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * u, 0, .05)); }
  // ---- brilho dourado em volta do jugo no final ----
  BRILHO.forEach((m, k) => { const f = (t * .3 + hs(k)) % 1, a = i >= 12 ? (k % 3 ? 1 : .6) * Math.sin(f * Math.PI) * (i === 12 ? seg(t, 12, .5, .8) : 1) : 0;
    m.material.opacity = a; m.visible = a > .01; m.position.set(meio.x + (hs(k + 1) - .5) * 4, meio.y - 1.2 + f * 3.2, (hs(k + 2) - .5) * 3.6); m.rotation.set(t + k, t * 1.3, 0); });
  // ---- seta da peça apresentada / apontada ----
  let alvo = null, rz = 0;
  if (i === 2 && t > tAbs(2, 'jugo') - .2) alvo = V(meio.x, meio.y + .85, .35);
  else if (i === 3 && ar > .01) alvo = V(XP - .95, 1.55, 0);
  else if (i === 5 && L > .4) { alvo = V(XN + .32, NECK_Y + NECK_R + .1, ZB); rz = -Math.PI / 2; }
  else if (i === 9 && t > tAbs(9, 'novo') - .15) alvo = t < tAbs(9, 'experiente') - .15 ? V(-.1, (1.45 + .62) * sA + .15, ZB) : V(-.1, (1.45 + .62) * sB + .15, -ZB);
  SETA_P.visible = !!alvo; if (alvo) { const b = Math.abs(Math.sin(t * 5)) * .15; SETA_P.position.copy(alvo).add(rz ? V(b, 0, 0) : V(0, b, 0)); SETA_P.scale.setScalar(rz ? .45 : .6); SETA_P.rotation.set(0, 0, rz); }
  return { E };
}
// [distância, altura, alvo y, giro] (giro compensado pelo giro lento da câmera)
const CAMK0 = [[9.5, 2.4, 0, .95], [10.5, 1.6, 0, .55], [9.5, 3.6, 0, 1.2], [9, 3.2, 0, -.95], [14, 6, 0, .95], [4.6, .9, 0, .35], [3.6, .25, 0, Math.PI / 2],
  [4.4, .5, 0, Math.PI / 2 - .12], [6.8, 2.6, .1, .12], [10, 2.0, 0, .9], [12, 3, 0, .2], [11.5, 2.2, .4, .7], [10.5, 2.4, 0, .6], [17, 5, 0, .75], [17, 4.2, 0, .75]];
const CAMK = CAMK0.map((k, i) => [k[0], k[1], k[2], k[3] - .006 * ((T0[i] || 0) + 2)]);
function fx(t, A) { ARV.forEach((c, k) => { c.rotation.z = Math.sin(t * .9 + k) * .025; c.rotation.x = Math.sin(t * .7 + k * 2) * .02; });
  const i = A.E.i; sol.intensity = (AC ? SOL0 : 2.5) + (i >= 13 ? .35 * seg(t, 13, 0, .4) : 0); }
