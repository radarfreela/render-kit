// ---------- TRIGO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const DUM = new THREE.Object3D(), EZ = V(0, 0, 1);
const GIGA_Y = 1.55;
const SOLO_C = SOLO.map((m, k) => [new THREE.Color(TERRA[Math.min(2, k)]), new THREE.Color(TERRA_M[Math.min(2, k)])]);
const C_VERDE = new THREE.Color(0x78b844), C_OURO = new THREE.Color(0xd8b050), C_FVERDE = new THREE.Color(0x6cb83c), C_FOURO = new THREE.Color(0xc8b050);
const C_EVERDE = new THREE.Color(0x9ccc58), C_EOURO = new THREE.Color(0xf0c050), C_BVERDE = new THREE.Color(0xbcd478), C_BOURO = new THREE.Color(0xf4d890);
// altura de cada talo em função da idade v da planta (0 = grão, 1 = trigo maduro)
function altura(v, T) { if (v < T.v0) return 0;
  const b = v < .3 ? lerp(.1, .45, cl((v - .1) / .2)) : v < .62 ? lerp(.45, .95, (v - .3) / .32) : v < .86 ? lerp(.95, 2.45, eio((v - .62) / .24)) : lerp(2.45, 2.6, cl((v - .86) / .14));
  return b * T.gk * (T.k ? eo(cl((v - T.v0) / .12)) : cl((v - .1) / .03)); }
function estado(t) {
  const i = fala(t), L = loc(t, i);
  let v = 0, c = 0;
  if (i === 0) v = seg(t, 0, .45, .95);
  else if (i === 1) v = 1 - seg(t, 1, 0, .15);
  else if (i === 6) v = .12 * seg(t, 6, .1, .9);
  else if (i === 7) v = lerp(.12, .22, seg(t, 7, .05, .9));
  else if (i === 8) v = lerp(.22, .3, seg(t, 8, .05, .9));
  else if (i === 9) v = lerp(.3, .62, seg(t, 9, 0, .85));
  else if (i === 10) v = lerp(.62, 1, seg(t, 10, 0, .75));
  else if (i >= 11) v = 1;
  if (i === 0 || i === 1) c = cl(v / .22);
  else if (i === 6) c = .55 * seg(t, 6, .15, .95);
  else if (i === 7) c = lerp(.55, 1, seg(t, 7, .05, .8));
  else if (i >= 8) c = 1;
  return { i, L, v, c };
}
// foco do quadro: o mundo anda pra peça ficar no centro [x, y, z]
const FOCO = [[.15, .6, 0], [0, GIGA_Y, 0], [-.2, GIGA_Y - .95, 0], [0, GIGA_Y + .1, 0], [-1.2, .55, -11.7], [.3, -.42, 0], [.1, -.55, 0], [.36, -.6, 0], [.15, -.15, 0],
  [0, .45, 0], [0, 1.5, 0], [-.55, 1.3, 0], [-.3, 1.35, 0], [0, .8, 0], [0, .8, 0]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L, v = E.v;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); const p = k0.map((a, q) => lerp(a, k1[q], f));
    if (i === 10) p[1] += .9 * seg(t, 10, .15, .7); if (i === 11) p[1] += .9 * (1 - f);
    MUNDO.position.set(-p[0], -p[1], -p[2]); MUNDO.rotation.y = i === 14 ? -.5 * seg(t, 14, 0, 1) : 0; }
  // ---- campo balançando ----
  { const { d, mh, mc } = CAMPO; for (let k = 0; k < d.length; k++) { const u = d[k], rz = .07 * Math.sin(t * 1.4 + u.x * .35 + u.z * .2 + u.f * .3), rx = .04 * Math.sin(t * 1.1 + u.z * .3 + u.f);
      DUM.position.set(u.x, 0, u.z); DUM.rotation.set(rx, 0, rz); DUM.scale.set(u.s, u.h, u.s); DUM.updateMatrix(); mh.setMatrixAt(k, DUM.matrix);
      DUM.position.set(u.x - Math.sin(rz) * u.h, Math.cos(rz) * Math.cos(rx) * u.h, u.z + Math.sin(rx) * u.h); DUM.scale.setScalar(u.s); DUM.updateMatrix(); mc.setMatrixAt(k, DUM.matrix); }
    mh.instanceMatrix.needsUpdate = true; mc.instanceMatrix.needsUpdate = true; }
  // ---- terra molhada (fala 5 em diante) ----
  const mol = i === 5 ? seg(t, 5, .2, .5) : i >= 6 && i <= 8 ? 1 : i === 9 ? 1 - seg(t, 9, .1, .8) : 0;
  SOLO.forEach((m, k) => m.material.color.copy(SOLO_C[k][0]).lerp(SOLO_C[k][1], mol));
  // ---- grão: lugar, tamanho, giro, corte ----
  let gv = true, gs = 1, gp = V(0, GIGA_Y, 0), gry = 0, grz = 0, cut = 1e4, inch = 1;
  if (i === 0) { const f = seg(t, 0, 0, .42); gs = lerp(1, SSS, eio(f)); gp = V(.2, 2.2, .02).lerp(SPS, eio(f)); gry = (1 - eio(f)) * 9.42; grz = ROT_S * eio(f); const c = seg(t, 0, .44, .56); if (c > 0) cut = lerp(.85, 0, c); }
  else if (i === 1) { gs = Math.max(.01, ebk(seg(t, 1, 0, .16))); gry = (1 - eio(seg(t, 1, .05, .48))) * 6.283; const c = seg(t, 1, .5, .72); if (c > 0) cut = lerp(.85, 0, c); }
  else if (i === 2) { cut = 0; }
  else if (i === 3) { cut = 0; grz = .14 * Math.sin(Math.PI * L); }
  else if (i === 4) gv = false;
  else if (i === 5) { const f = seg(t, 5, 0, .3); gs = SSS; gp = V(.36, 1.3, .02).lerp(SPS, eio(f)); gry = (1 - eio(f)) * 6.283; grz = ROT_S * eio(f); const c = seg(t, 5, .32, .46); if (c > 0) cut = lerp(.85, 0, c); inch = 1 + .12 * seg(t, 5, .5, .9); }
  else { gs = SSS; gp = SPS.clone(); grz = ROT_S; cut = 0; inch = i === 6 ? 1.12 - .12 * seg(t, 6, .1, .5) : 1; }
  GRAO.visible = gv; GRAO.position.copy(gp); GRAO.scale.setScalar(gs * inch); GRAO.rotation.set(0, gry, grz);
  if (cut < 5) { GRAO.updateWorldMatrix(true, false); CORTE.normal.set(0, 0, -1); CORTE.constant = cut; CORTE.applyMatrix4(GRAO.matrixWorld); } else { CORTE.normal.set(0, 0, -1); CORTE.constant = 1e4; }
  const capR = cut < .78 ? Math.sqrt(1 - (cut / GR_X) ** 2) : 0; CAPS.visible = capR > .02; CAPS.position.z = cut; CAPS.scale.set(Math.max(.01, capR), Math.max(.01, capR), 1);
  // consumo do estoque e casca murchando
  const c = E.c, murcha = cl((c - .35) / .65), escura = i === 8 ? seg(t, 8, .1, .6) : i > 8 ? 1 : i === 0 ? cl((v - .3) / .2) : i === 1 ? 1 - seg(t, 1, 0, .1) : 0;
  CASCA.morphTargetInfluences[0] = murcha * (i === 1 ? 1 - seg(t, 1, 0, .1) : 1); cascaMat.color.copy(CASCA_C).lerp(CASCA_M, Math.max(escura, murcha * .45));
  ENDO.scale.set(Math.max(.01, 1 - .45 * c), Math.max(.01, 1 - c), 1); ENDO.visible = c < .99;
  const tEnd = tAbs(3, 'endosperma'), tEmb = tAbs(2, 'embrião'), tAc = tAbs(5, 'acorda');
  ENDO_MAT.emissiveIntensity = i === 3 ? seg(t, 3, .05, .2) * (.25 + .15 * Math.sin(t * 6)) + (t > tEnd - .3 ? .15 : 0) : 0;
  const embOn = i === 2 ? cl((t - tEmb + .5) / .3) : i === 5 ? cl((t - tAc + .3) / .3) : i === 6 ? 1 - seg(t, 6, .3, .7) : 0;
  EMB_MAT.emissiveIntensity = embOn * (.45 + .3 * Math.sin(t * 7));
  EMB.scale.setScalar(1 + (i === 2 ? .05 * Math.sin(t * 2.2) : 0) + (i === 5 ? .12 * embOn : 0) + (i >= 6 ? .1 : 0));
  GRAN.forEach((m, k) => { const u = m.userData; let x = u.x, y = u.y, sc = 1;
    if (i === 6 || i === 7) { const fl = ((t - T0[i]) * .45 + hs(k + 3)) % 1, on = i === 6 ? seg(t, 6, .15, .35) : 1; x = lerp(u.x, EMB_P.x, on * fl); y = lerp(u.y, EMB_P.y + .1, on * fl); sc = 1 - .8 * on * fl; }
    m.position.set(x, y, .03); m.scale.setScalar(Math.max(.01, sc)); m.visible = c < .99 && hs(k + 5) >= c;
    m.material.emissiveIntensity = i === 3 ? (.4 + .4 * Math.sin(t * 8 + k)) * seg(t, 3, .1, .3) : i === 6 || i === 7 ? .5 : 0; });
  // gotas de água entrando no grão (fala 5)
  AGUA.forEach((m, k) => { m.visible = false; if (i !== 5 || L < .45 || L > .95) return; const f = ((t - T0[5]) * .8 + hs(k + 60)) % 1; m.visible = true;
    const x0 = SPS.x + (hs(k + 61) - .5) * 1.4; m.position.set(lerp(x0, SPS.x + (hs(k + 62) - .5) * .4, f * f), lerp(-.02, SPS.y + .04, f), .08); m.scale.setScalar(.8 * (1 - f * .4)); });
  // ---- planta ----
  PLANTA.visible = v > .001;
  const rf = k => cl(.55 * cl((v - .01 - k * .008) / .1) + .45 * cl((v - .2) / .6));
  RAIZES.forEach((m, k) => m.geometry.setDrawRange(0, Math.floor(rf(k) * 48) * 36));
  LATS.forEach((m, k) => { const ok = rf(m.userData.r) > m.userData.f + .05; m.geometry.setDrawRange(0, ok ? Math.floor(cl((v - .25 - k * .03) / .2) * 48) * 36 : 0); });
  COLEO.geometry.setDrawRange(0, Math.floor(cl((v - .03) / .08) * 48) * 36);
  const ouro = cl((v - .88) / .12);
  TALO_MAT.color.copy(C_VERDE).lerp(C_OURO, ouro); TALO2_MAT.color.copy(TALO_MAT.color); FOLHA_MAT.color.copy(C_FVERDE).lerp(C_FOURO, ouro);
  ESP_MAT.color.copy(C_EVERDE).lerp(C_EOURO, ouro); BARBA_MAT.color.copy(C_BVERDE).lerp(C_BOURO, ouro);
  const tPerf = tAbs(9, 'perfilhos'), tEsp = tAbs(10, 'espiga');
  TALO2_MAT.emissiveIntensity = i === 9 ? cl((t - tPerf + .4) / .3) * (.25 + .2 * Math.sin(t * 7)) : 0;
  ESP_MAT.emissiveIntensity = i === 10 ? cl((t - tEsp + .4) / .3) * (.3 + .2 * Math.sin(t * 7)) : i === 11 ? .25 + .2 * Math.sin(t * 6) : i === 12 ? .3 * seg(t, 12, .6, .9) : 0;
  const balanco = .03 * Math.sin(t * 1.3);
  TALOS.forEach(T => { const h = altura(v, T); T.g.visible = h > .005; if (!T.g.visible) return; T.g.rotation.z += 0; T.haste.scale.set(1, h, 1);
    T.g.quaternion.setFromUnitVectors(Y0, T.d); T.g.rotateZ(balanco * (1 + T.k * .2)); T.g.rotateX(.02 * Math.sin(t * 1.1 + T.k));
    T.nos.forEach(n => { n.visible = h > .9; n.position.y = n.userData.f * h; });
    T.folhas.forEach(p => { const u = p.userData, s = cl((v - T.v0 - .02 - u.q * .04) / .08) * (T.k ? .85 : 1); p.visible = s > .01; p.position.y = u.fr * h; p.rotation.set(.5 + .1 * Math.sin(t * 1.5 + u.q + T.k), u.yaw, 0, 'YXZ'); p.scale.setScalar(Math.max(.01, s) * (h > 1.2 ? 1.15 : 1)); });
    const sp = ebk(cl((v - .8 - T.k * .012) / .1)); T.esp.visible = sp > .01; T.esp.position.y = h; T.esp.scale.setScalar(Math.max(.01, sp)); T.esp.rotation.x = .12 * sp; });
  // ---- saco e relógio de sol (fala 4): o tempo passa, o grão continua grão ----
  const ang = i === 4 ? seg(t, 4, .05, .95) * 6.283 * 3 : t * .05; SOMBRA_R.rotation.y = -ang;
  SACO_MAT.color.setHex(0xc9ad80).lerp(new THREE.Color(0x9a948a), i === 4 ? .6 * seg(t, 4, .1, .9) : 0);
  // ---- pote com o grão sozinho (falas 11–12) ----
  const pt = i === 11 ? ebk(seg(t, 11, .05, .3)) : i === 12 ? 1 - seg(t, 12, .92, 1) : 0; POTE.visible = pt > .01; POTE.scale.setScalar(Math.max(.01, pt));
  POTE.userData.g.rotation.y = t * .6; GR_POTE_MAT.emissiveIntensity = i === 11 ? .35 * (1 - seg(t, 11, .5, .9)) : 0;
  GR_POTE_MAT.color.setHex(0xd39a48).lerp(new THREE.Color(0x8a8070), i === 12 ? seg(t, 12, .4, .85) : 0);
  // ---- monte de grãos novos (fala 11 em diante) ----
  { const { m, fim, N } = MONTE; m.visible = i >= 11; if (m.visible) { const dur = FIM[11] - T0[11];
      for (let k = 0; k < N; k++) { const T = TALOS[k % 6], h = altura(1, T), top = CROWN.clone().add(T.d.clone().multiplyScalar(h + .35)); const ts = T0[11] + dur * (.25 + .5 * k / N), dt = (t - ts) / .7;
        if (dt < 0) DUM.scale.setScalar(.0001); else { const f = cl(dt); DUM.position.copy(top).lerp(fim[k], f); DUM.position.y += Math.sin(Math.PI * f) * .7; DUM.scale.set(.04, .065, .04); DUM.rotation.set(k + f * 6, k * .7, 0); }
        DUM.updateMatrix(); m.setMatrixAt(k, DUM.matrix); } m.instanceMatrix.needsUpdate = true; } }
  // ---- pergaminho (fala 12) ----
  const pg = i === 12 ? seg(t, 12, .04, .3) * (1 - seg(t, 12, .9, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); PERG.position.copy(C.position).multiplyScalar(.5).sub(MUNDO.position).add(V(0, .6 + Math.sin(t) * .04, 0)); PERG.scale.setScalar(.3); PERG.lookAt(C.position); const w = Math.max(.02, eio(pg));
    PERG_F.scale.set(w, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * w, 0, .05)); }
  // ---- poeirinha dourada em volta do que está em foco ----
  const fc = V(-MUNDO.position.x, -MUNDO.position.y, -MUNDO.position.z);
  PO.forEach((m, k) => { const f = (t * .05 + hs(k)) % 1; m.position.set(fc.x + (hs(k + 1) - .5) * 5 + Math.sin(t * .5 + k) * .2, fc.y - 1.5 + f * 4, fc.z + (hs(k + 2) - .3) * 3); m.rotation.set(t + k, t * 1.3, 0); m.material.opacity = .7 * Math.sin(f * Math.PI); });
  // ---- seta da peça apresentada ----
  SETA_P.visible = false; SETA_P.rotation.set(0, 0, 0); const pulo = Math.abs(Math.sin(t * 5));
  if (i === 2 && t > tEmb - .5) { SETA_P.visible = true; SETA_P.scale.setScalar(.32); SETA_P.position.set(EMB_P.x + .02, GIGA_Y + EMB_P.y + .4 + pulo * .08, .12); }
  else if (i === 3 && t > tEnd - .5) { SETA_P.visible = true; SETA_P.scale.setScalar(.5); SETA_P.rotation.z = Math.PI / 2; SETA_P.position.set(-.25 - pulo * .1, GIGA_Y + .35, .1); }
  else if (i === 9 && t > tPerf - .5) { const T = TALOS[2], p = CROWN.clone().add(T.d.clone().multiplyScalar(altura(v, T) * .45)); SETA_P.visible = true; SETA_P.scale.setScalar(.3); SETA_P.rotation.z = -Math.PI / 2; SETA_P.position.copy(p).add(V(.08 + pulo * .06, 0, .1)); }
  else if (i === 10 && t > tEsp - .5) { const T = TALOS[0], p = CROWN.clone().add(T.d.clone().multiplyScalar(altura(v, T) + .72)); SETA_P.visible = true; SETA_P.scale.setScalar(.32); SETA_P.position.copy(p).add(V(0, pulo * .08, .05)); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[9.5, 1.4, 0, .22], [7.8, 1.6, 0, -.15], [4.2, .4, 0, .12], [7.0, 1.1, 0, -.2], [5.6, 1.5, 0, -.28], [4.6, .6, 0, .1], [5.6, .3, 0, -.12], [3.4, .25, 0, .1],
  [6.2, .9, 0, -.18], [5.4, 1.6, 0, .22], [5.6, .9, 0, -.15], [9.2, 1.3, 0, .0], [9.5, 1.4, 0, -.1], [14.5, 3, 0, .05], [14, 2.6, 0, -.3]];
function fx(t, A) { const i = A.E.i;
  chuva(t, i === 5 ? seg(t, 5, .12, .25) * (1 - seg(t, 5, .5, .65)) : 0);
  const dia = i === 4 ? Math.sin(seg(t, 4, .05, .95) * 6.283 * 3) : 0; sol.intensity = SOL_BASE - .9 * Math.max(0, -dia) * SOL_BASE / 2.9; hemi.intensity = HEMI_BASE - .35 * Math.max(0, -dia) * HEMI_BASE / 1.55;
  sol.position.set(-7 + 6 * dia, 8, 9); }
